// Tổng hành dinh: lớp giao diện điệp viên. Không đọc hay sửa dữ liệu học, tập, tài chính.
(function () {
const home = document.getElementById('tab-overview');
if (!home) return;
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const make = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };
const css = document.createElement('style');
css.textContent = `
body.hq-on{isolation:isolate}
body.hq-on:before{content:"";position:fixed;inset:-40px;z-index:-1;pointer-events:none;background:linear-gradient(#6fd6e812 1px,#0000 1px) 0 0/40px 40px,linear-gradient(90deg,#6fd6e812 1px,#0000 1px) 0 0/40px 40px;animation:hq-drift 6s linear infinite}
@keyframes hq-drift{to{transform:translate(40px,40px)}}
.hq-card{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.hq-card b{font-size:30px;color:#d4b677}
.hq-radar{width:96px;height:96px;flex:none;border-radius:50%;border:1px solid #6fd6e8;position:relative;overflow:hidden;background:repeating-radial-gradient(circle,#0000 0 15px,#6fd6e844 15px 16px)}
.hq-on .hq-radar:before{content:"";position:absolute;inset:0;background:conic-gradient(#0000 270deg,#6fd6e899);animation:hq-turn 3s linear infinite}
@keyframes hq-turn{to{transform:rotate(360deg)}}
.hq-line{position:fixed;left:0;right:0;top:0;height:3px;z-index:90;pointer-events:none;background:#6fd6e8;box-shadow:0 0 18px #6fd6e8;animation:hq-sweep .7s linear forwards}
@keyframes hq-sweep{to{top:100%;opacity:.2}}
.hq-lock{position:fixed;z-index:91;width:54px;height:54px;margin:-27px;border-radius:50%;border:2px solid #ff5d6e;pointer-events:none;animation:hq-aim .6s forwards}
@keyframes hq-aim{from{transform:scale(1.8)}to{transform:scale(.4);opacity:0}}
.hq-stamp{position:fixed;left:50%;top:40%;z-index:92;pointer-events:none;white-space:nowrap;transform:translate(-50%,-50%) rotate(-10deg);border:5px double #ff5d6e;color:#ff5d6e;background:#08121fee;padding:8px 16px;font:700 22px Georgia,serif}
.hq-gate{position:fixed;inset:0;z-index:100;background:#08121f;color:#ece5d3;display:grid;place-content:center;justify-items:center;gap:16px;text-align:center;padding:16px}
.hq-gate button{font:inherit;color:#e0c27e;background:#152338;border:1px solid #e0c27e88;border-radius:10px;padding:8px 16px;cursor:pointer}
.hq-gate .hq-scan{width:130px;height:130px;border-radius:50%;font-size:54px}
@media(prefers-reduced-motion:reduce){body.hq-on:before,.hq-on .hq-radar:before{animation:none}}`;
document.head.append(css);

let fx = get('hq-fx') !== 'off', sound = false, ac;
const live = () => fx && !calm;
function flash(node, ms) { document.body.append(node); setTimeout(() => node.remove(), ms); }
function beep() {
  if (!sound) return;
  try {
    ac = ac || new AudioContext();
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = 660; g.gain.setValueAtTime(.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .12);
    o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .13);
  } catch (e) {}
}

const days = Math.max(0, Math.ceil((new Date(2028, 0, 1) - Date.now()) / 864e5));
const card = make('div', 'card hq-card mt-14', `<div class="hq-radar" aria-hidden="true"></div><div><div>Mục tiêu: Nhật Bản</div><b>${days}</b> ngày đến 01/01/2028<div><button type="button" class="btn sm"></button> <button type="button" class="btn sm"></button></div></div>`);
const hero = home.querySelector('.vh-hero');
if (hero) hero.after(card); else home.prepend(card);
const [fxBtn, sndBtn] = card.querySelectorAll('button');
function paint() {
  document.body.classList.toggle('hq-on', fx);
  fxBtn.textContent = 'Hiệu ứng: ' + (fx ? 'bật' : 'tắt');
  sndBtn.textContent = 'Âm thanh: ' + (sound ? 'bật' : 'tắt');
}
fxBtn.onclick = () => { fx = !fx; set('hq-fx', fx ? 'on' : 'off'); paint(); };
sndBtn.onclick = () => { sound = !sound; paint(); beep(); };
paint();

addEventListener('pointerdown', e => {
  if (!e.target.closest || !e.target.closest('button,input,label,a')) return;
  beep();
  if (!live()) return;
  const d = make('div', 'hq-lock'); d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; flash(d, 600);
});
document.querySelectorAll('.tab-panel').forEach(p => {
  let was = p.classList.contains('active');
  new MutationObserver(() => {
    const on = p.classList.contains('active');
    if (on && !was && live()) flash(make('div', 'hq-line'), 700);
    was = on;
  }).observe(p, { attributes: true, attributeFilter: ['class'] });
});
// Đóng dấu khi tick xong hết việc trong thẻ "Hôm nay"
home.addEventListener('change', e => {
  const today = e.target.closest('.td');
  if (!today || e.target.type !== 'checkbox' || !e.target.checked) return;
  setTimeout(() => {
    const all = [...today.querySelectorAll('input[type=checkbox]')];
    if (all.length && all.every(x => x.checked)) flash(make('div', 'hq-stamp', '任務完了 · HOÀN THÀNH'), 2000);
  }, 100);
});

const today = new Date().toDateString();
if (get('hq-gate') !== today) {
  const gate = make('div', 'hq-gate', '<h2>Tổng hành dinh Quốc Vũ</h2><button type="button" class="hq-scan" aria-label="Quét để mở">☝</button><div>Chạm để xác minh</div><button type="button">Bỏ qua</button>');
  const enter = () => { set('hq-gate', today); gate.remove(); };
  const [scan, skip] = gate.querySelectorAll('button');
  scan.onclick = () => { gate.querySelector('div').textContent = 'Đang xác minh…'; setTimeout(enter, 900); };
  skip.onclick = enter;
  document.body.append(gate);
}
})();
