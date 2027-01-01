// Điệp viên Cún mini: đứng góc màn hình ở phần tiếng Nhật, ăn mừng khi trả lời đúng
(function () {
  const tab = document.getElementById('tab-japanese');
  if (!tab) return;
  const css = document.createElement('style');
  css.textContent = `
.mg{position:fixed;right:10px;bottom:calc(80px + env(safe-area-inset-bottom,0px));width:74px;z-index:55;pointer-events:none;animation:mg-idle 2.4s ease-in-out infinite}
.mg.win{animation:mg-win .9s ease}
.mg .arm{transform-origin:58px 62px;transition:transform .2s}.mg.win .arm{transform:rotate(-115deg)}
.mg b{position:absolute;right:50px;bottom:72px;white-space:nowrap;background:#d4b677;color:#10151f;padding:4px 10px;border-radius:12px 12px 2px 12px;font-size:13px;opacity:0}.mg.win b{opacity:1}
.mg i{position:absolute;left:34px;top:30px;width:7px;height:7px;opacity:0}.mg.win i{animation:mg-pop .9s ease-out}
@keyframes mg-idle{50%{transform:translateY(-4px)}}
@keyframes mg-win{25%{transform:translateY(-34px) rotate(-10deg)}55%{transform:translateY(0) rotate(8deg)}75%{transform:translateY(-14px)}}
@keyframes mg-pop{from{opacity:1}to{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}`;
  document.head.append(css);
  const m = document.createElement('div');
  m.className = 'mg';
  m.innerHTML = '<b></b><svg viewBox="0 0 80 100" width="74">' +
    '<path d="M22 58h36l6 36H16z" fill="#2b3550"/><path d="M33 58h14l-7 18z" fill="#fff"/><path d="M38 62h4l3 14-5 5-5-5z" fill="#c8323c"/>' +
    '<g class="arm"><path d="M56 62l14 18" stroke="#2b3550" stroke-width="9" stroke-linecap="round"/><circle cx="71" cy="81" r="5" fill="#d99a55"/></g>' +
    '<circle cx="40" cy="41" r="21" fill="#d99a55"/>' +
    '<ellipse cx="17" cy="38" rx="8" ry="18" transform="rotate(18 17 38)" fill="#7a4a24"/><ellipse cx="63" cy="38" rx="8" ry="18" transform="rotate(-18 63 38)" fill="#7a4a24"/>' +
    '<ellipse cx="40" cy="52" rx="13" ry="10" fill="#f6e3c6"/><ellipse cx="40" cy="47" rx="5" ry="3.5" fill="#111"/>' +
    '<path d="M40 50v5M33 55q7 5 14 0" stroke="#111" stroke-width="1.5" fill="none"/><path d="M37 58q3 7 6 0z" fill="#ef6f7f"/>' +
    '<g stroke="#111" stroke-width="2.5" fill="#bfe8ff66"><circle cx="31" cy="36" r="7.5"/><circle cx="49" cy="36" r="7.5"/><path d="M38.5 36h3M23.5 35l-4-2M56.5 35l4-2" fill="none"/></g>' +
    '<circle cx="31" cy="36" r="2.5" fill="#111"/><circle cx="49" cy="36" r="2.5" fill="#111"/></svg>';
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('i'), a = i * 0.628;
    s.style.cssText = `background:${['#d4b677', '#5fe0ff', '#ff6b81'][i % 3]};--x:${Math.cos(a) * 60}px;--y:${Math.sin(a) * 60}px`;
    m.append(s);
  }
  document.body.append(m);
  const show = () => { m.style.display = tab.getClientRects().length ? '' : 'none'; };
  show(); setInterval(show, 400);
  const words = ['Chuẩn luôn!', 'Giỏi quá!', 'Nhiệm vụ xong!', 'Sugoi!'];
  let timer, score = 0;
  function cheer() {
    clearTimeout(timer);
    m.classList.remove('win'); void m.offsetWidth; m.classList.add('win');
    m.querySelector('b').textContent = words[Math.floor(Math.random() * words.length)];
    timer = setTimeout(() => m.classList.remove('win'), 1100);
  }
  function check(list) {
    let win = false;
    for (const r of list) {
      for (const n of [r.target, ...r.addedNodes]) {
        const t = (n.textContent || '').trim();
        if (t.length > 150) continue;
        if (/^(Đúng[!:]|Hoàn thành)/.test(t)) win = true;
        const race = t.match(/· (\d+) điểm ·/); // trò đua tốc độ
        if (race) { if (+race[1] > score) win = true; score = +race[1]; }
      }
    }
    if (win) cheer();
  }
  const watch = (node, W) => new W.MutationObserver(check).observe(node, { subtree: true, childList: true, characterData: true });
  watch(tab, window);
  const frame = tab.querySelector('iframe[src^="nihongo.html"]');
  if (frame) {
    const hook = () => { const d = frame.contentDocument; if (d && d.body && d.getElementById('main') && !d.body.dataset.mg) { d.body.dataset.mg = 1; watch(d.body, frame.contentWindow); } };
    frame.addEventListener('load', hook); hook();
  }
})();
