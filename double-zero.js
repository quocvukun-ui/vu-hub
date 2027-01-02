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
  card.innerHTML = `<div class="dz-line"><span class="dz-kicker">VU HUB / PHIÊN BẢN 3.2</span><span class="dz-small" id="dz-network"></span></div><h2 class="dz-title">Trung tâm chỉ huy</h2><div class="dz-small" id="dz-date"></div><div class="dz-actions"><button type="button" data-go-tab="japanese">01 / Nhật ngữ</button><button type="button" data-go-tab="workout">02 / Huấn luyện</button><button type="button" data-go-tab="japan">03 / Đi Nhật</button></div><div class="dz-line"><span class="dz-small">Hành trình đi Nhật: <strong id="dz-countdown">—</strong></span><button class="dz-switch" type="button" id="dz-switch">Về giao diện gốc</button></div>`;
  home.insertBefore(card, home.querySelector(':scope > .contact'));
  const launch = document.createElement("button"); launch.type="button";launch.className="dz-directorate"; launch.dataset.goTab="analytics"; launch.textContent="XEM THỐNG KÊ TỔNG HỢP"; card.append(launch);
  $('#dz-switch').addEventListener('click',()=>{legacy=!legacy;try{localStorage.setItem(key,legacy?'original':'double-zero')}catch(_){}apply()});
  const fmt = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const tick=()=>{const now=new Date();$('#dz-date').textContent=fmt.format(now);$('#dz-countdown').textContent=$('#japanCountdownValue')?.textContent||'—';$('#dz-network').textContent=navigator.onLine?'MẠNG: KẾT NỐI':'MẠNG: NGOẠI TUYẾN'};
  tick();setInterval(tick,1000);apply();
})();
