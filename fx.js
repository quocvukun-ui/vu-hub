// Hiệu ứng đúng/sai, nhại giọng, tab Lịch
(function () {
  const st = document.createElement('style');
  st.textContent = `.fx-ok{background:#1f8a4c!important;border-color:#6ee7a0!important;color:#fff!important;opacity:1!important;animation:fxp .5s}@keyframes fxp{40%{transform:scale(1.09)}}.fx-no{background:#8c2636!important;border-color:#ff7b8e!important;color:#fff!important}.fx-dot{position:fixed;width:8px;height:8px;border-radius:50%;background:#ffd978;pointer-events:none;z-index:99;transition:.7s ease-out}`;
  document.head.append(st);
  let last, when = 0, ac;
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    last = b; when = Date.now(); last.group = b.parentElement;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (x) {}
    setTimeout(() => { if (b.style.opacity && +b.style.opacity < 1) good(b); }, 30);
  }, true);
  function good(b) {
    b.classList.add('fx-ok');
    const r = b.getBoundingClientRect();
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('i'), a = i * .45; d.className = 'fx-dot';
      d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px'; document.body.append(d);
      requestAnimationFrame(() => requestAnimationFrame(() => { d.style.transform = `translate(${Math.cos(a) * 75}px,${Math.sin(a) * 60}px)`; d.style.opacity = 0; }));
      setTimeout(() => d.remove(), 800);
    }
    if (ac) [880, 1320].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .21); });
  }
  function judge(text) {
    const m = text.match(/^(Đúng[!:.]|Sai[.:])\s*(?:Đáp án: )?(.*)$/);
    if (!m || !last || Date.now() - when > 600) return;
    const b = last, ok = m[1].startsWith('Đúng'); when = 0;
    if (ok) return good(b);
    b.classList.add('fx-no');
    const parts = m[2].split('=').reverse().flatMap(p => [p, ...p.split(/[()]/)]).map(s => s.trim()).filter(Boolean);
    const all = [...b.group.querySelectorAll('button')].filter(x => x !== b);
    const t = x => x.textContent.trim();
    let hit;
    for (const p of parts) if ((hit = all.find(x => t(x) === p))) break;
    if (!hit) hit = all.find(x => parts.some(p => p.length > 1 && t(x).includes(p)));
    if (hit) hit.classList.add('fx-ok');
  }
  // Nhại giọng
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const KJ = '今日は:こんにちは|今晩は:こんばんは|お早う:おはよう|有難う:ありがとう|有り難う:ありがとう|御座います:ございます|下さい:ください|宜しく:よろしく|お願い:おねがい|明日:あした|お休み:おやすみ|済みません:すみません|又:また|大丈夫:だいじょうぶ|私:わたし|何:なに|手伝って:てつだって|確認:かくにん|終わり:おわり|危ない:あぶない|失礼:しつれい|初めまして:はじめまして|お疲れ様:おつかれさま'.split('|').map(x => x.split(':'));
  const norm = s => KJ.reduce((a, [k, v]) => a.split(k).join(v), s).replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/[\s。、！？!?.,・〜～]/g, '');
  function dist(a, b) {
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; }
    return p[b.length];
  }
  const mk = (tag, text) => { const n = document.createElement(tag); n.textContent = text; if (tag === 'button') { n.type = 'button'; n.className = 'btn sm'; } return n; };
  let rec;
  function add(phrase, jp) {
    const box = document.createElement('div'), out = mk('div', ''), player = document.createElement('audio');
    box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px'; out.style.cssText = 'width:100%;font-size:14px'; player.controls = true; player.hidden = true; player.style.width = '100%';
    const say = mk('button', '🎤 Nhại lại'), tape = mk('button', '⏺ Ghi âm nghe lại');
    say.onclick = () => {
      if (!SR) { out.textContent = 'Máy không hỗ trợ chấm điểm. Hãy dùng nút ghi âm.'; return; }
      try { rec && rec.abort(); } catch (e) {}
      speechSynthesis.cancel();
      const r = rec = new SR(); let done = false;
      const end = msg => { if (done) return; done = true; clearTimeout(timer); out.textContent = msg; try { r.abort(); } catch (e) {} };
      const timer = setTimeout(() => end('Không nhận được giọng. Thử lại hoặc dùng nút ghi âm.'), 8000);
      r.lang = 'ja-JP'; r.maxAlternatives = 5;
      r.onresult = e => {
        const want = norm(jp), list = [...e.results[0]].map(a => { const got = norm(a.transcript); return [Math.max(0, Math.round(100 * (1 - dist(want, got) / Math.max(want.length, got.length, 1)))), a.transcript]; }).sort((x, y) => y[0] - x[0]);
        end(`Máy hiểu đúng ${list[0][0]}% · nghe được: ${list[0][1]}`);
      };
      r.onerror = e => end(e.error === 'not-allowed' ? 'Hãy cho phép dùng micro và bật Đọc chính tả trong Cài đặt.' : 'Chưa nghe được. Thử lại hoặc dùng nút ghi âm.');
      r.onend = () => end('Chưa nghe được, bạn thử nói to hơn.');
      out.textContent = 'Đang nghe, bạn nói đi…';
      try { r.start(); } catch (e) { end('Không mở được micro.'); }
    };
    let mr;
    tape.onclick = async () => {
      if (mr && mr.state === 'recording') return mr.stop();
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true }), data = [];
        const m = mr = new MediaRecorder(s);
        m.ondataavailable = e => data.push(e.data);
        m.onstop = () => { s.getTracks().forEach(t => t.stop()); player.src = URL.createObjectURL(new Blob(data, { type: m.mimeType })); player.hidden = false; tape.textContent = '⏺ Ghi âm lại'; };
        m.start(); tape.textContent = '⏹ Dừng ghi';
        setTimeout(() => m.state === 'recording' && m.stop(), 10000);
      } catch (e) { out.textContent = 'Không dùng được micro.'; }
    };
    box.append(say, tape, out, player); phrase.after(box);
  }
  function scan() {
    document.querySelectorAll('button').forEach(b => {
      if (b.dataset.nhai || !b.textContent.startsWith('🔊') || b.children.length < 2) return;
      b.dataset.nhai = 1;
      add(b, b.children[0].textContent.replace('🔊', '').trim());
    });
    const cal = document.getElementById('tab-calendar'), cards = document.querySelectorAll('.vh-adv');
    if (cal) cards.forEach(c => { if (!cal.contains(c)) cal.firstElementChild.after(c); });
  }
  new MutationObserver(ms => {
    ms.forEach(m => { const n = m.target.nodeType === 3 ? m.target.parentNode : m.target; [n, ...m.addedNodes].forEach(x => { const t = (x.textContent || '').trim(); if (t.length < 120) judge(t); }); });
    scan();
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  scan();
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (b && !b.dataset.tab && b.textContent.trim() === 'Lịch và bản đồ') setTimeout(() => { const c = [...document.querySelectorAll('[data-tab="calendar"]')].find(x => x.offsetParent && x !== b); c && c.click(); }, 50);
  });
})();
