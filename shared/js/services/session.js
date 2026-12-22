import { app } from '../context.js';

const referenceKey = 'kasetmall.session';
function storage(operation, key, value) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('kasetmall-sessions', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('sessions');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const transaction = db.transaction('sessions', operation === 'get' ? 'readonly' : 'readwrite');
      const store = transaction.objectStore('sessions');
      const request = operation === 'get' ? store.get(key) : operation === 'put' ? store.put(value, key) : store.delete(key);
      transaction.oncomplete = () => { db.close(); resolve(request.result); };
      transaction.onerror = () => { db.close(); reject(transaction.error); };
      transaction.onabort = () => { db.close(); reject(transaction.error); };
    };
  });
}
export function installSession() {
  app.rememberSession = async (account) => {
    if (!account.token || !account.key) return;
    const reference = sessionStorage.getItem(referenceKey) || crypto.randomUUID();
    await storage('put', reference, { id: account.id, token: account.token, key: account.key, salt: account.salt });
    sessionStorage.setItem(referenceKey, reference);
  };
  app.clearSession = async () => {
    const reference = sessionStorage.getItem(referenceKey);
    sessionStorage.removeItem(referenceKey);
    sessionStorage.removeItem("kasetmall.seller.section");
    if (reference) await storage('delete', reference);
  };
  app.restoreSession = async () => {
    const reference = sessionStorage.getItem(referenceKey);
    if (!reference) return;
    const saved = await storage('get', reference);
    if (!saved) { sessionStorage.removeItem(referenceKey); return; }
    let remote;
    try {
      remote = await app.accountRequest('session', {}, saved.token);
    } catch (error) {
      if (error.status === 401) { await app.clearSession(); app.toast('เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่'); return; }
      // Retain the session reference so a connection failure can be retried by refreshing.
      throw error;
    }
    const payload = JSON.parse(remote.payload);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: app.unpack(payload.iv) }, saved.key, app.unpack(payload.cipher));
    const state = JSON.parse(new TextDecoder().decode(plain));
    app.member = { ...saved, revision: remote.revision, shopId: remote.shopId, section: Math.min(3, Math.max(0, Number(sessionStorage.getItem("kasetmall.seller.section")) || 0)) };
    app.s = { ...app.blank(), ...state, user: true };
    if (remote.shopId) app.member.sales = (await app.accountRequest('sales', {}, saved.token)).orders;
    else await app.syncSales();
  };
}
