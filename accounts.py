"""Local KasetMall website and account API. Run python3 accounts.py."""
import hashlib, hmac, json, os, re, secrets, sqlite3, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = Path.home() / '.kasetmall'
PORT = 5510
ORIGINS = {f'http://{host}:{port}' for host in ('localhost','127.0.0.1') for port in (5500,PORT)}
os.umask(0o077)
DATA.mkdir(mode=0o700, exist_ok=True)
DB = DATA / 'members.sqlite3'
with sqlite3.connect(DB) as db:
    db.executescript("""
    CREATE TABLE IF NOT EXISTS members(email TEXT PRIMARY KEY, salt BLOB, verifier BLOB, payload TEXT, revision INTEGER);
    CREATE TABLE IF NOT EXISTS sessions(token BLOB PRIMARY KEY, email TEXT, expires REAL);
    CREATE TABLE IF NOT EXISTS attempts(email TEXT, at REAL);
    """)

class Site(SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.headers.get("Origin") in ORIGINS:
            self.send_header("Access-Control-Allow-Origin",self.headers["Origin"])
        self.send_header("Cache-Control","no-store")
        super().end_headers()

    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            self.path = '/index.html'
        elif path != ROOT/'index.html' and not any(path.is_relative_to(ROOT/d) for d in ('assets','css','js')):
            return self.send_error(404)
        return super().send_head()

    def list_directory(self, path):
        return self.send_error(404)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Headers','Content-Type, Authorization')
        self.send_header('Access-Control-Allow-Methods','POST')
        self.end_headers()

    def reply(self,status,**data):
        body=json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.headers.get('Origin') not in ORIGINS or self.headers.get_content_type() != 'application/json':
            return self.reply(403)
        try:
            size=int(self.headers.get('Content-Length',0))
            if not 0 < size <= 12000000:
                return self.reply(413)
            data=json.loads(self.rfile.read(size))
            if not isinstance(data,dict):
                return self.reply(400)
            with sqlite3.connect(DB, timeout=10) as db:
                db.execute('BEGIN IMMEDIATE')
                status, result=self.account(db,data)
            self.reply(status,**result)
        except (TypeError, ValueError, KeyError):
            self.reply(400)

    def account(self,db,data):
        now=time.time()
        op=self.path
        db.execute('DELETE FROM sessions WHERE expires<=?',(now,))
        if op in ('/api/register','/api/login'):
            email,password=data['email'],data['password']
            if len(email)>254 or not re.fullmatch(r'[^@\s]+@[^@\s]+',email) or not isinstance(password,str) or not 8<=len(password)<=1024:
                return 400,{}
            email=email.strip().lower()
            db.execute('DELETE FROM attempts WHERE at<?',(now-60,))
            if db.execute('SELECT count(*) FROM attempts WHERE email=?',(email,)).fetchone()[0]>=8:
                return 429,{}
            row=db.execute('SELECT salt, verifier, payload, revision FROM members WHERE email=?',(email,)).fetchone()
            salt=row[0] if row else secrets.token_bytes(16)
            verifier=hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)
            if op=='/api/register':
                if row:
                    return 409,{}
                payload=data['payload']
                if not isinstance(payload,str):
                    return 400,{}
                db.execute('INSERT INTO members VALUES(?,?,?,?,1)',(email,salt,verifier,payload))
                revision=1
            else:
                if not row or not hmac.compare_digest(verifier,row[1]):
                    db.execute('INSERT INTO attempts VALUES(?,?)',(email,now))
                    return 401,{}
                payload,revision=row[2:]
            token=secrets.token_urlsafe(32)
            db.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(token.encode()).digest(),email,now+86400))
            return 200,dict(token=token,payload=payload,revision=revision)
        token=hashlib.sha256(self.headers.get('Authorization','').removeprefix('Bearer ').encode()).digest()
        session=db.execute('SELECT email FROM sessions WHERE token=?',(token,)).fetchone()
        if not session:
            return 401,{}
        email=session[0]
        if op=='/api/save':
            if not isinstance(data['payload'],str):
                return 400,{}
            changed=db.execute('UPDATE members SET payload=?, revision=revision+1 WHERE email=? AND revision=?',(data['payload'],email,data['revision']))
            if not changed.rowcount:
                return 409,{}
        elif op=='/api/logout':
            db.execute('DELETE FROM sessions WHERE token=?',(token,))
        elif op=='/api/delete':
            db.execute('DELETE FROM members WHERE email=?',(email,))
            db.execute('DELETE FROM sessions WHERE email=?',(email,))
        else:
            return 404,{}
        return 200,{}

if __name__=='__main__':
    os.chdir(ROOT)
    server=ThreadingHTTPServer(('127.0.0.1',PORT),Site)
    print(f'KasetMall http://127.0.0.1:{PORT}',flush=True)
    server.serve_forever()
