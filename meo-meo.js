// Thư ký Meow Meow: chỉ hiện ở trang Tổng quan
(function () {
const tab = document.getElementById('tab-overview');
if (!tab) return;
const GREET={
 sang:['おはようございます、ヴー様。良い一日を。任務を始めましょう。','Ohayō gozaimasu, Vū-sama. Yoi ichinichi o. Ninmu o hajimemashō.','Chào Ngài Vũ, chúc Ngài một ngày tốt lành. Nhiệm vụ bắt đầu thôi ạ.'],
 chieu:['こんにちは、ヴー様。午後も頑張りましょう。','Konnichiwa, Vū-sama. Gogo mo ganbarimashō.','Chào Ngài Vũ, buổi chiều mình cùng cố gắng nhé ạ.'],
 toi:['こんばんは、ヴー様。今日もお疲れ様でした。','Konbanwa, Vū-sama. Kyō mo otsukaresama deshita.','Chào Ngài Vũ buổi tối, hôm nay Ngài vất vả rồi ạ.'],
 khuya:['ヴー様、そろそろお休みの時間です。','Vū-sama, sorosoro oyasumi no jikan desu.','Ngài Vũ ơi, sắp đến giờ nghỉ rồi ạ.']
};
const MORE=[
 ['言い訳は聞きませんよ。勉強しましょう。','Iiwake wa kikimasen yo. Benkyō shimashō.','Em không nghe lý do đâu, mình học thôi ạ.'],
 ['さすがですね、ヴー様。','Sasuga desu ne, Vū-sama.','Đúng là Ngài Vũ, giỏi thật đấy ạ.'],
 ['はい、かしこまりました。','Hai, kashikomarimashita.','Vâng vâng, em rõ rồi ạ.'],
 ['今日も一歩ずつ進みましょう。','Kyō mo ippo zutsu susumimashō.','Hôm nay mình lại tiến từng bước nhé ạ.'],
 ['お水を忘れないでくださいね。','O-mizu o wasurenaide kudasai ne.','Ngài nhớ uống nước nhé ạ.'],
 ['いつも応援しています。','Itsumo ōen shite imasu.','Em luôn cổ vũ Ngài ạ.'],
 ['勉強の時間ですよ。','Benkyō no jikan desu yo.','Đến giờ học rồi đó ạ.'],
 ['いってらっしゃいませ。','Itterasshaimase.','Ngài đi mạnh giỏi ạ.']
];
const css = document.createElement('style');
css.textContent = `.mm{position:fixed;right:10px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:55;display:flex;flex-direction:column;align-items:flex-end;pointer-events:none}
.mm[hidden],.mm-bubble[hidden]{display:none}
.mm-bubble{pointer-events:auto;width:min(270px,calc(100vw - 24px));background:#f4ead0;color:#10151f;border-radius:16px 16px 4px 16px;padding:10px 13px;margin-bottom:6px;font-size:13px;line-height:1.5}
.mm-bubble b{display:block;font-size:15px}.mm-bubble span{display:block;font-size:11px;color:#6a5a33;margin:2px 0 5px}
.mm-bubble button{font:inherit;font-size:12px;background:#10151f;color:#f0dfae;border:0;border-radius:8px;padding:4px 10px;margin:8px 6px 0 0}
.mm-cat{pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;width:78px;animation:mm-idle 2.6s ease-in-out infinite}
.mm-cat svg{display:block;width:100%;filter:drop-shadow(0 0 2px #d4b677) drop-shadow(0 0 8px #d4b67766)}
.mm-name{font-size:10px;font-weight:700;border:1px solid #d4b677;border-radius:8px;padding:1px 7px;background:#10151f;color:#f0dfae}
.mm-paw{transform-origin:60px 66px}.mm.hi .mm-paw{animation:mm-wave .5s ease-in-out 4}
.mm-tail{transform-origin:58px 90px;animation:mm-tail 3s ease-in-out infinite}
.mm-lid{opacity:0;animation:mm-blink 4.5s infinite}
.mm.tilt svg{animation:mm-tilt 1.4s ease}.mm.spin svg{animation:mm-spin 1s ease}
.mm-spark{position:fixed;z-index:56;pointer-events:none;color:#f0dfae;font-style:normal;animation:mm-pop .9s ease-out forwards}
@keyframes mm-idle{50%{transform:translateY(-4px)}}@keyframes mm-wave{50%{transform:rotate(-22deg)}}@keyframes mm-tail{50%{transform:rotate(14deg)}}
@keyframes mm-blink{0%,93%,100%{opacity:0}95%,97%{opacity:1}}@keyframes mm-tilt{30%,70%{transform:rotate(-12deg)}}@keyframes mm-spin{to{transform:rotateY(360deg)}}
@keyframes mm-pop{to{transform:translate(var(--x),var(--y)) rotate(180deg);opacity:0}}
@media (prefers-reduced-motion:reduce){.mm-cat,.mm-tail,.mm-lid,.mm.hi .mm-paw,.mm.tilt svg,.mm.spin svg{animation:none}.mm-spark{display:none}}`;
document.head.append(css);
const mm = document.createElement('div');
mm.className = 'mm';
mm.innerHTML = "<div class=\"mm-bubble\" aria-live=\"polite\" hidden><b lang=\"ja\"></b><span></span><div class=\"mm-vi\"></div><button type=\"button\" data-a=\"say\">Nghe phát âm</button><button type=\"button\" data-a=\"close\">Đóng</button></div><button type=\"button\" class=\"mm-cat\" aria-label=\"Thư ký Meow Meow\"><svg viewBox=\"0 0 80 100\">\n<path class=\"mm-tail\" d=\"M55 91q23 3 18-18-3-9 3-14\" fill=\"none\" stroke=\"#17151d\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n<path d=\"M28 57h24l-3 15 9 24H22l9-24z\" fill=\"#0d0f16\" stroke=\"#d4b677\" stroke-width=\".8\"/><path d=\"M33 57l7 15 7-15z\" fill=\"#3a3340\"/><path d=\"M33 57l7 15-11-9zM47 57l-7 15 11-9z\" fill=\"#232735\"/><circle cx=\"40\" cy=\"74\" r=\"2\" fill=\"#d4b677\"/>\n<g class=\"mm-paw\"><path d=\"M52 66l17-9\" stroke=\"#0d0f16\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"56\" r=\"5\" fill=\"#2a2632\"/></g>\n<path d=\"M19 31L15 3l22 13zM61 31L65 3 43 16z\" fill=\"#17151d\"/><path d=\"M21 22L19 10l10 7zM59 22l2-12-10 7z\" fill=\"#b8566b\"/>\n<path d=\"M15 36Q18 16 40 16t25 20q-5 16-25 24Q20 52 15 36z\" fill=\"#2a2632\"/>\n<path d=\"M20 34q8-9 16 2-8 7-16-2zM60 34q-8-9-16 2 8 7 16-2z\" fill=\"#e8c35a\"/>\n<g fill=\"#0b0a0e\"><ellipse cx=\"29\" cy=\"35\" rx=\"1.6\" ry=\"3.8\"/><ellipse cx=\"51\" cy=\"35\" rx=\"1.6\" ry=\"3.8\"/></g>\n<path class=\"mm-lid\" d=\"M20 34q8-9 16 2-8 7-16-2zM60 34q-8-9-16 2 8 7 16-2z\" fill=\"#2a2632\"/>\n<path d=\"M37 37Q29 27 19 34l-6-5M43 37q8-10 18-3l6-5\" fill=\"none\" stroke=\"#0b0a0e\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\n<path d=\"M22 27q7-5 13-1M58 27q-7-5-13-1\" fill=\"none\" stroke=\"#8d8798\" stroke-width=\"1.2\"/>\n<path d=\"M38 43h4l-2 2.5z\" fill=\"#b8566b\"/><path d=\"M34 48q3-2 6 0 3-2 7-1-7 8-13 1z\" fill=\"#c0213c\"/>\n<path d=\"M25 45L11 42M25 49l-13 4M55 45l14-3M55 49l13 4\" stroke=\"#b9b3c4\" stroke-width=\".9\"/>\n<g fill=\"#f6efe0\"><circle cx=\"17\" cy=\"43\" r=\"2.2\"/><circle cx=\"63\" cy=\"43\" r=\"2.2\"/></g>\n<g fill=\"#fff\"><circle cx=\"30.5\" cy=\"32.5\" r=\"1.3\"/><circle cx=\"52.5\" cy=\"32.5\" r=\"1.3\"/></g>\n<path d=\"M20 32l-4-6M60 32l4-6\" stroke=\"#0b0a0e\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n<path d=\"M30 58q10 10 20 0\" fill=\"none\" stroke=\"#f6efe0\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"0 4\"/>\n<g transform=\"translate(58 13)\"><circle r=\"6\" fill=\"#c0213c\"/><path d=\"M-3 0q3-5 6 0-2 3-4 1 0-2 2-1\" fill=\"none\" stroke=\"#ff8a9d\" stroke-width=\"1\"/></g>\n<path d=\"M22 18q6-4 11-3\" fill=\"none\" stroke=\"#6d6680\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n</svg></button><div class=\"mm-name\">Thư ký Meow Meow</div>";
document.body.append(mm);

// Điện thoại: mèo nhỏ, lời chào chỉ một dải ngắn; chạm mèo mới mở đầy đủ
const phone = matchMedia('(max-width:700px)');
const small = document.createElement('style');
small.textContent = `@media(max-width:700px){.mm-cat{width:44px}.mm-name{display:none}
.mm:not(.full) .mm-bubble{width:max-content;max-width:calc(100vw - 24px);padding:6px 10px;font-size:12px}
.mm:not(.full) .mm-bubble b,.mm:not(.full) .mm-bubble span,.mm:not(.full) .mm-bubble button{display:none}}`;
document.head.append(small);
const $ = s => mm.querySelector(s), bubble = $('.mm-bubble'), cat = $('.mm-cat');
let current, i = 0, typer, hider, seen = false;
function show(line) {
  current = line; bubble.hidden = false;
  $('span').textContent = line[1]; $('.mm-vi').textContent = line[2];
  let n = 0; clearInterval(typer);
  typer = setInterval(() => { $('b').textContent = line[0].slice(0, ++n); if (n >= line[0].length) clearInterval(typer); }, 55);
  clearTimeout(hider); hider = setTimeout(() => bubble.hidden = true, phone.matches && !mm.classList.contains('full') ? 3500 : 7000);
  mm.classList.remove('hi', 'tilt', 'spin'); void mm.offsetWidth;
  mm.classList.add('hi');
  const act = ['', 'tilt', 'spin'][Math.floor(Math.random() * 3)]; if (act) mm.classList.add(act);
}
bubble.addEventListener('click', () => { if (phone.matches && !mm.classList.contains('full')) { mm.classList.add('full'); show(current); } });
new MutationObserver(() => { if (bubble.hidden) mm.classList.remove('full'); }).observe(bubble, { attributes: true, attributeFilter: ['hidden'] });
function byHour() {
  const h = new Date().getHours();
  return GREET[h >= 5 && h < 12 ? 'sang' : h >= 12 && h < 18 ? 'chieu' : h >= 18 && h < 22 ? 'toi' : 'khuya'];
}
cat.onclick = () => { mm.classList.add('full');
  const r = cat.getBoundingClientRect();
  for (let k = 0; k < 8; k++) {
    const e = document.createElement('i'); e.className = 'mm-spark'; e.textContent = '✦';
    e.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 30}px;--x:${Math.cos(k * .8) * 60}px;--y:${Math.sin(k * .8) * 60}px`;
    document.body.append(e); setTimeout(() => e.remove(), 900);
  }
  show(MORE[i++ % MORE.length]);
};
$('[data-a=close]').onclick = () => bubble.hidden = true;
$('[data-a=say]').onclick = () => {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(current[0]); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.speak(u);
};
const check = () => {
  const on = tab.getClientRects().length > 0;
  mm.hidden = !on;
  if (on && !seen) show(byHour());
  seen = on;
};
check(); setInterval(check, 400);
(function idle() {
  setTimeout(() => { if (seen && !document.hidden && bubble.hidden) show(MORE[Math.floor(Math.random() * MORE.length)]); idle(); }, 30000 + Math.random() * 30000);
})();
})();
