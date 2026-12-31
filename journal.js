// Nhật ký: chỉ lưu trên máy (nằm trong file Xuất JSON)
(function () {
  const home = document.getElementById('tab-overview');
  if (!home) return;
  const KEY = 'vuhub-extra';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  const vn = k => k.split('-').reverse().join('/');
  const moods = ['Tệ', 'Mệt', 'Ổn', 'Vui', 'Rất tốt'];
  const prompts = ['Hôm nay mình làm được: ', 'Điều mình học được: ', 'Mình biết ơn vì: ', 'Ngày mai mình sẽ: '];
  const css = document.createElement('style');
  css.textContent = `
.jn-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.jn-head small{color:var(--muted)}
.jn-moods{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:14px 0;padding:4px;border-radius:14px;background:#ffffff0a}
.jn-moods button{border:0;background:none;color:var(--muted);padding:10px 0;border-radius:10px;font:inherit;font-size:12px;transition:.2s}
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
  home.insertBefore(card, home.querySelector(':scope > .vh-photo'));
  function write(day, patch) {
    const d = load();
    d.journal = d.journal || {};
    const entry = { mood: -1, text: '', ...d.journal[day], ...patch };
    if (!entry.text.trim() && entry.mood < 0) delete d.journal[day]; else d.journal[day] = entry;
    try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
  }
  function render() {
    const day = today(), all = load().journal || {}, now = all[day] || { mood: -1, text: '' };
    card.innerHTML = `<div class="jn-head"><h2 class="card-title">Nhật ký</h2><small>${vn(day)}</small></div>
<div class="jn-moods">${moods.map((m, i) => `<button type="button" data-mood="${i}" aria-pressed="${now.mood === i}">${m}</button>`).join('')}</div>
<textarea class="jn-text" aria-label="Nhật ký hôm nay" placeholder="Hôm nay của bạn thế nào?"></textarea>
<div class="jn-chips">${prompts.map((p, i) => `<button type="button" data-prompt="${i}">＋ ${p.replace(': ', '')}</button>`).join('')}</div>
<div class="jn-foot"><span class="jn-status">Tự lưu khi gõ</span><span class="jn-count"></span></div>
<h3>Xem lại</h3><input class="jn-find" type="search" placeholder="Tìm theo chữ hoặc ngày (31/12/2026)" style="width:100%;box-sizing:border-box;padding:10px;font-size:16px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);color:var(--text)"><div class="jn-list"></div>`;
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
    Object.keys(all).filter(k => k !== day).sort().reverse().forEach(k => {
      const item = document.createElement('details');
      item.className = 'jn-old';
      item.innerHTML = '<summary></summary><p></p><button type="button">Xoá ngày này</button>';
      item.querySelector('summary').textContent = vn(k) + (moods[all[k].mood] ? ' · ' + moods[all[k].mood] : '') + ' — ' + all[k].text.slice(0, 40);
      item.querySelector('p').textContent = all[k].text;
      item.querySelector('button').addEventListener('click', () => { if (confirm('Xoá nhật ký ngày ' + vn(k) + '?')) { write(k, { text: '', mood: -1 }); render(); } });
      const edit = document.createElement('button');
      edit.type = 'button'; edit.textContent = 'Sửa · ';
      edit.onclick = () => {
        const p = item.querySelector('p');
        if (edit.textContent !== 'Lưu · ') { const t = document.createElement('textarea'); t.className = 'jn-text'; t.value = all[k].text; p.hidden = true; p.after(t); edit.textContent = 'Lưu · '; return; }
        write(k, { text: item.querySelector('textarea').value }); render();
      };
      item.querySelector('button').before(edit);
      card.querySelector('.jn-list').append(item);
    });
    card.querySelector('.jn-find').oninput = e => { const q = e.target.value.toLowerCase(); card.querySelectorAll('.jn-old').forEach(i => { i.hidden = !i.textContent.toLowerCase().includes(q); }); };
  }
  render();
  window.addEventListener('vuhub-extra', render);
  let shown = today();
  setInterval(() => { if (today() !== shown) { shown = today(); render(); } }, 60000);
})();
