// Màn mở đầu VUX007: code chạy, đồng hồ, nút vân tay tượng trưng. Không phải khóa bảo mật.
(function () {
const css = document.createElement('style');
css.textContent = `
.in{position:fixed;inset:0;z-index:1000;background:#000}
.in canvas{position:absolute;inset:0;width:100%;height:100%}
.in:after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0005 2px 4px)}
.in-main{position:absolute;inset:0;width:100%;border:0;padding:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;cursor:pointer;color:#eef6f2;font-family:Montserrat,system-ui,sans-serif;background:radial-gradient(ellipse 75% 45% at center,#000 35%,#000c 60%,#0000 100%)}
.in-nm{font-weight:200;font-size:clamp(28px,7vw,60px);letter-spacing:.38em;padding-left:.38em}
.in-rule{width:min(320px,60vw);height:1px;background:linear-gradient(90deg,#0000,#8fd9b4,#0000)}
.in-tm{font-weight:300;font-size:clamp(40px,11vw,92px);line-height:1;font-variant-numeric:tabular-nums}
.in-dt{font-size:13px;color:#8fb8a4;letter-spacing:.12em}
.in-fp{position:relative;width:84px;height:84px;border-radius:50%;border:1px solid #8fd9b4aa;display:grid;place-items:center;overflow:hidden}
.in-fp svg{width:52px;height:52px;fill:none;stroke:#8fd9b4;stroke-width:1.8;stroke-linecap:round}
.in.scan .in-fp:after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:#d8ffe8;box-shadow:0 0 14px #8fd9b4;animation:in-sw 1.4s linear}
@keyframes in-sw{50%{top:100%}100%{top:0}}
.in-msg{font-weight:300;font-size:clamp(15px,4.5vw,24px);letter-spacing:.14em;min-height:1.6em}
.in-skip{position:absolute;z-index:1;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:#000;color:#8fb8a4;border:1px solid #8fd9b455;border-radius:8px;padding:6px 12px}`;
document.head.append(css);
const box = document.createElement('div');
box.className = 'in';
box.innerHTML = "<canvas aria-hidden=\"true\"></canvas><button type=\"button\" class=\"in-main\" aria-label=\"Chạm để quét vân tay\"><span class=\"in-nm\">VUX007</span><span class=\"in-rule\"></span><span class=\"in-tm\"></span><span class=\"in-dt\"></span><span class=\"in-fp\"><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M10 14Q17 5 28 7q8 2 11 8M8 30q-3-18 16-18 17 1 16 18v5M14 38q-2-7-1-13 2-8 11-8t11 10q0 7 2 11M19 42q-1-8-1-15 1-5 6-5t6 6q0 9 3 13M24 28q0 9 2 16\"/></svg></span><span class=\"in-msg\" aria-live=\"polite\">Touch to identify</span></button><button type=\"button\" class=\"in-skip\">Bỏ qua</button>";
document.body.append(box);
const $ = s => box.querySelector(s), cv = $('canvas'), g = cv.getContext('2d');
const CODE=['#include <stdio.h>','for (int i = 0; i < MAX; i++) {','  buffer[i] ^= key[i % 16];','}','const socket = await connect(node);','if (!auth.verify(token)) return;','def decrypt(payload, key):','    return bytes(a ^ b for a, b in zip(payload, key))','SELECT id, hash FROM sessions;','> handshake ........ OK','> bypass layer 3 ... OK','import { scan } from "./core.js";','while (signal.active) { trace(); }','sudo ./run --silent --port 8080','0x7FFE 4A 9C 01 FF 3B D2 88 10'];
let cols = [], W, H;
const line = () => CODE[Math.random() * CODE.length | 0];
function size() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  const n = Math.max(1, Math.floor(W / 340)), rows = Math.ceil(H / 17) + 1;
  cols = Array.from({ length: n }, () => ({ rows: Array.from({ length: rows }, line), typing: '', target: line() }));
}
function draw() {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.font = '13px ui-monospace,Consolas,monospace';
  cols.forEach((c, x) => {
    c.typing = c.target.slice(0, c.typing.length + 3);
    if (c.typing === c.target) { c.rows.shift(); c.rows.push(c.target); c.target = line(); c.typing = ''; }
    const px = 10 + x * W / cols.length;
    g.save(); g.beginPath(); g.rect(px, 0, W / cols.length - 14, H); g.clip();
    c.rows.forEach((t, i) => { g.fillStyle = `rgba(45,220,120,${.25 + .6 * i / c.rows.length})`; g.fillText(t, px, i * 17); });
    g.fillStyle = '#d8ffe8'; g.fillText(c.typing + '█', px, H - 6);
    g.restore();
  });
}
const resize = () => { size(); draw(); };
addEventListener('resize', resize); resize();
const VN = { timeZone: 'Asia/Ho_Chi_Minh' };
function clock() {
  const d = new Date();
  $('.in-tm').textContent = d.toLocaleTimeString('en-GB', VN);
  $('.in-dt').textContent = d.toLocaleDateString('vi-VN', { ...VN, weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
}
clock();
const timers = [setInterval(clock, 1000)];
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timers.push(setInterval(() => { if (!document.hidden) draw(); }, 40));
function enter() { timers.forEach(clearInterval); removeEventListener('resize', resize); box.remove(); }
$('.in-skip').onclick = enter;
let busy = false;
$('.in-main').onclick = () => {
  if (busy) return; busy = true;
  box.classList.add('scan'); $('.in-msg').textContent = 'Scanning…';
  if (window.speechSynthesis) { const s = new SpeechSynthesisUtterance(' '); s.volume = 0; speechSynthesis.speak(s); }
  setTimeout(() => {
    $('.in-msg').textContent = 'Welcome back, Sir.';
    if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance('Welcome back, Sir.'); u.lang = 'en-GB'; u.rate = .9; speechSynthesis.speak(u); }
    setTimeout(enter, 1800);
  }, 1400);
};
})();
