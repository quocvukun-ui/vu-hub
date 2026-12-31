// Giờ Nhật, chữ chạy, tiến độ ngày và điệp viên mini
(function () {
  const $ = s => document.querySelector(s);
  const make = (tag, cls, html = '') => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const font = make('link'); font.rel = 'stylesheet'; font.href = 'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&display=swap';
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.head.append(font, make('style', '', `
.vh-oath summary{font:700 24px 'Cormorant Garamond',serif;color:#e8d5a4}
.vo-vi p{font:italic 500 21px/1.6 'Cormorant Garamond',serif;text-align:center;margin:6px 0}
.vh-oath h3{font:700 26px 'Shippori Mincho',serif;text-align:center;color:#d4b677}
.vo-ja p{font:500 18px/2.2 'Shippori Mincho',serif;text-align:center}.vo-ja small{display:block;font:12px/1.5 Montserrat,sans-serif;color:var(--muted)}.no-ro small{display:none}
.vu-jp{font:600 26px 'Cormorant Garamond',serif;color:#d4b677;text-align:center;letter-spacing:1px}
.vu-run{position:fixed;left:0;right:0;bottom:0;z-index:30;overflow:hidden;white-space:nowrap;background:#070c16ee;border-top:1px solid #d4b67755;padding:4px 0 calc(4px + env(safe-area-inset-bottom,0px))}
.vu-run div{display:inline-block;padding-left:100%;animation:vu 25s linear infinite;font:italic 600 18px 'Cormorant Garamond',serif;color:#e8d5a4}.vu-run a{color:inherit}.vu-run:hover div{animation-play-state:paused}
@keyframes vu{to{transform:translateX(-100%)}}@media(prefers-reduced-motion:reduce){.vu-run div{animation:none;padding:0;width:100%;text-align:center}}
body{padding-bottom:36px}
.vu-days{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.vu-days i{aspect-ratio:1;border-radius:4px;background:#ffffff14}.vu-3d{height:240px}`));

  // Giờ Nhật
  const after = $('.vh-hero .vh-muted');
  if (after) {
    const jp = make('div', 'vu-jp'); after.after(jp);
    const tick = () => { const o = { timeZone: 'Asia/Tokyo' }, d = new Date(); jp.textContent = `日本 ${d.toLocaleTimeString('en-GB', o)} · ${d.toLocaleDateString('vi-VN', { ...o, weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}`; };
    tick(); setInterval(tick, 1000);
  }

  // Chữ chạy (ghép email lúc hiển thị để tránh bot đơn giản)
  const mail = ['quocvukun', 'gmail.com'].join('@');
  const run = make('div', 'vu-run', `<div>✦ Phạm Nguyễn Quốc Vũ ✦ <a href="mailto:${mail}">${mail}</a> ✦</div>`);
  document.body.append(run);
  const nav = [...document.querySelectorAll('nav,aside')].find(n => { const s = getComputedStyle(n), r = n.getBoundingClientRect(); return s.position === 'fixed' && r.top > innerHeight / 2; });
  if (nav) run.style.bottom = nav.offsetHeight + 'px';

  // Tiến độ ngày + nhân vật
  const tab = $('#tab-japanese'), hero = tab && tab.querySelector('.q-hero');
  if (!hero) return;
  const card = make('div', 'card', '<h2 class="card-title">Điệp viên của bạn</h2><div class="vu-3d"></div><p class="vu-goal"></p><div class="q-bar"><i></i></div><div class="vu-days"></div>');
  hero.after(card);
  const quest = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')).quest || {}; } catch (e) { return {}; } };
  const level = () => Math.floor((quest().xp || 0) / 100) + 1;
  const stage = l => l >= 10 ? 4 : l >= 8 ? 3 : l >= 5 ? 2 : l >= 3 ? 1 : 0;
  function progress() {
    const days = quest().days || {};
    const xp = back => (days[new Date(Date.now() + 7 * 36e5 - back * 864e5).toISOString().slice(0, 10)] || {}).xp || 0;
    const now = xp(0);
    card.querySelector('.vu-goal').textContent = `Hôm nay ${now}/20 XP${now >= 20 ? ' · Đạt mục tiêu!' : ''}`;
    card.querySelector('.q-bar i').style.width = Math.min(now * 5, 100) + '%';
    card.querySelector('.vu-days').innerHTML = Array.from({ length: 30 }, (_, i) => { const v = xp(29 - i); return `<i title="${v} XP" style="${v ? `background:rgba(212,182,119,${Math.min(.3 + v / 30, 1)})` : ''}"></i>`; }).join('');
  }
  progress(); setInterval(progress, 2000);

  const script = make('script'); script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  script.onerror = () => { card.querySelector('.vu-3d').textContent = 'Cần có mạng để hiện nhân vật 3D.'; };
  script.onload = () => {
    const box = card.querySelector('.vu-3d'), T = THREE;
    let gl; try { gl = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { box.textContent = 'Máy này không hỗ trợ 3D.'; return; }
    gl.setPixelRatio(Math.min(devicePixelRatio, 2)); box.append(gl.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, .1, 50);
    cam.position.set(0, 1.6, 7); cam.lookAt(0, 1.5, 0);
    const sun = new T.DirectionalLight(0xffffff, .8); sun.position.set(2, 4, 5);
    scene.add(sun, new T.AmbientLight(0xffffff, .6));
    let man, shown = -1, lastW = 0;
    function build(s) {
      const g = new T.Group();
      const add = (geo, color, x, y, z = 0) => { const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color, roughness: .6 })); m.position.set(x, y, z); g.add(m); return m; };
      const cube = (w, h, d) => new T.BoxGeometry(w, h, d), ball = r => new T.SphereGeometry(r, 24, 18);
      const suit = [0xf2f2f2, 0x46566e, 0x14171f, 0x14171f, 0xf4f0e6][s], skin = 0xf0c29a;
      [-.22, .22].forEach(x => { add(cube(.3, .7, .3), 0x1b2233, x, .4); add(cube(.34, .14, .46), 0x050505, x, .07, .07); });
      add(cube(.9, .9, .5), suit, 0, 1.2);
      add(cube(.26, .7, .04), s ? 0xffffff : suit, 0, 1.28, .26);
      add(cube(.34, .13, .08), s === 4 ? 0x111111 : 0x8a1f2b, 0, 1.6, .3);
      [-.58, .58].forEach(x => { add(cube(.2, .75, .24), suit, x, 1.24); add(ball(.13), skin, x, .78); });
      add(ball(.62), skin, 0, 2.22);
      add(new T.SphereGeometry(.65, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2.6), 0x1a120c, 0, 2.27).rotation.x = -.25;
      [-.21, .21].forEach(x => add(s >= 3 ? cube(.3, .15, .06) : ball(.065), 0x080808, x, 2.22, .6));
      if (s >= 3) add(cube(.14, .1, .26), 0xd4b677, .58, .94);
      if (s === 4) add(new T.TorusGeometry(.9, .04, 8, 48), 0xd4b677, 0, .02).rotation.x = Math.PI / 2;
      g.scale.setScalar(.72 + s * .08);
      return g;
    }
    (function loop(t = 0) {
      requestAnimationFrame(loop);
      if (!box.offsetParent || document.hidden) return;
      const s = stage(level()), w = box.clientWidth;
      if (s !== shown) { if (man) scene.remove(man); man = build(s); scene.add(man); shown = s; }
      if (w !== lastW) { lastW = w; gl.setSize(w, 240, false); gl.domElement.style.width = '100%'; cam.aspect = w / 240; cam.updateProjectionMatrix(); }
      if (!still) {
        man.rotation.y = Math.sin(t / 1400) * .5;
        man.position.y = card.querySelector('.vu-goal').textContent.includes('Đạt') ? Math.abs(Math.sin(t / 250)) * .15 : 0;
      }
      gl.render(scene, cam);
    })();
  };
  document.head.append(script);
})();

// Nút tắt/bật hiệu ứng trang trí
(function () {
  const tab = document.getElementById('tab-overview');
  if (!tab) return;
  const css = document.createElement('style');
  css.textContent = '.no-fx #vh-sky,.no-fx .vu-run,.no-fx .card:has(.vu-3d){display:none!important}.no-fx .vh-name{animation:none!important}.no-fx{padding-bottom:0}';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'btn'; b.style.width = '100%';
  let off = false;
  try { off = localStorage.getItem('vuhub-nofx') === '1'; } catch (e) {}
  const paint = () => { document.body.classList.toggle('no-fx', off); b.textContent = off ? 'Bật hiệu ứng' : 'Tắt hiệu ứng'; };
  b.onclick = () => { off = !off; try { localStorage.setItem('vuhub-nofx', off ? '1' : '0'); } catch (e) {} paint(); };
  document.head.append(css); tab.append(b); paint();
})();
