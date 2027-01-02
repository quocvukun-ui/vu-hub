// Tỷ giá yên ở Tổng quan. Bấm Đổi: mở mục Tin tức & Đi Nhật (khách phải đăng nhập).
(function () {
  const hero = document.querySelector('.vh-hero');
  if (!hero) return;
  const KEY = 'zzyen';
  const box = document.createElement('div');
  box.className = 'card yen';
  box.innerHTML = '<h2 class="card-title">Tỷ giá yên</h2><strong>…</strong><small></small><label>Yên qua Việt (¥)<input name="y" inputmode="numeric"></label><label>Việt qua Nhật (₫)<input name="v" inputmode="numeric"></label><button type="button" class="btn primary">Đổi</button>';
  const css = document.createElement('style');
  css.textContent = '.yen{text-align:center;padding:18px;border:1px solid #8a7440}.yen strong{display:block;font:600 36px "Cormorant Garamond",serif;font-variant-numeric:lining-nums}.yen small{color:#a9b4c2}.yen label{display:block;text-align:left;max-width:360px;margin:12px auto 0;font-size:13px}.yen input{box-sizing:border-box;width:100%;margin-top:4px;padding:12px;font-size:18px;border-radius:10px;border:1px solid #596170;background:#0d1522;color:inherit;text-align:right}.yen .btn{margin-top:14px;min-width:160px}';
  document.head.append(css);
  const exam = [...hero.parentElement.children].find(c => c.querySelector('h2')?.textContent === 'Ngày thi JLPT');
  (exam || hero).after(box); // JLPT ở trên, đổi tiền ở dưới
  const line = document.createElement('div');
  line.style.cssText = 'font-size:13px;color:#d9bd7a;margin-top:8px';
  hero.append(line);
  fetch('./data/news.json', { cache: 'no-store' }).then(r => r.json()).then(d => {
    box.querySelector('strong').textContent = `1 ¥ = ${d.jpy_vnd_rate.toLocaleString('vi-VN')} ₫`;
    line.textContent = `Tỷ giá: 1 ¥ = ${d.jpy_vnd_rate.toLocaleString('vi-VN')} ₫`;
    box.querySelector('small').textContent = `Tham khảo, cập nhật ${d.updated_at_vn} · nguồn exchangerate-api.com`;
  }).catch(() => { box.querySelector('small').textContent = 'Chưa tải được tỷ giá.'; });
  const y = box.querySelector('[name=y]'), v = box.querySelector('[name=v]');
  y.oninput = () => { v.value = ''; };
  v.oninput = () => { y.value = ''; };
  const guest = () => document.documentElement.classList.contains('vu-guest');
  const go = () => document.querySelector('.nav-btn[data-tab="japan"]').click();
  function fill() {
    let p = null;
    try { p = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch (e) {}
    const input = document.querySelector('#tab-japan input[inputmode="numeric"]');
    if (!p || !input) return;
    const swap = input.previousElementSibling;
    if (swap.textContent.includes('Việt → Yên') !== p.toYen) swap.click();
    input.value = p.amount;
    input.dispatchEvent(new Event('input'));
  }
  box.querySelector('button').onclick = () => {
    const toYen = !!v.value, amount = (toYen ? v.value : y.value).replace(/\D/g, '');
    try { sessionStorage.setItem(KEY, JSON.stringify({ toYen, amount })); } catch (e) {}
    go(); // khách: auth.js chặn lại và mở khung đăng nhập
    if (!guest()) fill();
    else document.querySelector('dialog.au')?.addEventListener('close', () => sessionStorage.removeItem(KEY), { once: true });
  };
  // Vừa đăng nhập xong (trang tải lại) thì đưa thẳng tới ô đổi tiền
  addEventListener('load', () => { if (!guest() && sessionStorage.getItem(KEY)) { go(); fill(); } });
})();
