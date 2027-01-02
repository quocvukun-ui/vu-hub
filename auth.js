// Đăng nhập trên thiết bị: mỗi tài khoản một kho dữ liệu. Chỉ chặn người dùng thường, không phải bảo mật máy chủ.
(function () {
const acc = window.VU_ACCOUNTS;
if (!Array.isArray(acc) || !acc.length) return; // chưa có accounts.js thì app chạy như cũ
const ls = localStorage, CUR = 'zzacct:cur', NEXT = 'zzacct:next', GUEST = '_khach';
const mine = k => /^(vu|vuhub|dz)[-_]/i.test(k);
const keys = () => Array.from({ length: ls.length }, (_, i) => ls.key(i));
const move = (from, to) => { const v = ls.getItem(from); if (v === null) return; ls.removeItem(from); try { ls.setItem(to, v); } catch (e) { ls.setItem(from, v); throw e; } };
const stash = u => keys().filter(mine).forEach(k => move(k, 'zzacct:' + u + ':' + k));
const restore = u => { const p = 'zzacct:' + u + ':'; keys().filter(k => k.startsWith(p)).forEach(k => move(k, k.slice(p.length))); };
const known = u => u === GUEST || acc.some(a => a.name === u);

const top = window === window.parent;
if (top) { // chỉ trang chính được chuyển kho, trước khi mọi mã khác chạy
  try {
    let cur = ls.getItem(CUR), next = ls.getItem(NEXT);
    if (!cur) { stash(acc[0].name); cur = GUEST; ls.setItem(CUR, cur); } // dữ liệu đang có thuộc tài khoản đầu tiên
    if (next && next !== cur && known(next)) { stash(cur); restore(next); ls.setItem(CUR, next); }
    ls.removeItem(NEXT);
  } catch (e) { alert('Không đủ bộ nhớ trình duyệt để đổi tài khoản. Hãy sao lưu rồi xóa bớt ảnh.'); }
}
const user = ls.getItem(CUR) || GUEST, guest = user === GUEST;
if (user !== acc[0].name) { // ảnh bài tập và bản sao lưu tự động cũng tách riêng
  const open = indexedDB.open.bind(indexedDB);
  indexedDB.open = (n, ...r) => open(n + '@' + user, ...r);
}
if (!top) return;
addEventListener('storage', e => { if (e.key === CUR) location.reload(); });
const go = u => { ls.setItem(NEXT, u); location.reload(); };
const OK = ['overview', 'japanese'];
if (guest) document.documentElement.classList.add('vu-guest');
const css = document.createElement('style');
css.textContent = `
html.vu-guest .tab-panel:not(#tab-overview):not(#tab-japanese)>*{display:none!important}
html.vu-guest .tab-panel:not(#tab-overview):not(#tab-japanese):before{content:"Mục này cần đăng nhập.";display:block;text-align:center;padding:60px 16px}
.au-btn{position:fixed;z-index:900;left:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));padding:9px 16px;border-radius:99px;border:1px solid #d4b677;background:#0a101d;color:#f0dfae;font:inherit;cursor:pointer}
.au{border:1px solid #d4b67788;border-radius:16px;background:#0a101d;color:#eee6d2;padding:22px;width:min(300px,86vw)}
.au::backdrop{background:#000c}
.au h2{margin:0 0 14px;font-weight:300;letter-spacing:.2em;font-size:19px;text-align:center}
.au input,.au button{box-sizing:border-box;width:100%;margin-top:10px;padding:11px;border-radius:9px;border:1px solid #d4b67766;background:#121a2b;color:inherit;font:inherit;font-size:16px}
.au button{cursor:pointer}.au button[type=submit]{background:#d4b677;color:#05080f}
.au p{min-height:1.3em;margin:8px 0 0;font-size:13px;color:#ff8a8a;text-align:center}`;
document.head.append(css);
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function check(name, pass) {
  const a = acc.find(x => x.name.toLowerCase() === name.trim().toLowerCase());
  if (!a) return null;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
  const salt = Uint8Array.from(a.salt.match(/../g), h => parseInt(h, 16));
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 310000 }, key, 256);
  return hex(bits) === a.hash ? a.name : null;
}
document.addEventListener('DOMContentLoaded', () => {
  const d = document.createElement('dialog'); d.className = 'au';
  d.innerHTML = '<form><h2>Xác minh</h2><input name="u" placeholder="Tên tài khoản" autocomplete="username" required><input name="p" type="password" placeholder="Mật khẩu" autocomplete="current-password" required><p aria-live="polite"></p><button type="submit">Đăng nhập</button><button type="button">Đóng</button></form>';
  const btn = document.createElement('button'); btn.className = 'au-btn'; btn.type = 'button';
  btn.textContent = guest ? 'Đăng nhập' : 'Đăng xuất ' + user;
  document.body.append(btn, d);
  btn.onclick = () => guest ? d.showModal() : go(GUEST);
  d.querySelector('[type=button]').onclick = () => d.close();
  d.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, msg = f.querySelector('p');
    msg.textContent = 'Đang kiểm tra…';
    const ok = await check(f.u.value, f.p.value);
    if (ok) go(ok); else setTimeout(() => { msg.textContent = 'Sai tài khoản hoặc mật khẩu.'; }, 800);
  };
  if (guest) document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]');
    if (t && !OK.includes(t.dataset.tab)) { e.preventDefault(); e.stopImmediatePropagation(); d.showModal(); }
  }, true);
});
})();
