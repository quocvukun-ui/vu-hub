// Giao diện "quý ông": đen, ngà, champagne
(function () {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Be+Vietnam+Pro:wght@400;500;700&display=swap';
  const css = document.createElement('style');
  css.textContent = `
html:root,html:root[data-theme]{--bg:#060606;--surface:#101010;--surface-2:#1a1a1a;--text:#f2eee6;--muted:#9b968c;--border:#2b2822;--accent:#c9ad72;--accent-text:#0b0a08;--good:#c9ad72;color-scheme:dark}
body{font-family:'Be Vietnam Pro',system-ui,sans-serif;background:radial-gradient(120% 60% at 50% 0,#1c1b19,#060606 70%) fixed}
h1,h2,.card-title,.brand-title,#topbarTitle{font-family:'Playfair Display',Georgia,serif;letter-spacing:.01em}
.card{border-radius:6px;border-color:var(--border);box-shadow:inset 0 1px 0 #ffffff0d}
.btn,.icon-btn{border-radius:4px;transition:transform .12s,border-color .2s}
.btn:active,.icon-btn:active,.bottom-btn:active{transform:scale(.95)}
.btn.primary{background:linear-gradient(135deg,#e6d3a3,#a88c52);border-color:#c9ad72;color:#0b0a08}
.bottom-btn.active{color:#e6d3a3;box-shadow:inset 0 2px #c9ad72}
input[type=checkbox],input[type=range]{accent-color:#c9ad72}
.tab-panel.active{animation:vh-in .35s ease-out}
@keyframes vh-in{from{opacity:0;transform:translateY(8px)}}
.vh-hero{position:relative;overflow:hidden;text-align:center;padding:22px 16px;margin-bottom:14px;border:1px solid var(--border);border-radius:6px;background:#000}
.vh-hero::before{content:'';position:absolute;inset:0;background:url(icon-512.png) center/cover;filter:grayscale(1);opacity:.28}
.vh-hero>*{position:relative}
.vh-hero svg{width:170px;max-width:100%}
.vh-hero p{margin:10px 0 0;font:500 17px 'Playfair Display',Georgia,serif;color:#f2eee6}
@media(prefers-reduced-motion:reduce){.tab-panel.active{animation:none}}`;
  document.head.append(font, css);
  const tab = document.getElementById('tab-overview');
  if (!tab) return;
  const ticks = Array.from({ length: 60 }, (_, i) => `<line x1="100" y1="12" x2="100" y2="${i % 5 ? 17 : 25}" stroke="#c9ad72" stroke-width="${i % 5 ? 1 : 3}" transform="rotate(${i * 6} 100 100)"/>`).join('');
  const hand = (id, len, w, color) => `<line id="${id}" x1="100" y1="112" x2="100" y2="${100 - len}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const hero = document.createElement('div');
  hero.className = 'vh-hero';
  hero.innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="Đồng hồ giờ Việt Nam"><circle cx="100" cy="100" r="95" fill="#0a0a0acc" stroke="#c9ad72" stroke-width="3"/>${ticks}${hand('vhH', 45, 5, '#f2eee6')}${hand('vhM', 66, 3, '#f2eee6')}${hand('vhS', 72, 1.5, '#c9ad72')}<circle cx="100" cy="100" r="5" fill="#c9ad72"/></svg><p>Kỷ luật hôm nay, phong độ ngày mai.</p>`;
  tab.prepend(hero);
  const turn = (id, deg) => hero.querySelector('#' + id).setAttribute('transform', `rotate(${deg} 100 100)`);
  const tick = () => {
    const t = new Date(Date.now() + 7 * 36e5); // UTC+7
    const s = t.getUTCSeconds(), m = t.getUTCMinutes() + s / 60;
    turn('vhS', s * 6); turn('vhM', m * 6); turn('vhH', (t.getUTCHours() % 12 + m / 60) * 30);
  };
  tick(); setInterval(tick, 1000);
})();

// Cá nhân hoá: tên khắc kim cương và lời thề
(function () {
  const css = document.createElement('style');
  css.textContent = `
.vh-name{font:700 clamp(34px,12vw,56px)/1.25 'Playfair Display',Georgia,serif;letter-spacing:.08em;text-align:center;white-space:nowrap;background:linear-gradient(110deg,#8f8f95 0,#fff 18%,#b9c4cf 30%,#fff 42%,#c9ad72 60%,#fff 78%,#8f8f95 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 #000);animation:vh-shine 5s linear infinite}
@keyframes vh-shine{to{background-position:-220% 0}}
.vh-sign{text-align:center;color:#c9ad72;font:500 13px 'Playfair Display',Georgia,serif;letter-spacing:.2em;margin:0 0 12px}
.vh-oath summary{cursor:pointer;font:700 20px 'Playfair Display',Georgia,serif;color:#e6d3a3;text-align:center}
.vh-oath p{font:500 17px/1.85 'Playfair Display',Georgia,serif;margin:16px 0 0}
@media(prefers-reduced-motion:reduce){.vh-name{animation:none}}`;
  document.head.append(css);
  const hero = document.querySelector('.vh-hero');
  if (!hero) return;
  const name = document.createElement('div');
  name.className = 'vh-name';
  name.textContent = '◆ QUỐC VŨ ◆';
  name.style.fontSize = 'clamp(26px,8.5vw,48px)';
  hero.prepend(name);
  document.querySelectorAll('.tab-panel').forEach(p => {
    if (p.id === 'tab-overview') return;
    const s = document.createElement('div');
    s.className = 'vh-sign';
    s.textContent = '◆ QUỐC VŨ ◆';
    p.prepend(s);
  });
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
  oath.className = 'card vh-oath mt-14';
  const title = document.createElement('summary');
  title.textContent = 'Lời thề với chính mình';
  oath.append(title, ...text.map(t => Object.assign(document.createElement('p'), { textContent: t })));
  hero.after(oath);
})();
