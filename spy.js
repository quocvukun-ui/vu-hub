// Hiệu ứng điệp viên, bảng chữ cái và nút loa cho phần tiếng Nhật
(function () {
  const tab = document.getElementById('tab-japanese');
  if (!tab) return;
  const css = document.createElement('style');
  css.textContent = `
.sp-fx{position:fixed;inset:0;pointer-events:none;z-index:60;display:grid;place-items:center}.sp-fx>*{grid-area:1/1}
.sp-stamp{border:5px double #ffd978;color:#ffd978;font:900 26px Georgia,serif;text-align:center;padding:14px 18px;border-radius:12px;background:#070c16ee;animation:sp-st 1.2s forwards}
@keyframes sp-st{0%{transform:scale(3) rotate(-9deg);opacity:0}18%,80%{transform:scale(1) rotate(-9deg);opacity:1}100%{transform:rotate(-9deg);opacity:0}}
.sp-sweep{width:100%;height:100%;background:linear-gradient(110deg,transparent 40%,#ffe9a955 50%,transparent 60%);animation:sp-sw .9s forwards}@keyframes sp-sw{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
.sp-red{width:100%;height:100%;box-shadow:inset 0 0 90px 24px #e0202e;animation:sp-rd .6s forwards}@keyframes sp-rd{to{opacity:0}}
.sp-dot{width:7px;height:7px;background:#ffe7a3;animation:sp-sp .9s ease-out forwards}@keyframes sp-sp{from{transform:rotate(45deg)}to{transform:translate(var(--x),var(--y)) rotate(45deg);opacity:0}}
.sp-scan{align-self:start;width:100%;height:4px;background:linear-gradient(90deg,transparent,#5fe0ff,transparent);box-shadow:0 0 18px #5fe0ff;animation:sp-sc 1s forwards}@keyframes sp-sc{to{transform:translateY(100vh)}}
.sp-file{pointer-events:auto;background:#d9bd85;color:#2a1c08;border-radius:10px;padding:22px 34px;text-align:center;box-shadow:0 20px 60px #000;animation:sp-op .7s}@keyframes sp-op{from{transform:perspective(700px) rotateX(-85deg);opacity:0}}
.sp-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}.sp-grid button{padding:8px 0;font-size:22px;min-height:52px}.sp-grid small{display:block;font-size:10px;opacity:.65}`;
  document.head.append(css);
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const layer = el('div', 'sp-fx'); document.body.append(layer);
  const show = (node, ms) => { layer.append(node); if (ms) setTimeout(() => node.remove(), ms); };
  let sound = true, ac;
  try { sound = localStorage.getItem('vuhub-spy-mute') !== '1'; } catch (e) {}
  const beep = notes => {
    if (!sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.1, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .26); });
    } catch (e) {}
  };
  const say = text => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = .8; const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith('ja')); if (v) u.voice = v; speechSynthesis.speak(u); };
  const act = i => window.dispatchEvent(new CustomEvent('vu-act', { detail: i }));
  function good() {
    beep([660, 880, 1320]); act(4);
    for (let i = 0; i < 32; i++) { const d = el('i', 'sp-dot'), a = i * .196, r = 90 + Math.random() * 110; d.style.setProperty('--x', Math.cos(a) * r + 'px'); d.style.setProperty('--y', Math.sin(a) * r + 'px'); show(d, 900); }
    show(el('div', 'sp-sweep'), 900);
    const s = el('div', 'sp-stamp', 'HOÀN THÀNH NHIỆM VỤ'); s.style.maxWidth = '230px'; show(s, 1200);
  }
  const bad = () => { beep([220, 160]); show(el('div', 'sp-red'), 600); };

  // Trò chơi nào cũng báo bằng chữ "Đúng"/"Sai", nên bắt ở một chỗ
  new MutationObserver(list => {
    for (const m of list) {
      const n = m.target.nodeType === 3 ? m.target.parentElement : m.target;
      if (!n || !n.matches('#kgMsg,.small,.q-big')) continue;
      const t = n.textContent;
      if (/^(Đúng|Hoàn thành trong)/.test(t)) return good();
      if (/^(Sai\b|Sai[.:]|Chưa khớp)/.test(t)) return bad();
    }
  }).observe(tab, { childList: true, subtree: true, characterData: true });

  // Lên cấp: mở hồ sơ mật
  let level = 0;
  const check = () => {
    const t = tab.querySelector('.q-lv')?.textContent || '', n = Number((t.match(/\d+/) || [0])[0]);
    if (level && n > level) {
      beep([523, 659, 784, 1047]); act(2);
      const f = el('div', 'sp-file'), b = el('button', 'btn', 'Đóng'); b.type = 'button'; b.onclick = () => f.remove();
      f.append(el('small', '', 'HỒ SƠ MẬT'), el('h2', '', 'Thăng cấp'), el('p', '', t), b); show(f);
    }
    level = n;
  };
  const hero = tab.querySelector('.q-hero');
  if (hero) { check(); new MutationObserver(check).observe(hero, { childList: true }); }
  tab.querySelector('.q-nav')?.addEventListener('click', () => { beep([520, 780]); show(el('div', 'sp-scan'), 1000); });
  const mute = el('button', 'btn sm'); mute.type = 'button';
  const label = () => { mute.textContent = 'Âm thanh hiệu ứng: ' + (sound ? 'bật' : 'tắt'); };
  mute.onclick = () => { sound = !sound; try { localStorage.setItem('vuhub-spy-mute', sound ? '0' : '1'); } catch (e) {} label(); };
  label(); tab.append(mute);

  // Nút loa cho trò chơi chữ
  const q = tab.querySelector('#kgQ');
  if (q) { const b = el('button', 'btn sm', '🔊 Nghe phát âm'); b.type = 'button'; b.style.cssText = 'display:block;margin:0 auto 10px'; b.onclick = () => say(q.textContent); q.after(b); }

  // Bảng chữ cái: chạm để nghe
  const pane = tab.querySelector('[data-pane="abc"]');
  if (!pane) return;
  const ro = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya - yu - yo ra ri ru re ro wa - - - wo n'.split(' ');
  const sets = { Hiragana: 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや・ゆ・よらりるれろわ・・・をん', Katakana: 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤ・ユ・ヨラリルレロワ・・・ヲン' };
  const card = el('div', 'card mt-14'), row = el('div', 'row'), grid = el('div', 'sp-grid');
  const draw = name => {
    [...row.children].forEach(b => b.classList.toggle('primary', b.textContent === name));
    grid.replaceChildren(...[...sets[name]].map((c, i) => {
      if (c === '・') return el('span');
      const b = el('button', 'btn'); b.type = 'button'; b.lang = 'ja'; b.append(c, el('small', '', ro[i])); b.onclick = () => say(c); return b;
    }));
  };
  Object.keys(sets).forEach(n => { const b = el('button', 'btn sm', n); b.type = 'button'; b.onclick = () => draw(n); row.append(b); });
  card.append(el('h2', 'card-title', 'Bảng chữ cái (chạm để nghe)'), row, grid);
  pane.prepend(card); draw('Hiragana');
})();
