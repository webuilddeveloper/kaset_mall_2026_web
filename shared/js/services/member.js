import { app } from "../context.js";

export function register() {
  app.bytes = function bytes(n) {
    return crypto.getRandomValues(new Uint8Array(n));
  };

  app.pack = function pack(buffer) {
    const a = new Uint8Array(buffer);
    let out = "";
    for (let i = 0; i < a.length; i += 8192) out += String.fromCharCode(...a.subarray(i, i + 8192));
    return btoa(out);
  };

  app.unlock = async function unlock(secret, salt) {
    const base = await crypto.subtle.importKey("raw", app.encode.encode(secret), "PBKDF2", false, [
      "deriveKey",
    ]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  };

  app.accountBase = ["localhost", "127.0.0.1"].includes(location.hostname) ? "http://127.0.0.1:5510" : "";
  app.accountRequest = async function accountRequest(action, data, token) {
    const base = app.accountBase;
    if (!base && location.protocol !== "https:")
      throw Error("กรุณาเปิดเว็บผ่าน http://127.0.0.1:5510");
    let res;
    try {
      res = await fetch(base + "/api/" + action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
    } catch (cause) {
      const message = cause.name === "TimeoutError"
        ? "ระบบสมาชิกตอบกลับช้า กรุณารีเฟรชเพื่อตรวจสอบข้อมูล"
        : base
          ? "เชื่อมต่อระบบสมาชิกพอร์ต 5510 ไม่ได้ กรุณาเปิด Start-KasetMall.command แล้วรีเฟรชแท็บนี้"
          : "เชื่อมต่อระบบสมาชิกไม่ได้ กรุณาตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง";
      const error = new Error(message, { cause });
      error.code = "MEMBER_CONNECTION";
      throw error;
    }
    if (res.status === 409)
      throw Error(
        action === "register"
          ? "อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ"
          : "ข้อมูลเปลี่ยนในหน้าต่างอื่น โปรดเข้าสู่ระบบใหม่",
      );
    if (res.status === 401) {
      const error = Error(token ? "กรุณาเข้าสู่ระบบใหม่" : "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      error.status = 401;
      throw error;
    }
    if (res.status === 429) throw Error("กรุณารอ 1 นาทีแล้วลองอีกครั้ง");
    if (!res.ok) throw Error("ไม่สามารถดำเนินการได้ กรุณาตรวจสอบข้อมูล");
    return res.json();
  };

  app.connectBuyer = async function (account, state) {
    if (account.token || account.buyerToken) return;
    state.buyerKey ||= Array.from(app.bytes(32), n => n.toString(16).padStart(2, "0")).join("");
    const { token } = await app.accountRequest("local-buyer", { key: state.buyerKey });
    account.buyerToken = token;
  };

  app.persist = async function persist(account, payload, registration, sales, shopUpdate) {
    if (account.temporary) {
      if (sales) await app.accountRequest("local-sale", { sales }, account.buyerToken);
      return;
    }
    const iv = app.bytes(12);
    const cipher = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      account.key,
      app.encode.encode(payload),
    );
    const value = JSON.stringify({
      salt: app.pack(account.salt),
      iv: app.pack(iv),
      cipher: app.pack(cipher),
    });
    if (registration) {
      const { token, revision, shopId } = await app.accountRequest("register", {
        ...registration,
        payload: value,
      });
      Object.assign(account, { token, revision, shopId });
      return;
    }
    if (account.token) {
      await app.accountRequest(
        "save",
        { payload: value, revision: account.revision, sales, ...(shopUpdate ? { shopUpdate } : {}) },
        account.token,
      );
      account.revision++;
      return;
    }
    if (localStorage.getItem(account.id) !== account.previous)
      throw Error("ข้อมูลเปลี่ยนในแท็บอื่น โปรดเข้าสู่ระบบใหม่");
    if (sales) await app.accountRequest("local-sale", { sales }, account.buyerToken);
    localStorage.setItem(account.id, value);
    account.previous = value;
  };

  app.save = function save() {
    if (!app.member || app.member.temporary) return;
    const account = app.member,
      payload = JSON.stringify(app.s);
    app.writing = app.writing
      .then(() => app.persist(account, payload))
      .catch((e) =>
        app.toast(e.name === "QuotaExceededError" ? "พื้นที่ไม่พอสำหรับบันทึกข้อมูล" : e.message),
      );
  };

  app.access = async function access(f, d, action) {
    const submit = f.querySelector("[type=submit]"),
      alert = f.querySelector("[role=alert]");
    if (submit.disabled) return;
    submit.disabled = true;
    alert.textContent = "";
    try {
      const email = d.email.trim().toLowerCase(),
        seller = action === "seller-register",
        register = seller || action === "register";
      if (!crypto.subtle) throw Error("กรุณาเปิดผ่าน localhost หรือ HTTPS");
      if (register && (!d.name.trim() || d.secret !== d.repeat))
        throw Error(!d.name.trim() ? "กรุณากรอกชื่อ" : "รหัสผ่านไม่ตรงกัน");
      const id = app.prefix + email,
        previous = localStorage.getItem(id);
      if (register && previous) throw Error("อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ");
      const credentials = { email, password: d.secret };
      if (seller) {
        if (!d.shopName.trim() || !d.description.trim() || !d.address.trim())
          throw Error("กรุณากรอกข้อมูลร้านค้าให้ครบ");
        credentials.shop = { name: d.shopName.trim(), description: d.description.trim(), phone: d.phone.trim() };
      }
      let sellerProfile;
      if (seller) {
        if (!d.sellerAgreement || !["individual", "company"].includes(d.sellerType) || !d.legalName?.trim())
          throw Error("กรุณากรอกข้อมูลผู้ประกอบการและยอมรับนโยบาย");
        if (d.sellerType === "company" && !/^[0-9]{13}$/.test(d.businessNumber || ""))
          throw Error("กรุณากรอกเลขทะเบียนนิติบุคคล 13 หลัก");
        const documents = [];
        for (const name of ["identityDocument", "businessDocument", "bankDocument", "licenseDocument"]) {
          const file = f.elements[name]?.files[0];
          if (!file?.size) continue;
          if (file.size > 1000000 || !["application/pdf", "image/jpeg", "image/png"].includes(file.type))
            throw Error(file.name + " ต้องเป็น PDF, JPG หรือ PNG ไม่เกิน 1 MB");
          const content = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(Error("อ่านเอกสารไม่ได้ กรุณาเลือกไฟล์ใหม่"));
            reader.readAsDataURL(file);
          });
          documents.push({ type: name, name: file.name, mime: file.type, content });
        }
        sellerProfile = {
          type: d.sellerType, legalName: d.legalName.trim(), category: d.sellerCategory,
          businessNumber: d.businessNumber?.trim() || "", bankName: d.bankName?.trim() || "",
          bankHolder: d.bankHolder?.trim() || "", bankNumber: d.bankNumber?.trim() || "",
          documents, verification: "not_verified", consentAt: new Date().toISOString(),
        };
      }
      const remote = !register && !previous ? await app.accountRequest("login", credentials) : null;
      const record = JSON.parse(remote?.payload ?? previous),
        salt = register ? app.bytes(16) : app.unpack(record.salt);
      const key = await app.unlock(d.secret, salt);
      let state;
      if (register)
        state = {
          ...app.blank(),
          email,
          name: d.name.trim(),
          phone: d.phone,
          shopAddress: d.address,
          ...(sellerProfile ? { sellerProfile } : {}),
          user: true,
        };
      else {
        try {
          state = JSON.parse(
            new TextDecoder().decode(
              await crypto.subtle.decrypt(
                { name: "AES-GCM", iv: app.unpack(record.iv) },
                key,
                app.unpack(record.cipher),
              ),
            ),
          );
        } catch {
          throw Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        }
      }
      if (!f.isConnected) return;
      const account = { id, previous, salt, key };
      if (remote)
        Object.assign(account, {
          token: remote.token,
          revision: remote.revision,
          shopId: remote.shopId,
        });
      if (register) await app.persist(account, JSON.stringify(state), credentials);
      if (!f.isConnected) return;
      if (!account.token) {
        await app.connectBuyer(account, state);
        await app.persist(account, JSON.stringify(state));
      }
      if (account.token || account.buyerToken) {
        await app.refreshMarket();
        if (account.shopId) account.sales = (await app.accountRequest("sales", {}, account.token)).orders;
      }
      if (!f.isConnected) return;
      await app.rememberSession(account);
      app.enterAccount(account, state);
      if (account.shopId && (await app.refreshMarket())) app.render();
      if (!account.shopId && (await app.syncSales())) app.render();
      app.toast(register ? "สมัครสมาชิกสำเร็จ" : "เข้าสู่ระบบสำเร็จ");
    } catch (e) {
      alert.textContent = e.message;
    } finally {
      submit.disabled = false;
    }
  };

  app.signOut = async function signOut(remove) {
    const account = app.member;
    const token = account?.token || account?.buyerToken;
    if (token) {
      await app.writing;
      try {
        await app.accountRequest(remove ? "delete" : "logout", {}, token);
      } catch (err) {
        if (err.status !== 401) return app.toast(err.message);
      }
    }
    await app.clearSession();
    app.member = null;
    app.s = app.blank();
    app.back = "";
    app.pendingCart = app.directPurchase = null;
    app.chosen = -1;
    app.fee = 30;
    app.historyAI = [];
    app.dock.replaceChildren();
    app.toggleChat(false);
    app.replacePage("home", "");
    await app.writing;
    if (
      remove &&
      account &&
      !account.token &&
      localStorage.getItem(account.id) === account.previous
    )
      localStorage.removeItem(account.id);
  };

  app.enterAccount = function enterAccount(account, state) {
    app.member = account;
    app.s = state;
    if (account.shopId) {
      app.pendingCart = app.directPurchase = null;
      app.back = "";
      account.section = 0;
      return app.replacePage("seller");
    }
    if (app.back === "seller") app.back = "";
    if (app.pendingCart) {
      const { id, q, buy } = app.pendingCart;
      if (buy) app.directPurchase = { ...app.product(id), q };
      else {
        app.s.cart[id] = Math.min(app.product(id).stock, (app.s.cart[id] || 0) + q);
        app.s.skip = app.s.skip.filter((k) => k !== id);
      }
      app.pendingCart = null;
      app.save();
    }
    const next = app.back && app.back !== "profile" ? app.back : "home";
    app.back = "";
    app.replacePage(next);
  };

  app.commitProfile = async function commitProfile(fields) {
    const { localPass, localRepeat, ...details } = fields;
    const next = { ...app.s, ...details };
    if (app.s.temporary && (localPass || localRepeat)) {
      if (!details.email?.trim()) throw Error("กรุณากรอกอีเมลเพื่อบันทึกบัญชี");
      if (localPass !== localRepeat || localPass.length < 8)
        throw Error("ตรวจสอบรหัสผ่านทั้งสองช่องให้ตรงกันและมีอย่างน้อย 8 ตัวอักษร");
      next.email = details.email.trim().toLowerCase();
      const id = app.prefix + next.email;
      if (localStorage.getItem(id) !== null) throw Error("อีเมลนี้มีบัญชีแล้ว กรุณาใช้อีเมลอื่น");
      const salt = app.bytes(16),
        key = await app.unlock(localPass, salt);
      const account = { id, key, salt, previous: null };
      next.temporary = false;
      delete next.buyerKey;
      await app.persist(account, JSON.stringify(next), { email: next.email, password: localPass, buyerToken: app.member?.buyerToken });
      app.member = account;
    } else if (app.member) {
      const account = app.member;
      await app.writing;
      if (app.member !== account) return;
      await app.persist(account, JSON.stringify(next));
    }
    app.s = next;
    app.render();
    app.toast(app.s.temporary ? "อัปเดตโปรไฟล์ชั่วคราวแล้ว" : "บันทึกโปรไฟล์แล้ว");
  };
}

export function initializePendingCart() {
  app.pendingCart = undefined;
}

export function initializeMember() {
  app.member = undefined;
}

export function initializeWriting() {
  app.writing = Promise.resolve();
}

export function initializeEncode() {
  app.encode = new TextEncoder();
}

export function initializeUnpack() {
  app.unpack = (value) => Uint8Array.from(atob(value), (x) => x.charCodeAt(0));
}
