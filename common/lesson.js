/* ============================================================
   โครงหน้าบทเรียน 4 ขั้น: 1 ลองจับ → 2 เข้าใจ → 3 ฝึก → 4 ผ่านบท
   LESSON.start({ key, page, subject, name, sims, topics, home, gen })
   sims   [{ name, mount(el, L) }]            ซิมให้ลองจับ mount คืนฟังก์ชันปิดได้
   topics [{ name, steps:[{ say, draw(c,p) }] }]   ภาพชอล์กทีละขั้น
   gen    { drill(), pass(), valid(q), PARTS }  ตัวสุ่มโจทย์
   หน้านี้ไม่มีเสียงอ่าน (ผู้ใช้สั่งตัดออก)
   ข้อ  = [โจทย์, [ตัวเลือก,...], รูป, คำอธิบาย, เลขตอน]   ตัวเลือกแรกถูกเสมอ หน้านี้สลับเอง
   ============================================================ */
(function(){
  const $ = s => document.querySelector(s), TL = ['ก','ข','ค'];
  const TABS = [['try','ลองจับ','#2F9E5B'],['know','เข้าใจ','#3E7DB5'],['drill','ฝึก','#B0681B'],['pass','ผ่านบท','#C0587A']];
  const PARTC = [['#F3A5B8','#A23A5A','#FFF0F4'],['#8FC9F2','#2A6698','#EAF4FF'],['#F3C46B','#8A5A15','#FFF5DC'],['#A5D6B0','#25724A','#E9F7EE'],['#C9B5EE','#5B3E96','#F4EEFF']];
  const PRAISE = ['✓ ถูกต้อง เก่งมาก!','✓ สุดยอดเลย!','✓ ถูกต้อง!','✓ เยี่ยมมาก!','✓ ใช่แล้ว!'];
  const PASS = .8;
  let C, cur = 0, topic = 0, sim = 0, close = null, st = null;

  const get = (k,d) => { try{ const v = JSON.parse(localStorage.getItem(C.key+'-'+k)); return v==null ? d : v; }catch(e){ return d; } };
  const put = (k,v) => { try{ localStorage.setItem(C.key+'-'+k, JSON.stringify(v)); }catch(e){} };
  const strip = s => String(s).replace(/<[^>]*>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }

  /* ซิมให้ดาววันละ 1 ดวงต่ออัน กันกดเก็บดาวซ้ำ */
  function simDone(id, title){
    const d = new Date().toDateString(), got = get('sim',{}); if(got[id]===d) return;
    got[id] = d; put('sim',got);
    if(window.KP) KP.log({ kind:'game', page:C.page, item:id, subject:C.subject, title:C.name+' · '+title, stars:1 });
  }

  function tabs(){
    const best = get('best',{});
    $('#tabs').innerHTML = TABS.map((t,i) => '<button type="button" style="--tc:'+t[2]+'" class="'+(i===cur?'on':'')+'"'+(i===cur?' aria-current="step"':'')+'><small>ขั้นที่ '+(i+1)+'</small>'+t[1]+(best[t[0]]>=PASS?' ✓':'')+'</button>').join('');
    [...$('#tabs').children].forEach((b,i) => b.onclick = () => go(i));
  }
  function go(i){ cur = i; const h = '#'+TABS[i][0]; if(location.hash!==h) history.replaceState(null,'',h); render(); scrollTo({top:0}); }
  function chips(list, on, pick){
    const d = document.createElement('div'); d.className = 'chips';
    d.innerHTML = list.map((x,i) => '<button type="button" class="'+(i===on?'on':'')+'" aria-pressed="'+(i===on)+'">'+x.name+'</button>').join('');
    [...d.children].forEach((b,i) => b.onclick = () => pick(i)); return d;
  }
  /* กล่องกระดาน: คำบอก + กระดาน + ปุ่ม */
  function stage(box, title, touch){
    const p = document.createElement('section'); p.className = 'panel';
    p.innerHTML = '<div class="cap"><p aria-live="polite"></p></div>'+
      '<div class="board"><canvas'+(touch?' class="touch"':'')+' role="img"></canvas></div><div class="acts"></div>';
    box.append(p);
    const cap = p.querySelector('p'), cv = p.querySelector('canvas'); cv.setAttribute('aria-label', title);
    return { el:p, cv, acts:p.querySelector('.acts'), tell:t => { cap.textContent = t; } };
  }
  function button(label, cls, fn){ const b = document.createElement('button'); b.type = 'button'; b.className = cls||''; b.textContent = label; b.onclick = fn; return b; }

  function renderTry(){
    const L = $('#list'); L.innerHTML = '';
    L.append(chips(C.sims, sim, i => { sim = i; render(); }));
    close = C.sims[sim].mount(L, { stage, button, done:simDone, shuffle }) || null;
    const h = document.createElement('div'); h.className = 'homework'; h.innerHTML = '<h3>🏠 ลองกับของจริงที่บ้าน</h3><p>'+C.home+'</p>'; L.append(h);
  }
  function renderKnow(){
    const L = $('#list'); L.innerHTML = ''; const T = C.topics[topic]; let s = 0;
    L.append(chips(C.topics, topic, i => { topic = i; render(); }));
    const g = stage(L, T.name), b = CHALK.board(g.cv);
    const back = button('‹ ย้อน','',() => show(s-1)), next = button('ต่อไป ›','main',() => { if(s<T.steps.length-1) show(s+1); else if(topic<C.topics.length-1){ topic++; render(); } else go(2); });
    const dots = document.createElement('div'); dots.className = 'dots'; dots.innerHTML = T.steps.map(()=>'<i></i>').join('');
    g.acts.append(back, dots, next);
    function show(i){ s = Math.max(0,i); g.tell(T.steps[s].say); back.style.visibility = s?'visible':'hidden';
      next.textContent = s<T.steps.length-1 ? 'ต่อไป ›' : topic<C.topics.length-1 ? 'เรื่องต่อไป ›' : 'ไปฝึก ›';
      [...dots.children].forEach((d,k) => d.className = k<=s?'on':'');
      b.play(T.steps[s].ms||900, (c,p) => T.draw(c, k => k<s?1:k===s?p:0, s)); }
    show(0); close = b.stop;
  }

  /* ---------------- ฝึก / ผ่านบท ---------------- */
  function load(fresh){
    const id = TABS[cur][0]; st = fresh ? null : get(id,null);
    if(!st || !Array.isArray(st.items) || !st.items.every(C.gen.valid)){ const items = C.gen[id](); st = { items, ord:items.map(q => shuffle(q[1].map((_,i)=>i))), ans:{} }; put(id,st); }
  }
  function renderQuiz(){
    load(); let h = '', pt = -1; const L = $('#list');
    h += '<div class="lead">'+(cur===2 ? '<b>ฝึก '+st.items.length+' ข้อ</b> ตอบแล้วดูคำอธิบายใต้ข้อ' : '<b>ผ่านบท '+st.items.length+' ข้อ</b> ทำเองโดยไม่มีคนช่วย ถูก '+Math.ceil(st.items.length*PASS)+' ข้อขึ้นไปถือว่าผ่าน')+'</div>';
    st.items.forEach((q,k) => {
      const pc = PARTC[q[4]%5], v = '--pc:'+pc[0]+';--pcd:'+pc[1]+';--pl:'+pc[2];
      if(cur===2 && q[4]!==pt){ pt = q[4]; h += '<div class="part" style="'+v+';padding:8px 18px">'+C.gen.PARTS[pt]+'</div>'; }
      const list = Math.max(...q[1].map(o => strip(o).length))>13;
      h += '<div class="q" style="'+v+'" id="q'+k+'"><div class="qh"><div class="num">'+(k+1)+'</div><div class="qt">'+q[0]+'</div></div>'+
        (q[2]?'<div class="qfig">'+q[2]+'</div>':'')+'<div class="opts'+(list?' list':'')+'">'+
        st.ord[k].map((i,p) => '<div class="optwrap"><button type="button" class="opt noem" data-k="'+k+'" data-i="'+i+'"><span class="lt">'+TL[p]+'</span><span class="lb">'+q[1][i]+'</span></button>'+
          '</div>').join('')+
        '</div><div class="fb" aria-live="polite"></div></div>';
    });
    L.innerHTML = h+'<div id="result" class="result hide"></div>';
    L.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k, +b.dataset.i));
    Object.keys(st.ans).forEach(k => show(+k)); score(false);
  }
  function show(k){
    const q = st.items[k], i = st.ans[k], el = $('#q'+k), ok = i===0;
    el.classList.add(ok?'ok':'no');
    el.querySelectorAll('.opt').forEach(b => { const j = +b.dataset.i; b.classList.add('done', j===0?'right':j===i?'wrong':'dim'); });
    const fb = el.querySelector('.fb'); fb.className = 'fb '+(ok?'ok':'no');
    fb.innerHTML = (ok?PRAISE[k%PRAISE.length]:'คำตอบคือ '+TL[st.ord[k].indexOf(0)]+'. '+q[1][0])+'<small>'+q[3]+'</small>';
  }
  function pick(k,i){ if(st.ans[k]!==undefined) return; st.ans[k] = i; put(TABS[cur][0],st); show(k); score(true); }
  function score(fresh){
    const n = st.items.length, keys = Object.keys(st.ans), right = keys.filter(k => st.ans[k]===0).length, id = TABS[cur][0];
    $('#score').className = 'score'; $('#score').textContent = right+' / '+n;
    if(keys.length<n) return;
    const pct = right/n, ok = pct>=PASS, stars = pct>=.9?3:pct>=.7?2:1;
    const weak = [...new Set(keys.filter(k => st.ans[k]!==0).map(k => st.items[k][4]))].sort();
    const r = $('#result'); r.className = 'result';
    r.innerHTML = '<div class="stars">'+'⭐'.repeat(stars)+'</div><div class="big">'+right+' / '+n+'</div><p>'+
      (cur===3 ? (ok?'ผ่านบทนี้แล้ว เก่งมาก!':'ยังไม่ผ่าน ดูเรื่องที่พลาดก่อน แล้วลองชุดใหม่นะ') : (ok?'พร้อมไปผ่านบทแล้ว':'ดูเรื่องที่พลาดก่อน แล้วฝึกอีกชุดนะ'))+'</p>'+
      (weak.length?'<p>เรื่องที่ควรดูอีกครั้ง</p><div class="again">'+weak.map(t => '<button class="btn gh" type="button" data-t="'+t+'">'+C.topics[t].name+'</button>').join('')+'</div>':'')+
      '<button class="btn" type="button" id="again">🎲 โจทย์ชุดใหม่</button>'+(cur===2?'<button class="btn gh" type="button" id="nx">ไปผ่านบท ›</button>':'');
    r.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { topic = +b.dataset.t; go(1); });
    $('#again').onclick = () => { load(true); render(); scrollTo({top:0,behavior:'smooth'}); };
    if($('#nx')) $('#nx').onclick = () => go(3);
    if(!fresh) return;
    const best = get('best',{}); if(pct>(best[id]||0)){ best[id] = pct; put('best',best); } tabs();
    setTimeout(() => r.scrollIntoView({behavior:'smooth',block:'center'}), 900);
    if(window.KP) KP.log({ kind:'test', page:C.page, subject:C.subject, title:C.name+' · '+TABS[cur][1], score:right, total:n, stars,
      wrong:keys.filter(k => st.ans[k]!==0).map(k => strip(st.items[k][0]).trim()) });
  }

  function render(){
    if(close){ close(); close = null; } tabs(); $('#score').className = 'score hide';
    [renderTry, renderKnow, renderQuiz, renderQuiz][cur]();
  }
  const fromHash = () => TABS.findIndex(t => '#'+t[0]===location.hash);
  function start(cfg){ C = cfg; cur = Math.max(0, fromHash()); addEventListener('hashchange', () => { const i = fromHash(); if(i>=0 && i!==cur) go(i); }); render(); }
  window.LESSON = { start };
})();
