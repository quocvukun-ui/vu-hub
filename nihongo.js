// Luyện tiếng Nhật: phát âm, từ vựng ô tô theo chủ đề, ôn ngắt quãng, trò chơi
(function () {
  const tab = document.getElementById('tab-japanese');
  if (!tab) return;
  const parse = s => s.split('|').map(x => x.split(','));
  const TOPICS = {
    'Xe điện': parse('モーター,mōtā,Mô-tơ điện|インバーター,inbātā,Bộ nghịch lưu (inverter)|コンバーター,konbātā,Bộ chuyển đổi điện|でんあつ,den\'atsu,Điện áp|でんりゅう,denryū,Dòng điện|ていこう,teikō,Điện trở|こうでんあつ,kōden\'atsu,Điện cao áp|ぜつえん,zetsuen,Cách điện|かんでん,kanden,Điện giật|じゅうでんき,jūdenki,Bộ sạc|ヒューズ,hyūzu,Cầu chì|リレー,rirē,Rơ-le|コネクター,konekutā,Giắc nối|ハーネス,hānesu,Bó dây điện|センサー,sensā,Cảm biến|アース,āsu,Dây mát / tiếp địa|かいせいブレーキ,kaisei burēki,Phanh tái sinh'),
    'Gầm & thân xe': parse('サスペンション,sasupenshon,Hệ thống treo|ショックアブソーバー,shokku abusōbā,Giảm xóc|ホイール,hoīru,Mâm xe|ブレーキパッド,burēki paddo,Má phanh|ディスクローター,disuku rōtā,Đĩa phanh|ステアリング,sutearingu,Hệ thống lái|くうきあつ,kūkiatsu,Áp suất hơi|れいきゃくすい,reikyakusui,Nước làm mát|ベアリング,bearingu,Vòng bi'),
    'Dụng cụ': parse('スパナ,supana,Cờ lê miệng hở|レンチ,renchi,Cờ lê|トルクレンチ,toruku renchi,Cờ lê lực|ドライバー,doraibā,Tua vít|ペンチ,penchi,Kìm|テスター,tesutā,Đồng hồ đo điện|ジャッキ,jakki,Con đội|リフト,rifuto,Cầu nâng|ボルト,boruto,Bu lông|ナット,natto,Đai ốc|ねじ,neji,Ốc vít|ぶひん,buhin,Phụ tùng|ぜつえんてぶくろ,zetsuen tebukuro,Găng tay cách điện'),
    'Thao tác': parse('しめる,shimeru,Siết chặt|ゆるめる,yurumeru,Nới lỏng|はずす,hazusu,Tháo ra|とりつける,toritsukeru,Lắp vào|しらべる,shiraberu,Kiểm tra / tra xét|なおす,naosu,Sửa chữa|はかる,hakaru,Đo'),
    'Câu ở xưởng': parse('ごあんぜんに,go anzen ni,Chúc làm việc an toàn|よろしくおねがいします,yoroshiku onegai shimasu,Mong được giúp đỡ|わかりました,wakarimashita,Tôi hiểu rồi|もういちどおねがいします,mō ichido onegai shimasu,Xin nói lại một lần|かくにんおねがいします,kakunin onegai shimasu,Nhờ anh kiểm tra giúp|おわりました,owarimashita,Đã làm xong|てつだってください,tetsudatte kudasai,Xin giúp tôi một tay|でんげんをきってください,dengen o kitte kudasai,Hãy ngắt nguồn điện|あぶないです,abunai desu,Nguy hiểm đấy')
  };
  const KEY = 'vuhub-nihongo', DAYS = [0, 1, 3, 7, 14, 30];
  let data;
  const load = () => { data = { box: {}, best: 0 }; try { data = { ...data, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) {} };
  load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  const today = () => Math.floor((Date.now() + 7 * 36e5) / 864e5);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const btn = (text, fn, cls = 'btn') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const row = (...kids) => { const r = el('div', 'row mt-8'); r.style.flexWrap = 'wrap'; r.append(...kids); return r; };
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

  // Phát âm bằng giọng tiếng Nhật có sẵn trên máy
  const synth = window.speechSynthesis;
  let rate = 0.85;
  const note = el('div', 'small muted mt-8');
  function say(text) {
    if (!synth) { note.textContent = 'Trình duyệt này không hỗ trợ phát âm.'; return; }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP'; u.rate = rate;
    const voices = synth.getVoices();
    const ja = voices.find(v => v.lang.replace('_', '-').startsWith('ja'));
    if (ja) u.voice = ja;
    note.textContent = voices.length && !ja ? 'Máy chưa có giọng tiếng Nhật. Hãy tải giọng Nhật trong cài đặt máy.' : '';
    synth.speak(u);
  }

  // Từ có sẵn và từ tự thêm được đọc từ bảng từ vựng phía dưới
  const mine = () => [...document.querySelectorAll('#vocabTableBody tr')].map(tr => [...tr.cells].slice(0, 3).map(td => td.textContent));
  let topic = 'Xe điện';
  const words = () => topic === 'Từ của tôi' ? mine() : topic === 'Tất cả' ? [...mine(), ...Object.values(TOPICS).flat()] : TOPICS[topic];

  const card = el('div', 'card mt-14');
  card.append(el('h2', 'card-title', 'Phòng luyện ô tô'));
  const topicRow = row(), modeRow = row(), stage = el('div', 'mt-12');
  card.append(topicRow, modeRow, stage, note);
  tab.querySelector('.grid').after(card);
  const big = (text, size) => { const d = el('div', '', text); d.style.cssText = `font-size:${size}px;font-weight:700;text-align:center;padding:14px 0;overflow-wrap:anywhere`; return d; };
  const grid = () => { const g = el('div', 'mt-8'); g.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px'; return g; };
  let timer;

  const MODES = {
    'Flashcard': function () {
      const list = words();
      let queue = mix(list.filter(w => (data.box[w[0]]?.due || 0) <= today()));
      const show = () => {
        if (!queue.length) { stage.replaceChildren(big('Xong phần ôn hôm nay', 20), row(btn('Ôn lại tất cả', () => { queue = mix(list); show(); }))); return; }
        const w = queue[0];
        const answer = () => {
          const grade = ok => {
            const n = ok ? Math.min((data.box[w[0]]?.n || 0) + 1, 5) : 0;
            data.box[w[0]] = { n, due: today() + DAYS[n] }; save();
            queue.shift(); if (!ok) queue.push(w); show();
          };
          stage.replaceChildren(big(w[0], 30), big(`${w[1]} · ${w[2]}`, 18), row(btn('Nghe', () => say(w[0])), btn('Chưa nhớ', () => grade(false)), btn('Đã nhớ', () => grade(true), 'btn primary')));
        };
        stage.replaceChildren(el('div', 'small muted', `Còn ${queue.length} thẻ`), big(w[0], 30), row(btn('Nghe', () => say(w[0])), btn('Lật thẻ', answer, 'btn primary')));
      };
      show();
    },
    'Nghe đoán nghĩa': function () {
      const list = words();
      let streak = 0;
      const next = () => {
        const w = list[Math.floor(Math.random() * list.length)];
        const msg = el('div', 'small mt-8'), g = grid();
        const others = mix([...new Set(list.map(x => x[2]))].filter(v => v !== w[2])).slice(0, 3);
        let done = false;
        g.append(...mix([w[2], ...others]).map(v => btn(v, () => {
          if (done) return;
          done = true;
          const ok = v === w[2];
          streak = ok ? streak + 1 : 0;
          if (streak > data.best) { data.best = streak; save(); }
          msg.textContent = `${ok ? 'Đúng' : 'Sai'}: ${w[0]} (${w[1]}) = ${w[2]}`;
          timer = setTimeout(next, ok ? 1100 : 2600);
        })));
        stage.replaceChildren(el('div', 'small muted', `Chuỗi ${streak} · Kỷ lục ${data.best}`), row(btn('Nghe từ', () => say(w[0]), 'btn primary')), g, msg);
        say(w[0]);
      };
      next();
    },
    'Ghép cặp': function () {
      const set = mix(words()).slice(0, 6), g = grid(), msg = el('div', 'small mt-8', 'Chọn một từ tiếng Nhật và nghĩa của nó.');
      const start = Date.now();
      let first = null, left = set.length, miss = 0;
      g.append(...mix(set.flatMap((w, i) => [[w[0], i, true], [w[2], i, false]])).map(([text, i, ja]) => {
        const b = btn(text, () => {
          if (ja) say(text);
          if (first && first.ja === ja) { first.b.classList.remove('primary'); first = null; }
          if (!first) { first = { b, i, ja }; b.classList.add('primary'); return; }
          if (first.i === i) {
            first.b.disabled = b.disabled = true;
            first.b.style.opacity = b.style.opacity = 0.3;
            if (!--left) { msg.textContent = `Hoàn thành trong ${Math.round((Date.now() - start) / 1000)} giây, sai ${miss} lần.`; stage.append(row(btn('Chơi ván mới', () => open(mode), 'btn primary'))); }
          } else { miss++; msg.textContent = 'Chưa khớp, thử lại.'; }
          first.b.classList.remove('primary'); first = null;
        });
        return b;
      }));
      stage.replaceChildren(g, msg);
    },
    'Xếp chữ': function () {
      const list = words().filter(w => [...w[0]].length > 1 && [...w[0]].length <= 10);
      const next = () => {
        if (!list.length) { stage.textContent = 'Chủ đề này chưa có từ phù hợp.'; return; }
        const w = list[Math.floor(Math.random() * list.length)];
        const out = big('…', 30), msg = el('div', 'small mt-8');
        let typed = '';
        const tiles = mix([...w[0]]).map(c => {
          const b = btn(c, () => {
            typed += c; b.disabled = true; b.style.opacity = 0.3; out.textContent = typed;
            if ([...typed].length < [...w[0]].length) return;
            const ok = typed === w[0];
            msg.textContent = ok ? `Đúng: ${w[1]}` : `Sai. Đáp án: ${w[0]} (${w[1]})`;
            say(w[0]);
          });
          return b;
        });
        const reset = () => { typed = ''; out.textContent = '…'; msg.textContent = ''; tiles.forEach(b => { b.disabled = false; b.style.opacity = 1; }); };
        stage.replaceChildren(big(w[2], 20), out, row(...tiles), row(btn('Xóa', reset), btn('Nghe gợi ý', () => say(w[0])), btn('Từ khác', next, 'btn primary')), msg);
      };
      next();
    }
  };
  let mode = 'Flashcard';
  function open(m) {
    clearTimeout(timer); mode = m;
    const chips = (box, names, on, pick) => box.replaceChildren(...names.map(n => btn(n, () => pick(n), 'btn sm' + (n === on ? ' primary' : ''))));
    chips(topicRow, [...Object.keys(TOPICS), 'Từ của tôi', 'Tất cả'], topic, t => { topic = t; open(mode); });
    chips(modeRow, Object.keys(MODES), mode, open);
    modeRow.append(btn(rate < 0.8 ? 'Đọc: chậm' : 'Đọc: thường', () => { rate = rate < 0.8 ? 0.85 : 0.6; open(mode); }, 'btn sm'));
    MODES[mode]();
  }
  open(mode);
  window.addEventListener(KEY, () => { load(); open(mode); });

  // Nút nghe cho flashcard cũ và bảng từ vựng
  const box = document.getElementById('flashcardBox');
  // Chỉ giữ một hệ flashcard (Phòng luyện ô tô), ẩn thẻ cũ
  box.closest('.card').style.display = 'none';
  box.after(row(btn('Nghe phát âm', () => say(document.getElementById('flashKana').textContent), 'btn sm')));
  const body = document.getElementById('vocabTableBody');
  body.addEventListener('click', e => { const s = e.target.closest('strong'); if (s) say(s.textContent); });
  body.closest('.table-wrap').before(el('div', 'small muted mt-8', 'Chạm vào chữ Kana trong bảng để nghe.'));
})();
