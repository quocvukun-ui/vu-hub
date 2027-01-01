// Lịch hẹn có ngày giờ, nhắc ở bên hông và xuất sang lịch điện thoại
(function () {
  const list = document.getElementById('habitChecklist');
  if (!list) return;
  const card = list.closest('.card');
  card.querySelector('h2').textContent = 'Lịch';
  const all = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')) || {}; } catch (e) { return {}; } };
  const events = () => all().events || [];
  const write = ev => { const d = all(); d.events = ev; try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (e) {} draw(); };
  const el = (tag, text, css, cls) => { const n = document.createElement(tag); if (text != null) n.textContent = text; if (css) n.style.cssText = css; if (cls) n.className = cls; return n; };
  const ts = e => Date.parse(`${e.d}T${e.h}:00+07:00`);
  const vnDay = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  const date = d => d.split('-').reverse().join('/');

  function status(e) {
    const days = Math.round((Date.parse(e.d) - Date.parse(vnDay())) / 864e5), min = Math.ceil((ts(e) - Date.now()) / 6e4);
    if (min <= 0) return ['Đã qua', '#6b7280'];
    if (!days) return [`Hôm nay, còn ${min >= 60 ? Math.floor(min / 60) + ' giờ ' : ''}${min % 60 ? min % 60 + ' phút' : ''}`.trim(), '#ef4444'];
    if (days === 1) return ['Ngày mai', '#eab308'];
    return [`Còn ${days} ngày`, '#3b82f6'];
  }

  // Tạo file .ics, nhắc trước 1 ngày và 1 giờ
  function toPhone(e) {
    const stamp = t => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, '');
    const name = e.t.replace(/([\\,;])/g, '\\$1');
    const alarm = t => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${name}`, `TRIGGER:${t}`, 'END:VALARM'];
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//vu-hub//VI', 'BEGIN:VEVENT', `UID:${e.id}@vu-hub`, `DTSTAMP:${stamp(Date.now())}`, `DTSTART:${stamp(ts(e))}`, `DTEND:${stamp(ts(e) + 36e5)}`, `SUMMARY:${name}`, ...alarm('-P1D'), ...alarm('-PT1H'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'lich-hen.ics';
    a.click();
  }

  const form = el('form', null, 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px');
  const input = (type, label, css) => { const i = el('input', null, css, 'input'); i.type = type; i.required = true; i.setAttribute('aria-label', label); return i; };
  const name = input('text', 'Tên lịch hẹn', 'flex:1 1 100%'), day = input('date', 'Ngày', 'flex:1;min-width:0'), hour = input('time', 'Giờ', 'flex:1;min-width:0');
  name.placeholder = 'Lịch mới, ví dụ: Đi thi'; name.maxLength = 80;
  form.append(name, day, hour, el('button', 'Thêm lịch', '', 'btn primary'));
  form.onsubmit = ev => {
    ev.preventDefault();
    write([...events(), { id: Date.now(), t: name.value.trim(), d: day.value, h: hour.value }]);
    form.reset();
  };
  const mine = el('div'), daily = el('div', 'Việc lặp mỗi ngày', 'margin:14px 0 8px;font-weight:700');
  card.querySelector('.card-header').after(form, mine, daily);

  const side = el('div', null, 'margin:10px 0;display:grid;gap:6px'), top = el('div', null, 'margin-bottom:12px;display:grid;gap:6px');
  const foot = document.querySelector('.sidebar-foot');
  if (foot) foot.before(side);
  document.querySelector('main.container').prepend(top);

  const row = e => {
    const [label, color] = status(e);
    const box = el('div', null, `border:1px solid ${color};border-left-width:5px;border-radius:10px;padding:8px 10px`);
    box.append(el('b', label, `color:${color};display:block`), el('span', `${e.t} · ${e.h} ${date(e.d)}`, 'font-size:13px;overflow-wrap:anywhere'));
    return box;
  };

  function draw() {
    const sorted = events().sort((a, b) => ts(a) - ts(b)), next = sorted.filter(e => ts(e) > Date.now());
    mine.replaceChildren(...[...next, ...sorted.filter(e => ts(e) <= Date.now())].map(e => {
      const box = row(e), tools = el('div', null, 'display:flex;gap:6px;margin-top:6px;flex-wrap:wrap');
      const b = (text, fn) => { const n = el('button', text, '', 'btn sm'); n.type = 'button'; n.onclick = fn; return n; };
      tools.append(b('Thêm vào lịch điện thoại', () => toPhone(e)), b('Xoá', () => { if (confirm('Xoá lịch này?')) write(events().filter(x => x.id !== e.id)); }));
      box.append(tools); box.style.marginBottom = '8px';
      return box;
    }));
    const hasSide = side.getClientRects().length > 0 || (foot && foot.getClientRects().length > 0);
    side.replaceChildren(...(hasSide ? next.slice(0, 3).map(row) : []));
    top.replaceChildren(...(hasSide ? [] : next.slice(0, 3).map(row)));
  }
  draw();
  setInterval(draw, 30000);
  addEventListener('resize', draw);
  addEventListener('vuhub-extra', draw);
})();
