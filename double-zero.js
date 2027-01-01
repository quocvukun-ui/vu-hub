/* Additive presentation layer. Original storage keys, XP and assistant logic are untouched. */
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'vuhub-double-zero-skin';
  let legacy = false;
  try { legacy = localStorage.getItem(key) === 'original'; } catch (_) {}
  const $ = s => document.querySelector(s);
  const hero = $('.vh-hero');
  const home = $('#tab-overview');
  function apply() {
    root.classList.toggle('dz', !legacy); root.classList.toggle('dz-legacy', legacy);
    const button = $('#dz-switch'); if(button) { button.textContent = legacy ? 'Bật giao diện Double Zero' : 'Về giao diện gốc'; button.setAttribute('aria-pressed', String(!legacy)); }
  }
  apply();
  window.addEventListener('storage', e => { if(e.key===key){legacy=e.newValue==='original';apply();} });
  if (!hero || !home) return;
  const card = document.createElement('section'); card.className = 'dz-brief'; card.setAttribute('aria-label','Trung tâm chỉ huy');
  card.innerHTML = `<div class="dz-line"><span class="dz-kicker">VU HUB / PROJECT DOUBLE ZERO</span><span class="dz-small" id="dz-network"></span></div><h2 class="dz-title">Mission Control · Trung tâm chỉ huy</h2><div class="dz-small" id="dz-date"></div><div class="dz-actions"><button type="button" data-go-tab="japanese">01 / Nhật ngữ</button><button type="button" data-go-tab="workout">02 / Huấn luyện</button><button type="button" data-go-tab="japan">03 / Đi Nhật</button></div><div class="dz-line"><span class="dz-small">Operation Japan: <strong id="dz-countdown">—</strong></span><button class="dz-switch" type="button" id="dz-switch">Về giao diện gốc</button></div>`;
  home.insertBefore(card, hero);
  const launch = document.createElement("a"); launch.className="dz-directorate"; launch.href="operations.html"; launch.textContent="00 / MỞ DIRECTORATE 3.0 — TÀI CHÍNH · ACADEMY · NHẬT KÝ"; card.append(launch);
  const label = document.createElement('div'); label.className='dz-watch-label dz-only'; label.textContent='CHRONOMETER / AGENT VŨ'; hero.prepend(label);
  const world=document.createElement('div');world.className='dz-world dz-only';
  const zones=[['VIỆT NAM','Asia/Ho_Chi_Minh'],['TOKYO','Asia/Tokyo'],['LONDON','Europe/London']];
  zones.forEach(([name,zone])=>{const item=document.createElement('div');const title=document.createElement('small');title.textContent=name;const time=document.createElement('time');time.dataset.zone=zone;item.append(title,time);world.append(item)}); hero.append(world);
  $('#dz-switch').addEventListener('click',()=>{legacy=!legacy;try{localStorage.setItem(key,legacy?'original':'double-zero')}catch(_){}apply()});
  const fmt = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const clocks=zones.map(([,zone])=>new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}));
  const tick=()=>{const now=new Date();$('#dz-date').textContent=fmt.format(now);world.querySelectorAll('time').forEach((el,i)=>el.textContent=clocks[i].format(now));$('#dz-countdown').textContent=$('#japanCountdownValue')?.textContent||'—';$('#dz-network').textContent=navigator.onLine?'MẠNG: ONLINE':'MẠNG: OFFLINE'};
  tick();setInterval(tick,1000);apply();
})();
