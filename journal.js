// Nhật ký: chỉ lưu trên máy (nằm trong file Xuất JSON)
(function () {
  const home = document.getElementById('personal-journal');
  if (!home) return;
  const KEY = 'vuhub-extra';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  const vn = k => k.split('-').reverse().join('/');
  const moods = ['Tệ', 'Mệt', 'Ổn', 'Vui', 'Rất tốt', 'Giận'];
  const colors = ['#8b93a5', '#a06cf0', '#3f9bff', '#3ecf74', '#f2c94c', '#ff5a5f'];
  const SEEN = 'vuhub-journal-backup';
  const prompts = ['Hôm nay mình làm được: ', 'Điều mình học được: ', 'Mình biết ơn vì: ', 'Ngày mai mình sẽ: '];
  const css = document.createElement('style');
  css.textContent = `
.jn-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.jn-head small{color:var(--muted)}
.jn-moods{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:14px 0;padding:4px;border-radius:14px;background:#ffffff0a}
.jn-moods button{border-bottom:3px solid var(--c)!important;border:0;background:none;color:var(--muted);padding:10px 0;border-radius:10px;font:inherit;font-size:12px;transition:.2s}
.jn-moods button[aria-pressed=true]{background:linear-gradient(135deg,#f0dfae,#b08f52);color:#0b0f17;font-weight:700}
.jn-text{width:100%;box-sizing:border-box;min-height:190px;resize:vertical;border:1px solid #ffffff14;border-radius:14px;padding:14px;background:#050a12aa;color:var(--text);font:inherit;font-size:16px;line-height:1.8}
.jn-text:focus{outline:0;border-color:#d4b677}
.jn-chips{display:flex;gap:8px;overflow-x:auto;padding:10px 0}
.jn-chips button{flex:none;border:1px solid #d4b67744;border-radius:99px;background:none;color:#e8d5a4;padding:8px 12px;font:inherit;font-size:12px}
.jn-foot{display:flex;justify-content:space-between;color:var(--muted);font-size:12px}
.jn-old{border-top:1px solid #ffffff12;padding:12px 0}.jn-old summary{cursor:pointer;font-size:14px}
.jn-old p{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7;margin:10px 0}
.jn-old button{background:none;border:0;color:var(--muted);font-size:12px;padding:6px 0}`;
  document.head.append(css);
  const card = document.createElement('div');
  card.className = 'card jn';
  home.append(card);
  function write(day, patch) {
    const d = load();
    d.journal = d.journal || {};
    const entry = { mood: -1, text: '', ...d.journal[day], ...patch };
    if (!entry.text.trim() && entry.mood < 0 && !entry.learned && !entry.disappoint && !entry.tomorrow && !entry.photo && !entry.image) delete d.journal[day]; else d.journal[day] = entry;
    try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  function render() {
    const day = today(), all = load().journal || {}, now = all[day] || { mood: -1, text: '' };
    card.innerHTML = `<div class="jn-head"><h2 class="card-title">Nhật ký</h2><small>${vn(day)}</small></div>
<div class="jn-moods">${moods.map((m, i) => `<button type="button" data-mood="${i}" style="--c:${colors[i]}" aria-pressed="${now.mood === i}">${m}</button>`).join('')}</div>
<textarea class="jn-text" aria-label="Nhật ký hôm nay" placeholder="Hôm nay của bạn thế nào?"></textarea>
<div class="jn-chips">${prompts.map((p, i) => `<button type="button" data-prompt="${i}">＋ ${p.replace(': ', '')}</button>`).join('')}</div>
<div class="jn-foot"><span class="jn-status">Tự lưu khi gõ</span><span class="jn-count"></span></div>
<button type="button" class="btn primary jn-open" style="width:100%;margin-top:14px">📚 Mở kho nhật ký (${Object.keys(all).length} ngày)</button><div class="small muted jn-warn" style="margin-top:8px"></div>`;
    const area = card.querySelector('textarea');
    const count = () => { card.querySelector('.jn-count').textContent = (area.value.trim().match(/\S+/g) || []).length + ' từ'; };
    const keep = () => { card.querySelector('.jn-status').textContent = write(day, { text: area.value }) ? 'Đã lưu' : 'Không lưu được, máy hết chỗ'; count(); };
    area.value = now.text;
    area.addEventListener('input', keep);
    count();
    card.querySelectorAll('[data-mood]').forEach(b => b.addEventListener('click', () => {
      write(day, { mood: Number(b.dataset.mood) });
      card.querySelectorAll('[data-mood]').forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
    card.querySelectorAll('[data-prompt]').forEach(b => b.addEventListener('click', () => {
      area.value = (area.value ? area.value.trimEnd() + '\n' : '') + prompts[b.dataset.prompt];
      area.focus(); keep();
    }));
    card.querySelector('.jn-open').onclick = archive;
    remind();
  }
  function remind() {
    let last = 0; try { last = Number(localStorage.getItem(SEEN)) || 0; } catch (e) {}
    const due = Object.keys(load().journal || {}).length && Date.now() - last > 7 * 864e5;
    card.querySelector('.jn-warn').textContent = due ? '⚠ Hơn 7 ngày chưa sao lưu. Mở kho nhật ký và bấm Sao lưu.' : '';
  }
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn sm') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  async function backup() {
    const name = `nhat-ky-${today()}.json`, data = JSON.stringify({ journal: load().journal || {} }, null, 1);
    const file = new File([data], name, { type: 'application/json' });
    try {
      if (navigator.canShare?.({ files: [file] }) && matchMedia('(pointer:coarse)').matches) await navigator.share({ files: [file] });
      else { const a = el('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      localStorage.setItem(SEEN, Date.now()); remind();
    } catch (e) { if (e.name !== 'AbortError') alert('Chưa sao lưu được. Thử lại nhé.'); }
  }
  async function restore(file, done) {
    let from;
    try { from = JSON.parse(await file.text()).journal; } catch (e) {}
    if (!from || typeof from !== 'object') { alert('File này không phải bản sao lưu nhật ký.'); return; }
    const d = load(); d.journal = d.journal || {};
    let added = 0, replaced = 0;
    for (const [k, v] of Object.entries(from)) {
      if (!/^\d{4}-\d\d-\d\d$/.test(k) || typeof v?.text !== 'string') continue;
      const entry = { ...v, mood: Number.isInteger(v.mood) && v.mood >= 0 && v.mood < moods.length ? v.mood : -1 }, old = d.journal[k];
      if (!old) { d.journal[k] = entry; added++; }
      else if ((old.text !== entry.text || old.mood !== entry.mood) && confirm(`Ngày ${vn(k)} đang khác nhau.\nOK: lấy bản trong file.\nHủy: giữ bản trên máy.`)) { d.journal[k] = entry; replaced++; }
    }
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { alert('Máy hết chỗ, chưa khôi phục được.'); return; }
    alert(`Đã thêm ${added} ngày, thay ${replaced} ngày.`); render(); done();
  }
  function archive() {
    const box = el('div'), wrap = el('div');
    box.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:' + document.documentElement.clientWidth + 'px;box-sizing:border-box;overflow-x:hidden;z-index:55;overflow-y:auto;background:#070b14;padding:calc(env(safe-area-inset-top) + 12px) 14px calc(env(safe-area-inset-bottom) + 30px)';
    wrap.style.cssText = 'max-width:560px;margin:auto';
    let mood = -1, date = '', text = '', month = today().slice(0, 7);
    const head = el('div', 'jn-head'); head.append(el('h2', 'card-title', 'Kho nhật ký'), btn('✕ Đóng', () => box.remove()));
    const chips = el('div', 'row'); chips.style.cssText = 'flex-wrap:wrap;margin:12px 0';
    const cal = el('div', 'card'), list = el('div');
    const pick = el('input'), find = el('input');
    pick.type = 'date'; find.type = 'search'; find.placeholder = 'Tìm theo chữ';
    [pick, find].forEach(i => { i.style.cssText = 'width:100%;box-sizing:border-box;padding:10px;font-size:16px;margin-top:8px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);color:var(--text);color-scheme:dark'; });
    pick.onchange = () => { date = pick.value; if (date) month = date.slice(0, 7); draw(); };
    find.oninput = () => { text = find.value.trim().toLowerCase(); draw(); };
    const up = el('input'); up.type = 'file'; up.accept = '.json,application/json'; up.hidden = true;
    up.onchange = () => { if (up.files[0]) restore(up.files[0], draw); up.value = ''; };
    const tools = el('div', 'row'); tools.style.cssText = 'flex-wrap:wrap;margin-top:12px';
    tools.append(btn('⬇ Sao lưu', backup, 'btn sm primary'), btn('⬆ Khôi phục', () => up.click()), up);
    const shift = n => { const [y, m] = month.split('-').map(Number); month = new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7); date = pick.value = ''; draw(); };
    function draw() {
      const all = load().journal || {};
      chips.replaceChildren(...[-1, 3, 4, 2, 1, 0, 5].map(i => {
        const n = Object.values(all).filter(v => i < 0 || v.mood === i).length;
        const b = btn(`${i < 0 ? 'Tất cả' : moods[i]} ${n}`, () => { mood = i; draw(); });
        b.style.cssText = `border:2px solid ${i < 0 ? '#d4b677' : colors[i]};${mood === i ? `background:${i < 0 ? '#d4b677' : colors[i]};color:#08101c;font-weight:700` : ''}`;
        return b;
      }));
      const [y, m] = month.split('-').map(Number), bar = el('div', 'jn-head'), grid = el('div');
      bar.append(btn('‹', () => shift(-1)), el('strong', '', `Tháng ${m}/${y}`), btn('›', () => shift(1)));
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px;text-align:center';
      ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(x => grid.append(el('small', 'muted', x)));
      for (let i = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; i > 0; i--) grid.append(el('span'));
      for (let dd = 1; dd <= new Date(Date.UTC(y, m, 0)).getUTCDate(); dd++) {
        const k = `${month}-${String(dd).padStart(2, '0')}`, e = all[k];
        const b = btn(dd, () => { date = date === k ? '' : k; pick.value = date; draw(); }, '');
        const on = e && (mood < 0 || e.mood === mood);
        b.style.cssText = `min-height:38px;padding:0;border-radius:9px;font:inherit;font-size:13px;border:2px solid ${date === k ? '#fff' : 'transparent'};background:${on ? (colors[e.mood] || '#d4b677') : '#ffffff0d'};color:${on ? '#08101c' : 'var(--text)'}`;
        grid.append(b);
      }
      cal.replaceChildren(bar, grid);
      const keys = Object.keys(all).filter(k => (mood < 0 || all[k].mood === mood) && (!date || k === date) && (!text || all[k].text.toLowerCase().includes(text))).sort().reverse();
      list.replaceChildren(...keys.map(k => {
        const item = el('details', 'card mt-8'), sum = el('summary', '', `${vn(k)}${moods[all[k].mood] ? ' · ' + moods[all[k].mood] : ''}`), p = el('p', '', all[k].text), area = el('textarea', 'jn-text');
        item.style.borderLeft = `6px solid ${colors[all[k].mood] || '#d4b677'}`; item.open = k === date; p.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7';
        area.value = all[k].text; area.hidden = true;
        const edit = btn('Sửa', () => { if (area.hidden) { area.hidden = false; p.hidden = true; edit.textContent = 'Lưu'; return; } write(k, { text: area.value }); render(); draw(); });
        const del = btn('Xoá', () => { if (confirm('Xoá nhật ký ngày ' + vn(k) + '?')) { write(k, { text: '', mood: -1 }); render(); draw(); } });
        const r = el('div', 'row'); r.append(edit, del); item.append(sum, p, area, r); return item;
      }));
      if (!keys.length) list.append(el('p', 'muted', 'Không có ngày nào khớp.'));
    }
    wrap.append(head, chips, cal, pick, find, tools, el('div', 'small muted mt-8', 'File sao lưu không mã hóa. Cất ở nơi riêng của bạn.'), list);
    box.append(wrap); document.body.append(box); draw();
  }
  render();
  window.addEventListener('vuhub-extra', render);
  let shown = today();
  setInterval(() => { if (today() !== shown) { shown = today(); render(); } }, 60000);
})();
