// Giao diện tối giản: đen, ngà, champagne
(function () {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Montserrat:wght@400;500;700&display=swap';
  const css = document.createElement('style');
  css.textContent = `
html:root,html:root[data-theme]{--bg:#080808;--surface:#111;--surface-2:#191919;--text:#f2eee6;--muted:#9b968c;--border:#232220;--accent:#c9ad72;--accent-text:#0b0a08;--good:#c9ad72;color-scheme:dark}
body{font-family:'Montserrat',system-ui,sans-serif;background:#080808}
.card-title,#topbarTitle{font-family:'Cormorant Garamond',Georgia,serif}
.card{border-radius:14px;min-width:0;max-width:100%;box-shadow:none}
.tab-panel,.tab-panel div{min-width:0}.tab-panel .card{margin-bottom:14px}
.btn.primary{background:#c9ad72;border-color:#c9ad72;color:#0b0a08}
.bottom-btn.active{color:#e6d3a3}
#themeToggleBtn{display:none}
.vh-hero{text-align:center;padding:24px 14px;margin-bottom:14px}
.vh-name{font:700 clamp(20px,6.4vw,30px)/1.4 'Cormorant Garamond',Georgia,serif;letter-spacing:.06em;background:linear-gradient(110deg,#c9ad72 30%,#fff 45%,#cfe3ff 52%,#c9ad72 68%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vh-shine 6s linear infinite}
@keyframes vh-shine{to{background-position:-250% 0}}
.vh-hero svg{width:min(290px,100%);margin-top:14px}
.vh-time{font:500 40px 'Cormorant Garamond',Georgia,serif;letter-spacing:.08em;font-variant-numeric:tabular-nums;margin-top:8px}
.vh-muted{color:#9b968c;font-size:14px}
.vh-slogan{margin:16px 0 0;font:500 italic 16px 'Cormorant Garamond',Georgia,serif;color:#c9ad72}
.vh-oath summary{cursor:pointer;font:700 18px 'Cormorant Garamond',Georgia,serif;color:#e6d3a3;text-align:center}
.vh-oath p{font:500 17px/1.85 'Cormorant Garamond',Georgia,serif;margin:16px 0 0}
.vh-photo{margin-bottom:12px;text-align:right}.vh-photo img{display:block;width:100%;height:190px;object-fit:cover;border-radius:14px;margin-bottom:4px}
.vh-photo label{color:#9b968c;font-size:13px;cursor:pointer}
.vh-links{display:flex;flex-wrap:wrap;gap:8px}
@media(prefers-reduced-motion:reduce){.vh-name{animation:none}}`;
  document.head.append(font, css);
  const tab = document.getElementById('tab-overview');
  if (!tab) return;
  const at = (deg, r) => [100 + Math.sin(deg * Math.PI / 180) * r, 100 - Math.cos(deg * Math.PI / 180) * r];
  const romans = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].map((n, i) => { const [x, y] = at(i * 30, 66); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Cormorant Garamond,Georgia,serif" font-weight="700" font-size="13" fill="#10222e">${n}</text>`; }).join('');
  const minutes = Array.from({ length: 60 }, (_, i) => `<line x1="100" y1="21" x2="100" y2="${i % 5 ? 24 : 26}" stroke="#2c4757" stroke-width=".8" transform="rotate(${i * 6} 100 100)"/>`).join('');
  const stones = Array.from({ length: 12 }, (_, i) => { const [x, y] = at(i * 30 + 15, 86); return `<path d="M${x} ${y - 3.5}L${x + 3.5} ${y}L${x} ${y + 3.5}L${x - 3.5} ${y}Z" fill="#fff" stroke="#8aa0b8" stroke-width=".7"><animate attributeName="opacity" values="1;.35;1" dur="3s" begin="${i / 4}s" repeatCount="indefinite"/></path>`; }).join('');
  const hand = (id, len, w, fill) => `<polygon id="${id}" points="${100 - w},100 100,${100 - len} ${100 + w},100 100,112" fill="${fill}"/>`;
  const hero = document.createElement('div');
  hero.className = 'card vh-hero';
  hero.innerHTML = `<div class="vh-name">PHẠM NGUYỄN<br>QUỐC VŨ</div>
<svg viewBox="0 0 200 200" role="img" aria-label="Đồng hồ kim"><defs><linearGradient id="vhSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#8d949c"/><stop offset=".55" stop-color="#eef1f4"/><stop offset="1" stop-color="#5d646d"/></linearGradient><radialGradient id="vhIce" cx=".4" cy=".35"><stop offset="0" stop-color="#e4f4f8"/><stop offset="1" stop-color="#8fbccb"/></radialGradient></defs>
<rect x="191" y="90" width="9" height="20" rx="3" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="95" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="90" fill="#c9ced4"/><circle cx="100" cy="100" r="82" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="80" fill="url(#vhIce)"/>${stones}${minutes}${romans}
<text x="100" y="62" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="8" letter-spacing="2" fill="#10222e">QUỐC VŨ</text>
${hand('vhH', 42, 4, '#14252f')}${hand('vhM', 62, 3, '#14252f')}${hand('vhS', 70, 1, '#8a6a2f')}<circle cx="100" cy="100" r="4" fill="url(#vhSteel)"/></svg>
<div class="vh-time"></div><div class="vh-muted"></div><p class="vh-slogan">Discipline today, class tomorrow.</p>`;
  tab.prepend(hero);
  const turn = (id, deg) => hero.querySelector('#' + id).setAttribute('transform', `rotate(${deg} 100 100)`);
  const tick = () => {
    // Một mốc thời gian dùng chung cho kim, số và ngày
    const t = new Date(Date.now() + 7 * 36e5), h = t.getUTCHours(), m = t.getUTCMinutes(), s = t.getUTCSeconds();
    const two = n => String(n).padStart(2, '0');
    turn('vhS', s * 6); turn('vhM', m * 6 + s / 10); turn('vhH', (h % 12) * 30 + m / 2);
    hero.querySelector('.vh-time').textContent = `${two(h)}:${two(m)}:${two(s)}`;
    hero.querySelector('.vh-muted').textContent = `${['Chủ Nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][t.getUTCDay()]}, ${two(t.getUTCDate())}/${two(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}`;
  };
  tick(); setInterval(tick, 1000);
  const text = [
    'Vũ à,',
    'Mày biết cảm giác thiếu thốn là như thế nào. Biết cảm giác muốn một thứ rồi tự bảo mình thôi, vì không đủ tiền. Biết cảm giác thương người nhà mà chưa làm được gì cho họ. Đừng quên. Không phải để tủi thân, mà để nhớ vì sao mày bắt đầu.',
    'Nghèo không phải lỗi của mày. Nhưng từ hôm nay, cố gắng đến đâu là việc của mày.',
    'Sẽ có những tối mày mệt rã rời, chữ Kanji nhìn mãi không vào, bạn bè rủ đi chơi còn mày ngồi một mình với quyển sách. Sẽ có lúc mày tự hỏi: học thế này liệu có tới đâu? Lúc đó, chỉ cần học thêm một từ. Một từ thôi. Người đổi đời không phải người chưa từng nản, mà là người nản rồi vẫn mở sách ra.',
    'Hãy nghĩ đến ngày mày đứng ở sân bay, hành lý trong tay, người thân nhìn theo. Nghĩ đến tháng lương đầu tiên gửi về nhà. Nghĩ đến một cuộc điện thoại mà mày được nói: “Từ giờ đừng lo nữa, có con đây.”',
    'Ngày đó không tự đến. Nó được xây bằng những buổi sáng dậy sớm, những lần tập khi không muốn tập, những đồng tiền không tiêu hoang, và những lời hứa mày giữ dù không ai kiểm tra.',
    'Người đàn ông lịch lãm không phải vì chiếc đồng hồ đắt tiền. Là vì nói được làm được, ngã thì đứng dậy, nghèo nhưng không hèn, thành công rồi vẫn nhớ mình từ đâu đến.',
    'Tôi cam kết: mỗi ngày làm ít nhất một việc đưa mình gần Nhật Bản hơn. Giữ gìn sức khỏe. Không lừa dối bản thân. Và không bỏ cuộc chỉ vì một ngày tệ.',
    'Ký tên: Phạm Nguyễn Quốc Vũ.'
  ];
  const oath = document.createElement('details');
  oath.className = 'card vh-oath';
  const title = document.createElement('summary');
  title.textContent = 'Lời thề với chính mình';
  oath.append(title, ...text.map(t => Object.assign(document.createElement('p'), { textContent: t })));
  hero.after(oath);

  // Đổi yên và liên kết báo ở tab Đi Nhật
  const japan = document.getElementById('tab-japan');
  if (japan) {
    const box = document.createElement('div');
    box.className = 'card';
    box.innerHTML = '<div class="card-header"><h2 class="card-title">Đổi Yên & báo chí</h2></div><input type="number" inputmode="numeric" placeholder="Nhập số Yên (¥)" style="width:100%;padding:10px;font-size:16px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text)"><p class="vh-muted">Nhập số tiền để đổi sang đồng.</p><div class="vh-links">' +
      [['VnExpress: Nhật Bản','https://news.google.com/search?q=Nh%E1%BA%ADt%20B%E1%BA%A3n%20VnExpress&hl=vi&gl=VN&ceid=VN:vi'],['NHK tiếng Việt','https://www3.nhk.or.jp/nhkworld/vi/news/'],['Tuổi Trẻ','https://tuoitre.vn/'],['Cục QL lao động ngoài nước','https://dolab.gov.vn/']].map(l => `<a class="btn sm" target="_blank" rel="noopener noreferrer" href="${l[1]}">${l[0]} ↗</a>`).join('') + '</div>';
    japan.prepend(box);
    box.querySelector('input').addEventListener('input', async e => {
      const out = box.querySelector('p'), yen = Number(e.target.value);
      try {
        const d = await (await fetch('./data/news.json', { cache: 'no-store' })).json();
        const rate = d.jpy_vnd_rate || d.jpy_vnd;
        out.textContent = rate && yen > 0 ? `≈ ${Math.round(yen * rate).toLocaleString('vi-VN')} ₫ (1 ¥ = ${rate} ₫, tham khảo)` : 'Nhập số tiền để đổi sang đồng.';
      } catch (err) { out.textContent = 'Chưa tải được tỷ giá, hãy thử lại khi có mạng.'; }
    });
  }

  // Ảnh nền riêng cho từng mục, chỉ lưu trên máy này
  const bg = document.createElement('div');
  bg.id = 'vh-bg';
  document.body.prepend(bg);
  const panels = [...document.querySelectorAll('.tab-panel')];
  const keyOf = p => 'vuhub-photo-' + p.id;
  const paint = () => {
    const p = panels.find(x => x.classList.contains('active'));
    let src = null;
    try { src = p && localStorage.getItem(keyOf(p)); } catch (e) {}
    bg.style.backgroundImage = src ? `linear-gradient(#050a1259,#050a12a6),url("${src}")` : '';
  };
  panels.forEach(panel => {
    const wrap = document.createElement('div');
    wrap.className = 'vh-photo';
    wrap.innerHTML = '<label>＋ Ảnh nền<input type="file" accept="image/*" hidden></label><button type="button">Bỏ ảnh</button>';
    panel.append(wrap);
    wrap.querySelector('button').addEventListener('click', () => { try { localStorage.removeItem(keyOf(panel)); } catch (e) {} paint(); });
    wrap.querySelector('input').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const src = new Image();
      src.onload = () => {
        const k = Math.min(1, 1000 / Math.max(src.width, src.height)), c = document.createElement('canvas');
        c.width = src.width * k; c.height = src.height * k;
        c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
        try { localStorage.setItem(keyOf(panel), c.toDataURL('image/jpeg', .72)); paint(); } catch (x) { alert('Máy hết chỗ lưu ảnh. Hãy bỏ bớt ảnh nền ở mục khác.'); }
        URL.revokeObjectURL(src.src);
      };
      src.src = URL.createObjectURL(file);
    });
    new MutationObserver(paint).observe(panel, { attributes: true, attributeFilter: ['class'] });
  });
  paint();

  // Hiệu ứng đúng/sai cho trò chơi chữ Nhật
  const answers = document.getElementById('kgA');
  if (answers) answers.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) b.classList.add(document.getElementById('kgMsg').textContent === 'Đúng!' ? 'vh-ok' : 'vh-no');
  });

  const lux = document.createElement('style');
  lux.textContent = `
html:root,html:root[data-theme]{--bg:#050a12;--surface:#0c1422;--surface-2:#121c2e;--text:#f3eee2;--muted:#98a0ad;--border:#c9a96a2e;--accent:#d4b677;--accent-text:#0b0f17;--good:#d4b677}
body{background:radial-gradient(130% 55% at 50% 0,#15253f,#050a12 72%) fixed}
#vh-bg{position:fixed;inset:0;z-index:-1;background-size:cover;background-position:center}
.tab-panel .card{background:#0b1321d9;border:1px solid var(--border);border-radius:18px;padding:18px;margin-bottom:16px;box-shadow:0 12px 30px #0006,inset 0 1px #ffffff0d}
.tab-panel .card .card{background:#111b2d;box-shadow:none}
.card-title,.vh-oath summary,#topbarTitle{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;color:#e8d5a4;letter-spacing:.03em}
.tab-panel .btn{border-radius:999px;border:1px solid #d4b67755;background:#0f1929;min-height:44px;transition:transform .15s,box-shadow .25s,background .25s}
.tab-panel .btn:active{transform:scale(.94);box-shadow:0 0 0 4px #d4b67733}
.tab-panel .btn.primary{background:linear-gradient(135deg,#f0dfae,#b08f52);border-color:#d4b677;color:#0b0f17}
#kgQ{font-family:serif;background:radial-gradient(circle,#1b2b47,transparent 68%);animation:vh-pop .3s ease-out}
#kgA .btn{border-radius:14px;min-height:64px;font-size:17px}
#kgA .btn.vh-ok{background:#1f7a55;border-color:#5fe0a8;color:#fff;box-shadow:0 0 22px #3fd69a88;animation:vh-pop .35s}
#kgA .btn.vh-no{background:#8c2735;border-color:#ff8290;color:#fff;animation:vh-shake .35s}
@keyframes vh-pop{50%{transform:scale(1.06)}}
@keyframes vh-shake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
.bottom-btn{transition:color .25s,transform .15s}.bottom-btn.active{color:#e8d5a4;background:#d4b67718;box-shadow:inset 0 2px #d4b677}.bottom-btn:active{transform:scale(.92)}
.vh-name{font-weight:700;background:linear-gradient(110deg,#c9a96a 30%,#fff6dc 48%,#c9a96a 66%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vh-shine 6s linear infinite}
.vh-hero svg{filter:drop-shadow(0 16px 24px #000a)}
.vh-slogan{color:#d4b677}
.vh-photo{display:flex;justify-content:flex-end;align-items:center;gap:14px;margin:6px 0 14px}
.vh-photo label,.vh-photo button{background:none;border:0;color:#98a0ad;font-size:13px;cursor:pointer}
@media(prefers-reduced-motion:reduce){#kgQ,#kgA .btn{animation:none!important}}`;
  document.head.append(lux);
  // Đồng hồ mặt xanh đêm, viền vàng, cọc số sáng
  const svg = hero.querySelector('svg');
  svg.querySelectorAll('#vhIce stop').forEach((st, i) => st.setAttribute('stop-color', i ? '#081326' : '#27456f'));
  svg.querySelectorAll('#vhSteel stop').forEach((st, i) => st.setAttribute('stop-color', ['#fff0c2', '#8f7139', '#f1dca2', '#6b5226'][i]));
  svg.querySelectorAll('text').forEach(t => t.setAttribute('fill', '#f1dfae'));
  svg.querySelectorAll('line').forEach(l => l.setAttribute('stroke', '#c9a96a'));
  svg.querySelectorAll('circle[fill="#c9ced4"]').forEach(c => c.setAttribute('fill', '#0c1422'));
  ['vhH', 'vhM'].forEach(id => svg.querySelector('#' + id).setAttribute('fill', '#f6efd9'));
  svg.querySelector('#vhS').setAttribute('fill', '#d4b677');
})();

// Cân lại cỡ chữ cho font mới
(function () {
  const css = document.createElement('style');
  css.textContent = `body,.card,.vh-time{font-variant-numeric:lining-nums}
body,button,input,select{font-family:'Montserrat',system-ui,sans-serif}
.card-title,.vh-oath summary,#topbarTitle{font-size:22px}
.vh-name{font-size:clamp(28px,9vw,40px);line-height:1.2}
.vh-time{font-size:48px}.vh-oath p{font-size:20px;line-height:1.7}.vh-slogan{font-size:20px}`;
  document.head.append(css);
})();

// Sao băng và kim cương lấp lánh (không chặn thao tác bấm)
(function () {
  const css = document.createElement('style');
  css.textContent = `
#vh-sky{position:fixed;inset:0;z-index:15;pointer-events:none;overflow:hidden}
#vh-sky i{position:absolute;display:block}
.vh-star{width:110px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#f5e3ae 70%,#fff);opacity:0;animation:vh-fall 9s linear infinite}
.vh-star::after{content:'';position:absolute;right:-1px;top:-1.5px;width:5px;height:5px;border-radius:50%;background:#fff;box-shadow:0 0 10px 3px #f5e3ae99}
@keyframes vh-fall{0%{opacity:0;transform:translate(0,0) rotate(150deg)}3%{opacity:.9}14%{opacity:0;transform:translate(-300px,173px) rotate(150deg)}100%{opacity:0;transform:translate(-300px,173px) rotate(150deg)}}
.vh-dia{width:9px;height:9px;background:linear-gradient(135deg,#fff 30%,#9fc3ee 50%,#fff 70%);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:vh-twinkle 4s ease-in-out infinite}
@keyframes vh-twinkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.85;transform:scale(1.3) rotate(45deg)}}
@media(prefers-reduced-motion:reduce){#vh-sky{display:none}}`;
  document.head.append(css);
  const sky = document.createElement('div');
  sky.id = 'vh-sky';
  sky.setAttribute('aria-hidden', 'true');
  const add = (cls, left, top, delay) => {
    const i = document.createElement('i');
    i.className = cls;
    i.style.cssText = `left:${left}%;top:${top}%;animation-delay:${delay}s`;
    sky.append(i);
  };
  [[70, 8, -.5], [95, 30, 3], [60, 55, 6]].forEach(s => add('vh-star', ...s));
  [[8, 14, 0], [88, 19, -1.6], [15, 46, -2.4], [92, 58, -.8], [6, 74, -3], [80, 82, -2], [45, 10, -3.4], [55, 68, -1.2]].forEach(d => add('vh-dia', ...d));
  document.body.append(sky);
})();

// Sửa lỗi nền che mất ảnh: nền mặc định nằm cùng lớp với ảnh
(function () {
  const css = document.createElement('style');
  css.textContent = `body{background:transparent!important}
#vh-bg{background-image:radial-gradient(130% 55% at 50% 0,#15253f,#050a12 72%)}
.tab-panel .card{background:#0b1321bf}`;
  document.head.append(css);
})();

// Lời khuyên mỗi ngày, đổi lúc 00:00 giờ Việt Nam
(function () {
  const hero = document.querySelector('.vh-hero');
  if (!hero) return;
  const tips = [
    ['Làm giàu', 'Trả cho bản thân trước: nhận tiền là cất riêng một phần, rồi mới tiêu.'],
    ['Nhìn người', 'Đừng nghe lời hứa, hãy nhìn việc họ làm khi không ai kiểm tra.'],
    ['Thành công', 'Mỗi ngày tiến một chút vẫn hơn đợi một ngày thật hoàn hảo.'],
    ['Làm giàu', 'Kỹ năng là vốn không ai lấy được. Đầu tư vào nó trước.'],
    ['Nhìn người', 'Cách một người đối xử với kẻ không giúp được gì cho họ nói lên nhiều điều.'],
    ['Thành công', 'Việc khó nhất thường là bắt đầu. Hãy làm trước năm phút.'],
    ['Làm giàu', 'Món nào muốn mua vì sĩ diện, hãy đợi ba ngày rồi tính.'],
    ['Nhìn người', 'Người đáng chơi là người dám nói thật khi bạn sai.'],
    ['Thành công', 'Giữ lời với chính mình thì người khác mới tin lời mình.'],
    ['Làm giàu', 'Ghi lại mọi khoản chi. Không biết tiền đi đâu thì khó giữ được tiền.'],
    ['Nhìn người', 'Việc nhẹ lương cao, giục đóng tiền gấp: hãy dừng lại và kiểm tra.'],
    ['Thành công', 'Ngủ đủ không phải là lười. Đó là chuẩn bị cho ngày mai.'],
    ['Làm giàu', 'Đừng vay tiền để trông giàu. Hãy để năng lực làm bạn giàu.'],
    ['Nhìn người', 'Hỏi nhiều, nghe kỹ, kết luận chậm.'],
    ['Thành công', 'Thua một hôm không sao. Đừng bỏ hai hôm liên tiếp.'],
    ['Làm giàu', 'Để dành quỹ khẩn cấp trước khi nghĩ đến đầu tư.'],
    ['Nhìn người', 'Người hay nói xấu người khác với bạn cũng có thể nói xấu bạn.'],
    ['Thành công', 'Chọn một mục tiêu cho hôm nay và làm xong nó.'],
    ['Làm giàu', 'Không hiểu cách nó kiếm ra tiền thì đừng bỏ tiền vào.'],
    ['Nhìn người', 'Người tử tế không ép bạn phải quyết định ngay.'],
    ['Thành công', 'Học tiếng là chạy đường dài: đều đặn thắng dồn dập.']
  ];
  const box = document.createElement('div');
  box.style.cssText = 'margin-top:18px;padding-top:14px;border-top:1px solid #c9a96a33';
  hero.append(box);
  const show = () => {
    const day = Math.floor((Date.now() + 7 * 36e5) / 864e5);
    const [topic, text] = tips[day % tips.length];
    box.innerHTML = `<div class="vh-muted">Lời khuyên hôm nay · ${topic}</div><div style="font-size:16px;line-height:1.6;margin-top:6px">${text}</div>`;
  };
  show();
  setInterval(show, 60000);
})();
