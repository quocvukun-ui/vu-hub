// Khóa mục Cá nhân: quét ngón tay (hiệu ứng) + mã số. Chỉ chặn người xem lướt, không phải bảo mật thật.
(function () {
const tab = document.getElementById('tab-personal');
if (!tab) return;
const HASH = '06762362724c5f3a34f471fe4cb90585d51c198cbaacb654d49b35bb66e92dc4';
const css = document.createElement('style');
css.textContent = `#tab-personal.lk-on>:not(.lk){display:none!important}
.lk{display:none;position:relative;max-width:330px;margin:16px auto;padding:26px 0;background:linear-gradient(#d4b677 0 0) 0 0/26px 1px,linear-gradient(#d4b677 0 0) 0 0/1px 26px,linear-gradient(#d4b677 0 0) 100% 0/26px 1px,linear-gradient(#d4b677 0 0) 100% 0/1px 26px,linear-gradient(#d4b677 0 0) 0 100%/26px 1px,linear-gradient(#d4b677 0 0) 0 100%/1px 26px,linear-gradient(#d4b677 0 0) 100% 100%/26px 1px,linear-gradient(#d4b677 0 0) 100% 100%/1px 26px;background-repeat:no-repeat;text-align:center;font-family:Montserrat,system-ui,sans-serif;color:#eee6d2}.lk-on>.lk{display:block}
.lk [hidden]{display:none}
.lk h2{font:300 22px Montserrat,system-ui,sans-serif;letter-spacing:.24em;margin:0 0 6px;color:#e8d29c}
.lk-msg{font-size:13px;color:#a9b0bf;min-height:1.5em;margin:0 0 18px}
.lk button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}
.lk button:focus-visible{outline:2px solid #e8d29c;outline-offset:3px}
.lk-scan{position:relative;width:230px;height:230px;padding:0;border:0;border-radius:50%;background:radial-gradient(circle,#121a2b 55%,#05080f 72%);box-shadow:0 0 0 1px #d4b67766,0 18px 50px #000c}
.lk-scan svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#d4b677;stroke-linecap:round}
.lk-ring,.lk-in{transform-origin:center;transition:transform .8s cubic-bezier(.6,0,.2,1)}
.go .lk-in{transform:rotate(-150deg)}
.lk-scan:before{content:"";position:absolute;inset:-12px;border-radius:50%;background:conic-gradient(#5c4722,#f6e3ae,#8a6c34,#3d2f16,#d9b974,#fff0c4,#7a5f2c,#5c4722);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 9px),#000 calc(100% - 8px));mask:radial-gradient(closest-side,#0000 calc(100% - 9px),#000 calc(100% - 8px))}
.lk-arc{stroke:#fff0c4;stroke-width:3;stroke-dasharray:415;stroke-dashoffset:415;transform:rotate(-90deg);transform-origin:center}
.go .lk-arc{stroke-dashoffset:0;transition:stroke-dashoffset .8s linear}
.lk.open h2,.lk.open .lk-msg{color:#8fe3b5}.open .lk-dots i{background:#8fe3b5;border-color:#8fe3b5;box-shadow:0 0 12px #8fe3b5}
.lk.open .lk-pad{opacity:0;transform:scale(.85);transition:.45s}
.lk-print{stroke-width:2.4;transition:stroke .3s}
.lk-beam{position:absolute;left:62px;right:62px;top:64px;height:2px;background:#ff4b4b;box-shadow:0 0 12px 2px #ff4b4b;opacity:0}
.go .lk-ring{transform:rotate(210deg)}.go .lk-print{stroke:#fff3cf}
.go .lk-beam{animation:lk-beam .8s ease-in-out}
@keyframes lk-beam{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:1;transform:translateY(100px)}}
.lk-dots{display:flex;justify-content:center;gap:14px;margin-bottom:20px}
.lk-dots i{width:11px;height:11px;border:1px solid #d4b677;transform:rotate(45deg)}.lk-dots i.f{background:#e8d29c;box-shadow:0 0 10px #d4b677}
.lk-pad{display:grid;grid-template-columns:repeat(3,68px);justify-content:center;gap:14px}
.lk-pad button{height:68px;border-radius:50%;border:1px solid #d4b67755;background:#0a101d;font-size:22px;font-weight:300}
.lk-pad button:active{background:#d4b677;color:#05080f}
.bad .lk-dots{animation:lk-bad .35s}.bad .lk-dots i{border-color:#ff4b4b}
@keyframes lk-bad{25%{transform:translateX(-9px)}75%{transform:translateX(9px)}}
@media(prefers-reduced-motion:reduce){.lk *{animation:none!important;transition:none!important}}`;
document.head.append(css);
const box = document.createElement('div');
box.className = 'lk';
const ticks = Array.from({ length: 60 }, (_, i) => `<path d="M100 8v${i % 5 ? 6 : 13}" transform="rotate(${i * 6} 100 100)" stroke-width="${i % 5 ? 1 : 2}"/>`).join('');
box.innerHTML = `<h2>Hồ sơ tối mật</h2><p class="lk-msg" aria-live="polite"></p><button type="button" class="lk-scan" aria-label="Quét vân tay"><svg viewBox="0 0 200 200" aria-hidden="true"><g class="lk-ring">${ticks}</g><circle class="lk-in" cx="100" cy="100" r="74" stroke-dasharray="46 14 8 14" stroke-opacity=".7"/><circle cx="100" cy="100" r="66" stroke-opacity=".35"/><circle class="lk-arc" cx="100" cy="100" r="66"/><g class="lk-print" transform="translate(52 52) scale(2)" vector-effect="non-scaling-stroke"><path stroke-width="1.2" d="M10 14Q17 5 28 7q8 2 11 8M8 30q-3-18 16-18 17 1 16 18v5M14 38q-2-7-1-13 2-8 11-8t11 10q0 7 2 11M19 42q-1-8-1-15 1-5 6-5t6 6q0 9 3 13M24 28q0 9 2 16"/></g></svg><span class="lk-beam"></span></button><div class="lk-code" hidden><div class="lk-dots"></div><div class="lk-pad"></div></div>`;
tab.prepend(box);
const $ = s => box.querySelector(s), scan = $('.lk-scan'), code = $('.lk-code'), msg = $('.lk-msg');
let pin = '', fails = 0, until = 0, timer;
const dots = () => $('.lk-dots').innerHTML = Array.from({ length: 6 }, (_, i) => `<i class="${i < pin.length ? 'f' : ''}"></i>`).join('');
function lock() {
  clearTimeout(timer); pin = ''; dots(); box.classList.remove('open');
  tab.classList.add('lk-on'); scan.hidden = false; code.hidden = true; scan.classList.remove('go');
  msg.textContent = 'Đặt ngón tay để xác minh danh tính';
}
scan.onclick = () => {
  scan.classList.add('go'); msg.textContent = 'Đang đối chiếu vân tay…';
  timer = setTimeout(() => { scan.hidden = true; code.hidden = false; msg.textContent = 'Nhập mật mã 6 số'; }, 850);
};
async function press(k) {
  if (box.classList.contains('open')) return;
  if (Date.now() < until) { msg.textContent = 'Sai nhiều lần, đợi 30 giây.'; return; }
  if (k === '⌫') pin = pin.slice(0, -1);
  else if (k === 'C') pin = '';
  else if (pin.length < 6) pin += k;
  dots();
  if (pin.length < 6) return;
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin));
  const ok = [...new Uint8Array(raw)].map(b => b.toString(16).padStart(2, '0')).join('') === HASH;
  pin = ''; dots();
  if (ok) { fails = 0; box.classList.add('open'); msg.textContent = 'Xác minh thành công. Chào Vũ.'; timer = setTimeout(() => tab.classList.remove('lk-on'), 700); return; }
  msg.textContent = 'Sai mật mã, thử lại.'; box.classList.add('bad'); setTimeout(() => box.classList.remove('bad'), 400);
  if (++fails >= 5) { fails = 0; until = Date.now() + 30000; msg.textContent = 'Sai 5 lần, đợi 30 giây.'; }
}
['1','2','3','4','5','6','7','8','9','C','0','⌫'].forEach(k => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.onclick = () => press(k); $('.lk-pad').append(b);
});
document.addEventListener('keydown', e => {
  if (code.hidden || !tab.classList.contains('lk-on') || !tab.getClientRects().length) return;
  if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫');
});
lock();
// Rời mục Cá nhân hoặc chuyển app thì khóa lại
let was = false;
setInterval(() => { const on = tab.getClientRects().length > 0; if (was && !on) lock(); was = on; }, 300);
document.addEventListener('visibilitychange', () => { if (document.hidden) lock(); });
})();
