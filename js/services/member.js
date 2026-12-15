let pendingCart,
  member,
  writing = Promise.resolve();
const encode = new TextEncoder();
function bytes(n) {
  return crypto.getRandomValues(new Uint8Array(n));
}
function pack(buffer) {
  const a = new Uint8Array(buffer);
  let out = "";
  for (let i = 0; i < a.length; i += 8192)
    out += String.fromCharCode(...a.subarray(i, i + 8192));
  return btoa(out);
}
const unpack = (value) => Uint8Array.from(atob(value), (x) => x.charCodeAt(0));
async function unlock(secret, salt) {
  const base = await crypto.subtle.importKey(
    "raw",
    encode.encode(secret),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
async function accountRequest(action, data, token) {
  const local = ["localhost","127.0.0.1"].includes(location.hostname);
  const base = local ? "http://127.0.0.1:5510" : "";
  if (!local && location.protocol !== "https:")
    throw Error("กรุณาเปิดเว็บผ่าน http://127.0.0.1:5510");
  let res;
  try {
    res = await fetch(base+"/api/"+action, {
      method:"POST", headers:{"Content-Type":"application/json", ...(token ? {Authorization:"Bearer "+token} : {})},
      body:JSON.stringify(data), signal:AbortSignal.timeout(15000)
    });
  } catch {
    throw Error("เชื่อมต่อระบบสมาชิกไม่ได้ กรุณาตรวจสอบเซิร์ฟเวอร์");
  }
  if (res.status===409) throw Error(action==="register" ? "อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ" : "ข้อมูลเปลี่ยนในหน้าต่างอื่น โปรดเข้าสู่ระบบใหม่");
  if (res.status===401) throw Error(token ? "กรุณาเข้าสู่ระบบใหม่" : "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
  if (res.status===429) throw Error("กรุณารอ 1 นาทีแล้วลองอีกครั้ง");
  if (!res.ok) throw Error("ไม่สามารถดำเนินการได้ กรุณาตรวจสอบข้อมูล");
  return res.json();
}
async function persist(account, payload, registration) {
  const iv = bytes(12);
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    account.key,
    encode.encode(payload),
  );
  const value = JSON.stringify({
    salt: pack(account.salt),
    iv: pack(iv),
    cipher: pack(cipher),
  });
  if (registration) {
    const {token,revision} = await accountRequest("register",{...registration,payload:value});
    Object.assign(account,{token,revision});
    return;
  }
  if (account.token) {
    await accountRequest("save",{payload:value,revision:account.revision},account.token);
    account.revision++;
    return;
  }
  if (localStorage.getItem(account.id) !== account.previous)
    throw Error("ข้อมูลเปลี่ยนในแท็บอื่น โปรดเข้าสู่ระบบใหม่");
  localStorage.setItem(account.id, value);
  account.previous = value;
}
function save() {
  if (!member) return;
  const account = member,
    payload = JSON.stringify(s);
  writing = writing
    .then(() => persist(account, payload))
    .catch((e) =>
      toast(
        e.name === "QuotaExceededError"
          ? "พื้นที่ไม่พอสำหรับบันทึกข้อมูล"
          : e.message,
      ),
    );
}
async function access(f, d, action) {
  const submit = f.querySelector("[type=submit]"),
    alert = f.querySelector("[role=alert]");
  if (submit.disabled) return;
  submit.disabled = true;
  alert.textContent = "";
  try {
    const email = d.email.trim().toLowerCase(),
      register = action === "register";
    if (!crypto.subtle) throw Error("กรุณาเปิดผ่าน localhost หรือ HTTPS");
    if (register && (!d.name.trim() || d.secret !== d.repeat))
      throw Error(!d.name.trim() ? "กรุณากรอกชื่อ" : "รหัสผ่านไม่ตรงกัน");
    const id = prefix + email,
      previous = localStorage.getItem(id);
    if (register && previous)
      throw Error("อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ");
    const credentials = {email,password:d.secret};
    const remote = !register && !previous ? await accountRequest("login",credentials) : null;
    const record = JSON.parse(remote?.payload ?? previous),
      salt = register ? bytes(16) : unpack(record.salt);
    const key = await unlock(d.secret, salt);
    let state;
    if (register)
      state = {
        ...blank(),
        email,
        name: d.name.trim(),
        phone: d.phone,
        user: true,
      };
    else {
      try {
        state = JSON.parse(
          new TextDecoder().decode(
            await crypto.subtle.decrypt(
              { name: "AES-GCM", iv: unpack(record.iv) },
              key,
              unpack(record.cipher),
            ),
          ),
        );
      } catch {
        throw Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      }
    }
    if (!f.isConnected) return;
    const account = { id, previous, salt, key };
    if (remote) Object.assign(account,{token:remote.token,revision:remote.revision});
    if (register) await persist(account, JSON.stringify(state), credentials);
    if (!f.isConnected) return;
    enterAccount(account, state);
    toast(register ? "สมัครสมาชิกสำเร็จ" : "เข้าสู่ระบบสำเร็จ");
  } catch (e) {
    alert.textContent = e.message;
  } finally {
    submit.disabled = false;
  }
}
async function signOut(remove) {
  const account = member;
  if (account?.token) {
    await writing;
    try {
      await accountRequest(remove ? "delete" : "logout",{},account.token);
    } catch (err) {
      if (remove) return toast(err.message);
    }
  }
  member = null;
  s = blank();
  back = "";
  pendingCart = directPurchase = null;
  chosen = -1;
  fee = 30;
  historyAI = [];
  dock.replaceChildren();
  toggleChat(false);
  replacePage("home", "");
  await writing;
  if (
    remove &&
    account && !account.token &&
    localStorage.getItem(account.id) === account.previous
  )
    localStorage.removeItem(account.id);
}

function enterAccount(account, state) {
  member = account;
  s = state;
  if (pendingCart) {
    const { id, q, buy } = pendingCart;
    if (buy) directPurchase = { ...product(id), q };
    else {
      s.cart[id] = Math.min(product(id).stock, (s.cart[id] || 0) + q);
      s.skip = s.skip.filter((k) => k !== id);
    }
    pendingCart = null;
    save();
  }
  const next = back || "profile";
  back = "";
  replacePage(next);
}

async function commitProfile(fields) {
  const { localPass, localRepeat, ...details } = fields;
  const next = { ...s, ...details };
  if (s.temporary && (localPass || localRepeat)) {
    if (!details.email?.trim()) throw Error("กรุณากรอกอีเมลเพื่อบันทึกบัญชี");
    if (localPass !== localRepeat || localPass.length < 8)
      throw Error(
        "ตรวจสอบรหัสผ่านทั้งสองช่องให้ตรงกันและมีอย่างน้อย 8 ตัวอักษร",
      );
    next.email = details.email.trim().toLowerCase();
    const id = prefix + next.email;
    if (localStorage.getItem(id) !== null)
      throw Error("อีเมลนี้มีบัญชีแล้ว กรุณาใช้อีเมลอื่น");
    const salt = bytes(16),
      key = await unlock(localPass, salt);
    const account = { id, key, salt, previous: null };
    next.temporary = false;
    await persist(account, JSON.stringify(next), {email:next.email,password:localPass});
    member = account;
  } else if (member) {
    const account = member;
    await writing;
    if (member !== account) return;
    await persist(account, JSON.stringify(next));
  }
  s = next;
  render();
  toast(
    s.temporary ? "อัปเดตโปรไฟล์ชั่วคราวแล้ว" : "บันทึกโปรไฟล์แล้ว",
  );
}
