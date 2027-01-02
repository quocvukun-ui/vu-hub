// Trò chơi Hiragana, Katakana, Kanji N5–N4
(function () {
  const anchor = document.getElementById('flashcardBox');
  if (!anchor) return;
  const ro = 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n'.split(' ');
  const kana = s => [...s].map((c, i) => [c, ro[i]]);
  const kanji = s => s.split('|').map(x => x.split(','));
  // Âm ghép: chữ hàng i + ゃ ゅ ょ
  const yoonRo = 'kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo'.split(' ');
  const yoon = (heads, small) => [...heads].flatMap((h, i) => [...small].map((s, j) => [h + s, yoonRo[i * 3 + j]]));
  const sets = {
    'Hiragana': kana('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'),
    'Katakana': kana('アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'),
    'Âm ghép Hira': yoon('きしちにひみりぎじびぴ', 'ゃゅょ'),
    'Âm ghép Kata': yoon('キシチニヒミリギジビピ', 'ャュョ'),
    'Kanji N5': kanji('一,một (ichi)|二,hai (ni)|三,ba (san)|十,mười (juu)|百,trăm (hyaku)|千,nghìn (sen)|円,yên (en)|日,ngày, mặt trời (hi)|月,tháng, mặt trăng (tsuki)|火,lửa (hi)|水,nước (mizu)|木,cây (ki)|金,tiền, vàng (kane)|土,đất (tsuchi)|人,người (hito)|男,nam (otoko)|女,nữ (onna)|子,con (ko)|車,xe (kuruma)|山,núi (yama)|川,sông (kawa)|上,trên (ue)|下,dưới (shita)|中,trong, giữa (naka)|大,to (ookii)|小,nhỏ (chiisai)|学,học (gaku)|先,trước (saki)|行,đi (iku)|食,ăn (taberu)'),
    'Kanji N4': kanji('工,công nghiệp (kou)|場,nơi chốn (ba)|作,làm, chế tạo (tsukuru)|動,chuyển động (ugoku)|働,làm việc (hataraku)|仕,phục vụ (shi)|事,việc (koto)|会,gặp (au)|社,công ty (sha)|員,nhân viên (in)|力,sức lực (chikara)|開,mở (akeru)|閉,đóng (shimeru)|始,bắt đầu (hajimeru)|終,kết thúc (owaru)|使,sử dụng (tsukau)|思,nghĩ (omou)|知,biết (shiru)|重,nặng (omoi)|軽,nhẹ (karui)|強,mạnh (tsuyoi)|弱,yếu (yowai)|止,dừng (tomeru)|走,chạy (hashiru)|運,vận chuyển (hakobu)|転,quay, lăn (ten)|教,dạy (oshieru)|研,mài, nghiên cứu (ken)|究,nghiên cứu (kyuu)|問,hỏi (tou)')
  };
  // Dữ liệu kanji dạng "chữ,nghĩa..." : gộp phần sau dấu phẩy đầu tiên
  const base = k => sets[k].map(([q, ...a]) => [q, a.join(', ')]);
  const REVIEW = 'Ôn chữ sai';
  const loadX = () => { try { return JSON.parse(localStorage.getItem('vuhub-extra')) || {}; } catch (e) { return {}; } };
  const setMiss = (q, ans) => { const d = loadX(); d.miss = d.miss || {}; if (ans) d.miss[q] = ans; else delete d.miss[q]; try { localStorage.setItem('vuhub-extra', JSON.stringify(d)); } catch (e) {} };
  const pairs = k => k === REVIEW ? Object.entries(loadX().miss || {}) : base(k);
  const card = document.createElement('div');
  card.className = 'card mt-14';
  card.innerHTML = '<div class="card-header"><div><h2 class="card-title">Trò chơi chữ Nhật</h2><div class="card-sub">Chọn đáp án đúng • Câu sai sẽ hỏi lại</div></div><span class="badge tabular" id="kgScore"></span></div><div class="row" id="kgSets" style="flex-wrap:wrap"></div><div id="kgQ" lang="ja" style="font-size:72px;text-align:center;padding:12px"></div><div id="kgA" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"></div><div class="small muted mt-8" id="kgMsg" aria-live="polite"></div>';
  anchor.closest('.card').parentElement.after(card);
  const $ = id => card.querySelector('#' + id);
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  let name = 'Hiragana', queue = [], streak = 0, best = 0, timer;
  try { best = Number(localStorage.getItem('vuhub-kana-best')) || 0; } catch (e) {}
  const button = (text, cls, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.textContent = text; b.onclick = fn;
    return b;
  };
  const score = () => { $('kgScore').textContent = `Chuỗi ${streak} • Kỷ lục ${best}`; };
  function next() {
    const all = pairs(name);
    if (!all.length) { $('kgQ').textContent = '✓'; $('kgA').replaceChildren(); $('kgMsg').textContent = 'Không còn chữ sai nào để ôn.'; return; }
    if (!queue.length) queue = mix(all);
    const [q, ans] = queue.shift();
    $('kgQ').textContent = q;
    const opts = mix([ans, ...mix([...new Set(Object.keys(sets).filter(s => base(s).some(x => x[0] === q)).flatMap(s => base(s).map(x => x[1])))].filter(x => x !== ans)).slice(0, 3)]);
    let done = false;
    $('kgA').replaceChildren(...opts.map(o => button(o, 'btn', () => {
      if (done) return;
      done = true;
      const ok = o === ans;
      streak = ok ? streak + 1 : 0;
      if (streak > best) { best = streak; try { localStorage.setItem('vuhub-kana-best', best); } catch (e) {} }
      if (!ok) { queue.splice(2, 0, [q, ans]); setMiss(q, ans); }
      else if (name === REVIEW) setMiss(q);
      $('kgMsg').textContent = ok ? 'Đúng!' : `Sai. ${q} = ${ans}`;
      score();
      timer = setTimeout(next, ok ? 600 : 1800);
    })));
  }
  function pick(k) {
    clearTimeout(timer); name = k; queue = []; streak = 0; $('kgMsg').textContent = '';
    $('kgSets').replaceChildren(...[...Object.keys(sets), REVIEW].map(s => button(s, 'btn sm' + (s === k ? ' primary' : ''), () => pick(s))));
    score(); next();
  }
  pick(name);
})();
