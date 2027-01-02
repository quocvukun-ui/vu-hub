// Trò chơi chuyên ngành ô tô điện
(function () {
  const nav = document.querySelector('#tab-japanese .q-nav');
  if (!nav) return;
  const pane = nav.nextElementSibling.nextElementSibling;
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const grid = () => { const g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px'; return g; };
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const W = [['モーター', 'Động cơ điện'], ['バッテリー', 'Ắc quy'], ['インバーター', 'Bộ nghịch lưu (inverter)'], ['じゅうでん', 'Sạc điện'], ['ブレーキ', 'Phanh'], ['タイヤ', 'Lốp xe'], ['ハンドル', 'Vô lăng'], ['ヒューズ', 'Cầu chì'], ['ハーネス', 'Bó dây điện'], ['ボルト', 'Bu lông'], ['ナット', 'Đai ốc'], ['レンチ', 'Cờ lê'], ['ジャッキ', 'Con đội'], ['でんあつ', 'Điện áp'], ['でんりゅう', 'Dòng điện'], ['てんけん', 'Kiểm tra định kỳ'], ['こうかん', 'Thay thế'], ['しゅうり', 'Sửa chữa']];

  const card = el('div', 'card mt-14'), body = el('div');
  let timer;
  const games = {
    'Đua 60 giây': race, 'Ghép cặp': pairs, 'Bắt bệnh xe': doctor
  };
  const menu = el('div', 'row'); menu.style.flexWrap = 'wrap';
  Object.keys(games).forEach(k => menu.append(btn(k, () => { clearInterval(timer); [...menu.children].forEach(b => b.classList.toggle('primary', b.textContent === k)); games[k](); }, 'btn sm')));
  card.append(el('h2', 'card-title', 'Đấu trường xưởng xe'), menu, body);
  pane.prepend(card);
  body.append(el('div', 'small muted mt-8', 'Chọn một trò để bắt đầu.'));

  function race() {
    let score = 0, left = 60;
    let best = 0; try { best = Number(localStorage.getItem('vuhub-car-best')) || 0; } catch (e) {}
    const head = el('div', 'mt-8'), q = el('div', 'q-big'), opts = grid(), msg = el('div', 'small mt-8');
    const info = () => { head.textContent = `⏱ ${left}s · Điểm ${score} · Kỷ lục ${best}`; };
    const next = () => {
      const [t, ...rest] = mix(W); q.textContent = t[0]; q.lang = 'ja';
      opts.replaceChildren(...mix([t, ...rest.slice(0, 3)]).map(w => btn(w[1], () => {
        if (left <= 0) return;
        if (w === t) { score++; msg.textContent = '✓ ' + t[1]; } else { left = Math.max(1, left - 3); msg.textContent = `Sai: ${t[0]} = ${t[1]}`; }
        info(); next();
      })));
    };
    body.replaceChildren(head, q, opts, msg); info(); next();
    timer = setInterval(() => {
      if (!card.offsetParent) return;
      left--; info();
      if (left > 0) return;
      clearInterval(timer);
      best = Math.max(best, score); try { localStorage.setItem('vuhub-car-best', best); } catch (e) {}
      info(); opts.replaceChildren(); q.textContent = '🏁'; msg.textContent = `Hoàn thành trong 60 giây: ${score} điểm`;
    }, 1000);
  }

  function pairs() {
    const set = mix(W).slice(0, 6), g = grid(), msg = el('div', 'small mt-8');
    let first = null, done = 0;
    const start = Date.now();
    mix(set.flatMap(w => [[w, w[0]], [w, w[1]]])).forEach(([w, text]) => {
      const b = btn(text, () => {
        if (b.disabled || first?.b === b) return;
        b.classList.add('primary');
        if (!first) { first = { w, b }; return; }
        const a = first; first = null;
        if (a.w === w) { a.b.disabled = b.disabled = true; a.b.style.opacity = b.style.opacity = .35; msg.textContent = ++done === set.length ? `Hoàn thành trong ${Math.round((Date.now() - start) / 1000)} giây` : ''; }
        else { msg.textContent = 'Chưa khớp, thử lại'; setTimeout(() => { a.b.classList.remove('primary'); b.classList.remove('primary'); }, 500); }
      });
      b.style.cssText = 'height:auto;white-space:normal;min-height:52px';
      g.append(b);
    });
    body.replaceChildren(g, msg);
  }

  function doctor() {
    const CASES = [['Xe không khởi động, đèn táp lô mờ hoặc tắt', 'バッテリー'], ['Đạp phanh nghe tiếng rít', 'ブレーキ'], ['Một thiết bị điện tắt hẳn, các thứ khác vẫn chạy', 'ヒューズ'], ['Xe lệch về một bên, một bánh trông xẹp', 'タイヤ'], ['Nguồn một chiều của pin cần đổi thành xoay chiều cho mô tơ', 'インバーター'], ['Muốn nâng xe lên để thay bánh', 'ジャッキ'], ['Cắm sạc nhưng pin không lên, cần xem khâu nào trước', 'じゅうでん'], ['Cần siết bu lông', 'レンチ']];
    const [text, ans] = mix(CASES)[0], opts = grid(), msg = el('div', 'small mt-8');
    const right = W.find(w => w[0] === ans);
    let done = false;
    opts.append(...mix([right, ...mix(W.filter(w => w !== right)).slice(0, 3)]).map(w => btn(w[0], () => {
      if (done) return;
      done = true;
      msg.textContent = `${w === right ? 'Đúng' : 'Sai'}: ${right[0]} = ${right[1]}`;
      body.append(btn('Ca tiếp theo', doctor, 'btn primary mt-8'));
    })));
    const q = el('p', 'mt-8', '🔧 ' + text);
    body.replaceChildren(q, opts, msg);
  }
})();
