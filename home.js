// Sắp xếp lại trang Home. Chạy sau cùng, chỉ di chuyển khối có sẵn nên dữ liệu giữ nguyên.
(function () {
  const home = document.getElementById('tab-overview');
  const hero = home && home.querySelector('.vh-hero');
  if (!hero) return;
  const make = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls; if (text) n.textContent = text; return n; };
  const css = document.createElement('style');
  css.textContent = `.main-wrap{overflow-x:clip}
.td h3{margin:18px 0 8px;font-size:15px;color:#d4b677}
.contact a{display:block;padding:8px 0;overflow-wrap:anywhere}`;
  document.head.append(css);

  // Thẻ "Hôm nay" ngay dưới đồng hồ
  const today = make('div', 'card td mt-14');
  today.append(make('h2', 'card-title', 'Hôm nay'));
  const group = (name, nodes) => { if (nodes.length) today.append(make('h3', '', name), ...nodes); };

  const check = [...home.querySelectorAll('.card')].find(c => c.querySelector('h2')?.textContent === 'Việc hàng ngày');
  if (check) group('Kỷ luật (tính chuỗi, thưởng xu)', [check.lastElementChild]);

  const habits = document.getElementById('habitChecklist');
  if (habits) {
    const rest = [];
    for (let n = habits.previousElementSibling; n && n.previousElementSibling; n = n.nextElementSibling) rest.push(n);
    const label = [...habits.parentElement.children].find(n => n.textContent === 'Việc lặp mỗi ngày');
    const all = [...habits.parentElement.children];
    group('Sinh hoạt', label ? all.slice(all.indexOf(label) + 1) : [habits, document.getElementById('addHabitForm')]);
    label?.remove();
  }
  if (check) check.remove();

  const jp = document.getElementById('jpDailyList');
  if (jp) {
    const old = jp.closest('.card');
    const go = make('button', 'btn mt-12', 'Làm nhiệm vụ EXP ở tab Japanese →');
    go.type = 'button'; go.dataset.goTab = 'japanese'; go.style.width = '100%';
    group('Tiếng Nhật', [jp, document.getElementById('addJpDailyForm'), go]);
    const count = document.getElementById('jpDailyCount'); // app vẫn cập nhật ô đếm này
    if (count) { count.style.marginLeft = '8px'; jp.previousElementSibling?.append(count); }
    old.remove();
  }
  hero.after(today);

  // Lời thề và Liên hệ ở cuối trang
  const contact = make('div', 'card contact mt-14');
  contact.append(make('h2', 'card-title', 'Liên hệ'));
  [['Facebook: fb.com/phamnguyenquocvu', 'https://fb.com/phamnguyenquocvu'],
   ['Email: phamnguyenquocvu07062007@gmail.com', 'mailto:phamnguyenquocvu07062007@gmail.com']].forEach(([text, href]) => {
    const a = make('a', '', text); a.href = href;
    if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    contact.append(a);
  });
  const oath = home.querySelector('.vh-oath');
  if (oath) {
    oath.classList.add('mt-14', 'no-ro'); // mặc định chỉ hiện tiếng Nhật
    const vi = oath.querySelector('.vo-vi'), ja = oath.querySelector('.vo-ja'), romaji = oath.querySelector('button');
    oath.querySelector('summary').textContent = '誓い';
    oath.querySelector('h3')?.remove();
    const sub = make('button', 'btn sm', 'Vietsub');
    sub.type = 'button'; sub.style.marginRight = '8px';
    vi.hidden = true;
    sub.onclick = () => { vi.hidden = !vi.hidden; sub.textContent = vi.hidden ? 'Vietsub' : 'Ẩn Vietsub'; };
    romaji.before(sub);
    ja.after(vi);
    vi.style.marginBottom = '14px';
    home.append(oath);
  }
  home.append(contact);
})();

// Thanh menu dưới trên điện thoại: chia đều, chữ không dính nhau
document.head.append(Object.assign(document.createElement('style'), { textContent: '@media(max-width:700px){.bottom-btn{flex:1 1 0!important;min-width:0!important;padding-left:1px!important;padding-right:1px!important;font-size:10px!important;line-height:1.2;white-space:normal!important;text-align:center}}' }));

// Chuyển các khối theo dõi cá nhân từ Tổng quan sang mục Cá nhân (chỉ di chuyển, dữ liệu giữ nguyên)
(function () {
  const home = document.getElementById('tab-overview'), me = document.getElementById('tab-personal');
  if (!home || !me || !me.firstElementChild) return;
  const byTitle = t => [...home.querySelectorAll(':scope > .card')].find(c => c.textContent.trim().startsWith(t));
  const box = document.createElement('div');
  box.className = 'me-daily';
  [home.querySelector(':scope > .td'), document.getElementById('overviewKpis'), byTitle('Nhịp duy trì'), byTitle('Nước uống')]
    .forEach(n => { if (n) { n.classList.add('mt-14'); box.append(n); } });
  me.firstElementChild.after(box);
})();
