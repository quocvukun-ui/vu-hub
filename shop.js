// Shop điệp viên: kiếm xu bằng XP học và điểm danh chuỗi, mặc đồ cho Gâu Gâu
(function () {
  const mg = document.querySelector('.mg'), tab = document.getElementById('tab-japanese');
  if (!mg || !tab) return;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`, C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const suit=(a,b,tie)=>P('M62 112h76l10 88H52z',a)+P('M62 112l-22 72 16 6 18-52zM138 112l22 72-16 6-18-52z',a)+P('M84 112h32l-16 44z','#fff')+P('M84 112l16 44-26-30zM116 112l-16 44 26-30z',b)+tie;
const bow=c=>P('M86 114l14 7-14 7zM114 114l-14 7 14 7z',c), tie=c=>P('M95 115h10l4 34-9 12-9-12z',c);
const pants=c=>P('M60 198h80l-6 74h-26l-8-52-8 52H66z',c);
const lens=(c,r)=>P(`M68 66h28l-3 ${r}q-11 8-22 0zM104 66h28l-3 ${r}q-11 8-22 0z`,c,'stroke="#d4b677" stroke-width="2"')+P('M96 69h8','none','stroke="#d4b677" stroke-width="3"');
const watch=(a,b)=>P('M41 172l17 6-3 8-17-6z',a)+C(48,179,7,a)+C(48,179,4,b);
const gun=(a,b)=>P('M150 180h38v10h-22l-4 18h-12l3-18z',a)+P('M180 182h14v6h-14z',b);
const CATS={ao:'Áo',quan:'Quần',kinh:'Kính',dongho:'Đồng hồ',sung:'Súng đồ chơi',pk:'Phụ kiện'};
const ITEMS=[
['ao0','ao','Vest đen cơ bản',0,suit('#1b1e27','#30343f',tie('#222'))],
['ao1','ao','Tuxedo dạ tiệc',300,suit('#0a0a0d','#3a3a44',bow('#0a0a0d'))],
['ao2','ao','Vest trắng casino',450,suit('#ece6d6','#cfc6ae',bow('#111'))+C(122,138,6,'#b3202c')],
['ao3','ao','Vest xanh navy',250,suit('#1c3260','#2c4780',tie('#d4b677'))],
['quan0','quan','Quần tây đen',0,pants('#15171d')],
['quan1','quan','Quần xám khói',150,pants('#5a6070')],
['quan2','quan','Quần sọc vàng',280,pants('#11131a')+P('M66 200l4 70M134 200l-4 70','none','stroke="#d4b677" stroke-width="3"')],
['kinh0','kinh','Không đeo',0,''],
['kinh1','kinh','Kính đen cổ điển',120,lens('#07090d',14)],
['kinh2','kinh','Kính quét hồng ngoại',350,lens('#8f1420',10)],
['dongho0','dongho','Không đeo',0,''],
['dongho1','dongho','Đồng hồ thép',200,watch('#c3cad6','#111')],
['dongho2','dongho','Đồng hồ vàng laser',600,watch('#d4b677','#16325c')+P('M48 179L8 140','none','stroke="#ff4d5e" stroke-width="2"')],
['sung0','sung','Tay không',0,''],
['sung1','sung','Súng lục bạc',400,gun('#b9c0cc','#555')],
['sung2','sung','Súng vàng huyền thoại',900,gun('#d4b677','#8a6d2f')],
['pk0','pk','Không có',0,''],
['pk1','pk','Tai nghe mật vụ',180,C(146,80,6,'#111')+P('M146 84q8 20-12 32','none','stroke="#9aa3b8" stroke-width="2"')],
['pk2','pk','Mũ phớt',320,P('M52 46h96v8H52zM68 46l6-30q26-10 52 0l6 30z','#181b24')+P('M70 36h60v8H69z','#b3202c')],
['pk3','pk','Vali tài liệu',500,P('M18 196h46v34H18z','#6b4423')+P('M32 196v-9h18v9','none','stroke="#d4b677" stroke-width="3"')]];
const add=(c,list,draw)=>list.forEach(([n,price,...a])=>ITEMS.push([c+'x'+ITEMS.length,c,n,price,draw(...a)]));
const stripes=c=>P('M72 116l-6 80M86 150v46M114 150v46M128 116l6 80','none',`stroke="${c}" stroke-width="1.5"`);
add('ao',[['Vest đỏ nhung',500,'#7a1420','#4d0b14','#111'],['Vest xanh rêu',350,'#243d2c','#365a42','#d4b677'],['Vest tím hoàng gia',650,'#33205a','#4d3585','#d4b677']],(a,b,t)=>suit(a,b,bow(t)));
add('ao',[['Vest kẻ sọc London',550,'#2a2f3d','#454c61','#cfd6e6'],['Áo khoác da',600,'#3a2418','#5a3a28','#111'],['Giáp chiến thuật',700,'#20262b','#39434b','#111']],(a,b,t)=>suit(a,b,tie(t))+stripes(b));
add('quan',[['Quần xanh navy',120,'#1c3260'],['Quần trắng',200,'#e4ded0'],['Quần nâu da bò',180,'#6b4423'],['Quần đỏ rượu',220,'#5c1420']],pants);
add('quan',[['Quần túi hộp',260,'#3d4a33','#6d7d5c'],['Quần viền đỏ',300,'#15171d','#b3202c'],['Quần đua xe',340,'#20242c','#d4b677']],(a,b)=>pants(a)+P('M68 222h14v18H68zM118 222h14v18h-14z',b));
add('kinh',[['Kính xanh băng',220,'#2b7fb8',14],['Kính vàng hổ phách',240,'#b8861f',14],['Kính tím đêm',260,'#5b3a99',12],['Kính tráng gương',300,'#b9c6d6',13],['Kính phi công',320,'#1f3b33',19],['Kính siêu mỏng',280,'#111',6],['Kính nhìn đêm',450,'#1fae5a',12]],lens);
add('dongho',[['Đồng hồ đen mờ',250,'#222','#777'],['Đồng hồ mặt xanh',300,'#c3cad6','#1c4c9a'],['Đồng hồ mặt đỏ',320,'#222','#b3202c'],['Đồng hồ vàng hồng',480,'#d99a86','#fff'],['Đồng hồ bạch kim',700,'#eef2f7','#334'],['Đồng hồ lặn',380,'#ff8a2a','#123']],watch);
add('dongho',[['Đồng hồ dò tín hiệu',650,'#222','#5fe0ff','#5fe0ff'],['Đồng hồ bắn dây',750,'#c3cad6','#111','#eee']],(a,b,c)=>watch(a,b)+P('M48 179q-30-10-40-46','none',`stroke="${c}" stroke-width="2" stroke-dasharray="4 3"`));
add('sung',[['Súng đen nhám',350,'#2a2d34','#111'],['Súng xanh neon',500,'#1fb5c9','#0b4d57'],['Súng đỏ lửa',550,'#b3202c','#561016'],['Súng ngọc bích',650,'#2f9e6e','#154a33']],gun);
add('sung',[['Súng giảm thanh',600,'#3a3f49','#111'],['Súng laser',800,'#d7dde8','#ff4d5e'],['Súng móc dây',700,'#6b7280','#d4b677'],['Súng nước vui nhộn',150,'#ff8a2a','#2b7fb8']],(a,b)=>gun(a,b)+P('M186 181h12v8h-12z',b));
add('pk',[['Mũ lưỡi trai',200,'#1c3260'],['Mũ cao bồi',400,'#6b4423'],['Mũ ảo thuật',450,'#111']],c=>P('M52 46q48-14 96 0v7H52zM70 46l4-32h52l4 32z',c));
add('pk',[['Huy hiệu vàng',250,C(124,140,8,'#d4b677')+C(124,140,3,'#10131c')],['Khăn choàng đỏ',300,P('M74 108h52v12H74zM112 120l10 56-16-4-4-50z','#b3202c')],['Hoa cài áo',150,C(124,132,7,'#e03a4a')+C(124,132,3,'#ffd0d6')],['Găng tay da',220,C(48,190,11,'#15171d')+C(152,190,11,'#15171d')]],x=>x);

  const TEST = new URLSearchParams(location.search).has('test');
  const REW = [10, 20, 30, 40, 50, 60, 100];
  const day = b => new Date(Date.now() + 252e5 - b * 864e5).toISOString().slice(0, 10);
  const all = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')) || {}; } catch (e) { return {}; } };
  const read = () => ({ own: [], wear: {}, bonus: 0, spent: 0, streak: 0, last: '', ...all().shop });
  const write = s => { const d = all(); d.shop = s; try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (e) {} };
  const coins = s => (all().quest?.xp || 0) * 2 + s.bonus - s.spent;

  // Gâu Gâu toàn thân, thêm chân và lớp đồ
  const svg = mg.querySelector('svg'), arm = svg.querySelector('.arm'), gl = svg.querySelector('.gl');
  const look = gl.innerHTML;
  svg.setAttribute('viewBox', '-4 0 96 156'); svg.setAttribute('width', '60');
  mg.style.width = '60px';
  arm.querySelector('path').setAttribute('d', 'M57 62l12 40');
  Object.entries({ cx: 69, cy: 104 }).forEach(([k, v]) => arm.querySelector('circle').setAttribute(k, v));
  const T = 'translate(-15 -0.5) scale(.55)';
  const layer = before => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); svg.insertBefore(g, before); return g; };
  const body = layer(arm), extra = layer(null), hand = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  arm.append(hand);
  const find = id => ITEMS.find(i => i[0] === id);
  function dress(tryOn) {
    const w = { ...read().wear, ...tryOn }, get = c => find(w[c] || c + '0')[4];
    // bỏ tay phải của áo vì tay này cử động riêng
    const coat = get('ao').replace(/<path d="M62 112l-22 72 16 6 18-52zM138[^"]*"/, '<path d="M62 112l-22 72 16 6 18-52z"');
    body.innerHTML = `<g transform="${T}">${P('M66 270h28v12H60zM106 270h28l6 12h-34z', '#050506')}${get('quan')}${coat}${C(48, 190, 9, '#c98a45')}</g>`;
    arm.querySelector('path').setAttribute('stroke', (coat.match(/fill="(#\w+)"/) || [0, '#15171d'])[1]);
    gl.innerHTML = w.kinh && w.kinh !== 'kinh0' ? `<g transform="${T}">${get('kinh')}</g>` : look;
    extra.innerHTML = `<g transform="${T}">${get('dongho')}${get('pk')}</g>`;
    hand.innerHTML = `<g transform="${T}">${get('sung')}</g>`;
  }

  const el = (tag, text, css) => { const n = document.createElement(tag); if (text != null) n.textContent = text; if (css) n.style.cssText = css; return n; };
  const btn = (text, fn, on, off) => { const b = el('button', text); b.type = 'button'; b.className = 'btn sm' + (on ? ' primary' : ''); b.disabled = !!off; b.onclick = fn; return b; };
  const view = el('dialog', null, 'width:min(94vw,460px);max-height:90vh;overflow:auto;padding:14px;border-radius:18px;border:1px solid #d4b677;background:#0d1220;color:#f3eee2');
  document.body.append(view);
  let cat = 'ao', who = 'gau', spot, peek = {}; // peek: đồ đang xem thử, không lưu
  const restore = () => { if (spot) { spot.replaceWith(spot.box); spot = null; } };
  view.addEventListener('close', () => { restore(); peek = {}; window.vuPreview = null; });
  // Màu từng món để dựng lên Vũ 3D
  const vuLook = wear => { const o = { n: {} }; Object.entries(wear).forEach(([c, id]) => { const it = find(id); if (!it || id === c + '0') return; const f = it[4].match(/#[0-9a-f]{3,6}/gi) || ['#111111']; o.n[c] = it[2]; o[c] = c === 'pk' ? it[2] : f[0]; o[c + '2'] = f[c === 'dongho' ? f.length - 1 : 1] || f[0]; }); return o; };
  { const q = read(); if (q.wearVu) { q.vuLook = vuLook(q.wearVu); write(q); } }
  const VIEW = { ao: '40 104 120 100', quan: '50 190 100 90', kinh: '62 56 76 32', dongho: '30 162 36 34', sung: '140 172 56 34', pk: '20 0 160 240' };
  const TIER = [[700, 'Huyền thoại', '#ffb02e'], [500, 'Sử thi', '#b46bff'], [300, 'Hiếm', '#3fa9ff'], [1, 'Thường', '#6b7590']];
  function render() {
    restore();
    const s = read(), money = coins(s), today = s.last === day(0), n = today || s.last === day(1) ? s.streak : 0;
    const head = el('div', null, 'display:flex;justify-content:space-between;align-items:center;gap:8px');
    head.append(el('b', TEST ? '∞ xu (thử)' : `${money} xu`), btn('Đóng', () => view.close()));
    const stage = el('div', null, 'text-align:center;padding:8px'), vu = who === 'vu', slot = vu ? 'wearVu' : 'wear';
    const model = document.querySelector('.vu-3d'), trying = Object.keys(peek).length > 0;
    window.vuPreview = vu && trying ? vuLook({ ...s.wearVu, ...peek }) : null;
    if (!vu) { dress(peek); const pic = svg.cloneNode(true); dress(); pic.setAttribute('width', '120'); stage.append(pic); }
    else if (model) { spot = document.createComment('vu'); spot.box = model; model.replaceWith(spot); stage.append(model); }
    const people = el('div', null, 'display:flex;gap:6px;margin:10px 0');
    people.append(...[['gau', 'Gâu Gâu'], ['vu', 'Điệp viên Vũ']].map(([k, n]) => btn(n, () => { who = k; peek = {}; render(); }, k === who)));
    const check = btn(today ? `Đã điểm danh · chuỗi ${n} ngày` : `Điểm danh +${REW[n % 7]} xu`, () => {
      const q = read(); q.bonus += REW[n % 7]; q.streak = n + 1; q.last = day(0); write(q); render();
    }, !today, today);
    const tabs = el('div', null, 'display:flex;flex-wrap:wrap;gap:6px;margin:10px 0');
    tabs.append(...Object.keys(CATS).map(c => btn(CATS[c], () => { cat = c; render(); }, c === cat)));
    const list = el('div', null, 'display:grid;grid-template-columns:1fr 1fr;gap:8px');
    list.append(...ITEMS.filter(i => i[1] === cat).map(([id, c, name, price]) => {
      const has = !price || s.own.includes(id), on = ((s[slot] || {})[c] || c + '0') === id;
      const box = el('div', null, 'border:1px solid #2b3247;border-radius:12px;padding:8px;text-align:center');
      const seeing = peek[c] === id, tier = TIER.find(t => price >= t[0]);
      if (tier) {
        box.style.border = `2px solid ${tier[2]}`; box.style.background = `radial-gradient(circle at 50% 0,${tier[2]}33,#0d1220 70%)`;
        if (price >= 500) box.style.boxShadow = `0 0 14px ${tier[2]}66`;
        const pic = el('div'); pic.innerHTML = `<svg viewBox="${VIEW[c]}" width="100%" height="74">${find(id)[4]}</svg>`;
        box.append(pic, el('div', tier[1], `font-size:12px;color:${tier[2]}`));
      }
      if (seeing) box.style.outline = '3px solid #fff';
      const row = el('div', null, 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center');
      box.append(el('div', price ? name : 'Mặc định', 'margin-bottom:6px'), row);
      if (!has) row.append(btn(seeing ? 'Đang thử' : 'Xem thử', () => { if (seeing) delete peek[c]; else peek[c] = id; render(); view.scrollTop = 0; }, seeing));
      const poor = !has && !TEST && money < price;
      row.append(btn(on ? 'Đang mặc' : has ? 'Mặc' : poor ? `Cần ${price} xu` : `Mua ${price} xu`, () => {
        const q = read();
        if (!has && !TEST) { q.own.push(id); q.spent += price; }
        delete peek[c];
        q[slot] = { ...q[slot], [c]: id }; q.vuLook = vuLook(q.wearVu || {}); write(q); dress(); render();
      }, on, poor));
      return box;
    }));
    view.replaceChildren(head, people, stage, ...(trying ? [btn('Bỏ xem thử', () => { peek = {}; render(); })] : []), check, el('div', 'Học được 1 XP nhận thêm 2 xu.', 'font-size:12px;opacity:.7;margin-top:6px'), tabs, list);
  }
  const open = btn('Shop điệp viên: mua đồ cho Vũ và Gâu Gâu', () => { render(); view.showModal(); }, true);
  open.style.cssText = 'width:100%;margin-bottom:12px';
  tab.prepend(open);
  dress();
  window.addEventListener('vuhub-extra', dress);
})();
