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
.au-dog{display:flex;align-items:center;gap:8px;margin-bottom:12px}.au-dog svg{flex:none;width:92px;animation:au-bob 2s ease-in-out infinite}
.au-dog span{flex:1;background:#d4b677;color:#10151f;border-radius:12px;padding:8px 10px;font-size:13px;line-height:1.4;min-height:3.9em}
@keyframes au-bob{50%{transform:translateY(-4px)}}@media(prefers-reduced-motion:reduce){.au-dog svg{animation:none}}
.au[open]{animation:au-pop .45s cubic-bezier(.2,1.4,.4,1);box-shadow:0 0 28px #d4b67744}
@keyframes au-pop{from{opacity:0;transform:translateY(30px) scale(.85)}}
.au .tail{transform-origin:52px 92px;animation:au-tail .6s ease-in-out infinite alternate}@keyframes au-tail{to{transform:rotate(28deg)}}
.au .wave{transform-origin:58px 61px;animation:au-wave 3.5s ease-in-out infinite}@keyframes au-wave{10%,30%{transform:rotate(-125deg)}20%,40%{transform:rotate(-90deg)}55%,100%{transform:none}}
.au .blink{transform-origin:40px 34px;animation:au-blink 4s infinite}@keyframes au-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
.au .hide{opacity:0;transition:.25s}.au.shy .hide{opacity:1}.au.shy .blink,.au.shy .wave,.au.shy .arm-l{opacity:0}
.au span.pop{animation:au-say .35s}@keyframes au-say{from{transform:scale(.8);opacity:0}}
.au input{transition:.25s}.au input:focus{outline:0;border-color:#f0dfae;box-shadow:0 0 14px #d4b67799;transform:scale(1.03)}
.au button[type=submit]{position:relative;overflow:hidden}.au button[type=submit]:after{content:"";position:absolute;top:0;bottom:0;width:40px;left:-60px;background:#fff8;transform:skewX(-20deg);animation:au-shine 2.6s infinite}@keyframes au-shine{40%,100%{left:120%}}
.au.bad form{animation:au-no .4s}@keyframes au-no{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
.au a{display:block;text-align:center;margin-top:12px;padding:10px;border-radius:9px;background:#1877f2;color:#fff;text-decoration:none;font-size:14px}
@media(prefers-reduced-motion:reduce){.au,.au *{animation:none!important}}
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
  const FB = ''; // dán link Facebook vào đây
  const DOG = '<svg viewBox="-4 6 88 128" aria-hidden="true"><path class="tail" d="M52 92q18 2 18-16" fill="none" stroke="#c98a45" stroke-width="7" stroke-linecap="round"/><path d="M28 95h11l-1 30h-9zM41 95h11l-1 30h-9z" fill="#3a4152"/><ellipse cx="32" cy="127" rx="9" ry="5" fill="#15171d"/><ellipse cx="48" cy="127" rx="9" ry="5" fill="#15171d"/><g class="arm-l"><path d="M24 63L13 84" stroke="#e8edf5" stroke-width="9" stroke-linecap="round"/><circle cx="12" cy="88" r="5.5" fill="#c98a45"/></g><g class="wave"><path d="M56 63l11 21" stroke="#e8edf5" stroke-width="9" stroke-linecap="round"/><circle cx="68" cy="88" r="5.5" fill="#c98a45"/></g><path d="M25 59q15-6 30 0l-2 38H27z" fill="#e8edf5"/><path d="M33 59l7 7 7-7z" fill="#fff" stroke="#9aa4b5"/><path d="M37 65h6l3 18-6 7-6-7z" fill="#d9485f"/><path d="M27 91h26v6H27z" fill="#15171d"/><path d="M46 70h7v8h-7z" fill="#d4b677"/><circle cx="40" cy="38" r="26" fill="#d99a52"/><ellipse cx="13" cy="36" rx="9" ry="18" transform="rotate(24 13 36)" fill="#7a4a25"/><ellipse cx="67" cy="36" rx="9" ry="18" transform="rotate(-24 67 36)" fill="#7a4a25"/><path d="M35 13q5-9 10 0-5-3-10 0z" fill="#7a4a25"/><ellipse cx="40" cy="51" rx="14" ry="11" fill="#fbe8c8"/><ellipse cx="40" cy="45" rx="4.500" ry="3" fill="#222"/><path d="M36 55q4 9 8 0z" fill="#ff7b8e"/><path d="M33 52q3.500 5 7-1 3.500 6 7 1" fill="none" stroke="#222" stroke-width="1.600" stroke-linecap="round"/><ellipse cx="22" cy="46" rx="5" ry="3" fill="#ff8fa0" opacity=".7"/><ellipse cx="58" cy="46" rx="5" ry="3" fill="#ff8fa0" opacity=".7"/><g class="blink"><circle cx="30" cy="34" r="4.500" fill="#1b1410"/><circle cx="50" cy="34" r="4.500" fill="#1b1410"/><circle cx="31.500" cy="32.500" r="1.600" fill="#fff"/><circle cx="51.500" cy="32.500" r="1.600" fill="#fff"/></g><g fill="none" stroke="#15171d" stroke-width="1.600"><circle cx="30" cy="34" r="8.500"/><circle cx="50" cy="34" r="8.500"/><path d="M38.500 33q1.500-2 3 0"/></g><g class="hide"><circle cx="29" cy="35" r="10" fill="#c98a45" stroke="#7a4a25"/><circle cx="51" cy="35" r="10" fill="#c98a45" stroke="#7a4a25"/></g></svg>';
  const SAY = ['Gâu! Khu vực này chỉ dành cho người có tài khoản.', 'Muốn dùng tài khoản? Liên hệ sếp Quốc Vũ nhé!', 'Chưa có tài khoản thì cứ học tiếng Nhật trước đi, gâu.', 'Đừng đoán mật khẩu, em đang nhìn đó nha.', 'Sếp Quốc Vũ gật đầu thì em mới mở cửa.'];
  d.innerHTML = '<div class="au-dog">' + DOG + '<span aria-live="polite"></span></div><form><h2>Xác minh</h2><input name="u" placeholder="Tên tài khoản" autocomplete="username" required><input name="p" type="password" placeholder="Mật khẩu" autocomplete="current-password" required><p aria-live="polite"></p><button type="submit">Đăng nhập</button><button type="button">Đóng</button></form>';
  const btn = document.createElement('button'); btn.className = 'au-btn'; btn.type = 'button';
  btn.textContent = guest ? 'Đăng nhập' : 'Đăng xuất ' + user;
  document.body.append(btn, d);
  const bubble = d.querySelector('.au-dog span');
  const link = Object.assign(document.createElement('a'), { href: FB || '#', target: '_blank', rel: 'noopener', textContent: 'Liên hệ sếp Quốc Vũ qua Facebook' });
  if (FB) d.querySelector('form').append(link);
  const pw = d.querySelector('[type=password]');
  pw.addEventListener('focus', () => d.classList.add('shy'));
  pw.addEventListener('blur', () => d.classList.remove('shy'));
  new MutationObserver(() => { bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop'); }).observe(bubble, { childList: true });
  const wrong = () => { d.classList.remove('bad'); void d.offsetWidth; d.classList.add('bad'); bubble.textContent = 'Gâu! Sai rồi nha. Quên thì hỏi sếp Quốc Vũ.'; };
  let n = 1, talk;
  const open = () => { bubble.textContent = SAY[n = 1]; d.showModal(); clearInterval(talk); talk = setInterval(() => { bubble.textContent = SAY[n = (n + 1) % SAY.length]; }, 3500); };
  d.addEventListener('close', () => clearInterval(talk));
  btn.onclick = () => guest ? open() : go(GUEST);
  d.querySelector('[type=button]').onclick = () => d.close();
  d.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, msg = f.querySelector('p');
    msg.textContent = 'Đang kiểm tra…';
    const ok = await check(f.u.value, f.p.value);
    if (ok) go(ok); else setTimeout(() => { msg.textContent = 'Sai tài khoản hoặc mật khẩu.'; wrong(); }, 800);
  };
  if (guest) document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab]');
    if (t && !OK.includes(t.dataset.tab)) { e.preventDefault(); e.stopImmediatePropagation(); open(); }
  }, true);
});
})();
