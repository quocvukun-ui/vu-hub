// Giao diện học theo khu: cấp độ, nhiệm vụ ngày, ca làm ở xưởng, nhại giọng
(function () {
  const tab = document.getElementById('tab-japanese');
  if (!tab) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const day = back => new Date(Date.now() + 7 * 36e5 - back * 864e5).toISOString().slice(0, 10);
  const all = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')) || {}; } catch (e) { return {}; } };
  const read = () => ({ xp: 0, days: {}, ...all().quest });
  // Nhiệm vụ mỗi ngày: [việc, số lần, tên, mục, EXP]. Chỉ hoàn thành nhiệm vụ mới được EXP
  const POOL = [['right', 15, 'Trả lời đúng 15 câu', 2, 30], ['voice', 3, 'Nhại 3 câu', 1, 30], ['card', 10, 'Nhớ 10 flashcard', 1, 30], ['shift', 1, 'Hoàn thành 1 ca làm ở xưởng', 2, 40], ['lesson', 1, 'Học xong 1 bài và đánh dấu', 3, 40], ['right', 30, 'Trả lời đúng 30 câu', 2, 50]];
  const today = () => { const n = Math.floor((Date.now() + 7 * 36e5) / 864e5); return [0, 1, 2].map(i => POOL[(n + i * 2 + (i === 2 ? n % 2 : 0)) % POOL.length]); };
  const count = key => {
    const d = all(), q = read(), t = q.days[day(0)] || {};
    t[key] = (t[key] || 0) + 1; t.done = t.done || {};
    today().forEach(([k, need, label, , xp]) => { if (!t.done[label] && (t[k] || 0) >= need) { t.done[label] = 1; q.xp += xp; t.xp = (t.xp || 0) + xp; } });
    q.days[day(0)] = t; d.quest = q;
    try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (e) {}
    header();
  };
  const gain = (xp, key) => { if (key) count(key); };
  const say = text => {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = 0.8; speechSynthesis.speak(u);
  };

  const css = el('style');
  css.textContent = `.q-hero{padding:18px;border-radius:18px;background:linear-gradient(140deg,#10284a,#0b1321);border:1px solid #d4b67755;color:#f3eee2;margin-bottom:12px}
.q-lv{font-size:34px;font-weight:800;color:#f0dfae}.q-bar{height:8px;background:#ffffff1a;border-radius:8px;overflow:hidden;margin:8px 0}.q-bar i{display:block;height:100%;background:#d4b677}
.q-nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:14px}.q-nav button{min-height:48px;padding:4px;font-size:12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text)}.q-nav button.on{background:#d4b677;color:#0b0f17;font-weight:700}
.q-opt{display:grid;gap:8px;margin-top:10px}.q-big{font-size:22px;font-weight:700;text-align:center;padding:14px 0}`;
  document.head.append(css);

  // Chia các thẻ cũ vào 4 khu, không xoá thẻ nào
  const names = ['Bảng chữ cái', 'Chuyên ngành ô tô', 'Trò chơi', 'Bài học', 'Giao tiếp'];
  const panes = names.map(() => el('div'));
  const old = [...tab.querySelectorAll('.card')].filter(c => !c.parentElement.closest('.card'));
  const goals = [];
  panes[0].dataset.pane = 'abc';
  old.forEach(c => {
    const h = c.querySelector('h2')?.textContent || '';
    if (/Mục tiêu/.test(h)) goals.push(c);
    else panes[/Tiến độ Minna/.test(h) ? 3 : /Trò chơi/.test(h) ? 2 : /Phòng luyện|Flashcard|Danh sách từ vựng/.test(h) ? 1 : 0].append(c);
  });
  const hero = el('div', 'q-hero'), nav = el('div', 'q-nav');
  const show = i => { panes.forEach((p, j) => p.hidden = i !== j); [...nav.children].forEach((b, j) => b.classList.toggle('on', i === j)); };
  nav.append(...names.map((n, i) => btn(n, () => show(i), '')));
  const quests = el('div', 'card mb-8');
  // Hôm nay học gì: 3 bước, tự làm mới mỗi ngày
  const plan = el('div', 'card mb-8');
  const STEPS = [['Ôn kana · 10 phút', 2], ['Một phần nhỏ của bài Minna · 10–15 phút', 3], ['Viết tay và đọc to · 5 phút', 0]];
  const planDraw = () => {
    const saved = all().plan || {}, done = saved.date === day(0) ? saved.done : [];
    plan.replaceChildren(el('h2', 'card-title', `Hôm nay học gì (${done.length}/3)`), ...STEPS.map(([label, pane], i) => {
      const r = el('div', 'row-nowrap mt-8'), l = el('label'), c = el('input');
      c.type = 'checkbox'; c.checked = done.includes(i);
      l.style.cssText = 'flex:1;display:flex;gap:10px;align-items:center;min-height:40px';
      l.append(c, el('span', '', `${i + 1}. ${label}`));
      c.onchange = () => {
        const d = all();
        d.plan = { date: day(0), done: c.checked ? [...done, i] : done.filter(x => x !== i) };
        try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (e) {}
        planDraw();
      };
      r.append(l, btn('Mở', () => { show(pane); nav.scrollIntoView({ behavior: 'smooth' }); }, 'btn sm'));
      return r;
    }));
  };
  planDraw();
  document.addEventListener('visibilitychange', planDraw);
  tab.replaceChildren(plan, hero, quests, ...goals, nav, ...panes);
  // Chỉ giữ một danh sách 50 bài (khung bài học), lưới cũ ẩn nhưng vẫn lưu tiến độ
  const oldGrid = tab.querySelector('#lessonGrid');
  if (oldGrid) oldGrid.style.display = 'none';

  const card = (pane, title) => { const c = el('div', 'card mt-14'), body = el('div'); c.append(el('h2', 'card-title', title), body); pane.append(c); return body; };
    function header() {
    const q = read(), lv = Math.floor(q.xp / 100) + 1, t = q.days[day(0)] || {};
    let streak = 0;
    for (let i = q.days[day(0)] ? 0 : 1; q.days[day(i)]; i++) streak++;
    const rank = ['Tập sự', 'Trinh sát', 'Đặc vụ', 'Đặc vụ cao cấp', 'Điệp viên bạch kim', 'Chỉ huy', 'Đội trưởng mật vụ', 'Bậc thầy bóng đêm', 'Huyền thoại', 'Tối thượng'][[1, 3, 5, 8, 10, 13, 16, 20, 25, 30].filter(m => lv >= m).length - 1];
    hero.innerHTML = `<div class="q-lv">Vũ · Cấp ${lv} · ${rank}</div><div class="q-bar"><i style="width:${q.xp % 100}%"></i></div><div>${100 - q.xp % 100} XP nữa lên cấp · Chuỗi ${streak} ngày</div>`;
    quests.replaceChildren(el('h2', 'card-title', 'Nhiệm vụ học hôm nay'), ...today().map(([k, need, label, pane, xp]) => {
      const have = Math.min(t[k] || 0, need);
      const b = btn(`${have >= need ? '✓ ' : ''}${label} (${have}/${need}) +${xp} EXP`, () => show(pane), 'btn' + (have >= need ? ' primary' : ''));
      b.style.cssText = 'width:100%;margin-top:8px';
      return b;
    }));
  }
  tab.addEventListener('click', e => { if (e.target.textContent === 'Đã nhớ') gain(2, 'card'); });

  // Đếm câu trả lời đúng và bài vừa đánh dấu
  const right = list => { if (list.some(r => [r.target, ...r.addedNodes].some(n => /^Đúng[!:]/.test((n.textContent || '').trim())))) count('right'); };
  new MutationObserver(right).observe(tab, { childList: true, subtree: true, characterData: true });
  const frame = tab.querySelector('iframe');
  if (frame) frame.addEventListener('load', () => { const d = frame.contentDocument; if (d) d.addEventListener('load', ev => { const c = ev.target.contentDocument; if (c) new frame.contentWindow.MutationObserver(right).observe(c.body, { childList: true, subtree: true, characterData: true }); }, true); if (d && d.body) new frame.contentWindow.MutationObserver(right).observe(d.body, { childList: true, subtree: true, characterData: true }); });
  document.addEventListener('click', e => {
    const k = e.target.closest && e.target.closest('[data-lesson]')?.dataset.lesson;
    if (!k) return;
    setTimeout(() => {
      let on; try { on = JSON.parse(localStorage.getItem('vu_hub_state_v1')).jpLessons[k]; } catch (err) {}
      const seen = (read().days[day(0)] || {}).seen || [];
      if (!on || seen.includes(k)) return;
      const d = all(), q2 = read(), t = q2.days[day(0)] || {}; t.seen = [...seen, k]; q2.days[day(0)] = t; d.quest = q2;
      try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (err) {}
      count('lesson');
    });
  });

  // Ca làm ở xưởng
  const ORDERS = 'でんげんをきってください,dengen o kitte kudasai,Ngắt nguồn điện|ボルトをしめてください,boruto o shimete kudasai,Siết bu lông|ねじをゆるめてください,neji o yurumete kudasai,Nới lỏng ốc vít|タイヤをはずしてください,taiya o hazushite kudasai,Tháo lốp xe|バッテリーをとりつけてください,batterī o toritsukete kudasai,Lắp ắc quy|でんあつをはかってください,den\'atsu o hakatte kudasai,Đo điện áp|ブレーキをしらべてください,burēki o shirabete kudasai,Kiểm tra phanh|ヒューズをこうかんしてください,hyūzu o kōkan shite kudasai,Thay cầu chì|ぜつえんてぶくろをしてください,zetsuen tebukuro o shite kudasai,Đeo găng cách điện|さわらないでください,sawaranaide kudasai,Đừng chạm vào|トルクレンチをもってきてください,toruku renchi o motte kite kudasai,Mang cờ lê lực lại đây|じゅうでんをとめてください,jūden o tomete kudasai,Dừng sạc'.split('|').map(x => x.split(','));
  const shift = card(panes[2], 'Ca làm ở xưởng');
  const intro = () => shift.replaceChildren(el('p', 'small muted', 'Tổ trưởng ra 8 lệnh bằng tiếng Nhật. Nghe rồi chọn đúng việc cần làm. Sai 3 lần là hết ca.'), btn('Vào ca', start, 'btn primary'));
  function start() {
    const queue = mix(ORDERS).slice(0, 8);
    let i = 0, hearts = 3, right = 0;
    const next = () => {
      if (!hearts || i === queue.length) {
        if (hearts) gain(20, 'shift');
        shift.replaceChildren(el('div', 'q-big', hearts ? `Tan ca: đúng ${right}/8` : 'Hết ca, làm lại nhé'), btn('Ca mới', start, 'btn primary'));
        return;
      }
      const [jp, ro, vi] = queue[i], text = el('div', 'q-big', '？'), opts = el('div', 'q-opt');
      let done = false;
      opts.append(...mix([vi, ...mix(ORDERS.map(o => o[2]).filter(v => v !== vi)).slice(0, 3)]).map(v => btn(v, () => {
        if (done) return;
        done = true;
        if (v === vi) { right++; gain(3); } else hearts--;
        text.textContent = `${v === vi ? 'Đúng' : 'Sai'}: ${jp} (${ro}) = ${vi}`;
        opts.replaceChildren(btn('Lệnh tiếp', () => { i++; next(); }, 'btn primary'));
      })));
      shift.replaceChildren(el('div', 'small muted', `Lệnh ${i + 1}/8 · ${'♥'.repeat(hearts)}`), btn('Nghe lại lệnh', () => say(jp)), btn('Xem chữ', () => { if (!done) text.textContent = jp; }), text, opts);
      say(jp);
    };
    next();
  }
  intro();

  // Nhại giọng: nghe mẫu, thu âm, nghe lại để so
  const voice = card(panes[1], 'Nhại giọng');
  let k = 0, rec, url;
  function line() {
    const [jp, ro, vi] = ORDERS[k], note = el('div', 'small muted mt-8', 'Nghe mẫu, thu âm giọng bạn, rồi so sánh.'), mine = el('audio');
    mine.controls = true; mine.hidden = true; mine.style.width = '100%';
    const mic = btn('Thu âm', async () => {
      if (rec?.state === 'recording') { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = [];
        rec = new MediaRecorder(stream);
        rec.ondataavailable = e => parts.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType }));
          mine.src = url; mine.hidden = false; mic.textContent = 'Thu lại'; gain(2, 'voice');
        };
        rec.start(); mic.textContent = 'Dừng thu';
      } catch (e) { note.textContent = 'Không mở được micro. Hãy cho phép trang dùng micro.'; }
    });
    voice.replaceChildren(el('div', 'q-big', jp), el('div', 'small', `${ro} · ${vi}`), btn('Nghe mẫu', () => say(jp), 'btn primary'), mic, btn('Câu khác', () => { if (rec?.state === 'recording') rec.stop(); k = (k + 1) % ORDERS.length; line(); }), mine, note);
  }
  line();
  window.addEventListener('vuhub-extra', header);
  header(); show(0);
})();

// Dọn tab Tiếng Nhật: mục học lên đầu, phần theo dõi gom vào một ô thu gọn
addEventListener('load', () => {
  const tab = document.getElementById('tab-japanese'), nav = tab && tab.querySelector('.q-nav');
  if (!nav) return;
  const panes = [];
  for (let n = nav.nextElementSibling, i = 0; n && i < 5; n = n.nextElementSibling, i++) panes.push(n);
  const more = document.createElement('details'), s = document.createElement('summary');
  s.textContent = 'Kế hoạch, nhiệm vụ và công cụ khác';
  s.style.cssText = 'padding:14px;cursor:pointer;font-weight:700';
  more.append(s, ...[...tab.children].filter(c => c !== nav && !panes.includes(c) && c.matches('.card,.q-hero')));
  tab.prepend(nav, ...panes);
  panes[panes.length - 1].after(more);
  nav.children[3].click();
});
