// Giao diện tối giản: đen, ngà, champagne
(function () {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Be+Vietnam+Pro:wght@400;500;700&display=swap';
  const css = document.createElement('style');
  css.textContent = `
html:root,html:root[data-theme]{--bg:#080808;--surface:#111;--surface-2:#191919;--text:#f2eee6;--muted:#9b968c;--border:#232220;--accent:#c9ad72;--accent-text:#0b0a08;--good:#c9ad72;color-scheme:dark}
body{font-family:'Be Vietnam Pro',system-ui,sans-serif;background:#080808}
.card-title,#topbarTitle{font-family:'Playfair Display',Georgia,serif}
.card{border-radius:14px;min-width:0;max-width:100%;box-shadow:none}
.tab-panel,.tab-panel div{min-width:0}.tab-panel .card{margin-bottom:14px}
.btn.primary{background:#c9ad72;border-color:#c9ad72;color:#0b0a08}
.bottom-btn.active{color:#e6d3a3}
#themeToggleBtn{display:none}
.vh-hero{text-align:center;padding:24px 14px;margin-bottom:14px}
.vh-name{font:700 clamp(20px,6.4vw,30px)/1.4 'Playfair Display',Georgia,serif;letter-spacing:.06em;background:linear-gradient(110deg,#c9ad72 30%,#fff 45%,#cfe3ff 52%,#c9ad72 68%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vh-shine 6s linear infinite}
@keyframes vh-shine{to{background-position:-250% 0}}
.vh-hero svg{width:min(290px,100%);margin-top:14px}
.vh-time{font:500 40px 'Playfair Display',Georgia,serif;letter-spacing:.08em;font-variant-numeric:tabular-nums;margin-top:8px}
.vh-muted{color:#9b968c;font-size:14px}
.vh-slogan{margin:16px 0 0;font:500 italic 16px 'Playfair Display',Georgia,serif;color:#c9ad72}
.vh-oath summary{cursor:pointer;font:700 18px 'Playfair Display',Georgia,serif;color:#e6d3a3;text-align:center}
.vh-oath p{font:500 17px/1.85 'Playfair Display',Georgia,serif;margin:16px 0 0}
.vh-photo{margin-bottom:12px;text-align:right}.vh-photo img{display:block;width:100%;height:190px;object-fit:cover;border-radius:14px;margin-bottom:4px}
.vh-photo label{color:#9b968c;font-size:13px;cursor:pointer}
.vh-links{display:flex;flex-wrap:wrap;gap:8px}
@media(prefers-reduced-motion:reduce){.vh-name{animation:none}}`;
  document.head.append(font, css);
  const tab = document.getElementById('tab-overview');
  if (!tab) return;
  const at = (deg, r) => [100 + Math.sin(deg * Math.PI / 180) * r, 100 - Math.cos(deg * Math.PI / 180) * r];
  const romans = ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].map((n, i) => { const [x, y] = at(i * 30, 66); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Playfair Display,Georgia,serif" font-weight="700" font-size="13" fill="#10222e">${n}</text>`; }).join('');
  const minutes = Array.from({ length: 60 }, (_, i) => `<line x1="100" y1="21" x2="100" y2="${i % 5 ? 24 : 26}" stroke="#2c4757" stroke-width=".8" transform="rotate(${i * 6} 100 100)"/>`).join('');
  const stones = Array.from({ length: 12 }, (_, i) => { const [x, y] = at(i * 30 + 15, 86); return `<path d="M${x} ${y - 3.5}L${x + 3.5} ${y}L${x} ${y + 3.5}L${x - 3.5} ${y}Z" fill="#fff" stroke="#8aa0b8" stroke-width=".7"><animate attributeName="opacity" values="1;.35;1" dur="3s" begin="${i / 4}s" repeatCount="indefinite"/></path>`; }).join('');
  const hand = (id, len, w, fill) => `<polygon id="${id}" points="${100 - w},100 100,${100 - len} ${100 + w},100 100,112" fill="${fill}"/>`;
  const hero = document.createElement('div');
  hero.className = 'card vh-hero';
  hero.innerHTML = `<div class="vh-name">PHẠM NGUYỄN<br>QUỐC VŨ</div>
<svg viewBox="0 0 200 200" role="img" aria-label="Đồng hồ kim"><defs><linearGradient id="vhSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#8d949c"/><stop offset=".55" stop-color="#eef1f4"/><stop offset="1" stop-color="#5d646d"/></linearGradient><radialGradient id="vhIce" cx=".4" cy=".35"><stop offset="0" stop-color="#e4f4f8"/><stop offset="1" stop-color="#8fbccb"/></radialGradient></defs>
<rect x="191" y="90" width="9" height="20" rx="3" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="95" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="90" fill="#c9ced4"/><circle cx="100" cy="100" r="82" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="80" fill="url(#vhIce)"/>${stones}${minutes}${romans}
<text x="100" y="62" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="8" letter-spacing="2" fill="#10222e">QUỐC VŨ</text>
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

  // Ảnh riêng cho từng mục, chỉ lưu trên máy này
  document.querySelectorAll('.tab-panel').forEach(panel => {
    if (panel.id === 'tab-overview') return;
    const key = 'vuhub-photo-' + panel.id, wrap = document.createElement('div');
    wrap.className = 'vh-photo';
    wrap.innerHTML = '<img alt="Ảnh của mục" hidden><label>＋ Chọn ảnh<input type="file" accept="image/*" hidden></label>';
    panel.prepend(wrap);
    const img = wrap.querySelector('img');
    const show = src => { if (src) { img.src = src; img.hidden = false; } };
    try { show(localStorage.getItem(key)); } catch (e) {}
    wrap.querySelector('input').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const src = new Image();
      src.onload = () => {
        const k = Math.min(1, 900 / src.width), c = document.createElement('canvas');
        c.width = src.width * k; c.height = src.height * k;
        c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
        const data = c.toDataURL('image/jpeg', .75);
        show(data);
        try { localStorage.setItem(key, data); } catch (x) { alert('Máy hết chỗ lưu ảnh.'); }
        URL.revokeObjectURL(src.src);
      };
      src.src = URL.createObjectURL(file);
    });
  });
})();

// Phong cách phòng trưng bày: nền trắng, đường kẻ mảnh, đỏ đậm
(function () {
  const css = document.createElement('style');
  css.textContent = `
html:root,html:root[data-theme]{--bg:#fff;--surface:#fff;--surface-2:#f4f3f1;--text:#111;--muted:#6b6863;--border:#e3e0db;--accent:#111;--accent-text:#fff;--good:#a4111f;color-scheme:light}
body{background:#fff}
.tab-panel .card{border:0;border-bottom:1px solid var(--border);border-radius:0;background:none;padding-left:4px;padding-right:4px;margin-bottom:8px}
.card-title,.vh-oath summary,#topbarTitle{font-family:'Be Vietnam Pro',system-ui,sans-serif;font-weight:500;font-size:15px;text-transform:uppercase;letter-spacing:.18em;color:#111}
.tab-panel .btn,.tab-panel input,.tab-panel select{border-radius:0}
.btn.primary,.tab-panel .btn.primary{background:#111;border-color:#111;color:#fff}
.bottom-btn.active{color:#a4111f;background:none;box-shadow:inset 0 2px #a4111f}
.tab-panel .vh-hero{padding:32px 4px}
.vh-name{font-weight:500;background:none;color:#111;animation:none;letter-spacing:.24em;font-size:clamp(19px,5.6vw,26px)}
.vh-hero svg{margin-top:28px;filter:drop-shadow(0 18px 18px #0003)}
.vh-time{margin-top:22px}
.vh-slogan{color:#a4111f;font-style:normal;font-family:'Be Vietnam Pro',system-ui,sans-serif;font-size:12px;text-transform:uppercase;letter-spacing:.22em}
.vh-muted{color:#6b6863}
.vh-oath p{text-transform:none;letter-spacing:0}
.vh-photo img{border-radius:0}`;
  document.head.append(css);
})();
