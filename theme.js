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
`;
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
  hero.innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="Đồng hồ kim"><defs><linearGradient id="vhSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#8d949c"/><stop offset=".55" stop-color="#eef1f4"/><stop offset="1" stop-color="#5d646d"/></linearGradient><radialGradient id="vhIce" cx=".4" cy=".35"><stop offset="0" stop-color="#e4f4f8"/><stop offset="1" stop-color="#8fbccb"/></radialGradient></defs>
<rect x="191" y="90" width="9" height="20" rx="3" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="95" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="90" fill="#c9ced4"/><circle cx="100" cy="100" r="82" fill="url(#vhSteel)"/><circle cx="100" cy="100" r="80" fill="url(#vhIce)"/>${stones}${minutes}${romans}
<text x="100" y="62" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="8" letter-spacing="2" fill="#10222e">QUỐC VŨ</text>
${hand('vhH', 42, 4, '#14252f')}${hand('vhM', 62, 3, '#14252f')}${hand('vhS', 70, 1, '#8a6a2f')}<circle cx="100" cy="100" r="4" fill="url(#vhSteel)"/></svg>
<div class="vj"><div><b>Việt Nam</b><strong class="vj-vt"></strong><span class="vj-vd"></span></div><div><b lang="ja">日本（Nhật Bản）</b><strong class="vj-jt"></strong><span class="vj-jd" lang="ja"></span></div></div>
<div class="vj-read"><span class="vj-k" lang="ja"></span><button type="button" class="vj-say" aria-label="Nghe phát âm">🔊</button></div><div class="vj-r"></div><div class="vj-s"></div>`;
  tab.prepend(hero);
  const turn = (id, deg) => hero.querySelector('#' + id).setAttribute('transform', `rotate(${deg} 100 100)`);
  const tick = () => {
    // Một mốc thời gian dùng chung cho kim, số và ngày
    const t = new Date(Date.now() + 7 * 36e5), h = t.getUTCHours(), m = t.getUTCMinutes(), s = t.getUTCSeconds();
    const two = n => String(n).padStart(2, '0');
    turn('vhS', s * 6); turn('vhM', m * 6 + s / 10); turn('vhH', (h % 12) * 30 + m / 2);
    showTimes();
  };
  const H = [['れい','rei'],['いち','ichi'],['に','ni'],['さん','san'],['よ','yo'],['ご','go'],['ろく','roku'],['しち','shichi'],['はち','hachi'],['く','ku']];
  const U = [null,['いっぷん','ippun'],['にふん','nifun'],['さんぷん','sanpun'],['よんぷん','yonpun'],['ごふん','gofun'],['ろっぷん','roppun'],['ななふん','nanafun'],['はっぷん','happun'],['きゅうふん','kyūfun']];
  const T = [['',''],['じゅう','jū'],['にじゅう','nijū'],['さんじゅう','sanjū'],['よんじゅう','yonjū'],['ごじゅう','gojū']];
  const T0 = [null,['じゅっぷん','juppun'],['にじゅっぷん','nijuppun'],['さんじゅっぷん','sanjuppun'],['よんじゅっぷん','yonjuppun'],['ごじゅっぷん','gojuppun']];
  let say = '';
  function showTimes() {
    const now = new Date(), q = c => hero.querySelector(c);
    const f = (zone, loc, o) => new Intl.DateTimeFormat(loc, { timeZone: zone, ...o }).format(now);
    const hms = { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }, VN = 'Asia/Ho_Chi_Minh', JP = 'Asia/Tokyo';
    q('.vj-vt').textContent = f(VN, 'en-GB', hms); q('.vj-jt').textContent = f(JP, 'en-GB', hms);
    q('.vj-vd').textContent = f(VN, 'vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
    q('.vj-jd').textContent = f(JP, 'ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    const [h, m] = q('.vj-jt').textContent.split(':').map(Number);
    const ht = Math.floor(h / 10), hu = h % 10, mt = Math.floor(m / 10), mu = m % 10;
    const hk = T[ht][0] + (!ht || hu ? H[hu][0] : ''), hr = (T[ht][1] + ' ' + (!ht || hu ? H[hu][1] : '')).trim();
    const min = !m ? ['', ''] : !mu ? T0[mt] : [T[mt][0] + U[mu][0], (T[mt][1] + ' ' + U[mu][1]).trim()];
    say = hk + 'じ' + min[0];
    q('.vj-k').textContent = say; q('.vj-r').textContent = `${hr}-ji ${min[1]}`;
    q('.vj-s').textContent = `Nghĩa: ${h} giờ ${m ? m + ' phút' : 'đúng'}`;
  }
  hero.querySelector('.vj-say').onclick = () => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(say); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.speak(u); };
  css.textContent += `.vj{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));max-width:560px;margin:16px auto;border:1px solid #8a7440;border-radius:16px;overflow:hidden}.vj>div{padding:14px 8px;box-shadow:0 0 0 .5px #8a7440}.vj b{display:block;color:#d9bd7a;font-weight:500;font-size:14px}.vj strong{display:block;font:600 40px 'Cormorant Garamond',serif;font-variant-numeric:tabular-nums lining-nums}.vj span{font-size:12px;color:#b9c3d6}.vj-read{display:flex;justify-content:center;align-items:center;gap:12px}.vj-k{font-size:22px}.vj-say{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid #d9bd7a;background:none;cursor:pointer;font-size:20px}.vj-r{font-size:13px;color:#b9c3d6}.vj-s{font-size:13px;color:#d9bd7a;margin-top:4px}`;
  tick(); setInterval(tick, 1000);
  const oath = document.createElement('details');
  oath.className = 'card vh-oath';
  oath.innerHTML = '<summary>Lời thề · 誓い</summary><div class="vo-vi"><p>Những ngày túi rỗng, chưa kịp giận, ta đã thấy mình nhỏ bé.</p><p>Bị xem nhẹ, cũng chỉ biết mỉm cười cho qua.</p><p>Nỗi uất ấy, ta đã nuốt vào lòng không biết bao lần.</p><p>Không có ai để tựa, vậy cũng được.</p><p>Ngã xuống, sẽ chẳng có bàn tay nào đưa ra.</p><p>Vì thế, từ nay không biện bạch nữa.</p><p>Ta sẽ lặng lẽ vươn lên, đến nơi không còn phải cúi đầu vì đồng tiền.</p></div><h3>誓い</h3><div class="vo-ja" lang="ja"><p><ruby>金<rt>かね</rt></ruby>なき<ruby>日<rt>ひ</rt></ruby>には、<ruby>怒<rt>いか</rt></ruby>りよりも<ruby>先<rt>さき</rt></ruby>に、<ruby>己<rt>おのれ</rt></ruby>の<ruby>小<rt>ちい</rt></ruby>ささを<ruby>知<rt>し</rt></ruby>った。<small>Kane naki hi ni wa, ikari yori mo saki ni, onore no chiisasa o shitta.</small></p><p><ruby>軽<rt>かろ</rt></ruby>んじられても、<ruby>笑<rt>わら</rt></ruby>って<ruby>受<rt>う</rt></ruby>け<ruby>流<rt>なが</rt></ruby>すほかなかった。<small>Karonjirarete mo, waratte ukenagasu hoka nakatta.</small></p><p>あの<ruby>悔<rt>くや</rt></ruby>しさを、<ruby>幾度<rt>いくど</rt></ruby>となく<ruby>胸<rt>むね</rt></ruby>の<ruby>奥<rt>おく</rt></ruby>へ<ruby>飲<rt>の</rt></ruby>み<ruby>込<rt>こ</rt></ruby>んできた。<small>Ano kuyashisa o, ikudo to naku mune no oku e nomikonde kita.</small></p><p><ruby>頼<rt>たよ</rt></ruby>る<ruby>者<rt>もの</rt></ruby>がいないなら、それでいい。<small>Tayoru mono ga inai nara, sore de ii.</small></p><p><ruby>倒<rt>たお</rt></ruby>れても、<ruby>差<rt>さ</rt></ruby>し<ruby>伸<rt>の</rt></ruby>べられる<ruby>手<rt>て</rt></ruby>はない。<small>Taorete mo, sashinoberareru te wa nai.</small></p><p>ゆえに、もう<ruby>言<rt>い</rt></ruby>い<ruby>訳<rt>わけ</rt></ruby>はしない。<small>Yue ni, mou iiwake wa shinai.</small></p><p><ruby>金<rt>かね</rt></ruby>のために<ruby>頭<rt>こうべ</rt></ruby>を<ruby>垂<rt>た</rt></ruby>れずに<ruby>済<rt>す</rt></ruby>むその<ruby>場所<rt>ばしょ</rt></ruby>まで、<ruby>静<rt>しず</rt></ruby>かに<ruby>這<rt>は</rt></ruby>い<ruby>上<rt>あ</rt></ruby>がってみせる。<small>Kane no tame ni koube o tarezu ni sumu sono basho made, shizuka ni haiagatte miseru.</small></p></div><button type="button" class="btn sm">Ẩn / hiện Romaji</button>';
  oath.querySelector('button').onclick = () => oath.classList.toggle('no-ro');
  hero.after(oath);

  // Đổi yên và liên kết báo ở tab Đi Nhật
  const japan = document.getElementById('tab-japan');
  if (japan) {
    const box = document.createElement('div');
    box.className = 'card';
    box.innerHTML = '<div class="card-header"><h2 class="card-title">Đổi Yên & báo chí</h2></div><input type="text" inputmode="numeric" autocomplete="off" placeholder="Nhập số Yên (¥)" style="width:100%;padding:10px;font-size:16px;border-radius:8px;border:1px solid var(--border);background:var(--surface-2);color:var(--text)"><p class="vh-muted">Nhập số tiền để đổi sang đồng.</p><div class="vh-links">' +
      [['VnExpress: Nhật Bản','https://news.google.com/search?q=Nh%E1%BA%ADt%20B%E1%BA%A3n%20VnExpress&hl=vi&gl=VN&ceid=VN:vi'],['NHK tiếng Việt','https://www3.nhk.or.jp/nhkworld/vi/news/'],['Tuổi Trẻ','https://tuoitre.vn/'],['Cục QL lao động ngoài nước','https://dolab.gov.vn/']].map(l => `<a class="btn sm" target="_blank" rel="noopener noreferrer" href="${l[1]}">${l[0]} ↗</a>`).join('') + '</div>';
    japan.prepend(box);
    const input = box.querySelector('input'), out = box.querySelector('p');
    let toYen = false; // false: Yên → Việt, true: Việt → Yên
    const swap = document.createElement('button');
    swap.type = 'button'; swap.className = 'btn sm'; swap.style.marginBottom = '8px';
    const label = () => {
      swap.textContent = toYen ? '⇄ Đang đổi: Việt → Yên' : '⇄ Đang đổi: Yên → Việt';
      input.placeholder = toYen ? 'Nhập số tiền Việt (₫)' : 'Nhập số Yên (¥)';
    };
    swap.onclick = () => { requestId++; toYen = !toYen; label(); input.value = ''; out.textContent = 'Nhập số tiền để đổi.'; };
    label(); input.before(swap); out.textContent = 'Nhập số tiền để đổi.';
    function formatMoneyInput(el,typing){let raw=el.value;let pos=el.selectionStart??raw.length;if(typing&&/^0+$/.test(raw)){raw='1'+raw;pos++;el.value=raw;}const all=raw.replace(/[^0-9]/g,'');const stripped=all.replace(/^0+(?=\d)/,'');const removed=all.length-stripped.length;const digits=stripped.slice(0,13);const left=Math.max(0,Math.min(digits.length,raw.slice(0,pos).replace(/[^0-9]/g,'').length-removed));const formatted=digits.replace(/\B(?=(\d{3})+(?!\d))/g,',');if(raw!==formatted)el.value=formatted;let at=0,count=0;while(at<formatted.length&&count<left){if(/\d/.test(formatted[at]))count++;at++}if(pos===raw.length)at=formatted.length;el.setSelectionRange(at,at);return digits;}
    let requestId=0;
    input.addEventListener('input', async (ev) => {
      const current=++requestId; const amount = Number(formatMoneyInput(input, ev.inputType === 'insertText'));
      try {
        const d = await (await fetch('./data/news.json', { cache: 'no-store' })).json();
        if(current!==requestId)return;
        const rate = d.jpy_vnd_rate || d.jpy_vnd;
        const result = toYen ? `${Math.round(amount / rate).toLocaleString('vi-VN')} ¥` : `${Math.round(amount * rate).toLocaleString('vi-VN')} ₫`;
        out.textContent = rate && amount > 0 ? `≈ ${result} (1 ¥ = ${rate} ₫, tham khảo)` : 'Nhập số tiền để đổi.';
      } catch (err) { if(current!==requestId)return; out.textContent = 'Chưa tải được tỷ giá, hãy thử lại khi có mạng.'; }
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
@keyframes vh-twinkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:.85;transform:scale(1.3) rotate(45deg)}}`;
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
  const RULES = ["Ngày nhận lương, chia làm ba: hóa đơn, tiêu vặt, tiết kiệm.", "Đừng đứng ra bảo lãnh cho ai, kể cả anh em ruột.", "Cuối tuần chi bằng tiền mặt, bạn sẽ tiêu ít hơn.", "Trả góp cũng là nợ. Tránh được thì tránh.", "Mỗi năm so lại bảo hiểm và gói cước điện thoại.", "Thứ mất giá ngay khi rời cửa hàng thì mua đồ cũ.", "Giữ phiếu lương và hóa đơn quan trọng trong 5 năm.", "Đừng đi mua sắm khi đang buồn.", "Đừng đến nhà ai mà đi tay không.", "Tin quan trọng thì gọi điện, đừng nhắn.", "Được khen, chỉ cần nói “cảm ơn”.", "Đừng nói “đã bảo rồi mà”.", "Đừng giải quyết cãi nhau qua tin nhắn.", "Ghi sinh nhật người thân và gọi đúng ngày.", "Khi ai cho thấy con người thật, hãy tin ngay lần đầu.", "Rời bữa tiệc trước khi phải xin lỗi vào hôm sau.", "Quen đủ sáu tháng hãy giới thiệu với bố mẹ.", "Không để điện thoại trên bàn ăn.", "Để điện thoại ngủ ngoài phòng ngủ.", "Tắm nước lạnh 30 giây nếu sức khỏe cho phép; có bệnh tim, huyết áp thì hỏi bác sĩ.", "Bữa nào cũng có rau.", "Bữa sáng ít đường.", "Giãn cơ 10 phút trước khi ngủ.", "Tắt TV lúc 10 giờ tối.", "Đau kéo dài hơn hai tuần thì đi khám.", "Ra ngoài 20 phút mỗi sáng.", "Không đọc email công việc sau 7 giờ tối.", "Ghi lại thành tích ở chỗ làm để dùng khi xin tăng lương.", "Dậy đúng giờ mỗi ngày và ngủ cho đủ.", "Mỗi năm xin tăng lương một lần, có số liệu.", "Đi phỏng vấn đừng nói xấu sếp cũ.", "Việc gì dưới hai phút thì làm ngay.", "Học một khóa sơ cứu.", "Dọn phòng 5 phút trước khi ngủ.", "Gửi chìa khóa dự phòng cho người bạn tin tưởng.", "Nhờ ông bà kể chuyện đời mình và ghi âm lại.", "Sống ở một thành phố khác ít nhất một lần.", "Đừng để ai giữ quyền quản lý tiền của bạn.", "Biết giặt đồ, ủi áo và đơm cúc.", "Không ai đến cứu bạn đâu. Đời mình, mình tự xây.", "Đọc kỹ hợp đồng trước khi ký, chưa hiểu thì hỏi.", "Hẹn giờ nào thì đến sớm năm phút.", "Mượn gì trả đúng hẹn, trả nguyên vẹn.", "Chưa rõ việc thì hỏi lại, đừng đoán.", "Giữ bản sao giấy tờ tùy thân ở nơi an toàn."];
  const css = document.createElement('style');
  css.textContent = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500&display=swap');
.vh-adv{position:relative;width:100%;box-sizing:border-box;margin-top:14px;padding:20px 18px;border-radius:18px;background:linear-gradient(160deg,#121d34,#0a1020);border:1px solid #d7b86a88;text-align:center;cursor:pointer;transition:transform .25s}
.vh-adv p{margin:8px 0 0;font:italic 500 21px/1.6 'Playfair Display',Georgia,serif;background:linear-gradient(100deg,#d9bd7d 30%,#fff6d8 50%,#d9bd7d 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vh-sh 4s linear infinite}
@keyframes vh-sh{to{background-position:-250% 0}}
.vh-adv::before,.vh-adv::after{content:'✦';position:absolute;color:#ffe7a3;animation:vh-tw 2.4s ease-in-out infinite}.vh-adv::before{left:14px;top:10px}.vh-adv::after{right:16px;bottom:10px;animation-delay:1.2s}
@keyframes vh-tw{0%,100%{opacity:.1;transform:scale(.6)}50%{opacity:1;transform:scale(1.3) rotate(90deg)}}
.vh-flip{animation:vh-fl .7s}@keyframes vh-fl{from{transform:perspective(800px) rotateX(-70deg)}}
.vh-burst{position:fixed;width:7px;height:7px;background:#ffd978;pointer-events:none;z-index:70;animation:vh-bu .9s ease-out forwards}@keyframes vh-bu{to{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}`;
  document.head.append(css);
  const day = () => Math.floor((Date.now() + 7 * 36e5) / 864e5);
  const make = (title, list) => {
    const d = document.createElement('div'); d.className = 'vh-adv'; let step = 0, seen = '';
    const draw = () => { const i = (day() + step) % list.length, key = title + i; if (key === seen) return; seen = key; d.innerHTML = `<div class="vh-muted">${title}</div><p>${list[i]}</p>`; };
    d.onclick = e => {
      step++; draw(); d.classList.remove('vh-flip'); void d.offsetWidth; d.classList.add('vh-flip');
      for (let k = 0; k < 22; k++) { const s = document.createElement('i'), a = k * .286, r = 50 + Math.random() * 80; s.className = 'vh-burst'; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px`; document.body.append(s); setTimeout(() => s.remove(), 900); }
    };
    hero.append(d); draw(); return draw;
  };
  const draws = [make('Lời khuyên hôm nay', tips.map(t => t[1])), make('Quy tắc nên biết hôm nay', RULES)];
  const show = () => draws.forEach(f => f());
  setInterval(show, 60000);
})();
