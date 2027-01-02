// Trò chơi chữ Nhật: 1) chọn bảng 2) chọn hàng 3) chọn trò
(function () {
  const anchor = document.getElementById('flashcardBox');
  if (!anchor) return;
  const sp = s => s.split(' ');
  const hira = ['あa いi うu えe おo','かka きki くku けke こko','さsa しshi すsu せse そso','たta ちchi つtsu てte とto','なna にni ぬnu ねne のno','はha ひhi ふfu へhe ほho','まma みmi むmu めme もmo','やya ゆyu よyo','らra りri るru れre ろro','わwa をo んn','がga ぎgi ぐgu げge ごgo','ざza じji ずzu ぜze ぞzo','だda ぢji づzu でde どdo','ばba びbi ぶbu べbe ぼbo','ぱpa ぴpi ぷpu ぺpe ぽpo'];
  const yoon = [...'きしちにひみりぎじびぴ'].flatMap((h, i) => [...'ゃゅょ'].map((s, j) => h + s + sp('kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo')[i * 3 + j]));
  const pair = x => { const r = x.match(/[a-z]+$/)[0]; return [x.slice(0, -r.length), r]; };
  const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
  const rows = fn => [...hira.map(l => { const a = sp(l).map(pair).map(([c, r]) => [fn(c), r]); return [a[0][0], a]; }), ['Âm ghép', yoon.map(pair).map(([c, r]) => [fn(c), r])]];
  const kanji = (t, s) => { const a = s.split('|').map(x => x.split(',')).map(([c, ...v]) => [c, v.join(', ')]); return Array.from({ length: Math.ceil(a.length / 10) }, (_, i) => [`${t} · ${i * 10 + 1}–${Math.min(a.length, i * 10 + 10)}`, a.slice(i * 10, i * 10 + 10)]); };
  const foreign = sp('ファfa フィfi フェfe フォfo ティti ディdi ウィwi ウェwe シェshe ジェje チェche ヴvu').map(pair);
  const SETS = {
    'Hiragana': rows(c => c),
    'Katakana': [...rows(kata), ['Âm mượn', foreign]],
    'Kanji': [...kanji('N5', '一,một (ichi)|二,hai (ni)|三,ba (san)|十,mười (juu)|百,trăm (hyaku)|千,nghìn (sen)|円,yên (en)|日,ngày, mặt trời (hi)|月,tháng, mặt trăng (tsuki)|火,lửa (hi)|水,nước (mizu)|木,cây (ki)|金,tiền, vàng (kane)|土,đất (tsuchi)|人,người (hito)|男,nam (otoko)|女,nữ (onna)|子,con (ko)|車,xe (kuruma)|山,núi (yama)|川,sông (kawa)|上,trên (ue)|下,dưới (shita)|中,trong, giữa (naka)|大,to (ookii)|小,nhỏ (chiisai)|学,học (gaku)|先,trước (saki)|行,đi (iku)|食,ăn (taberu)'), ...kanji('N4', '工,công nghiệp (kou)|場,nơi chốn (ba)|作,làm, chế tạo (tsukuru)|動,chuyển động (ugoku)|働,làm việc (hataraku)|仕,phục vụ (shi)|事,việc (koto)|会,gặp (au)|社,công ty (sha)|員,nhân viên (in)|力,sức lực (chikara)|開,mở (akeru)|閉,đóng (shimeru)|始,bắt đầu (hajimeru)|終,kết thúc (owaru)|使,sử dụng (tsukau)|思,nghĩ (omou)|知,biết (shiru)|重,nặng (omoi)|軽,nhẹ (karui)|強,mạnh (tsuyoi)|弱,yếu (yowai)|止,dừng (tomeru)|走,chạy (hashiru)|運,vận chuyển (hakobu)|転,quay, lăn (ten)|教,dạy (oshieru)|研,mài, nghiên cứu (ken)|究,nghiên cứu (kyuu)|問,hỏi (tou)')]
  };
  const css = document.createElement('style');
  css.textContent = `.kg{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start}.kg-set{flex:1 1 300px;min-width:0}.kg-play{flex:1.2 1 300px;min-width:0;text-align:center;border:1px solid var(--border);border-radius:16px;padding:16px;scroll-margin:90px}
.kg h3{font-size:14px;margin:12px 0 6px;text-align:left}.kg button{min-height:46px;min-width:0}.kg-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}.kg-g.wide{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}
.kg-q{font-size:clamp(48px,14vw,88px);line-height:1.3;overflow-wrap:anywhere}.kg-a{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.kg-a button{font-size:18px;white-space:normal}.kg input{width:100%;margin:10px 0;text-align:center}.kg summary{cursor:pointer;padding:10px 0;text-align:left}`;
  document.head.append(css);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const button = (text, fn, on) => { const b = el('button', 'btn' + (on ? ' primary' : ''), text); b.type = 'button'; b.onclick = fn; return b; };
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const say = t => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ja-JP'; u.rate = 0.8; speechSynthesis.speak(u); };
  const setMiss = (q, ans) => { const d = read('vuhub-extra', {}); d.miss = d.miss || {}; if (ans) d.miss[q] = ans; else delete d.miss[q]; write('vuhub-extra', d); };

  const card = el('div', 'card mt-14'), box = el('div', 'kg'), set = el('div', 'kg-set'), play = el('div', 'kg-play');
  card.append(el('h2', 'card-title', 'Trò chơi chữ Nhật'), box); box.append(set, play);
  anchor.closest('.card').parentElement.after(card);

  const saved = read('vuhub-kana-pick', {});
  let name = SETS[saved.name] ? saved.name : 'Hiragana', on = new Set(saved.on || [0]), wrong = false, game = '', timer, clock;
  const pool = () => wrong ? Object.entries(read('vuhub-extra', {}).miss || {}) : SETS[name].filter((_, i) => on.has(i)).flatMap(r => r[1]);
  const answers = q => { const all = Object.values(SETS).flat().flatMap(r => r[1]); const group = Object.values(SETS).find(s => s.some(r => r[1].some(x => x[0] === q))); return group ? group.flatMap(r => r[1]) : all; };
  const stop = () => { clearTimeout(timer); clearInterval(clock); };
  const idle = text => { stop(); game = ''; play.replaceChildren(el('p', 'muted', text || 'Chọn một trò ở bước 3 để bắt đầu.')); };

  function draw() {
    write('vuhub-kana-pick', { name, on: [...on] });
    const grid = (kids, wide) => { const g = el('div', 'kg-g' + (wide ? ' wide' : '')); g.append(...kids); return g; };
    const change = () => { draw(); idle(); };
    const more = el('details');
    more.append(el('summary', '', 'Thêm trò'), grid(['Ghép cặp', 'Đố ngược', 'Đua 60 giây'].map(g => button(g, () => start(g), game === g)), true));
    set.replaceChildren(
      el('h3', '', '1. Chọn bảng'), grid(Object.keys(SETS).map(k => button(k, () => { name = k; on = new Set([0]); wrong = false; change(); }, !wrong && k === name)), true),
      el('h3', '', '2. Chọn hàng (chọn được nhiều)'), grid(SETS[name].map(([label], i) => button(label, () => { wrong = false; on.has(i) ? on.delete(i) : on.add(i); change(); }, !wrong && on.has(i))), name === 'Kanji'),
      grid([button('Tất cả', () => { wrong = false; on = new Set(SETS[name].map((_, i) => i)); change(); }), button('Bỏ chọn', () => { wrong = false; on = new Set(); change(); }), button('Chữ hay sai', () => { wrong = true; change(); }, wrong)], true),
      el('h3', '', `3. Chọn trò (${pool().length} chữ)`), grid(['Flashcard', 'Trắc nghiệm', 'Nghe và chọn', 'Gõ romaji'].map(g => button(g, () => start(g), game === g)), true), more);
    if (['Ghép cặp', 'Đố ngược', 'Đua 60 giây'].includes(game)) more.open = true;
  }

  function start(g) {
    stop(); game = g; draw();
    const list = pool();
    if (!list.length) return idle(wrong ? 'Chưa có chữ nào bị sai.' : 'Hãy chọn ít nhất một hàng.');
    const msg = el('div', 'mt-12'); msg.id = 'kgMsg'; msg.className = 'small mt-12';
    let queue = [], score = 0, left = 60;
    const take = () => { if (!queue.length) queue = mix(list); return queue.shift(); };
    const mark = (ok, q, a) => { if (!ok) { setMiss(q, a); queue.splice(2, 0, [q, a]); } else if (wrong) setMiss(q); msg.textContent = ok ? 'Đúng!' : `Sai. ${q} = ${a}`; };
    const info = el('div', 'small muted');
    const next = () => {
      const [q, a] = take(); msg.textContent = '';
      const head = el('div', 'kg-q', q), ans = el('div', 'kg-a');
      if (g === 'Flashcard') {
        const back = el('div', 'kg-a'), flip = button('Lật thẻ', () => { head.textContent = a; head.style.fontSize = '30px'; flip.hidden = true; back.hidden = false; say(q); }, true);
        back.append(button('Chưa nhớ', () => { setMiss(q, a); queue.splice(2, 0, [q, a]); next(); }), button('Đã nhớ', () => { if (wrong) setMiss(q); next(); }, true)); back.hidden = true;
        flip.style.width = '100%';
        return play.replaceChildren(head, flip, back);
      }
      if (g === 'Gõ romaji') {
        const input = el('input', 'input'); input.autocapitalize = 'off'; input.autocomplete = 'off'; input.setAttribute('aria-label', 'Cách đọc bằng romaji');
        const want = (a.match(/\(([^)]+)\)/) || [0, a])[1];
        let done = false;
        const check = () => { if (done || !input.value.trim()) return; done = true; const ok = input.value.trim().toLowerCase() === want; mark(ok, q, a); timer = setTimeout(next, ok ? 700 : 1800); };
        input.onkeydown = e => { if (e.key === 'Enter') check(); };
        play.replaceChildren(head, input, button('Kiểm tra', check, true), msg); input.focus({ preventScroll: true });
        return;
      }
      const back = g === 'Đố ngược', listen = g === 'Nghe và chọn', i = back ? 0 : listen ? 0 : 1;
      const right = back || listen ? q : a;
      // đáp án nhiễu lấy từ các hàng đang chọn trước, thiếu mới lấy thêm
      const cut = l => mix([...new Set(l.filter(x => x[1] !== a).map(x => x[i]))].filter(x => x !== right));
      const same = answers(q), near = cut(list.filter(x => same.some(y => y[0] === x[0])));
      const others = [...new Set([...near, ...cut(same)])].slice(0, 3);
      let done = false;
      ans.append(...mix([right, ...others]).map(o => button(o, () => {
        if (done) return; done = true;
        const ok = o === right; mark(ok, q, a); say(q);
        if (g === 'Đua 60 giây') score += ok;
        timer = setTimeout(next, ok ? 600 : 1600);
      })));
      if (back) { head.textContent = a; head.style.fontSize = '34px'; }
      if (listen) { head.textContent = ''; head.append(button('🔊 Nghe lại', () => say(q), true)); head.style.fontSize = '18px'; say(q); }
      play.replaceChildren(info, head, ans, msg);
    };
    if (g === 'Đua 60 giây') {
      const tick = () => { info.textContent = `Còn ${left} giây · ${score} điểm · Kỷ lục ${Math.max(score, read('vuhub-kana-best', 0))}`; };
      tick(); next();
      clock = setInterval(() => { if (--left > 0) return tick(); if (score > read('vuhub-kana-best', 0)) write('vuhub-kana-best', score); stop(); play.replaceChildren(el('h3', '', `Hết giờ: ${score} điểm`), button('Chơi lại', () => start(g), true)); }, 1000);
    } else if (g === 'Ghép cặp') match(list, msg);
    else next();
    if (play.getBoundingClientRect().top > innerHeight * 0.6) play.scrollIntoView({ behavior: 'smooth' });
  }

  function match(list, msg) {
    const seen = new Set(), six = mix(list).filter(x => !seen.has(x[1]) && seen.add(x[1])).slice(0, 6), g = el('div', 'kg-a');
    let first, left = six.length;
    g.append(...mix(six.flatMap((w, i) => [[w[0], i, 0], [w[1], i, 1]])).map(([t, i, side]) => {
      const b = button(t, () => {
        if (!side) say(t);
        if (!first || first.side === side) { first?.b.classList.remove('primary'); first = { b, i, side }; b.classList.add('primary'); return; }
        if (first.i === i) { first.b.disabled = b.disabled = true; first.b.style.opacity = b.style.opacity = 0.3; msg.textContent = --left ? 'Đúng!' : 'Đúng: xong cả bảng'; if (!left) play.append(button('Ván mới', () => start('Ghép cặp'), true)); }
        else msg.textContent = 'Chưa khớp, thử lại.';
        first.b.classList.remove('primary'); first = null;
      });
      return b;
    }));
    play.replaceChildren(g, msg);
  }
  draw(); idle();
})();
