// Điệp viên Gâu Gâu: đứng góc màn hình ở phần tiếng Nhật, ăn mừng khi trả lời đúng
(function () {
  const tab = document.getElementById('tab-japanese');
  if (!tab) return;
  const css = document.createElement('style');
  css.textContent = `
.mg{position:fixed;right:10px;bottom:calc(80px + env(safe-area-inset-bottom,0px));width:62px;z-index:55;pointer-events:none;animation:mg-idle 2.4s ease-in-out infinite}
.mg.win{animation:mg-win .9s ease}
.mg .arm{transform-origin:58px 62px;transition:transform .2s}.mg.win .arm{transform:rotate(-115deg)}
.mg b{position:absolute;right:50px;bottom:72px;width:max-content;max-width:180px;background:#d4b677;color:#10151f;padding:4px 10px;border-radius:12px 12px 2px 12px;font-size:13px;opacity:0}.mg.talk b{opacity:1}
.mg i{position:absolute;left:34px;top:30px;width:7px;height:7px;opacity:0}.mg.win i{animation:mg-pop .9s ease-out}
.mg svg{filter:drop-shadow(0 0 1.5px #d4b677)}
.mg .ear,.mg .gl{transition:transform .3s}.mg .ear.l{transform-origin:24px 20px}.mg .ear.r{transform-origin:56px 20px}
.mg.sad .ear.l{transform:translateY(8px) rotate(-20deg)}.mg.sad .ear.r{transform:translateY(8px) rotate(20deg)}.mg.sad .gl{transform:translateY(4px)}
.mg svg{pointer-events:auto;cursor:pointer}
.mg.wave .arm{animation:mg-wave 1.6s ease}.mg.spin svg{animation:mg-spin 1s ease}.mg.dance svg{animation:mg-dance .5s ease-in-out 4}
.mg.cool .gl{animation:mg-cool 1.8s ease}.mg.sleep svg{animation:mg-sleep 3s ease-in-out}.mg.sleep .ear.l{transform:translateY(8px) rotate(-20deg)}.mg.sleep .ear.r{transform:translateY(8px) rotate(20deg)}
@keyframes mg-wave{20%,60%{transform:rotate(-130deg)}40%,80%{transform:rotate(-95deg)}}
@keyframes mg-spin{to{transform:rotateY(360deg)}}
@keyframes mg-dance{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
@keyframes mg-cool{30%,70%{transform:translateY(-9px)}}
@keyframes mg-sleep{30%,80%{transform:rotate(14deg) translateY(6px)}}
.mg small{display:block;width:max-content;margin:-2px auto 0;padding:1px 7px;border-radius:8px;background:#10151f;border:1px solid #d4b677;color:#f0dfae;font-size:10px;font-weight:700}
@media(max-width:700px){.mg{width:42px}.mg>svg{width:42px;height:auto}.mg small{display:none}.mg b{right:32px;bottom:50px;font-size:12px;max-width:150px}}
@keyframes mg-idle{50%{transform:translateY(-4px)}}
@keyframes mg-win{25%{transform:translateY(-34px) rotate(-10deg)}55%{transform:translateY(0) rotate(8deg)}75%{transform:translateY(-14px)}}
@keyframes mg-pop{from{opacity:1}to{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}`;
  document.head.append(css);
  const m = document.createElement('div');
  m.className = 'mg';
  m.innerHTML = '<b></b><svg viewBox="0 0 80 100" width="62">' +
    '<path d="M21 58h38l7 36H14z" fill="#15171d"/><path d="M31 58h18l-9 24z" fill="#fff"/><path d="M31 58l9 24-13-9zM49 58l-9 24 13-9z" fill="#2c303b"/><path d="M33 59l7 4-7 4zM47 59l-7 4 7 4z" fill="#b3202c"/><circle cx="40" cy="63" r="2.5" fill="#b3202c"/><path d="M52 74h8l-3 4z" fill="#fff"/><circle cx="40" cy="87" r="1.8" fill="#d4b677"/>' +
    '<g class="arm"><path d="M57 62l13 18" stroke="#15171d" stroke-width="9" stroke-linecap="round"/><circle cx="71" cy="81" r="5" fill="#c98a45"/></g>' +
    '<circle cx="40" cy="38" r="22" fill="#c98a45"/>' +
    '<g class="ear l"><ellipse cx="17" cy="33" rx="7.5" ry="17" transform="rotate(22 17 33)" fill="#6d3f1e"/></g><g class="ear r"><ellipse cx="63" cy="33" rx="7.5" ry="17" transform="rotate(-22 63 33)" fill="#6d3f1e"/></g>' +
    '<ellipse cx="40" cy="49" rx="13" ry="10" fill="#f3dcb8"/><ellipse cx="40" cy="44" rx="5" ry="3.5" fill="#111"/>' +
    '<path d="M40 47v5M33 53q8 5 15-2" stroke="#111" stroke-width="1.8" fill="none"/>' +
    '<g class="gl">' +
    '<path d="M21 29h17l-2 9q-7 5-13 0zM42 29h17l-2 9q-6 5-13 0z" fill="#07090d" stroke="#d4b677" stroke-width="1.3"/><path d="M37 31h6M21 30l-4-2M59 30l4-2" stroke="#d4b677" stroke-width="1.8" fill="none"/>' +
    '<path d="M26 31h5l-6 6zM47 31h5l-6 6z" fill="#fff" opacity=".5"/></g></svg>';
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('i'), a = i * 0.628;
    s.style.cssText = `background:${['#d4b677', '#5fe0ff', '#ff6b81'][i % 3]};--x:${Math.cos(a) * 60}px;--y:${Math.sin(a) * 60}px`;
    m.append(s);
  }
  m.append(Object.assign(document.createElement('small'), { textContent: 'Gâu Gâu' }));
  document.body.append(m);
  const LINES = {
    hello: ['Điệp viên Gâu Gâu có mặt!', 'Sếp tới rồi! Em chờ nãy giờ.', 'Gâu Gâu chào sếp! Học tiếng Nhật thôi.'],
    right: ['Chuẩn luôn sếp!', 'Sugoi! Quá ngầu.', 'Seikai! Đúng rồi.', 'Mục tiêu đã hạ, gâu!', 'Yatta! Làm được rồi.', 'Não sếp hôm nay bén ghê.'],
    wrong: ['Không sao, thử lại nhé sếp.', 'Daijōbu! Câu sau gỡ lại.', 'Nghe lại một lần là nhớ thôi.', 'Điệp viên giỏi cũng từng sai mà.'],
    streak: ['5 câu liền! Sếp cháy quá!', 'Chuỗi đẹp quá, giữ nhịp nào!', 'Subarashii! Không ai cản nổi.'],
    wave: ['Konnichiwa! Em là Gâu Gâu.', 'Ganbatte nhé!', 'Em vẫn ở đây canh cho sếp.'],
    spin: ['Xoay một vòng cho tỉnh!', 'Chiêu tàng hình... hụt rồi.'],
    dance: ['Học vui thì nhớ lâu!', 'Nhảy một tí rồi học tiếp.'],
    cool: ['Điệp viên phải ngầu.', 'Đã quét: còn từ mới chưa ôn.', 'Mật mã hôm nay: でんあつ (điện áp).', 'Nhắc nhẹ: ぜつえん là cách điện.'],
    sleep: ['Khò... ơ, em đâu có ngủ!', 'Học lâu rồi, sếp nghỉ mắt chút đi.'],
    tap: ['Ui, nhột!', 'Đừng chọc, em đang làm nhiệm vụ.', 'Sếp bấm em thì phải học thêm 1 từ nha.']
  };
  const ACTS = ['wave', 'spin', 'dance', 'cool', 'sleep'];
  let timer, last = '', score = 0, combo = 0, seen = false;
  function say(kind) {
    const pool = LINES[kind].filter(x => x !== last);
    last = pool[Math.floor(Math.random() * pool.length)];
    clearTimeout(timer);
    m.classList.remove('win', 'talk', 'sad', ...ACTS); void m.offsetWidth;
    m.classList.add('talk');
    if (ACTS.includes(kind)) m.classList.add(kind);
    if (kind === 'tap') m.classList.add('win');
    if (kind === 'hello') m.classList.add('wave');
    if (kind === 'wrong') m.classList.add('sad');
    if (kind === 'right' || kind === 'streak') m.classList.add('win');
    m.querySelector('b').textContent = last;
    timer = setTimeout(() => m.classList.remove('win', 'talk', 'sad', ...ACTS), ACTS.includes(kind) || kind === 'hello' ? 3200 : 1800);
  }
  const show = () => {
    const on = tab.getClientRects().length > 0;
    m.style.display = on ? '' : 'none';
    if (on && !seen) say('hello');
    seen = on;
  };
  show(); setInterval(show, 400);
  m.querySelector('svg').addEventListener('click', () => say('tap'));
  // Lâu lâu tự làm một hành động kèm lời thoại, cách nhau 20-40 giây
  (function idle() {
    setTimeout(() => {
      if (seen && !document.hidden && !m.classList.contains('talk')) say(ACTS[Math.floor(Math.random() * ACTS.length)]);
      idle();
    }, 20000 + Math.random() * 20000);
  })();
  function check(list) {
    let win = false, miss = false;
    for (const r of list) {
      for (const n of [r.target, ...r.addedNodes]) {
        const t = (n.textContent || '').trim();
        if (t.length > 150) continue;
        if (/^(Đúng[!: ]|Hoàn thành|✓)/.test(t)) win = true;
        if (/^Sai[.!:]/.test(t)) miss = true;
        const race = t.match(/· (\d+) điểm ·/); // trò đua tốc độ
        if (race) { if (+race[1] > score) win = true; score = +race[1]; }
      }
    }
    if (miss) { combo = 0; say('wrong'); }
    else if (win) say(++combo % 5 ? 'right' : 'streak');
  }
  const watch = (node, W) => new W.MutationObserver(check).observe(node, { subtree: true, childList: true, characterData: true });
  watch(tab, window);
  tab.querySelectorAll('iframe[src^="nihongo.html"]').forEach(frame => {
    const hook = () => { const d = frame.contentDocument; if (d && d.body && d.getElementById('main') && !d.body.dataset.mg) { d.body.dataset.mg = 1; watch(d.body, frame.contentWindow); } };
    frame.addEventListener('load', hook); hook();
  });
})();
