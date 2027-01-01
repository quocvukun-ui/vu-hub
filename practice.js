// Tập viết, mẫu câu ở xưởng, ôn câu hay sai, nghe chọn linh kiện
(function () {
  const tab = document.getElementById('tab-japanese'), nav = tab && tab.querySelector('.q-nav');
  if (!nav) return;
  const abc = nav.nextElementSibling, oto = abc.nextElementSibling, game = oto.nextElementSibling;
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn sm') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const row = (...k) => { const r = el('div', 'row mt-8'); r.style.flexWrap = 'wrap'; r.append(...k); return r; };
  const card = (pane, title) => { const c = el('div', 'card mt-14'); c.append(el('h2', 'card-title', title)); pane.append(c); return c; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const say = text => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = .8; const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith('ja')); if (v) u.voice = v; speechSynthesis.speak(u); };

  // 1. Tập viết
  (function () {
    const c = card(abc, 'Tập viết chữ'), cv = el('canvas'), x = cv.getContext('2d');
    const chars = [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポ'];
    let i = 0, down = false;
    cv.width = cv.height = 600;
    cv.style.cssText = 'display:block;width:100%;max-width:300px;margin:10px auto;aspect-ratio:1;touch-action:none;border:1px solid #d4b67755;border-radius:14px;background:#050a12';
    const draw = () => {
      x.clearRect(0, 0, 600, 600);
      x.strokeStyle = '#ffffff1f'; x.lineWidth = 2; x.setLineDash([12, 12]); x.beginPath(); x.moveTo(300, 0); x.lineTo(300, 600); x.moveTo(0, 300); x.lineTo(600, 300); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#ffffff2e'; x.font = '440px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(chars[i], 300, 320);
    };
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.height]; };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); x.strokeStyle = '#f0dfae'; x.lineWidth = 22; x.lineCap = x.lineJoin = 'round'; const p = at(e); x.beginPath(); x.moveTo(...p); x.lineTo(...p); x.stroke(); };
    cv.onpointermove = e => { if (!down) return; x.lineTo(...at(e)); x.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => { down = false; };
    const go = n => { i = (n + chars.length) % chars.length; draw(); };
    c.append(el('div', 'small muted', 'Tô theo chữ mờ bằng ngón tay.'), cv, row(btn('← Trước', () => go(i - 1)), btn('Xóa', draw), btn('🔊 Nghe', () => say(chars[i])), btn('Sau →', () => go(i + 1), 'btn sm primary')));
    draw();
  })();

  // 2. Mẫu câu ở xưởng
  (function () {
    const GROUPS = {
      'Giao tiếp': [['おはようございます', 'ohayou gozaimasu', 'Chào buổi sáng'], ['おつかれさまです', 'otsukaresama desu', 'Anh/chị vất vả rồi'], ['よろしくおねがいします', 'yoroshiku onegai shimasu', 'Mong được giúp đỡ'], ['わかりました', 'wakarimashita', 'Tôi hiểu rồi'], ['もういちどおねがいします', 'mou ichido onegai shimasu', 'Xin nói lại một lần nữa'], ['ゆっくりおねがいします', 'yukkuri onegai shimasu', 'Xin nói chậm lại']],
      'Công việc': [['てつだってください', 'tetsudatte kudasai', 'Giúp tôi với'], ['かくにんおねがいします', 'kakunin onegai shimasu', 'Nhờ kiểm tra giúp'], ['おわりました', 'owarimashita', 'Tôi làm xong rồi'], ['これはなんですか', 'kore wa nan desu ka', 'Cái này là gì?'], ['こうぐをかしてください', 'kougu o kashite kudasai', 'Cho tôi mượn dụng cụ']],
      'An toàn': [['あぶない', 'abunai', 'Nguy hiểm!'], ['とまってください', 'tomatte kudasai', 'Xin dừng lại'], ['きをつけてください', 'ki o tsukete kudasai', 'Cẩn thận nhé'], ['さわらないでください', 'sawaranaide kudasai', 'Đừng chạm vào'], ['こうでんあつにちゅうい', 'koudenatsu ni chuui', 'Chú ý điện cao áp'], ['けがをしました', 'kega o shimashita', 'Tôi bị thương']]
    };
    const c = card(oto, 'Mẫu câu ở xưởng'), list = el('div');
    const tabs = row(...Object.keys(GROUPS).map(k => btn(k, () => show(k))));
    function show(k) {
      [...tabs.children].forEach(b => b.classList.toggle('primary', b.textContent === k));
      list.replaceChildren(...GROUPS[k].map(([jp, ro, vi]) => {
        const b = btn('', () => say(jp), 'btn mt-8');
        b.style.cssText = 'display:block;width:100%;text-align:left;height:auto;white-space:normal';
        const a = el('div', '', '🔊 ' + jp), d = el('div', 'small muted', `${ro} · ${vi}`); a.lang = 'ja'; b.append(a, d); return b;
      }));
    }
    c.append(tabs, list); show('Giao tiếp');
  })();

  // 3. Ôn câu hay sai: lấy từ thông báo "Sai" của mọi trò chơi
  (function () {
    const KEY = 'vuhub-wrong', c = card(oto, 'Ôn câu hay sai'), body = el('div'); c.append(body);
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
    const save = l => { try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, 30))); } catch (e) {} draw(); };
    function draw() {
      const l = load();
      if (!l.length) { body.replaceChildren(el('div', 'small muted', 'Chưa có câu sai nào. Câu bạn trả lời sai trong các trò chơi sẽ hiện ở đây.')); return; }
      body.replaceChildren(...l.slice(0, 10).map(w => {
        const r = row(btn('🔊', () => say(w.jp)), el('span', '', `${w.text} (sai ${w.n} lần)`), btn('Đã nhớ', () => save(load().filter(x => x.text !== w.text))));
        r.style.alignItems = 'center'; return r;
      }));
    }
    new MutationObserver(ms => {
      const seen = new Set();
      for (const m of ms) {
        const n = m.target.nodeType === 3 ? m.target.parentElement : m.target;
        if (!n || seen.has(n) || !n.matches('#kgMsg,.small,.q-big')) continue;
        seen.add(n);
        const hit = n.textContent.match(/^Sai[.:] (?:Đáp án: )?(.+)$/);
        if (!hit) continue;
        const text = hit[1], l = load(), old = l.find(x => x.text === text);
        save([{ text, jp: text.split(/ [(=]/)[0], n: (old ? old.n : 0) + 1 }, ...l.filter(x => x !== old)]);
      }
    }).observe(tab, { childList: true, subtree: true, characterData: true });
    draw();
  })();

  // 4. Nghe rồi chọn đúng linh kiện
  (function () {
    const PARTS = [['🔋', 'バッテリー', 'batterii', 'Ắc quy'], ['🛞', 'タイヤ', 'taiya', 'Lốp xe'], ['🔧', 'レンチ', 'renchi', 'Cờ lê'], ['🔩', 'ボルト', 'boruto', 'Bu lông'], ['🪛', 'ドライバー', 'doraibaa', 'Tua vít'], ['🔌', 'プラグ', 'puragu', 'Phích cắm'], ['💡', 'ランプ', 'ranpu', 'Đèn'], ['🔑', 'かぎ', 'kagi', 'Chìa khóa'], ['🧤', 'てぶくろ', 'tebukuro', 'Găng tay'], ['⛑️', 'ヘルメット', 'herumetto', 'Mũ bảo hộ']];
    const c = card(game, 'Nghe chọn linh kiện'), body = el('div'); c.append(body);
    let streak = 0;
    function next() {
      const t = pick(PARTS), opts = el('div'), msg = el('div', 'small mt-8');
      opts.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px';
      let done = false;
      opts.append(...mix([t, ...mix(PARTS.filter(p => p !== t)).slice(0, 3)]).map(p => btn(`${p[0]} ${p[3]}`, () => {
        if (done) return;
        done = true;
        const ok = p === t; streak = ok ? streak + 1 : 0;
        msg.textContent = `${ok ? 'Đúng' : 'Sai'}: ${t[1]} (${t[2]}) = ${t[3]}`;
        body.append(btn('Câu tiếp', () => { next(); say(current); }, 'btn primary mt-8'));
      }, 'btn')));
      current = t[1];
      body.replaceChildren(el('div', 'small muted', `Chuỗi ${streak}`), row(btn('🔊 Nghe', () => say(t[1]), 'btn primary')), opts, msg);
    }
    let current = '';
    next();
  })();
})();
