// Giao tiếp cơ bản: mẫu câu, hội thoại và trò chơi
(function () {
  const nav = document.querySelector('#tab-japanese .q-nav');
  if (!nav) return;
  let pane = nav.nextElementSibling; for (let i = 0; i < 4; i++) pane = pane.nextElementSibling;
  const game = nav.nextElementSibling.nextElementSibling.nextElementSibling;
  if (!pane) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const say = text => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = .8; const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith('ja')); if (v) u.voice = v; speechSynthesis.speak(u); };
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const card = (host, title) => { const c = el('div', 'card mt-14'); c.append(el('h2', 'card-title', title)); host.append(c); return c; };
  // mỗi dòng: tiếng Nhật|romaji|nghĩa
  const parse = s => s.trim().split('\n').map(l => l.trim().split('|'));
  const T = {
    'Chào hỏi': parse(`おはようございます|ohayou gozaimasu|Chào buổi sáng
      こんにちは|konnichiwa|Xin chào (ban ngày)
      こんばんは|konbanwa|Chào buổi tối
      おやすみなさい|oyasuminasai|Chúc ngủ ngon
      さようなら|sayounara|Tạm biệt (lâu mới gặp)
      またあした|mata ashita|Mai gặp lại
      おさきにしつれいします|osaki ni shitsurei shimasu|Tôi xin về trước
      おひさしぶりです|ohisashiburi desu|Lâu rồi không gặp
      おげんきですか|ogenki desu ka|Bạn khỏe không?`),
    'Giới thiệu': parse(`はじめまして|hajimemashite|Rất hân hạnh (lần đầu gặp)
      わたしはヴーです|watashi wa Vuu desu|Tôi là Vũ
      ベトナムからきました|betonamu kara kimashita|Tôi đến từ Việt Nam
      よろしくおねがいします|yoroshiku onegai shimasu|Mong được giúp đỡ
      じどうしゃのべんきょうをしています|jidousha no benkyou o shite imasu|Tôi đang học về ô tô
      しゅみはうんどうです|shumi wa undou desu|Sở thích của tôi là vận động
      おなまえはなんですか|onamae wa nan desu ka|Bạn tên là gì?`),
    'Cảm ơn · Xin lỗi': parse(`ありがとうございます|arigatou gozaimasu|Cảm ơn
      どういたしまして|dou itashimashite|Không có gì
      すみません|sumimasen|Xin lỗi, cho hỏi
      ごめんなさい|gomen nasai|Tôi xin lỗi (thân mật)
      もうしわけありません|moushiwake arimasen|Thành thật xin lỗi (trang trọng)
      だいじょうぶです|daijoubu desu|Tôi ổn, không sao
      おせわになりました|osewa ni narimashita|Cảm ơn đã giúp đỡ suốt thời gian qua`),
    'Hỏi lại': parse(`わかりません|wakarimasen|Tôi không hiểu
      もういちどおねがいします|mou ichido onegai shimasu|Xin nói lại lần nữa
      ゆっくりはなしてください|yukkuri hanashite kudasai|Xin nói chậm thôi
      これはなんですか|kore wa nan desu ka|Cái này là gì?
      にほんごでなんといいますか|nihongo de nan to iimasu ka|Tiếng Nhật nói là gì?
      かいてください|kaite kudasai|Xin viết ra giúp
      しつもんしてもいいですか|shitsumon shite mo ii desu ka|Tôi hỏi được không?`),
    'Mua sắm · Ăn uống': parse(`いくらですか|ikura desu ka|Bao nhiêu tiền?
      これをください|kore o kudasai|Cho tôi cái này
      カードでいいですか|kaado de ii desu ka|Trả bằng thẻ được không?
      ふくろはいりません|fukuro wa irimasen|Tôi không cần túi
      おみずをください|omizu o kudasai|Cho tôi xin nước
      いただきます|itadakimasu|Mời (trước khi ăn)
      ごちそうさまでした|gochisousama deshita|Cảm ơn bữa ăn
      おかいけいおねがいします|okaikei onegai shimasu|Cho tôi tính tiền`),
    'Đi lại': parse(`えきはどこですか|eki wa doko desu ka|Ga ở đâu?
      トイレはどこですか|toire wa doko desu ka|Nhà vệ sinh ở đâu?
      このでんしゃはきょうとへいきますか|kono densha wa Kyouto e ikimasu ka|Tàu này đi Kyoto không?
      みぎにまがってください|migi ni magatte kudasai|Xin rẽ phải
      ひだりにまがってください|hidari ni magatte kudasai|Xin rẽ trái
      まっすぐいってください|massugu itte kudasai|Xin đi thẳng
      みちにまよいました|michi ni mayoimashita|Tôi bị lạc đường`),
    'Sức khỏe · Khẩn cấp': parse(`たすけてください|tasukete kudasai|Cứu tôi với
      きゅうきゅうしゃをよんでください|kyuukyuusha o yonde kudasai|Xin gọi xe cấp cứu
      ぐあいがわるいです|guai ga warui desu|Tôi thấy không khỏe
      あたまがいたいです|atama ga itai desu|Tôi đau đầu
      ねつがあります|netsu ga arimasu|Tôi bị sốt
      びょういんへいきたいです|byouin e ikitai desu|Tôi muốn đi bệnh viện
      さいふをなくしました|saifu o nakushimashita|Tôi mất ví`),
    'Xin phép ở chỗ làm': parse(`ちょっとよろしいですか|chotto yoroshii desu ka|Anh/chị rảnh một chút không?
      きゅうけいしてもいいですか|kyuukei shite mo ii desu ka|Tôi nghỉ giải lao được không?
      おくれます。すみません|okuremasu. sumimasen|Tôi sẽ đến trễ, xin lỗi
      やすませてください|yasumasete kudasai|Xin cho tôi nghỉ
      もうすこしじかんをください|mou sukoshi jikan o kudasai|Cho tôi thêm chút thời gian
      かくにんします|kakunin shimasu|Để tôi kiểm tra lại`)
  };
  const ALL = Object.values(T).flat();
  // hội thoại: người nói|tiếng Nhật|nghĩa
  const TALKS = {
    'Ngày đầu đi làm': parse(`A|はじめまして。ヴーです。|Chào anh, em là Vũ.
      B|はじめまして。たなかです。|Chào em, anh là Tanaka.
      A|ベトナムからきました。よろしくおねがいします。|Em đến từ Việt Nam, mong anh giúp đỡ.
      B|こちらこそ、よろしく。|Anh cũng mong hợp tác tốt.`),
    'Không hiểu chỉ dẫn': parse(`B|そのこうぐをとって。|Lấy giúp dụng cụ đó.
      A|すみません、もういちどおねがいします。|Xin lỗi, anh nói lại được không ạ?
      B|あの、あかいレンチです。|Cái cờ lê đỏ kia kìa.
      A|わかりました。|Em hiểu rồi.`),
    'Ở cửa hàng tiện lợi': parse(`B|いらっしゃいませ。|Kính chào quý khách.
      A|これをください。いくらですか。|Cho tôi cái này. Bao nhiêu ạ?
      B|ひゃくごじゅうえんです。ふくろはいりますか。|150 yên. Anh cần túi không?
      A|いいえ、だいじょうぶです。|Không, không cần đâu.`),
    'Bị ốm xin nghỉ': parse(`A|おはようございます。ねつがあります。|Chào anh, em bị sốt.
      B|だいじょうぶですか。|Em có sao không?
      A|きょうはやすませてください。|Hôm nay cho em xin nghỉ ạ.
      B|わかりました。おだいじに。|Được rồi, giữ gìn sức khỏe nhé.`)
  };
  const line = (jp, sub, who) => {
    const b = btn('', () => say(jp), 'btn mt-8'), a = el('div', '', `${who ? who + ': ' : '🔊 '}${jp}`);
    a.lang = 'ja'; b.style.cssText = 'display:block;width:100%;height:auto;white-space:normal;text-align:left';
    b.append(a, el('div', 'small muted', sub)); return b;
  };
  function browser(title, data, render) {
    const c = card(pane, title), tabs = el('div', 'row'), list = el('div'); tabs.style.flexWrap = 'wrap';
    const show = k => { [...tabs.children].forEach(b => b.classList.toggle('primary', b.textContent === k)); list.replaceChildren(...render(data[k])); };
    Object.keys(data).forEach(k => tabs.append(btn(k, () => show(k), 'btn sm')));
    c.append(tabs, list); show(Object.keys(data)[0]);
  }
  browser('Mẫu câu giao tiếp', T, rows => rows.map(([j, r, v]) => line(j, `${r} · ${v}`)));
  browser('Hội thoại mẫu', TALKS, rows => {
    const all = btn('▶ Nghe cả đoạn', () => { say(rows.map(r => r[1]).join(' ')); }, 'btn primary mt-8');
    return [all, ...rows.map(([w, j, v]) => line(j, v, w))];
  });

  // Trò chơi giao tiếp
  const c = card(game, 'Trò chơi giao tiếp'), menu = el('div', 'row'), body = el('div');
  menu.style.flexWrap = 'wrap';
  const CASES = [['Bạn vào làm buổi sáng', 'おはようございます'], ['Bạn tan ca, về trước đồng nghiệp', 'おさきにしつれいします'], ['Bạn gặp một người lần đầu', 'はじめまして'], ['Bạn chưa nghe rõ chỉ dẫn', 'もういちどおねがいします'], ['Bạn sắp bắt đầu ăn', 'いただきます'], ['Bạn vừa ăn xong', 'ごちそうさまでした'], ['Bạn muốn hỏi giá', 'いくらですか'], ['Bạn làm hỏng việc và xin lỗi trang trọng', 'もうしわけありません'], ['Bạn cần người giúp khẩn cấp', 'たすけてください'], ['Bạn muốn nghỉ giải lao', 'きゅうけいしてもいいですか']];
  function ask(head, answer, options, label, again) {
    const opts = el('div'), msg = el('div', 'small mt-8'); opts.style.cssText = 'display:grid;gap:8px;margin-top:10px';
    let done = false;
    opts.append(...mix(options).map(o => { const b = btn(label(o), () => {
      if (done) return; done = true;
      msg.textContent = `${o === answer ? 'Đúng' : 'Sai'}: ${answer[0]} (${answer[1]}) = ${answer[2]}`;
      say(answer[0]); body.append(btn('Câu tiếp', again, 'btn primary mt-8'));
    }); b.style.cssText = 'height:auto;white-space:normal'; return b; }));
    body.replaceChildren(head, opts, msg);
  }
  const others = t => [t, ...mix(ALL.filter(x => x[0] !== t[0])).slice(0, 3)];
  const games = {
    'Nghe đoán nghĩa': () => { const t = mix(ALL)[0]; ask(btn('🔊 Nghe câu', () => say(t[0]), 'btn primary mt-8'), t, others(t), o => o[2], games['Nghe đoán nghĩa']); },
    'Tình huống': () => { const [text, jp] = mix(CASES)[0], t = ALL.find(x => x[0] === jp); ask(el('p', 'mt-8', text + ', bạn nói gì?'), t, others(t), o => o[0], games['Tình huống']); },
    'Ghép câu': () => {
      const t = mix([['わたしは', 'ベトナムから', 'きました', 'Tôi đến từ Việt Nam'], ['もういちど', 'おねがい', 'します', 'Xin nói lại lần nữa'], ['えきは', 'どこ', 'ですか', 'Ga ở đâu?'], ['これを', 'ください', 'Cho tôi cái này'], ['あたまが', 'いたい', 'です', 'Tôi đau đầu'], ['ゆっくり', 'はなして', 'ください', 'Xin nói chậm thôi']])[0];
      const vi = t[t.length - 1], parts = t.slice(0, -1), picked = [], out = el('div', 'q-big'), pool = el('div', 'row'), msg = el('div', 'small mt-8');
      pool.style.flexWrap = 'wrap';
      let order = mix(parts); if (order.join() === parts.join()) order.reverse();
      order.forEach(p => pool.append(btn(p, e => {
        e.currentTarget.disabled = true; e.currentTarget.style.opacity = .35; picked.push(p); out.textContent = picked.join('');
        if (picked.length < parts.length) return;
        msg.textContent = `${picked.join('') === parts.join('') ? 'Đúng' : 'Sai'}: ${parts.join('')} = ${vi}`;
        say(parts.join('')); body.append(btn('Câu tiếp', games['Ghép câu'], 'btn primary mt-8'));
      })));
      body.replaceChildren(el('p', 'mt-8', 'Xếp thành câu: ' + vi), out, pool, msg);
    }
  };
  Object.keys(games).forEach(k => menu.append(btn(k, () => { [...menu.children].forEach(b => b.classList.toggle('primary', b.textContent === k)); games[k](); }, 'btn sm')));
  body.append(el('div', 'small muted mt-8', 'Chọn một trò để bắt đầu.'));
  c.append(menu, body); game.prepend(c);
})();

// Romaji cho câu có kanji: tải từ điển kuromoji khi cần (lần đầu khá nặng, khoảng 17 MB)
window.vuRomaji = (function () {
  const BASE = 'https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/';
  let ready;
  function load() {
    if (ready) return ready;
    ready = new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      sc.src = BASE + 'build/kuromoji.js';
      sc.onerror = reject;
      sc.onload = () => {
        // kuromoji làm mất một dấu "/" trong địa chỉ https, sửa lại cho đúng
        const open = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function (m, u, ...r) { return open.call(this, m, String(u).replace(/^https:\/(?!\/)/, 'https://'), ...r); };
        window.kuromoji.builder({ dicPath: BASE + 'dict/' }).build((err, t) => err ? reject(err) : resolve(t));
      };
      document.head.append(sc);
    });
    ready.catch(() => { ready = null; });
    return ready;
  }
  const map = {};
  ('アa イi ウu エe オo カka キki クku ケke コko サsa シshi スsu セse ソso タta チchi ツtsu テte トto ナna ニni ヌnu ネne ノno ハha ヒhi フfu ヘhe ホho マma ミmi ムmu メme モmo ヤya ユyu ヨyo ラra リri ルru レre ロro ワwa ヲo ンn ' +
   'ガga ギgi グgu ゲge ゴgo ザza ジji ズzu ゼze ゾzo ダda ヂji ヅzu デde ドdo バba ビbi ブbu ベbe ボbo パpa ピpi プpu ペpe ポpo ヴvu ァa ィi ゥu ェe ォo ャya ュyu ョyo ' +
   'ファfa フィfi フェfe フォfo ティti ディdi デュdyu トゥtu ドゥdu ウィwi ウェwe ウォwo シェshe ジェje チェche').split(' ').forEach(x => { const k = x.match(/^[^a-z]+/)[0]; map[k] = x.slice(k.length); });
  [...'キシチニヒミリギジビピ'].forEach(c => [...'ャュョ'].forEach((y, i) => { const h = map[c].slice(0, -1); map[c + y] = h + (/^(sh|ch|j)$/.test(h) ? '' : 'y') + 'auo'[i]; }));
  const punct = { '。': '.', '、': ',', '？': '?', '！': '!', '「': '"', '」': '"', '・': ' ' };
  function kana(s) {
    let o = '', double = false;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === 'ッ') { double = true; continue; }
      if (s[i] === 'ー') { o += o.slice(-1); continue; }
      let r = map[s.slice(i, i + 2)];
      if (r) i++; else r = map[s[i]] ?? punct[s[i]] ?? s[i];
      if (double) { r = (r.startsWith('ch') ? 't' : r[0]) + r; double = false; }
      o += r;
    }
    return o;
  }
  const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
  return async function (text) {
    const tokens = (await load()).tokenize(text);
    const words = [];
    tokens.forEach((t, i) => {
      let r = t.reading && t.reading !== '*' ? t.reading : toKata(t.surface_form);
      if (t.pos === '助詞' && ['は', 'へ', 'を'].includes(t.surface_form)) r = t.pronunciation;
      else if (/^(こんにちは|こんばんは)$/.test(t.surface_form)) r = r.slice(0, -1) + 'ワ';
      const join = words.length && (t.pos === '記号' || (t.pos === '助動詞' && t.basic_form !== 'です') || t.pos_detail_1 === '接続助詞' || t.pos_detail_1 === '接尾' || (i && tokens[i - 1].surface_form.endsWith('っ')));
      if (join) { const w = words[words.length - 1]; w[0] += t.surface_form; w[1] += r; } else words.push([t.surface_form, r]);
    });
    const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
    return {
      romaji: words.map(w => kana(w[1])).join(' ').trim(),
      hira: tokens.map(t => t.reading && t.reading !== '*' ? hira(t.reading) : t.surface_form).join(''),
      words: words.filter(w => !/^[。、？！「」・\s]+$/.test(w[0])).map(w => [w[0], hira(w[1]), kana(w[1])])
    };
  };
})();

// Dịch Việt ↔ Nhật: Google (không chính thức), dự phòng MyMemory
(function () {
  const tab = document.getElementById('tab-japanese'), nav = tab && tab.querySelector('.q-nav');
  if (!nav) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn sm') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const row = (...k) => { const r = el('div', 'row mt-8'); r.style.flexWrap = 'wrap'; r.append(...k); return r; };
  const NAME = { vi: 'Việt', ja: 'Nhật' }, KEY = 'vuhub-dich';
  let from = 'vi', to = 'ja', turn = 0, slow = false, last = null;

  const card = el('div', 'card mb-8'), input = el('textarea', 'input'), out = el('div', 'q-big'), note = el('div', 'small muted mt-8');
  const hira = el('div'), roma = el('div', 'muted'), words = el('div', 'row'), tools = el('div'), hist = el('details', 'mt-12');
  input.rows = 3; input.style.cssText = 'width:100%;font-size:16px;resize:vertical;margin-top:8px';
  out.style.cssText = 'overflow-wrap:anywhere;white-space:pre-wrap';
  hira.style.cssText = roma.style.cssText = 'text-align:center;overflow-wrap:anywhere';
  words.style.cssText = 'flex-wrap:wrap;justify-content:center;margin-top:10px';
  note.setAttribute('aria-live', 'polite');

  function say(text, lang) {
    if (!text.trim() || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ja' ? 'ja-JP' : 'vi-VN'; u.rate = slow ? 0.5 : 0.85;
    const voices = speechSynthesis.getVoices(), v = voices.find(x => x.lang.replace('_', '-').startsWith(lang));
    if (v) u.voice = v;
    else if (voices.length) note.textContent = `Máy chưa có giọng tiếng ${NAME[lang]}.`;
    speechSynthesis.speak(u);
  }
  const reset = () => { turn++; last = null; tools.hidden = true; [out, hira, roma, words, note].forEach(n => n.replaceChildren()); };
  const dir = btn('', () => { const r = out.textContent; [from, to] = [to, from]; if (r) input.value = r; reset(); label(); });
  const label = () => { dir.textContent = `${NAME[from]} → ${NAME[to]} ⇄`; input.placeholder = from === 'vi' ? 'Gõ tiếng Việt có dấu, Enter để dịch' : 'にほんご (Enter để dịch)'; };

  async function fetchText(q) {
    try {
      const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout?.(6000) });
      const text = (await res.json())[0].map(x => x[0]).join('');
      if (text) return [text, 'Google Dịch'];
    } catch (e) {}
    const data = await (await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to}`)).json();
    if (Number(data.responseStatus) !== 200) throw new Error();
    const t = document.createElement('textarea'); t.innerHTML = data.responseData.translatedText;
    return [t.value, 'MyMemory (dự phòng)'];
  }
  // Hiện cách đọc: hiragana, romaji, từng từ
  function reading(japanese, mine) {
    roma.textContent = 'Đang tạo cách đọc… (lần đầu hơi lâu)';
    window.vuRomaji(japanese).then(r => {
      if (mine !== turn) return;
      if (last) last.hira = r.hira, last.romaji = r.romaji;
      hira.textContent = r.hira; roma.textContent = r.romaji;
      words.replaceChildren(...r.words.map(([w, h, ro]) => {
        const b = btn('', () => say(w, 'ja'));
        b.append(el('div', '', w), el('div', 'small muted', h === w ? ro : `${h} · ${ro}`));
        return b;
      }));
    }, () => { if (mine === turn) roma.textContent = 'Chưa tải được cách đọc. Kiểm tra mạng rồi dịch lại.'; });
  }
  function show(item) {
    last = item; tools.hidden = false; out.textContent = item.result;
    reading(item.to === 'ja' ? item.result : item.q, turn);
  }
  async function translate() {
    const q = input.value.trim();
    reset();
    if (!q) return;
    if (new TextEncoder().encode(q).length > 500) { note.textContent = 'Đoạn này dài quá. Hãy chia thành từng câu ngắn.'; return; }
    const mine = turn;
    note.textContent = 'Đang dịch…';
    try {
      const [result, source] = await fetchText(q);
      if (mine !== turn) return;
      note.textContent = `Nguồn: ${source}. Bản dịch máy, có thể sai.`;
      show({ q, result, from, to });
      const list = read().filter(x => x.q !== q);
      try { localStorage.setItem(KEY, JSON.stringify([{ q, result, from, to }, ...list].slice(0, 10))); } catch (e) {}
      history();
    } catch (e) {
      if (mine === turn) note.textContent = 'Không dịch được. Kiểm tra mạng rồi thử lại.';
    }
  }
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  function history() {
    const sum = el('summary', '', 'Lịch sử 10 câu gần nhất');
    sum.style.cssText = 'padding:8px 0;cursor:pointer';
    hist.replaceChildren(sum, ...read().map(x => {
      const b = btn(`${x.q} → ${x.result}`, () => { reset(); from = x.from; to = x.to; label(); input.value = x.q; show({ ...x }); });
      b.style.cssText = 'display:block;width:100%;text-align:left;margin-top:6px;overflow-wrap:anywhere';
      return b;
    }));
  }
  // Lưu vào "Từ của tôi" bằng chính biểu mẫu từ vựng của app
  function save() {
    if (!last) return;
    if (!last.hira) { note.textContent = 'Đợi cách đọc hiện xong rồi hãy lưu.'; return; }
    const ja = last.to === 'ja' ? last.result : last.q, vi = last.to === 'ja' ? last.q : last.result;
    const form = document.getElementById('addVocabForm');
    const set = (id, v) => { document.getElementById(id).value = v; };
    set('vocabKanaInput', last.hira); set('vocabRomajiInput', last.romaji); set('vocabKanjiInput', ja === last.hira ? '' : ja); set('vocabViInput', vi);
    form.requestSubmit();
    note.textContent = 'Đã lưu. Ôn ở Chuyên ngành ô tô → Phòng luyện → Từ của tôi.';
  }
  input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); translate(); } };
  input.oninput = reset;

  const first = row(dir, btn('Dịch', translate, 'btn sm primary'), btn('🔊', () => say(input.value, from)), btn('Xóa', () => { input.value = ''; reset(); }));
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Rec) {
    const mic = btn('🎤 Nói', () => {
      const r = new Rec();
      r.lang = from === 'ja' ? 'ja-JP' : 'vi-VN';
      r.onresult = e => { input.value = e.results[0][0].transcript; translate(); };
      r.onerror = () => { note.textContent = 'Không nghe được. Hãy cho phép micro rồi thử lại.'; };
      r.onend = () => { mic.textContent = '🎤 Nói'; };
      try { r.start(); mic.textContent = 'Đang nghe…'; } catch (e) {}
    });
    first.append(mic);
  }
  const speed = btn('Đọc: thường', () => { slow = !slow; speed.textContent = slow ? 'Đọc: chậm' : 'Đọc: thường'; });
  first.append(speed);
  tools.append(row(
    btn('🔊 Nghe bản dịch', () => say(out.textContent, to)),
    btn('Sao chép', () => navigator.clipboard?.writeText(out.textContent).then(() => { note.textContent = 'Đã sao chép.'; }, () => { note.textContent = 'Không sao chép được.'; })),
    btn('Lưu vào từ của tôi', save)
  ));

  card.append(el('h2', 'card-title', 'Dịch Việt ↔ Nhật'), first, input, out, hira, roma, words, tools, note, hist);
  label(); reset(); history();
  const plan = [...tab.children].find(c => c.querySelector('h2')?.textContent.startsWith('Hôm nay học gì'));
  if (plan) plan.after(card); else nav.before(card);
})();
