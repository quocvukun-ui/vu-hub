// Đếm nước, cân nặng, mục tiêu có mốc
(function () {
  const KEY = 'vuhub-extra';
  const load = () => { let d = {}; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {} return { water: {}, body: [], goals: [], miss: {}, check: {}, ...d }; };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  const vn = k => k.split('-').reverse().join('/');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const field = 'style="flex:1;min-width:0;padding:8px;font-size:16px;border-radius:8px;border:1px solid var(--border);background:var(--surface);color:var(--text)"';
  const card = (tab, title) => {
    const c = document.createElement('div');
    c.className = 'card mt-14';
    c.innerHTML = `<div class="card-header"><h2 class="card-title">${title}</h2></div><div></div>`;
    document.getElementById(tab).appendChild(c);
    return c.lastChild;
  };
  const ITEMS = [['study', 'Đã học bài hôm nay'], ['workout', 'Tập luyện'], ['nf', 'NF hôm nay'], ['sleep', 'Ngủ trước 23:00'], ['wake', 'Dậy trước 6:00'], ['phone', 'Không lướt điện thoại trước khi ngủ']];
  const exam = card('tab-overview', 'Ngày thi JLPT');
  const examBox = exam.parentElement;
  examBox.parentElement.prepend(examBox);
  examBox.classList.add('jlpt');
  document.head.append(Object.assign(document.createElement('style'), { textContent: `.jlpt.card{position:relative;overflow:hidden;text-align:center;border:1px solid #d4b677;background:radial-gradient(ellipse at 50% 0,#2b3f63,#101a2c 70%);box-shadow:0 0 24px #d4b67733}.jlpt .card-header{justify-content:center}.jlpt.card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 42%,#fff2 50%,transparent 58%);transform:translateX(-100%);animation:jlpt-shine 5s ease-in-out infinite}@keyframes jlpt-shine{45%,100%{transform:translateX(100%)}}.jlpt-jp{color:#d4b677;font-size:13px;letter-spacing:.2em}.jlpt-num{font:700 64px/1.15 'Cormorant Garamond',Georgia,serif;font-variant-numeric:lining-nums;color:#ffe9b0;text-shadow:0 0 18px #d4b67788}.jlpt .row{justify-content:center}@media(prefers-reduced-motion:reduce){.jlpt.card::after{animation:none;display:none}}` }));
  const check = card('tab-overview', 'Việc hàng ngày');
  const streak = (d, id) => {
    const t = new Date(today());
    const has = () => (d.check[t.toISOString().slice(0, 10)] || []).includes(id);
    if (!has()) t.setUTCDate(t.getUTCDate() - 1);
    let n = 0;
    while (has()) { n++; t.setUTCDate(t.getUTCDate() - 1); }
    return n;
  };
  // Chuỗi trọn vẹn: chỉ tính ngày tick đủ mọi mục
  const GIFTS = { 3: 50, 7: 150, 30: 1000 };
  const full = (d, k) => ITEMS.every(([id]) => (d.check[k] || []).includes(id));
  const back = n => { const t = new Date(today()); t.setUTCDate(t.getUTCDate() - n); return t.toISOString().slice(0, 10); };
  const fullStreak = d => { let i = full(d, back(0)) ? 0 : 1, n = 0; while (full(d, back(i++))) n++; return n; };
  const longest = (d, ok) => {
    let best = 0, n = 0, prev = 0;
    Object.keys(d.check).sort().forEach(k => {
      const t = Date.parse(k);
      n = ok(k) ? (t - prev === 864e5 ? n + 1 : 1) : 0;
      if (n) prev = t;
      best = Math.max(best, n);
    });
    return best;
  };
  // Mỗi mốc chỉ thưởng một lần trong một chuỗi
  const reward = d => {
    const n = fullStreak(d);
    if (!GIFTS[n] || !full(d, back(0))) return;
    const key = back(n - 1) + ':' + n;
    d.ckPaid = d.ckPaid || [];
    if (d.ckPaid.includes(key)) return;
    d.ckPaid.push(key);
    d.shop = { ...d.shop, bonus: ((d.shop || {}).bonus || 0) + GIFTS[n] };
    setTimeout(() => alert(`Chuỗi trọn vẹn ${n} ngày: +${GIFTS[n]} xu`), 50);
  };
  const water = card('tab-overview', 'Nước uống hôm nay');
  const body = card('tab-workout', 'Cân nặng & chiều cao');
  const goals = card('tab-japan', 'Mục tiêu có mốc');
  const del = (act, i) => `<button type="button" class="btn sm" data-x="${act}" data-i="${i}" aria-label="Xoá">×</button>`;
  function render() {
    const d = load();
    const due = d.exam || '2027-07-04';
    const left = Math.round((new Date(due) - new Date(today())) / 864e5);
    const isDay = left === 0;
    examBox.style.background = isDay ? '#b91c1c' : '';
    examBox.style.color = isDay ? '#fff' : '';
    examBox.querySelector('h2').style.color = isDay ? '#fff' : '';
    exam.innerHTML = `<div class="jlpt-jp" lang="ja">日本語能力試験</div>${!isDay && left > 0 ? `<div class="jlpt-num">${left}</div><div>ngày nữa đến kỳ thi · còn khoảng ${Math.floor(left / 7)} tuần</div>` : `<div style="font-size:24px;font-weight:700">${isDay ? 'HÔM NAY THI JLPT!' : 'Đã qua ngày thi, hãy chọn đợt mới'}</div>`}<div class="row mt-8"><input type="date" data-exam value="${due}" aria-label="Ngày thi" ${field}></div>${d.exam ? '' : '<div class="small mt-8">Ngày dự kiến, chưa công bố chính thức.</div>'}`;
    const has = (id, back) => { const t = new Date(today()); t.setUTCDate(t.getUTCDate() - back); return (d.check[t.toISOString().slice(0, 10)] || []).includes(id); };
    const done = ITEMS.filter(([id]) => has(id, 0)).length;
    check.innerHTML = `<div style="font-size:20px;font-weight:700">🔥 Chuỗi trọn vẹn: ${fullStreak(d)} ngày</div><div class="small muted">Kỷ lục ${longest(d, k => full(d, k))} ngày · Thưởng xu: 3 ngày +50, 7 ngày +150, 30 ngày +1000</div><div class="ck-top"><span class="ck-num">${done}<small>/${ITEMS.length}</small></span><div class="ck-bar"><i style="width:${done / ITEMS.length * 100}%"></i></div></div>` + ITEMS.map(([id, name]) => {
      const on = has(id, 0);
      return `<button type="button" class="ck-row${on ? ' on' : ''}" data-x="check" data-i="${id}" aria-pressed="${on}"><span class="ck-ring">✓</span><span class="ck-name">${name}<span class="ck-days" aria-hidden="true">${[6, 5, 4, 3, 2, 1, 0].map(n => `<i class="${has(id, n) ? 'f' : ''}"></i>`).join('')}</span></span><span class="ck-streak">🔥${streak(d, id)}<small>kỷ lục ${longest(d, k => d.check[k].includes(id))}</small></span></button>`;
    }).join('');
    const cups = d.water[today()] || 0;
    water.innerHTML = `<div class="ck-top"><span class="ck-num">${cups}<small>/8 ly</small></span><div class="ck-cups">${Array.from({ length: 8 }, (_, i) => `<i class="${i < cups ? 'f' : ''}"></i>`).join('')}</div></div><div class="ck-actions"><button type="button" class="btn" data-x="water" data-i="-1" aria-label="Bớt một ly">−</button><button type="button" class="btn primary" data-x="water" data-i="1">+ Thêm 1 ly</button></div>`;
    // Biểu đồ: số đo cuối cùng của mỗi tuần, 8 tuần gần nhất
    const weeks = {};
    d.body.forEach(b => { const t = new Date(b.d); t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 6) % 7); weeks[t.toISOString().slice(0, 10)] = b.w; });
    const v = Object.keys(weeks).sort().slice(-8).map(k => weeks[k]);
    const lo = Math.min(...v), span = Math.max(...v) - lo || 1;
    const chart = v.length > 1 ? `<svg viewBox="0 0 300 80" style="width:100%" role="img" aria-label="Cân nặng theo tuần"><polyline fill="none" stroke="var(--good)" stroke-width="3" points="${v.map((w, i) => `${5 + i * 290 / (v.length - 1)},${70 - (w - lo) / span * 60}`).join(' ')}"/></svg><div class="small muted">Theo tuần: ${v[0]} → ${v[v.length - 1]} kg</div>` : '<div class="small muted">Có số đo của 2 tuần thì biểu đồ sẽ hiện.</div>';
    body.innerHTML = `<form data-f="body" class="row"><input name="w" type="number" step="0.1" min="1" placeholder="Cân (kg)" required ${field}><input name="h" type="number" min="1" placeholder="Cao (cm)" value="${d.body.length ? d.body[d.body.length - 1].h : ''}" required ${field}><button class="btn primary">Lưu</button></form>${chart}` +
      d.body.map((b, i) => `<div class="row mt-8" style="justify-content:space-between"><span>${vn(b.d)}: ${b.w} kg, ${b.h} cm</span>${del('delBody', i)}</div>`).slice(-5).reverse().join('');
    goals.innerHTML = d.goals.map((g, i) => `<div class="mt-8 ck-goal${g.due && g.due <= today() && g.p < 100 ? ' due' : ''}"><div class="row" style="justify-content:space-between"><span><b>${esc(g.t)}</b> <span class="small muted">${g.p}%${g.due ? ', hạn ' + vn(g.due) : ''}</span></span>${del('delGoal', i)}</div><input type="range" step="5" value="${g.p}" data-g="${i}" style="width:100%" aria-label="Tiến độ ${esc(g.t)}">${g.due && g.p < 100 ? `<div style="font-size:18px;font-weight:700">${(n => n > 0 ? 'Còn ' + n + ' ngày' : n === 0 ? 'Đến hạn hôm nay!' : 'Quá hạn ' + -n + ' ngày')(Math.round((new Date(g.due) - new Date(today())) / 864e5))}</div>` : ''}<label class="small muted">Hạn: <input type="date" value="${g.due || ''}" data-due="${i}" ${field}></label></div>`).join('') +
      `<form data-f="goal" class="row mt-8" style="flex-wrap:wrap"><input name="t" placeholder="VD: Thuộc Hiragana" required ${field}><input name="due" type="date" aria-label="Hạn" ${field}><button class="btn primary">Thêm</button></form>`;
  }
  [exam, check, water, body, goals].forEach(el => {
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-x]');
      if (!b) return;
      const d = load(), i = Number(b.dataset.i);
      if (b.dataset.x === 'check') {
        const id = b.dataset.i, l = d.check[today()] || [];
        d.check[today()] = l.includes(id) ? l.filter(x => x !== id) : [...l, id];
        reward(d);
      }
      else if (b.dataset.x === 'water') d.water[today()] = Math.max(0, (d.water[today()] || 0) + i);
      else if (confirm('Xoá mục này?')) d[b.dataset.x === 'delBody' ? 'body' : 'goals'].splice(i, 1);
      save(d); render();
    });
    el.addEventListener('change', e => {
      if (e.target.matches('[data-exam]')) { const x = load(); x.exam = e.target.value; save(x); render(); return; }
      if (e.target.dataset.due) { const x = load(); x.goals[e.target.dataset.due].due = e.target.value; save(x); render(); return; }
      if (!e.target.dataset.g) return;
      const d = load(); d.goals[e.target.dataset.g].p = Number(e.target.value); save(d); render();
    });
    el.addEventListener('submit', e => {
      e.preventDefault();
      const d = load(), o = Object.fromEntries(new FormData(e.target));
      if (e.target.dataset.f === 'body') d.body = [...d.body.filter(b => b.d !== today()), { d: today(), w: Number(o.w), h: Number(o.h) }];
      else d.goals.push({ t: o.t, due: o.due, p: 0 });
      save(d); render();
    });
  });
  const css = document.createElement('style');
  css.textContent = `
.ck-top{display:flex;align-items:center;gap:14px;margin-bottom:8px}
.ck-num{font-size:30px;font-weight:700;color:#e8d5a4}.ck-num small{font-size:14px;font-weight:400;color:var(--muted)}
.ck-bar{flex:1;height:3px;background:#ffffff14;border-radius:3px}.ck-bar i{display:block;height:100%;background:#d4b677;border-radius:3px;transition:width .4s}
.ck-row{display:flex;align-items:center;gap:14px;width:100%;padding:14px 0;background:none;border:0;border-top:1px solid #ffffff12;color:var(--text);text-align:left;font:inherit;cursor:pointer}
.ck-ring{flex:none;width:30px;height:30px;border-radius:50%;border:1.5px solid #d4b67788;display:grid;place-items:center;color:transparent;transition:.25s}
.ck-row.on .ck-ring{background:linear-gradient(135deg,#f0dfae,#b08f52);color:#0b0f17;box-shadow:0 0 14px #d4b67766}
.ck-name{flex:1;min-width:0;font-size:14px;line-height:1.4}
.ck-days{display:flex;gap:4px;margin-top:6px}.ck-days i{width:6px;height:6px;border-radius:50%;background:#ffffff1c}.ck-days i.f{background:#d4b677}
.ck-streak{text-align:right;font-size:18px;font-weight:700;color:#e8d5a4}.ck-streak small{display:block;font-size:11px;font-weight:400;color:var(--muted)}
.ck-cups{flex:1;display:flex;gap:5px}.ck-cups i{flex:1;height:22px;border-radius:3px 3px 8px 8px;border:1px solid #d4b67755;transition:.3s}.ck-cups i.f{background:linear-gradient(#9fd0ff,#3d7fc4);border-color:#9fd0ff}
.ck-goal{padding:12px;border:1px solid #ffffff14;border-radius:12px}.ck-goal.due{background:#8c1c2b;border-color:#ff8290;color:#fff}.ck-goal.due .muted{color:#ffd9dd}
.ck-actions{display:flex;gap:10px}.ck-actions .primary{flex:1}`;
  document.head.append(css);
  window.addEventListener('vuhub-extra', render);
  document.addEventListener('visibilitychange', render);
  render();
})();
