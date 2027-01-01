// Đồng hồ navy vàng: số La Mã xà cừ, thứ, ngày, tháng, ô ngày đêm; tên một hàng
(function () {
const hero = document.querySelector('.vh-hero');
if (!hero) return;
const css = document.createElement('style');
css.textContent = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&display=swap');
.vh-hero{container-type:inline-size}
.vh-hero .vh-name{font-family:'Playfair Display','Cormorant Garamond',serif;font-weight:600;white-space:nowrap;font-size:clamp(15px,5.6cqw,46px);line-height:1.6;letter-spacing:.08em}
.vh-hero>svg{display:none}
.no-fx .vh-watch svg{filter:none}
@media(max-width:600px){.vh-hero.card{padding-left:4px;padding-right:4px}.vh-hero .vh-watch svg{filter:none;width:100%}.vh-hero .vh-time{font-size:38px}}
.vh-watch{perspective:900px;margin-top:10px}
.vh-hero .vh-watch svg{width:min(460px,100%);margin:0;filter:drop-shadow(0 24px 20px #000b);transition:transform .15s}`;
document.head.append(css);
const phone = matchMedia('(max-width: 600px)').matches;
const box = document.createElement('div');
box.className = 'vh-watch';
hero.querySelector('.vh-name').textContent = 'PHẠM NGUYỄN QUỐC VŨ';
hero.querySelector('.vh-name').after(box);
const N='http://www.w3.org/2000/svg';
const w=document.createElementNS(N,'svg');
w.setAttribute('viewBox','0 0 480 500');w.setAttribute('role','img');w.setAttribute('aria-label','Đồng hồ kim giờ Việt Nam, có thứ, ngày, tháng');
box.append(w);
function E(t,a,par=w,txt){const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;par.appendChild(e);return e}
const C=(x,y,r,f,o={},p)=>E('circle',{cx:x,cy:y,r,fill:f,...o},p);
const P=(x,y,r,d)=>[x+r*Math.sin(d*Math.PI/180),y-r*Math.cos(d*Math.PI/180)];
const L=(x,y,r1,r2,d,s,sw,p)=>{const a=P(x,y,r1,d),b=P(x,y,r2,d);E('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:s,'stroke-width':sw},p)};
const defs=E('defs',{});
function G(id,stops,a={x1:0,y1:0,x2:1,y2:1},t='linearGradient'){const g=E(t,{id,...a},defs);stops.forEach((c,i)=>E('stop',{offset:i/(stops.length-1),'stop-color':c},g));return`url(#${id})`}
const link=G('wk1',['#0c1424','#3d4d6b','#a9b6cf','#334260','#0a101d'],{x1:0,y1:0,x2:1,y2:0}),
polish=G('wk2',['#fff1c9','#8f6f37','#ecd59c','#4a3616','#c9a45c','#fbeab8','#735728']),
gold=G('wk3',['#f8e9bf','#a8864a','#e6cd92','#654b20','#cfae6a','#f6e4b0']),
dial=G('wk4',['#2c4d80','#132647','#050b18'],{cx:.4,cy:.3,r:.8},'radialGradient'),
sky=G('wk5',['#060d22','#27427a'],{x1:0,y1:0,x2:0,y2:1}),
pearl=G('wk6',['#fffaf0','#f0dfe0','#d3e6ee','#f8ebc8','#dcdaf0'],{x1:0,y1:0,x2:34,y2:22,gradientUnits:'userSpaceOnUse',spreadMethod:'reflect'}),pg=defs.lastChild,
beam=G('wk7',['#fff','#fff','#fff'],{x1:0,y1:0,x2:1,y2:0}),bs=defs.lastChild.children;
[0,.16,0].forEach((o,i)=>bs[i].setAttribute('stop-opacity',o));
for(let y=0;y<5;y++)[0,1].forEach(b=>{const yy=b?414+y*19:68-y*19,wd=170-y*7,x=240-wd/2;[[x,wd*.27],[x+wd*.28,wd*.44],[x+wd*.73,wd*.27]].forEach(([a,s],i)=>E('rect',{x:a,y:yy,width:s,height:18,rx:i==1?2:5,fill:i==1?polish:link,stroke:'#050912'}))});
[[62,22],[90,32],[118,22]].forEach(([a,wd])=>E('rect',{x:240-wd/2,y:26,width:wd,height:30,rx:5,fill:gold,transform:`rotate(${a} 240 250)`}));
const main=E('g',{transform:'translate(0 10)'});
const M=(t,a,p=main,x)=>E(t,a,p,x);
C(240,240,212,'#05080f',{},main);
const shine=[];
function ring(r1,r2,ph){const g=M('g',{});for(let i=0;i<240;i++){const d=i*1.5,t=(d-ph)*Math.PI/180,v=Math.max(0,Math.min(1,.28+.6*Math.pow(Math.cos(t),6)+.3*Math.pow(Math.sin(t*2),4)+Math.random()*.07)),a=P(240,240,r2,d),b=P(240,240,r2,d+1.9),c=P(240,240,r1,d+1.9),e=P(240,240,r1,d);E('path',{d:`M${a}L${b}L${c}L${e}Z`,fill:`hsl(41 ${48+v*20}% ${16+v*68}%)`},g)}shine.push(g)}
C(240,240,209,polish,{},main);ring(192,206,-40);C(240,240,192,'#0a1120',{},main);ring(174,190,140);
C(240,240,174,polish,{},main);C(240,240,168,'#03060e',{},main);C(240,240,165,dial,{},main);
for(let i=0;i<180;i++){const d=i*2,o=Math.pow(Math.abs(Math.cos((d-35)*Math.PI/180)),7)*.09+Math.random()*.025,a=P(240,240,165,d),b=P(240,240,165,d+2.2);M('path',{d:`M240 240L${a}L${b}Z`,fill:'#bcd4ff',opacity:o})}
for(let i=0;i<60;i++)L(240,240,i%5?157:153,161,i*6,'#dcc48a',i%5?.7:2.2,main);
['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{const g=M('g',{transform:`rotate(${i*30} 240 240) translate(240 103)${i>3&&i<9?' rotate(180)':''} scale(1 1.34)`});
const a={'text-anchor':'middle','font-size':24,'font-weight':700,'font-family':'Times New Roman,serif',y:8};
M('text',{...a,x:2.5,y:11,fill:'#000',stroke:'#000','stroke-width':3,opacity:.6},g,n);
M('text',{...a,fill:pearl,stroke:gold,'stroke-width':2.4,'paint-order':'stroke'},g,n)});
function sub(x,y,r,labels,total){C(x,y,r+3,polish,{},main);C(x,y,r+.5,'#03060e',{},main);C(x,y,r-1,'#0b1730',{},main);
for(let k=4;k<r-11;k+=2)C(x,y,k,'none',{stroke:'#bcd4ff','stroke-opacity':.08},main);
for(let i=0;i<total;i++)L(x,y,r-12,r-10,i*360/total,'#dcc48a',.8,main);
return labels.map(([t,i])=>{const d=i*360/total,[a,b]=P(x,y,r-6,d);return M('text',{transform:`translate(${a} ${b}) rotate(${d>90&&d<270?d-180:d})`,y:2.4,'text-anchor':'middle','font-size':6.8,'font-weight':700,'font-family':'Helvetica,Arial,sans-serif',fill:'#c3cde0'},main,t)})}
const dayL=sub(161,240,40,'SUN MON TUE WED THU FRI SAT'.split(' ').map((t,i)=>[t,i]),7);
const monL=sub(319,240,40,'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ').map((t,i)=>[t,i]),12);
sub(240,316,38,[1,5,10,15,20,25,31].map(v=>[v,v-1]),31);
const clip=M('clipPath',{id:'wkc'},defs);M('path',{d:'M200 178A40 40 0 0 1 280 178Z'},clip);
const disc=M('g',{},M('g',{'clip-path':'url(#wkc)'}));
C(240,178,40,sky,{},disc);C(240,155,9,gold,{},disc);for(let i=0;i<12;i++)L(240,155,11,i%2?13:16,i*30,'#e6cd92',1.2,disc);
C(240,201,9,pearl,{},disc);C(244,203,8,'#101d42',{},disc);
M('path',{d:'M200 178q20-13 40 0q20-13 40 0z',fill:'#0a1120',stroke:gold});
M('path',{d:'M200 178A40 40 0 0 1 280 178Z',fill:'none',stroke:gold,'stroke-width':3});
const hands={};
function H(k,x,y,dy,make){const s=M('g',{transform:`translate(${dy*.6} ${dy})`,opacity:.45,style:'filter:brightness(0) blur(1.5px)'}),g=M('g',{}),el=[E('g',{},s),E('g',{},g)];el.forEach(make);hands[k]={x,y,el}}
const sm=(x,y)=>p=>{E('path',{d:`M${x-1.8} ${y+7}L${x} ${y-27}L${x+1.8} ${y+7}Z`,fill:'#ff9d6b'},p);C(x,y,3.5,polish,{},p)};
H('wd',161,240,3,sm(161,240));H('mo',319,240,3,sm(319,240));H('dd',240,316,3,sm(240,316));
const big=(len,wd)=>p=>{E('path',{d:`M240 ${240-len}L${240-wd} ${258-len}L${240-wd*.65} 262H240Z`,fill:'#fff6de'},p);E('path',{d:`M240 ${240-len}L${240+wd} ${258-len}L${240+wd*.65} 262H240Z`,fill:'#b89a5e'},p)};
H('h',240,240,6,big(96,9));H('m',240,240,9,big(146,7));
H('s',240,240,13,p=>{L(240,240,-42,158,0,'#e6cd92',1.3,p);C(240,269,5,'#e6cd92',{},p)});
C(240,240,10,polish,{},main);C(240,240,5,gold,{},main);
const vc=M('clipPath',{id:'wkv'},defs);C(240,240,168,'#000',{},vc);
const glass=M('g',{'clip-path':'url(#wkv)','pointer-events':'none'}),sweep=M('rect',{y:-40,width:120,height:560,fill:beam},glass);
const stars=[[-52,200],[38,182],[128,200],[222,182],[300,200]].map(([d,r])=>{const[x,y]=P(240,240,r,d),g=M('g',{transform:`translate(${x} ${y})`,'pointer-events':'none'});return M('path',{d:'M0-13L2-2L13 0L2 2L0 13L-2 2L-13 0L-2-2Z',fill:'#fffbe8',opacity:0},g)});
// Điện thoại: thay kim phụ bằng chữ to, dễ đọc
let big3=null;
if(phone){w.setAttribute('viewBox','22 22 436 456');
big3=[[161,240],[319,240],[240,316]].map(([x,y])=>{C(x,y,36,'#0b1730',{},main);return M('text',{x,y:y+7,'text-anchor':'middle','font-size':21,'font-weight':700,'font-family':'Helvetica,Arial,sans-serif',fill:'#ffd98a'})});
['wd','mo','dd'].forEach(k=>hands[k].el.forEach(e=>e.style.display='none'));
['h','m','s'].forEach(k=>{main.append(hands[k].el[1].parentNode);hands[k].el[0].parentNode.style.filter='brightness(0)'});
main.querySelectorAll(':scope>circle').forEach(c=>{if(c.getAttribute('cx')==='240'&&+c.getAttribute('r')<=10)main.append(c)});
sweep.remove()}
// Hiệu ứng cho điện thoại: chỉ dùng transform/opacity (GPU) nên mượt và nhẹ pin
let sec=null;
if(phone){
const st=document.createElement('style');st.textContent=`
.vh-face{position:relative;touch-action:pan-y;transition:transform .25s}
.vh-face>svg{display:block}
.vh-face::before{content:'';position:absolute;left:5%;top:5%;width:90%;aspect-ratio:436/456;border-radius:50%;box-shadow:0 22px 34px #000c,0 0 38px #c9a45c40;z-index:-1}
.vh-hero .vh-watch .vh-sec{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:none}
.vh-fx{position:absolute;left:50%;top:50%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);overflow:hidden;pointer-events:none;mix-blend-mode:screen}
.vh-glass{width:77%}
.vh-glass::after{content:'';position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 42%,#ffffff38 50%,transparent 58%);animation:vh-sweep 6s ease-in-out infinite}
.vh-rim{width:94.5%;-webkit-mask:radial-gradient(closest-side,transparent 84%,#000 85%);mask:radial-gradient(closest-side,transparent 84%,#000 85%)}
.vh-rim::after{content:'';position:absolute;inset:0;background:conic-gradient(transparent 0 8%,#fff3c8b0 13%,transparent 18% 58%,#fff3c880 63%,transparent 68%);animation:vh-spin 9s linear infinite}
.vh-spark{position:absolute;width:18px;height:18px;margin:-9px;background:#fffbe8;clip-path:polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%);opacity:0;animation:vh-spark 4s ease-in-out infinite;pointer-events:none}
@keyframes vh-sweep{0%,20%{transform:translateX(-85%)}75%,100%{transform:translateX(85%)}}
@keyframes vh-spin{to{transform:rotate(360deg)}}
@keyframes vh-spark{0%,70%,100%{opacity:0;transform:scale(.2)}82%{opacity:1;transform:scale(1.2) rotate(45deg)}}
.no-fx .vh-fx,.no-fx .vh-spark{display:none}`;
document.head.append(st);
const face=document.createElement('div');face.className='vh-face';box.append(face);face.append(w);
// Kim giây nằm ở lớp riêng, tâm lớp trùng tâm mặt số
sec=document.createElementNS(N,'svg');sec.setAttribute('viewBox','22 22 436 456');sec.setAttribute('class','vh-sec');face.append(sec);
const g=E('g',{transform:'translate(0 10)'},sec);
E('line',{x1:240,y1:282,x2:240,y2:82,stroke:'#ff9d6b','stroke-width':2},g);
C(240,269,5,'#ff9d6b',{},g);C(240,240,6,gold,{},g);
hands.s.el.forEach(e=>e.remove());delete hands.s;
['vh-glass','vh-rim'].forEach(c=>{const d=document.createElement('div');d.className='vh-fx '+c;face.append(d)});
[[14,24,0],[87,30,1.3],[91,70,2.6],[11,74,3.4]].forEach(([x,y,t])=>{const i=document.createElement('i');i.className='vh-spark';i.style.cssText=`left:${x}%;top:${y}%;animation-delay:${t}s`;face.append(i)});
const spin=sec.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:60000,iterations:Infinity});
const sync=()=>spin.currentTime=Date.now()%60000;sync();
document.addEventListener('visibilitychange',sync);
// Đung đưa nhẹ; chạm và kéo ngang để nghiêng theo tay
{const sway=face.animate([{transform:'rotateX(9deg) rotateY(-9deg)'},{transform:'rotateX(3deg) rotateY(9deg)'}],{duration:5000,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
const tilt=e=>{const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;sway.cancel();face.style.transform=`rotateX(${-y*28}deg) rotateY(${x*32}deg)`};
const back=()=>{face.style.transform='';sway.play()};
box.addEventListener('pointerdown',tilt);box.addEventListener('pointermove',tilt);
['pointerup','pointercancel','pointerleave'].forEach(n=>box.addEventListener(n,back));
// Nghiêng điện thoại: mặt số, viền vàng và số xà cừ đổi ánh sáng theo (iPhone hỏi quyền khi chạm)
let base=null,last=0,asked=false;
const clamp=v=>Math.max(-1,Math.min(1,v/25));
const gyro=e=>{if(e.beta==null||!box.offsetParent)return;const now=performance.now();if(now-last<33)return;last=now;
if(!base)base={b:e.beta,g:e.gamma};
const x=clamp(e.gamma-base.g),y=clamp(e.beta-base.b);sway.cancel();face.style.transform=`rotateX(${6-y*14}deg) rotateY(${x*18}deg)`;
shine.forEach((g,i)=>g.setAttribute('transform',`rotate(${(i?-1:1)*(x*50+y*30)} 240 240)`));pg.setAttribute('gradientTransform',`translate(${x*40} ${y*25})`)};
const listen=()=>addEventListener('deviceorientation',gyro);
const D=window.DeviceOrientationEvent;
if(D&&D.requestPermission)box.addEventListener('click',()=>{if(asked)return;asked=true;D.requestPermission().then(r=>{if(r==='granted')listen()}).catch(()=>{asked=false})});
else if(D)listen()}
}
const calm=!phone&&matchMedia('(prefers-reduced-motion: reduce)').matches;let start=null;
function draw(t){
// Bỏ qua khi đang ở mục khác để đỡ tốn pin
if(!box.offsetParent){start=null;return setTimeout(()=>requestAnimationFrame(draw),400)}
if(start===null)start=t;const k0=calm?1:Math.min(1,(t-start)/1600),ease=1-Math.pow(1-k0,3);
const d=new Date(Date.now()+252e5),s=Math.floor((d.getUTCSeconds()+d.getUTCMilliseconds()/1000)*8)/8,m=d.getUTCMinutes()+s/60,h=d.getUTCHours()+m/60,wd=d.getUTCDay(),mo=d.getUTCMonth();
const v={h:h%12*30,m:m*6,s:s*6,wd:wd*360/7,mo:mo*30,dd:(d.getUTCDate()-1)*360/31};
if(big3){const t3=[dayL[wd].textContent,monL[mo].textContent,d.getUTCDate()];big3.forEach((e,i)=>{if(e.textContent!=t3[i])e.textContent=t3[i]})}
for(const k in v){const o=hands[k];if(!o)continue;o.el.forEach(e=>e.setAttribute('transform',`rotate(${v[k]*ease} ${o.x} ${o.y})`))}
[[dayL,wd],[monL,mo]].forEach(([a,i])=>a.forEach((e,j)=>e.setAttribute('fill',i==j?'#ffd98a':'#c3cde0')));
disc.setAttribute('transform',`rotate(${(h-12)*15} 240 178)`);
if(!phone)sweep.setAttribute('transform',`rotate(28 240 240) translate(${calm?-300:(t/5%2200)-300} 0)`);
if(!calm&&!phone)stars.forEach((e,i)=>e.setAttribute('opacity',Math.pow(Math.max(0,Math.sin(t/700+i*2.3)),18)));
calm||(phone&&k0===1)?setTimeout(()=>requestAnimationFrame(draw),500):requestAnimationFrame(draw)}
requestAnimationFrame(draw);
if(!calm&&!phone){w.style.transform='rotateX(12deg)';
box.onpointermove=e=>{const r=box.getBoundingClientRect(),x=Math.max(-.5,Math.min(.5,(e.clientX-r.left)/r.width-.5)),y=Math.max(-.5,Math.min(.5,(e.clientY-r.top)/r.height-.5));
w.style.transform=`rotateX(${12-y*24}deg) rotateY(${x*28}deg)`;shine.forEach((g,i)=>g.setAttribute('transform',`rotate(${(i?-1:1)*(x*70+y*40)} 240 240)`));pg.setAttribute('gradientTransform',`translate(${x*80} ${y*50})`)};
box.onpointerleave=()=>w.style.transform='rotateX(12deg)'}
})();

// Giờ Nhật gọn một hàng trên điện thoại
(function(){const c=document.createElement('style');c.textContent='@media(max-width:600px){.vu-jp{font-size:15px!important;white-space:nowrap}}';document.head.append(c)})();
