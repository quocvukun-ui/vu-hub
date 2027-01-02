// Khóa mục Cá nhân: quét ngón tay (hiệu ứng) + mã số. Chỉ chặn người xem lướt, không phải bảo mật thật.
(function () {
const tab = document.getElementById('tab-personal');
if (!tab) return;
const HASH = '06762362724c5f3a34f471fe4cb90585d51c198cbaacb654d49b35bb66e92dc4';
const css = document.createElement('style');
css.textContent = `#tab-personal.lk-on>:not(.lk){display:none!important}
.lk{display:none;text-align:center;max-width:300px;margin:24px auto}.lk-on>.lk{display:block}
.lk [hidden]{display:none}
.lk button{font:inherit;color:#f0dfae;background:#151d30;border:1px solid #d4b67788;cursor:pointer}
.lk-scan{width:140px;height:140px;border-radius:50%;font-size:64px!important;position:relative;overflow:hidden;touch-action:manipulation}
.lk-scan.go:after{content:"";position:absolute;left:0;right:0;height:3px;top:0;background:#6fd6e8;box-shadow:0 0 14px #6fd6e8;animation:lk-scan 1.2s linear}
@keyframes lk-scan{50%{top:100%}100%{top:0}}
.lk-dots{font-size:28px;letter-spacing:8px;color:#d4b677;margin:10px 0}
.lk-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.lk-pad button{padding:14px;border-radius:12px;font-size:20px}`;
document.head.append(css);
const box = document.createElement('div');
box.className = 'lk';
box.innerHTML = '<h2 class="card-title">Hồ sơ tối mật</h2><p class="lk-msg" aria-live="polite"></p><button type="button" class="lk-scan" aria-label="Quét ngón tay">☝</button><div class="lk-code" hidden><div class="lk-dots"></div><div class="lk-pad"></div></div>';
tab.prepend(box);
const $ = s => box.querySelector(s), scan = $('.lk-scan'), code = $('.lk-code'), msg = $('.lk-msg');
let pin = '', fails = 0, until = 0, timer;
const dots = () => $('.lk-dots').textContent = '●'.repeat(pin.length) + '○'.repeat(6 - pin.length);
function lock() {
  clearTimeout(timer); pin = ''; dots();
  tab.classList.add('lk-on'); scan.hidden = false; code.hidden = true; scan.classList.remove('go');
  msg.textContent = 'Chạm để quét ngón tay';
}
scan.onclick = () => {
  scan.classList.add('go'); msg.textContent = 'Đang quét…';
  timer = setTimeout(() => { scan.hidden = true; code.hidden = false; msg.textContent = 'Nhập mã 6 số'; }, 1200);
};
async function press(k) {
  if (Date.now() < until) { msg.textContent = 'Sai nhiều lần, đợi 30 giây.'; return; }
  if (k === '⌫') pin = pin.slice(0, -1);
  else if (k === 'C') pin = '';
  else if (pin.length < 6) pin += k;
  dots();
  if (pin.length < 6) return;
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin));
  const ok = [...new Uint8Array(raw)].map(b => b.toString(16).padStart(2, '0')).join('') === HASH;
  pin = ''; dots();
  if (ok) { fails = 0; tab.classList.remove('lk-on'); return; }
  msg.textContent = 'Sai mã, thử lại.';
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
