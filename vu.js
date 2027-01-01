// Giờ Nhật, chữ chạy, tiến độ ngày và điệp viên mini
(function () {
  const $ = s => document.querySelector(s);
  const make = (tag, cls, html = '') => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const font = make('link'); font.rel = 'stylesheet'; font.href = 'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&display=swap';
  document.head.append(font, make('style', '', `
.vh-oath summary{font:700 24px 'Cormorant Garamond',serif;color:#e8d5a4}
.vo-vi p{font:italic 500 21px/1.6 'Cormorant Garamond',serif;text-align:center;margin:6px 0}
.vh-oath h3{font:700 26px 'Shippori Mincho',serif;text-align:center;color:#d4b677}
.vo-ja p{font:500 18px/2.2 'Shippori Mincho',serif;text-align:center}.vo-ja small{display:block;font:12px/1.5 Montserrat,sans-serif;color:var(--muted)}.no-ro small{display:none}
.vu-jp{font:600 26px 'Cormorant Garamond',serif;color:#d4b677;text-align:center;letter-spacing:1px}
.vu-run{position:fixed;left:0;right:0;top:76%;z-index:-1;overflow:hidden;pointer-events:none;opacity:.09}
.vu-run div{text-align:center;white-space:nowrap;font:700 min(13vw,72px)/1.3 'Shippori Mincho',serif;color:#e8d5a4}
@keyframes vu{to{transform:translateX(-50%)}}
.vu-days{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.vu-days i{aspect-ratio:1;border-radius:4px;background:#ffffff14}.vu-3d{height:240px}`));

  // Giờ Nhật
  const after = $('.vh-hero .vh-muted');
  if (after) {
    const jp = make('div', 'vu-jp'); after.after(jp);
    const tick = () => { const o = { timeZone: 'Asia/Tokyo' }, d = new Date(); jp.textContent = `日本 ${d.toLocaleTimeString('en-GB', o)} · ${d.toLocaleDateString('vi-VN', { ...o, weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}`; };
    tick(); setInterval(tick, 1000);
  }

  // Chữ chạy mờ dưới nền (2 bản giống nhau để nối vòng liền mạch)
  // Câu đứng yên: 継続は力なり (kiên trì chính là sức mạnh)
  const run = make('div', 'vu-run', '<div lang="ja">継続は力なり</div>');
  run.setAttribute('aria-hidden', 'true');
  document.body.append(run);
  const nav = [...document.querySelectorAll('nav,aside')].find(n => { const s = getComputedStyle(n), r = n.getBoundingClientRect(); return s.position === 'fixed' && r.top > innerHeight / 2; });
  if (nav) run.style.bottom = nav.offsetHeight + 'px';

  // Tiến độ ngày + nhân vật
  const tab = $('#tab-japanese'), hero = tab && tab.querySelector('.q-hero');
  if (!hero) return;
  const card = make('div', 'card', '<h2 class="card-title">Điệp viên Vũ</h2><div class="vu-3d"></div><p class="vu-goal"></p><div class="q-bar"><i></i></div><div class="vu-days"></div>');
  hero.after(card);
  const quest = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')).quest || {}; } catch (e) { return {}; } };
  const level = () => Math.floor((quest().xp || 0) / 100) + 1;
  const stage = l => [1, 3, 5, 8, 10, 13, 16, 20, 25, 30].filter(m => l >= m).length - 1;
  function progress() {
    const days = quest().days || {};
    const xp = back => (days[new Date(Date.now() + 7 * 36e5 - back * 864e5).toISOString().slice(0, 10)] || {}).xp || 0;
    const now = xp(0);
    card.querySelector('.vu-goal').textContent = `Hôm nay ${now}/20 XP${now >= 20 ? ' · Đạt mục tiêu!' : ''}`;
    card.querySelector('.q-bar i').style.width = Math.min(now * 5, 100) + '%';
    card.querySelector('.vu-days').innerHTML = Array.from({ length: 30 }, (_, i) => { const v = xp(29 - i); return `<i title="${v} XP" style="${v ? `background:rgba(212,182,119,${Math.min(.3 + v / 30, 1)})` : ''}"></i>`; }).join('');
  }
  progress(); setInterval(progress, 2000);

  // Xem trước 10 bậc trưởng thành (chỉ để xem, không cộng XP)
  const RANKS = [[1, 'Tập sự', 'vest cơ bản'], [3, 'Trinh sát', 'thêm huy hiệu'], [5, 'Đặc vụ', 'thêm mũ'], [8, 'Đặc vụ cao cấp', 'thêm kính đen và vali'], [10, 'Điệp viên bạch kim', 'vest trắng'], [13, 'Chỉ huy', 'thêm áo choàng'], [16, 'Đội trưởng mật vụ', 'thêm cầu vai vàng'], [20, 'Bậc thầy bóng đêm', 'thêm vòng sáng dưới chân'], [25, 'Huyền thoại', 'thêm tinh thể bay quanh'], [30, 'Tối thượng', 'vương miện và áo choàng đỏ']];
  const levels = make('details', '', '<summary style="cursor:pointer;margin-top:12px">Xem trước các cấp trưởng thành</summary>');
  const chips = make('div', ''), info = make('p', 'small muted');
  chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:10px';
  const show = i => {
    window.vuStage = i;
    [...chips.children].forEach((b, n) => b.classList.toggle('primary', n === i));
    back.hidden = i == null;
    info.textContent = i == null ? `Bạn đang ở cấp ${level()}. Bấm một cấp để xem trước.` : `Cấp ${RANKS[i][0]} · ${RANKS[i][1]}: ${RANKS[i][2]}. Cần tổng ${(RANKS[i][0] - 1) * 100} XP.`;
  };
  RANKS.forEach(([lv], i) => { const b = make('button', 'btn sm'); b.type = 'button'; b.textContent = `Cấp ${lv}`; b.onclick = () => { show(i); card.querySelector('.vu-3d')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }; chips.append(b); });
  const back = make('button', 'btn sm'); back.type = 'button'; back.textContent = 'Về cấp hiện tại'; back.onclick = () => show(null);
  levels.append(chips, info, back);
  levels.addEventListener('toggle', () => show(null));
  card.append(levels);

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
    const viewing = () => card.contains(box) ? window.vuStage : null; // chỉ xem trước trong thẻ, không ảnh hưởng shop
    const wear = () => { if (viewing() != null) return {}; if (window.vuPreview) return window.vuPreview; try { return JSON.parse(localStorage.getItem('vuhub-extra')).shop.vuLook || {}; } catch (e) { return {}; } };
    function build(s) {
      const W = wear(), pk = W.pk || '', isHat = pk.startsWith('Mũ');
      const g = new T.Group(), P = {};
      const mesh = (geo, color, p, x, y, z = 0) => { const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color, roughness: .45, metalness: .15 })); m.position.set(x, y, z); p.add(m); return m; };
      const B = (w, h, d) => new T.BoxGeometry(w, h, d), S = r => new T.SphereGeometry(r, 28, 20), C = (a, b, h) => new T.CylinderGeometry(a, b, h, 20);
      const suit = W.ao || [0x1c2333,0x2a3a5c,0x24403a,0x14171f,0xf4f0e6,0x5a1420,0x14306b,0x3d1d63,0x101014,0xb8923f][s], skin = 0xf0c29a, hand = pk === 'Găng tay da' ? '#15171d' : skin;
      const limb = (x, y, r, len, end, color, cloth = suit) => { const j = new T.Group(); j.position.set(x, y, 0); g.add(j); mesh(C(r, r * .85, len), cloth, j, 0, -len / 2); mesh(end, color, j, 0, -len, .04); return j; };
      P.legL = limb(-.2, .95, .16, .85, B(.26, .14, .44), 0x050505, W.quan || suit); P.legR = limb(.2, .95, .16, .85, B(.26, .14, .44), 0x050505, W.quan || suit);
      P.torso = new T.Group(); g.add(P.torso);
      mesh(C(.46, .34, .95), suit, P.torso, 0, 1.42).scale.z = .62;
      const N = W.n || {}, has = (c, re) => re.test(N[c] || '');
      const tilt = (m, z) => { m.rotation.z = z; return m; };
      mesh(B(.24, .6, .04), 0xffffff, P.torso, 0, 1.56, .29);
      [-1, 1].forEach(d => tilt(mesh(B(.13, .6, .05), W.ao2 || 0x2f3a55, P.torso, d * .17, 1.6, .31), -d * .3));
      if (has('ao', /Tuxedo|casino|nhung|rêu|tím/)) { [-1, 1].forEach(d => tilt(mesh(new T.ConeGeometry(.08, .16, 4), W.ao2 === W.ao ? 0x111111 : 0x0b0b0b, P.torso, d * .09, 1.82, .34), d * Math.PI / 2)); }
      else { mesh(B(.09, .08, .06), W.ao2 || 0x9b1c2e, P.torso, 0, 1.82, .33); mesh(B(.1, .42, .04), 0x9b1c2e, P.torso, 0, 1.57, .33); }
      [1.22, 1.08].forEach(y => mesh(S(.035), 0xd4b677, P.torso, 0, y, .27));
      mesh(C(.34, .33, .1), 0x0a0a0a, P.torso, 0, .97).scale.z = .66; mesh(B(.12, .08, .05), 0xd4b677, P.torso, 0, .97, .22);
      mesh(C(.15, .17, .22), skin, P.torso, 0, 1.96);
      if (has('ao', /sọc|da|Giáp/)) [-.3, -.22, .22, .3].forEach(x => mesh(B(.022, .62, .02), W.ao2, P.torso, x, 1.45, .26));
      if (has('ao', /Giáp/)) [1.2, 1.4].forEach(y => mesh(B(.6, .14, .06), 0x39434b, P.torso, 0, y, .3));
      if (has('quan', /sọc|viền|đua/)) [P.legL, P.legR].forEach((l, i) => mesh(B(.04, .8, .06), W.quan2, l, i ? .14 : -.14, -.42, .04));
      if (has('quan', /túi/)) [P.legL, P.legR].forEach((l, i) => mesh(B(.1, .22, .2), W.quan2, l, i ? .15 : -.15, -.45));
      P.armL = limb(-.54, 1.8, .12, .78, S(.13), hand); P.armR = limb(.54, 1.8, .12, .78, S(.13), hand);
      P.head = new T.Group(); P.head.position.set(0, 2.35, 0); g.add(P.head);
      mesh(S(.46), skin, P.head, 0, 0);
      mesh(new T.SphereGeometry(.49, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2.5), 0x17100b, P.head, 0, .03).rotation.x = -.3;
      [-.17, .17].forEach(x => { mesh(S(.055), 0xffffff, P.head, x, .03, .42); mesh(S(.03), 0x17100b, P.head, x, .03, .47); mesh(B(.18, .035, .04), 0x17100b, P.head, x, .15, .43); });
      mesh(S(.06), skin, P.head, 0, -.06, .46); [-.46, .46].forEach(x => mesh(S(.09), skin, P.head, x, -.02));
      if (s >= 3 || W.kinh) {
        const big = has('kinh', /phi công/), h = big ? .2 : has('kinh', /siêu mỏng/) ? .07 : .13;
        [-.17, .17].forEach(x => { mesh(B(.27, h + .03, .03), 0xd4b677, P.head, x, .04, .48); mesh(B(.24, h, .04), W.kinh || 0x050505, P.head, x, .04, .495); });
        mesh(B(.09, .025, .03), 0xd4b677, P.head, 0, .07, .49); [-.33, .33].forEach(x => mesh(B(.02, .02, .42), 0xd4b677, P.head, x * 1.25, .05, .28));
      }
      mesh(B(.18, .035, .03), 0x7a3b30, P.head, 0, -.18, .43);
      if (W.dongho) {
        mesh(C(.125, .125, .09), W.dongho, P.armL, 0, -.64);
        [[.105, .06, W.dongho, .13], [.078, .075, W.dongho2, .132]].forEach(([r, h, c, z]) => { mesh(C(r, r, h), c, P.armL, 0, -.64, z).rotation.x = Math.PI / 2; });
        mesh(B(.012, .065, .01), 0xffffff, P.armL, 0, -.615, .176); mesh(B(.045, .012, .01), 0xffffff, P.armL, .018, -.64, .176);
      }
      if (W.sung) { mesh(B(.11, .14, .42), W.sung, P.armR, 0, -.82, .24); mesh(C(.04, .04, .2), W.sung2, P.armR, 0, -.8, .54).rotation.x = Math.PI / 2; mesh(B(.09, .24, .12), W.sung2, P.armR, 0, -.93, .08).rotation.x = .3; mesh(B(.02, .05, .04), 0xd4b677, P.armR, 0, -.73, .42); }
      if (pk === 'Vali tài liệu') mesh(B(.44, .34, .14), '#6b4423', P.armL, -.06, -1.04, .04);
      if (pk === 'Tai nghe mật vụ') mesh(S(.1), '#111111', P.head, .47, 0);
      if (pk === 'Huy hiệu vàng') mesh(S(.1), '#ffd34d', P.torso, .24, 1.62, .3);
      if (pk === 'Hoa cài áo') mesh(S(.1), '#e03a4a', P.torso, .24, 1.7, .3);
      if (pk === 'Khăn choàng đỏ') { mesh(new T.TorusGeometry(.3, .09, 10, 30), '#b3202c', P.torso, 0, 1.9).rotation.x = Math.PI / 2; mesh(B(.16, .6, .06), '#b3202c', P.torso, .2, 1.6, .32); }
      if (s >= 3 && !W.sung) mesh(B(.34, .26, .1), 0xd4b677, P.armR, .06, -.98, .04);
      if (s >= 5) mesh(B(.95, 1.5, .05), s === 9 ? 0x9b1c2e : 0x0d0f16, P.torso, 0, 1.15, -.36);
      if (s >= 6) [-.52, .52].forEach(x => mesh(B(.34, .12, .36), 0xd4b677, P.torso, x, 1.87));
      if (s >= 8) [-1, 1].forEach(x => mesh(new T.OctahedronGeometry(.16), 0x5fe0ff, g, x * 1.05, 2.4));
      if (s === 9) { [-.2, 0, .2].forEach((x, i) => mesh(new T.ConeGeometry(.1, i === 1 ? .38 : .26, 4), 0xffd34d, P.head, x, .88)); }
      if (s >= 7) mesh(new T.TorusGeometry(.95, .04, 8, 60), 0xd4b677, g, 0, .02).rotation.x = Math.PI / 2;
      if (s >= 1) mesh(S(.07), 0xd4b677, P.torso, -.24, 1.7, .3);
      if (s >= 2 || isHat) { const hat = { 'Mũ phớt': '#181b24', 'Mũ lưỡi trai': '#1c3260', 'Mũ cao bồi': '#6b4423', 'Mũ ảo thuật': '#111111' }[pk] || (s === 4 ? 0xf4f0e6 : 0x14171f); mesh(C(.62, .62, .06), hat, P.head, 0, .33); mesh(C(.34, .4, .34), hat, P.head, 0, .52); mesh(C(.41, .41, .08), 0xd4b677, P.head, 0, .4); }
      g.scale.setScalar(.98 + s * .012); g.userData = P;
      return g;
    }
    const NAMES = ['Đi bộ', 'Vẫy tay', 'Chỉnh cà vạt', 'Cúi chào', 'Ăn mừng'];
    let act = 0, since = performance.now();
    const label = make('p', 'small muted'); label.style.textAlign = 'center'; box.after(label);
    const play = i => { act = i; since = performance.now(); label.textContent = i ? NAMES[i] : 'Chạm vào nhân vật để đổi động tác'; };
    let spin = 0, px = null, moved = 0;
    box.style.touchAction = 'pan-y';
    box.onpointerdown = e => { px = e.clientX; moved = 0; box.setPointerCapture(e.pointerId); };
    box.onpointermove = e => { if (px == null) return; spin += (e.clientX - px) * .02; moved += Math.abs(e.clientX - px); px = e.clientX; };
    box.onpointerup = box.onpointercancel = () => { px = null; };
    box.onclick = () => { if (moved < 6) play((act + 1) % 5); };
    window.addEventListener('vu-act', e => play(e.detail));
    play(0);
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!box.offsetParent || document.hidden) return;
      const st = viewing() ?? stage(level()), key = st + JSON.stringify(wear()), w = box.clientWidth;
      if (key !== shown) { if (man) scene.remove(man); man = build(st); scene.add(man); shown = key; }
      if (w !== lastW) { lastW = w; gl.setSize(w, 240, false); gl.domElement.style.width = '100%'; cam.aspect = w / 240; cam.updateProjectionMatrix(); }
      const t = now / 1000, e = Math.max(0, (now - since) / 1000), k = Math.sin(t * 6), P = man.userData;
      [P.legL, P.legR, P.armL, P.armR, P.torso, P.head].forEach(o => o.rotation.set(0, 0, 0));
      man.position.y = 0; P.head.position.z = 0; man.rotation.y = Math.sin(t * .8) * .25;
      P.armL.rotation.z = -.08; P.armR.rotation.z = .08;
      if (act === 0) { P.legL.rotation.x = k * .55; P.legR.rotation.x = -k * .55; P.armL.rotation.x = -k * .5; P.armR.rotation.x = k * .5; man.position.y = Math.abs(Math.cos(t * 6)) * .06; }
      if (act === 1) { P.armR.rotation.z = 2.5 + Math.sin(t * 9) * .3; P.head.rotation.z = .1; }
      if (act === 2) { P.armL.rotation.x = P.armR.rotation.x = -1.15; P.armL.rotation.z = .75; P.armR.rotation.z = -.75; P.head.rotation.x = .12; }
      if (act === 3) { const bow = Math.sin(Math.min(e, 2) / 2 * Math.PI) * .55; P.torso.rotation.x = bow * .4; P.head.rotation.x = bow; P.head.position.z = bow * .5; }
      if (act === 4) { man.rotation.y = Math.min(e, 1.2) / 1.2 * Math.PI * 2; man.position.y = Math.abs(Math.sin(t * 7)) * .25; P.armL.rotation.z = -2.4; P.armR.rotation.z = 2.4; }
      if (act && e > 3.5) play(0);
      if (spin) man.rotation.y = spin;
      gl.render(scene, cam);
    })(performance.now());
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
