// Bản đồ Huế: địa điểm chỉ lưu trên máy này
(function () {
  const home = document.getElementById('tab-overview');
  if (!home) return;
  const KEY = 'vuhub-extra', CDN = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const places = () => load().places || [];
  const savePlaces = list => { const d = load(); d.places = list; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { say('Không lưu được, máy hết chỗ.'); } list_(); };
  const css = document.createElement('style');
  css.textContent = `
#mp-full{position:fixed;inset:0;z-index:100;background:#0b1321;display:none}#mp-full.open{display:block}
#mp-map{position:absolute;inset:0;z-index:0}
.mp-top{position:absolute;z-index:2;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 8px)}
.mp-bar{display:flex;align-items:center;background:#fff;border-radius:99px;box-shadow:0 2px 10px #0004;padding:4px 6px}
.mp-bar input{flex:1;min-width:0;border:0;outline:0;background:none;color:#202124;font:16px system-ui;padding:10px}
.mp-bar button{border:0;background:none;color:#1a73e8;font-size:18px;min-width:40px;min-height:40px}
#mp-chips{display:flex;gap:8px;overflow-x:auto;padding:8px 0}
#mp-chips button{flex:none;border:0;border-radius:99px;background:#fff;color:#202124;box-shadow:0 1px 6px #0003;padding:9px 14px;font:500 14px system-ui}
.mp-bottom{position:absolute;z-index:2;left:0;right:0;bottom:0}
#mp-me{display:block;margin:0 12px 10px auto;width:52px;height:52px;border:0;border-radius:50%;background:#fff;color:#1a73e8;font-size:24px;box-shadow:0 2px 10px #0005}
.mp-sheet{background:#fff;color:#202124;border-radius:18px 18px 0 0;box-shadow:0 -3px 14px #0003;padding:14px 16px calc(env(safe-area-inset-bottom,0px) + 14px);max-height:45vh;overflow:auto;font:15px system-ui}
.mp-sheet strong{font-size:22px;color:#188038}.mp-sheet input{width:100%;box-sizing:border-box;padding:10px;font-size:16px;border:1px solid #dadce0;border-radius:10px;background:#fff;color:#202124}
.mp-sheet .go{display:inline-block;margin-top:10px;border:0;border-radius:99px;background:#1a73e8;color:#fff;padding:11px 18px;font:600 14px system-ui;text-decoration:none}
.mp-sheet li{padding:8px 0;border-top:1px solid #eee}.mp-sheet ol{padding-left:20px}
.mp-dot{width:16px;height:16px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 0 8px #1a73e833}
.mp-place{display:flex;align-items:center;gap:8px;border-top:1px solid #ffffff12;padding:10px 0}.mp-place b{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:500}`;
  document.head.append(css);
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<div class="card-header"><h2 class="card-title">Bản đồ Huế</h2></div><div id="mp-list"></div><button type="button" class="btn primary" id="mp-open" style="width:100%;margin-top:10px">Mở bản đồ</button>`;
  home.insertBefore(card, home.querySelector(':scope > .jn') || home.querySelector(':scope > .vh-photo'));
  const full = document.createElement('div');
  full.id = 'mp-full';
  full.innerHTML = `<div id="mp-map"></div><div class="mp-top"><div class="mp-bar"><button type="button" id="mp-close" aria-label="Đóng bản đồ">←</button><input id="mp-addr" type="search" enterkeyhint="search" placeholder="Tìm ở Huế" aria-label="Tìm địa chỉ"><button type="button" id="mp-find" aria-label="Tìm">🔍</button></div><div id="mp-chips"></div></div><div class="mp-bottom"><button type="button" id="mp-me" aria-label="Vị trí của tôi">◎</button><div class="mp-sheet" id="mp-msg" aria-live="polite"></div></div>`;
  document.body.append(full);
  const $ = id => card.querySelector('#' + id) || full.querySelector('#' + id);
  function say(t) { $('mp-msg').textContent = t; }
  let map, layer, ready, dot, watch, here;
  const hint = () => say('Chọn địa điểm ở trên để chỉ đường, hoặc chạm vào bản đồ để lưu chỗ mới.');
  const gmaps = p => `https://www.google.com/maps/dir/?api=1&destination=${Number(p.lat)},${Number(p.lng)}`;
  function follow() {
    if (watch != null || !navigator.geolocation) return;
    watch = navigator.geolocation.watchPosition(p => {
      here = [p.coords.latitude, p.coords.longitude];
      if (!map) return;
      dot = dot || L.marker(here, { icon: L.divIcon({ className: '', html: '<div class="mp-dot"></div>', iconSize: [22, 22] }) }).addTo(map);
      dot.setLatLng(here);
    }, () => {}, { enableHighAccuracy: true });
  }
  function close() {
    full.classList.remove('open');
    document.body.style.overflow = '';
    if (watch != null) navigator.geolocation.clearWatch(watch);
    watch = null;
  }
  // Chạm bản đồ: hỏi tên rồi lưu
  function ask(lat, lng) {
    $('mp-msg').innerHTML = '<input id="mp-name" placeholder="Tên: Nhà, Trường, Siêu thị…" aria-label="Tên địa điểm"><button type="button" class="go">Lưu địa điểm này</button>';
    $('mp-msg').querySelector('button').onclick = () => add(lat, lng);
    layer.clearLayers();
    L.circleMarker([lat, lng], { color: '#d93025', fillOpacity: .9, radius: 9 }).addTo(layer);
  }
  function openMap() {
    full.classList.add('open');
    document.body.style.overflow = 'hidden';
    follow();
    ready = ready || new Promise((ok, fail) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CDN + '.min.css';
      const s = document.createElement('script'); s.src = CDN + '.min.js';
      s.onload = ok; s.onerror = () => { ready = null; s.remove(); fail(); };
      document.head.append(l, s);
    });
    return ready.then(() => {
      if (!map) {
        map = L.map($('mp-map'), { zoomControl: false }).setView([16.4637, 107.5909], 13);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
        layer = L.layerGroup().addTo(map);
        map.on('click', e => ask(e.latlng.lat, e.latlng.lng));
      }
      map.invalidateSize();
    }).catch(e => { close(); alert('Không tải được bản đồ, hãy kiểm tra mạng.'); throw e; });
  }
  const locate = () => new Promise((ok, fail) => navigator.geolocation
    ? navigator.geolocation.getCurrentPosition(p => ok([p.coords.latitude, p.coords.longitude]), fail, { enableHighAccuracy: true, timeout: 15000 })
    : fail());
  const noGps = () => say('Chưa lấy được vị trí. Hãy bật Dịch vụ định vị và cho phép trang dùng vị trí.');
  function add(lat, lng) {
    const name = $('mp-name').value.trim();
    if (!name) { $('mp-name').focus(); return; }
    savePlaces([...places(), { name, lat: +lat.toFixed(6), lng: +lng.toFixed(6) }]);
    say('Đã lưu: ' + name);
  }
  const turns = { left: 'Rẽ trái', right: 'Rẽ phải', straight: 'Đi thẳng', 'slight left': 'Chếch trái', 'slight right': 'Chếch phải', 'sharp left': 'Rẽ gắt trái', 'sharp right': 'Rẽ gắt phải', uturn: 'Quay đầu' };
  const step = x => `${x.maneuver.type === 'depart' ? 'Xuất phát' : x.maneuver.type === 'arrive' ? 'Đến nơi' : /roundabout|rotary/.test(x.maneuver.type) ? 'Vào vòng xuyến' : turns[x.maneuver.modifier] || 'Đi tiếp'}${x.name ? ' · ' + x.name : ''}${x.distance >= 1 ? ' · ' + (x.distance < 1000 ? Math.round(x.distance) + ' m' : (x.distance / 1000).toFixed(1) + ' km') : ''}`;
  async function go(p) {
    try { await openMap(); } catch (e) { return; }
    say('Đang tìm vị trí của bạn…');
    let from;
    try { from = here || await locate(); } catch (e) { return noGps(); }
    const to = [p.lat, p.lng];
    layer.clearLayers();
    L.circleMarker(from, { color: '#1a73e8', radius: 7 }).addTo(layer);
    L.circleMarker(to, { color: '#d93025', fillOpacity: .9, radius: 9 }).addTo(layer);
    map.fitBounds([from, to], { paddingTopLeft: [30, 130], paddingBottomRight: [30, 220] });
    let route;
    try {
      say('Đang vẽ đường…');
      const r = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson&steps=true`)).json();
      route = r.routes[0];
      const pts = route.geometry.coordinates.map(c => [c[1], c[0]]);
      L.polyline(pts, { color: '#0b57d0', weight: 9 }).addTo(layer);
      L.polyline(pts, { color: '#4c8df6', weight: 5 }).addTo(layer);
    } catch (e) { route = null; }
    $('mp-msg').innerHTML = `${route ? `<strong>${Math.max(1, Math.round(route.duration / 60))} phút</strong> · ${(route.distance / 1000).toFixed(1)} km (ước tính cho ô tô)` : 'Không vẽ được đường lúc này.'}<div class="mp-title"></div><a class="go" target="_blank" rel="noopener noreferrer" href="${gmaps(p)}">▲ Dẫn đường bằng Google Maps</a><ol></ol>`;
    $('mp-msg').querySelector('.mp-title').textContent = 'Đến ' + p.name;
    if (route) $('mp-msg').querySelector('ol').append(...route.legs[0].steps.map(x => Object.assign(document.createElement('li'), { textContent: step(x) })));
  }
  function list_() {
    $('mp-list').replaceChildren(...places().map((p, i) => {
      const row = document.createElement('div');
      row.className = 'mp-place';
      row.innerHTML = '<b></b><button type="button" class="btn sm primary">Đi</button><button type="button" class="btn sm" aria-label="Xoá">×</button>';
      row.querySelector('b').textContent = p.name;
      const [goBtn, delBtn] = row.querySelectorAll('button');
      goBtn.onclick = () => go(p);
      delBtn.onclick = () => { if (confirm('Xoá ' + p.name + '?')) savePlaces(places().filter((_, n) => n !== i)); };
      return row;
    }));
    $('mp-chips').replaceChildren(...places().map(p => Object.assign(document.createElement('button'), { type: 'button', textContent: '📍 ' + p.name, onclick: () => go(p) })));
  }
  $('mp-open').onclick = () => openMap().then(hint).catch(() => {});
  $('mp-close').onclick = close;
  $('mp-me').onclick = async () => { try { map.setView(here || await locate(), 17); } catch (e) { noGps(); } };
  $('mp-addr').onkeydown = e => { if (e.key === 'Enter') { e.target.blur(); $('mp-find').click(); } };
  $('mp-find').onclick = async () => {
    const q = $('mp-addr').value.trim();
    if (!q) return;
    say('Đang tìm…');
    try {
      const r = await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(q + ', Huế, Việt Nam'))).json();
      if (!r.length) return say('Không tìm thấy. Hãy kéo bản đồ và chạm vào đúng chỗ.');
      await openMap();
      map.setView([+r[0].lat, +r[0].lon], 17);
      ask(+r[0].lat, +r[0].lon);
    } catch (e) { say('Chưa tìm được, hãy thử lại khi có mạng.'); }
  };
  list_();
  window.addEventListener('vuhub-extra', list_);
})();
