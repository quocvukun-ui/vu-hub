// Mục Map: địa điểm chỉ lưu trên máy này
(function () {
  const tab = document.getElementById('tab-map');
  if (!tab) return;
  const KEY = 'vuhub-extra', CDN = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const places = () => load().places || [];
  const css = document.createElement('style');
  css.textContent = `
.bottom-nav{grid-template-columns:repeat(5,1fr)!important}.bottom-btn{font-size:10px!important;min-width:0;padding-left:0!important;padding-right:0!important}
.mp-route{display:grid;grid-template-columns:14px 1fr 44px;gap:8px 10px;align-items:center}
.mp-route input{width:100%;min-width:0;box-sizing:border-box;padding:13px;font-size:16px;border-radius:12px;border:1px solid #ffffff1a;background:#050a12;color:var(--text)}
.mp-route i{width:10px;height:10px;border-radius:50%;border:2px solid #4c8df6}.mp-route i.to{border-color:#ea4335;background:#ea4335}
#mp-swap{grid-column:3;grid-row:1/3;height:44px;border:1px solid #d4b67755;border-radius:50%;background:none;color:#e8d5a4;font-size:20px}
.mp-chips{display:flex;gap:8px;overflow-x:auto;padding:12px 0 4px}.mp-chips button{flex:none;border:1px solid #d4b67744;border-radius:99px;background:none;color:#e8d5a4;padding:8px 13px;font:inherit;font-size:13px}
.mp-wrap{position:relative;margin-bottom:14px}#mp-map{height:52vh;min-height:320px;border-radius:18px;background:#e8e6e1;z-index:0;border:1px solid #d4b67744}
#mp-me{position:absolute;z-index:2;right:12px;bottom:28px;width:48px;height:48px;border:0;border-radius:50%;background:#fff;color:#1a73e8;font-size:22px;box-shadow:0 2px 10px #0006}
.mp-time{font-size:30px;font-weight:700;color:#5fd08a}.mp-sub{color:var(--muted);font-size:13px}.mp-steps li{padding:10px 0;border-top:1px solid #ffffff12;font-size:14px}.mp-steps{padding-left:20px}
.mp-act{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.mp-act a{text-decoration:none}
.mp-nav{position:absolute;z-index:2;left:10px;right:10px;top:10px;padding:12px 14px;border-radius:14px;background:#0b3d2eee;color:#fff;font-weight:600;box-shadow:0 4px 14px #0006}.mp-nav[hidden]{display:none}
#mp-me.on{background:#1a73e8;color:#fff}
.mp-dot{width:16px;height:16px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 0 8px #1a73e833}`;
  document.head.append(css);
  const box = document.createElement('div');
  box.innerHTML = `<div class="card"><div class="mp-route"><i></i><input id="mp-from" placeholder="Điểm đi (để trống = vị trí của tôi)" aria-label="Điểm đi"><button type="button" id="mp-swap" aria-label="Đổi chiều">⇅</button><i class="to"></i><input id="mp-to" placeholder="Điểm đến" aria-label="Điểm đến" list="mp-names"></div><datalist id="mp-names"></datalist><div class="mp-chips" id="mp-chips"></div><button type="button" class="btn primary" id="mp-go" style="width:100%;margin-top:10px">Tìm đường</button></div>
<div class="mp-wrap"><div id="mp-map"></div><div class="mp-nav" id="mp-nav" hidden></div><button type="button" id="mp-me" aria-label="Vị trí của tôi">◎</button></div>
<div class="card" id="mp-msg" aria-live="polite">Nhập điểm đến, hoặc chạm vào bản đồ để chọn và lưu địa điểm.</div>`;
  tab.prepend(box);
  const $ = id => box.querySelector('#' + id);
  const say = t => { $('mp-msg').textContent = t; };
  let map, layer, ready, dot, ring, watch = null, here, pickFrom, pickTo;
  let following = true, turnsList = [], next = 0, lock = null;
  const savePlaces = list => { const d = load(); d.places = list; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { say('Không lưu được, máy hết chỗ.'); } list_(); };
  const locate = () => new Promise((ok, fail) => navigator.geolocation
    ? navigator.geolocation.getCurrentPosition(p => ok([p.coords.latitude, p.coords.longitude]), fail, { enableHighAccuracy: true, timeout: 15000 })
    : fail());
  function openMap() {
    ready = ready || new Promise((ok, fail) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CDN + '.min.css';
      const s = document.createElement('script'); s.src = CDN + '.min.js';
      s.onload = ok; s.onerror = () => { ready = null; s.remove(); fail(); };
      document.head.append(l, s);
    });
    return ready.then(() => {
      if (!map) {
        map = L.map($('mp-map')).setView([16.4637, 107.5909], 14);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
        layer = L.layerGroup().addTo(map);
        map.on('click', e => ask(e.latlng.lat, e.latlng.lng));
        map.on('dragstart', () => setFollow(false));
      }
      map.invalidateSize();
      follow();
    }).catch(e => { say('Không tải được bản đồ, hãy kiểm tra mạng.'); throw e; });
  }
  const pin = (at, color) => L.circleMarker(at, { color: '#fff', weight: 3, fillColor: color, fillOpacity: 1, radius: 9 }).addTo(layer);
  function ask(lat, lng) {
    stopNav(); layer.clearLayers();
    pin([lat, lng], '#ea4335');
    $('mp-msg').innerHTML = '<div class="mp-sub">Điểm đã chọn</div><div class="mp-act"><button type="button" class="btn">Đi từ đây</button><button type="button" class="btn primary">Đến đây</button></div><div class="mp-act"><input class="input" placeholder="Tên để lưu: Nhà, Trường…" aria-label="Tên địa điểm"><button type="button" class="btn">Lưu</button></div>';
    const [fromBtn, toBtn, keep] = $('mp-msg').querySelectorAll('button'), name = $('mp-msg').querySelector('input');
    fromBtn.onclick = () => { pickFrom = [lat, lng]; $('mp-from').value = 'Điểm trên bản đồ'; say('Đã chọn điểm đi. Giờ nhập điểm đến rồi bấm “Tìm đường”.'); };
    toBtn.onclick = () => { pickTo = [lat, lng]; $('mp-to').value = 'Điểm trên bản đồ'; go(); };
    keep.onclick = () => {
      if (!name.value.trim()) return name.focus();
      savePlaces([...places(), { name: name.value.trim(), lat: +lat.toFixed(6), lng: +lng.toFixed(6) }]);
      say('Đã lưu: ' + name.value.trim());
    };
  }
  const area = () => { const [a, o] = here || [16.4637, 107.5909]; return [o - 0.2, a + 0.2, o + 0.2, a - 0.2].join(','); };
  async function find(text, picked) {
    if (picked) return picked;
    const saved = places().find(p => p.name.toLowerCase() === text.toLowerCase());
    if (saved) return [saved.lat, saved.lng];
    const r = await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=vi&viewbox=' + area() + '&q=' + encodeURIComponent(text))).json();
    if (!r.length) throw new Error('khong thay');
    return [+r[0].lat, +r[0].lon];
  }
  // Liên kết Google Maps: dùng toạ độ nếu biết, nếu không thì dùng chữ đã nhập
  function gmaps(from, to) {
    const val = (c, id) => { const t = $(id).value.trim(); return c ? c.join(',') : t; };
    const o = val(from, 'mp-from'), d = val(to, 'mp-to');
    return `https://www.google.com/maps/dir/?api=1${o ? '&origin=' + encodeURIComponent(o) : ''}&destination=${encodeURIComponent(d)}`;
  }
  const turns = { left: 'Rẽ trái', right: 'Rẽ phải', straight: 'Đi thẳng', 'slight left': 'Chếch trái', 'slight right': 'Chếch phải', 'sharp left': 'Rẽ gắt trái', 'sharp right': 'Rẽ gắt phải', uturn: 'Quay đầu' };
  const step = x => `${x.maneuver.type === 'depart' ? 'Xuất phát' : x.maneuver.type === 'arrive' ? 'Đến nơi' : /roundabout|rotary/.test(x.maneuver.type) ? 'Vào vòng xuyến' : turns[x.maneuver.modifier] || 'Đi tiếp'}${x.name ? ' · ' + x.name : ''}${x.distance >= 1 ? ' · ' + (x.distance < 1000 ? Math.round(x.distance) + ' m' : (x.distance / 1000).toFixed(1) + ' km') : ''}`;
  async function go() {
    const a = $('mp-from').value.trim(), b = $('mp-to').value.trim();
    if (!b) { say('Nhập điểm đến trước đã.'); return $('mp-to').focus(); }
    stopNav(); say('Đang tìm đường…');
    let from, to, route;
    try {
      from = a ? await find(a, pickFrom) : (here || await locate());
      to = await find(b, pickTo);
      await openMap();
      layer.clearLayers();
      pin(from, '#1a73e8'); pin(to, '#ea4335');
      map.fitBounds([from, to], { padding: [30, 30] });
      const r = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson&steps=true`)).json();
      route = r.routes[0];
      const pts = route.geometry.coordinates.map(c => [c[1], c[0]]);
      L.polyline(pts, { color: '#0b57d0', weight: 9 }).addTo(layer);
      L.polyline(pts, { color: '#4c8df6', weight: 5 }).addTo(layer);
      map.fitBounds(pts, { padding: [30, 30] });
      // Đi từ vị trí của mình thì bật dẫn đường theo bước
      if (!a) { turnsList = route.legs[0].steps; next = 1; setFollow(true); guide(); keepAwake(); }
      else setFollow(false);
    } catch (e) { route = null; }
    $('mp-msg').innerHTML = (route ? `<span class="mp-time">${Math.max(1, Math.round(route.duration / 60))} phút</span> · ${(route.distance / 1000).toFixed(1)} km<div class="mp-sub">Ước tính cho ô tô, không tính kẹt xe</div>` : '<div>Chưa vẽ được đường. Hãy chạm vào bản đồ để chọn đúng điểm, hoặc mở Google Maps.</div>') + '<div class="mp-act"><a class="btn primary" target="_blank" rel="noopener noreferrer">▲ Dẫn đường bằng Google Maps</a></div><ol class="mp-steps"></ol>';
    $('mp-msg').querySelector('a').href = gmaps(from, to);
    if (route) $('mp-msg').querySelector('ol').append(...route.legs[0].steps.map(x => Object.assign(document.createElement('li'), { textContent: step(x) })));
  }
  function list_() {
    $('mp-names').replaceChildren(...places().map(p => Object.assign(document.createElement('option'), { value: p.name })));
    $('mp-chips').replaceChildren(...places().flatMap((p, i) => [
      Object.assign(document.createElement('button'), { type: 'button', textContent: '📍 ' + p.name, onclick: () => { $('mp-to').value = p.name; pickTo = null; go(); } }),
      Object.assign(document.createElement('button'), { type: 'button', textContent: '×', ariaLabel: 'Xoá ' + p.name, onclick: () => { if (confirm('Xoá ' + p.name + '?')) savePlaces(places().filter((_, n) => n !== i)); } })
    ]));
  }
  $('mp-go').onclick = go;
  $('mp-from').oninput = () => { pickFrom = null; };
  $('mp-to').oninput = () => { pickTo = null; };
  $('mp-swap').onclick = () => { [$('mp-from').value, $('mp-to').value] = [$('mp-to').value, $('mp-from').value]; [pickFrom, pickTo] = [pickTo, pickFrom]; };
  function setFollow(on) {
    following = on; $('mp-me').classList.toggle('on', on);
    if (on && map && here) map.setView(here, Math.max(map.getZoom(), 17));
  }
  // Giữ màn hình sáng khi đang dẫn đường (nếu máy hỗ trợ)
  async function keepAwake() { try { lock = await navigator.wakeLock.request('screen'); } catch (e) {} }
  function stopNav() { turnsList = []; $('mp-nav').hidden = true; if (lock) { lock.release().catch(() => {}); lock = null; } }
  function guide() {
    if (!here || !turnsList[next]) return;
    const far = x => map.distance(here, [x.maneuver.location[1], x.maneuver.location[0]]);
    while (turnsList[next + 1] && far(turnsList[next]) < 30) next++;
    const x = turnsList[next], m = far(x);
    $('mp-nav').hidden = false;
    $('mp-nav').textContent = x.maneuver.type === 'arrive' && m < 30 ? 'Đã đến nơi' : `Còn ${m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1) + ' km'} · ${step({ ...x, distance: 0 })}`;
  }
  $('mp-me').onclick = async () => {
    try { await openMap(); here = here || await locate(); setFollow(true); follow(); }
    catch (e) { say('Chưa lấy được vị trí. Hãy bật Dịch vụ định vị và cho phép trang dùng vị trí.'); }
  };
  // Chỉ tải bản đồ và theo dõi vị trí khi đang ở mục Map
  new MutationObserver(() => {
    if (tab.classList.contains('active')) openMap().catch(() => {});
    else if (watch !== null) { navigator.geolocation.clearWatch(watch); watch = null; }
  }).observe(tab, { attributes: true, attributeFilter: ['class'] });
  // Trình duyệt tự nhả khoá màn hình khi chuyển app, nên xin lại khi quay về
  document.addEventListener('visibilitychange', () => { if (!document.hidden && turnsList.length) keepAwake(); });
  function follow() {
    if (watch !== null || !navigator.geolocation || !tab.classList.contains('active')) return;
    watch = navigator.geolocation.watchPosition(p => {
      here = [p.coords.latitude, p.coords.longitude];
      if (!dot) {
        ring = L.circle(here, { radius: p.coords.accuracy, weight: 0, fillOpacity: .12, interactive: false }).addTo(map);
        dot = L.marker(here, { icon: L.divIcon({ className: '', html: '<div class="mp-dot"></div>', iconSize: [22, 22] }) }).addTo(map);
        if (following) setFollow(true);
      }
      dot.setLatLng(here); ring.setLatLng(here).setRadius(p.coords.accuracy);
      if (following) map.panTo(here);
      guide();
    }, () => {}, { enableHighAccuracy: true });
  }
  window.addEventListener('vuhub-extra', list_);
  list_();
})();
