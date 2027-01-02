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

// Dịch Việt ↔ Nhật (dịch vụ miễn phí MyMemory) kèm nút phát âm
(function () {
  const nav = document.querySelector('#tab-japanese .q-nav');
  if (!nav) return;
  const el = (tag, cls, text) => { const n = document.createElement(tag); n.className = cls || ''; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn sm') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const row = (...k) => { const r = el('div', 'row mt-8'); r.style.flexWrap = 'wrap'; r.append(...k); return r; };
  const NAME = { vi: 'Tiếng Việt', ja: 'Tiếng Nhật' };
  let from = 'vi', to = 'ja', turn = 0;

  const card = el('div', 'card mt-14'), input = el('textarea', 'input'), out = el('div', 'q-big'), note = el('div', 'small muted mt-8');
  input.rows = 3; input.style.cssText = 'width:100%;font-size:16px;resize:vertical';
  out.style.cssText = 'overflow-wrap:anywhere;white-space:pre-wrap'; note.setAttribute('aria-live', 'polite');

  function say(text, lang) {
    if (!text.trim()) return;
    if (!window.speechSynthesis) { note.textContent = 'Trình duyệt này không hỗ trợ phát âm.'; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ja' ? 'ja-JP' : 'vi-VN'; u.rate = 0.85;
    const voices = speechSynthesis.getVoices(), v = voices.find(x => x.lang.replace('_', '-').startsWith(lang));
    if (v) u.voice = v;
    else if (voices.length) note.textContent = `Máy chưa có giọng ${NAME[lang].toLowerCase()}. Hãy tải thêm trong cài đặt máy.`;
    speechSynthesis.speak(u);
  }
  const clear = () => { turn++; out.textContent = ''; note.textContent = ''; };
  const dir = btn('', () => {
    const result = out.textContent;
    [from, to] = [to, from];
    if (result) input.value = result;
    clear(); label();
  }, 'btn');
  const label = () => {
    dir.textContent = `${NAME[from]} → ${NAME[to]}  ⇄`;
    input.placeholder = from === 'vi' ? 'Gõ tiếng Việt có dấu…' : 'にほんご (gõ hoặc dán tiếng Nhật)…';
  };

  async function translate() {
    const q = input.value.trim();
    clear();
    if (!q) return;
    if (new TextEncoder().encode(q).length > 500) { note.textContent = 'Đoạn này dài quá. Hãy chia thành từng câu ngắn.'; return; }
    const mine = turn;
    note.textContent = 'Đang dịch…';
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to}`);
      const data = await res.json();
      if (Number(data.responseStatus) !== 200) throw new Error();
      if (mine !== turn) return;
      const t = document.createElement('textarea'); t.innerHTML = data.responseData.translatedText;
      out.textContent = t.value;
      note.textContent = 'Bản dịch máy, có thể sai. Câu quan trọng nên kiểm tra lại.';
    } catch (e) {
      if (mine === turn) note.textContent = 'Không dịch được. Kiểm tra mạng, hoặc đã hết lượt miễn phí hôm nay.';
    }
  }
  input.oninput = clear;

  card.append(
    el('h2', 'card-title', 'Dịch Việt ↔ Nhật'),
    row(dir), input,
    row(btn('Dịch', translate, 'btn primary'), btn('🔊 Nghe câu gốc', () => say(input.value, from)), btn('Xóa', () => { input.value = ''; clear(); })),
    out,
    row(btn('🔊 Nghe bản dịch', () => say(out.textContent, to)), btn('Mở Google Dịch để so', () => window.open(`https://translate.google.com/?sl=${from}&tl=${to}&text=${encodeURIComponent(input.value.trim())}&op=translate`, '_blank', 'noopener'))),
    note
  );
  label();
  // Đặt ở phần chính của tab, ngay dưới "Hôm nay học gì"
  const tab = document.getElementById('tab-japanese');
  const plan = [...tab.children].find(c => c.querySelector('h2')?.textContent.startsWith('Hôm nay học gì'));
  card.className = 'card mb-8';
  if (plan) plan.after(card); else nav.before(card);
})();
