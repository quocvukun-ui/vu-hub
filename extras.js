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
  const ITEMS = [['study', 'Đã học bài hôm nay'], ['nf', 'NF hôm nay'], ['sleep', 'Ngủ trước 23:00'], ['wake', 'Dậy trước 6:00'], ['phone', 'Không lướt điện thoại trước khi ngủ']];
  const exam = card('tab-overview', 'Ngày thi JLPT');
  const examBox = exam.parentElement;
  examBox.parentElement.prepend(examBox);
  const check = card('tab-overview', 'Điểm danh');
  const streak = (d, id) => {
    const t = new Date(today());
    const has = () => (d.check[t.toISOString().slice(0, 10)] || []).includes(id);
    if (!has()) t.setUTCDate(t.getUTCDate() - 1);
    let n = 0;
    while (has()) { n++; t.setUTCDate(t.getUTCDate() - 1); }
    return n;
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
    exam.innerHTML = `<div style="font-size:24px;font-weight:700">${isDay ? 'HÔM NAY THI JLPT!' : left > 0 ? 'Còn ' + left + ' ngày' : 'Đã qua ngày thi, hãy chọn đợt mới'}</div><div class="row mt-8"><input type="date" data-exam value="${due}" aria-label="Ngày thi" ${field}></div>${d.exam ? '' : '<div class="small mt-8">Ngày dự kiến, chưa công bố chính thức.</div>'}`;
    check.innerHTML = ITEMS.map(([id, name]) => {
      const on = (d.check[today()] || []).includes(id);
      return `<div class="row mt-8" style="justify-content:space-between;flex-wrap:nowrap"><span>${name}<br><span class="small muted">Chuỗi ${streak(d, id)} ngày</span></span><button type="button" class="btn sm${on ? ' primary' : ''}" data-x="check" data-i="${id}" aria-pressed="${on}">${on ? '✓ Đã giữ' : 'Điểm danh'}</button></div>`;
    }).join('');
    water.innerHTML = `<div class="row" style="justify-content:space-between"><b>${d.water[today()] || 0} / 8 ly</b><span class="row"><button type="button" class="btn" data-x="water" data-i="-1">−</button><button type="button" class="btn primary" data-x="water" data-i="1">+1 ly</button></span></div>`;
    // Biểu đồ: số đo cuối cùng của mỗi tuần, 8 tuần gần nhất
    const weeks = {};
    d.body.forEach(b => { const t = new Date(b.d); t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 6) % 7); weeks[t.toISOString().slice(0, 10)] = b.w; });
    const v = Object.keys(weeks).sort().slice(-8).map(k => weeks[k]);
    const lo = Math.min(...v), span = Math.max(...v) - lo || 1;
    const chart = v.length > 1 ? `<svg viewBox="0 0 300 80" style="width:100%" role="img" aria-label="Cân nặng theo tuần"><polyline fill="none" stroke="var(--good)" stroke-width="3" points="${v.map((w, i) => `${5 + i * 290 / (v.length - 1)},${70 - (w - lo) / span * 60}`).join(' ')}"/></svg><div class="small muted">Theo tuần: ${v[0]} → ${v[v.length - 1]} kg</div>` : '<div class="small muted">Có số đo của 2 tuần thì biểu đồ sẽ hiện.</div>';
    body.innerHTML = `<form data-f="body" class="row"><input name="w" type="number" step="0.1" min="1" placeholder="Cân (kg)" required ${field}><input name="h" type="number" min="1" placeholder="Cao (cm)" value="${d.body.length ? d.body[d.body.length - 1].h : ''}" required ${field}><button class="btn primary">Lưu</button></form>${chart}` +
      d.body.map((b, i) => `<div class="row mt-8" style="justify-content:space-between"><span>${vn(b.d)}: ${b.w} kg, ${b.h} cm</span>${del('delBody', i)}</div>`).slice(-5).reverse().join('');
    goals.innerHTML = d.goals.map((g, i) => `<div class="mt-8"><div class="row" style="justify-content:space-between"><span><b>${esc(g.t)}</b> <span class="small muted">${g.p}%${g.due ? ', hạn ' + vn(g.due) : ''}</span></span>${del('delGoal', i)}</div><input type="range" step="5" value="${g.p}" data-g="${i}" style="width:100%" aria-label="Tiến độ ${esc(g.t)}"></div>`).join('') +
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
      }
      else if (b.dataset.x === 'water') d.water[today()] = Math.max(0, (d.water[today()] || 0) + i);
      else if (confirm('Xoá mục này?')) d[b.dataset.x === 'delBody' ? 'body' : 'goals'].splice(i, 1);
      save(d); render();
    });
    el.addEventListener('change', e => {
      if (e.target.matches('[data-exam]')) { const x = load(); x.exam = e.target.value; save(x); render(); return; }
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
  window.addEventListener('vuhub-extra', render);
  document.addEventListener('visibilitychange', render);
  render();
})();
