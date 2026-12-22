/* ============================================================
   โครงหน้าบทเรียน 4 ขั้น: 1 ลองจับ → 2 เข้าใจ → 3 ฝึก → 4 ผ่านบท
   LESSON.start({ key, page, subject, name, sims, topics, home, gen })
   sims   [{ name, mount(el, L) }]            ซิมให้ลองจับ mount คืนฟังก์ชันปิดได้
   topics [{ no, name, sum, steps:[{ say, ms }], draw(c,P,s) }]   เรื่องย่อยตามหนังสือ ภาพชอล์กทีละขั้น + ข้อสรุป
   gen    { drill(i), mixed(), pass(), valid(q), PARTS }  ตัวสุ่มโจทย์ drill(i) = แบบฝึกของเรื่องที่ i
   หน้านี้ไม่มีเสียงอ่าน (ผู้ใช้สั่งตัดออก)
   ข้อเลือกตอบ = [โจทย์, [ตัวเลือก,...], รูป, คำอธิบาย, เลขเรื่อง]   ตัวเลือกแรกถูกเสมอ หน้านี้สลับเอง
   ข้อเติมช่อง = [โจทย์, [คำตอบแต่ละช่อง], รูปที่มี {0} {1}, คำอธิบาย, เลขเรื่อง, [ป้าย]]   แตะป้ายลงช่อง ไม่ต้องพิมพ์
   ============================================================ */
(function(){
  const $ = s => document.querySelector(s), TL = ['ก','ข','ค'];
  const TABS = [['try','ลองจับ','#2F9E5B'],['know','เข้าใจ','#3E7DB5'],['drill','ฝึก','#B0681B'],['pass','ผ่านบท','#C0587A']];
  const PARTC = [['#F3A5B8','#A23A5A','#FFF0F4'],['#8FC9F2','#2A6698','#EAF4FF'],['#F3C46B','#8A5A15','#FFF5DC'],['#A5D6B0','#25724A','#E9F7EE'],['#C9B5EE','#5B3E96','#F4EEFF']];
  const PRAISE = ['✓ ถูกต้อง เก่งมาก!','✓ สุดยอดเลย!','✓ ถูกต้อง!','✓ เยี่ยมมาก!','✓ ใช่แล้ว!'];
  const PASS = .8;
  let C, cur = 0, topic = 0, mixed = false, sim = 0, close = null, st = null;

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
    const best = get('best',{}), n = C.topics.filter((_,i) => best['d'+i]>=PASS).length;
    $('#tabs').innerHTML = TABS.map((t,i) => '<button type="button" style="--tc:'+t[2]+'" class="'+(i===cur?'on':'')+'"'+(i===cur?' aria-current="step"':'')+'><small>ขั้นที่ '+(i+1)+'</small>'+t[1]+(t[0]==='drill' ? (n?' '+n+'/'+C.topics.length:'') : best[t[0]]>=PASS?' ✓':'')+'</button>').join('');
    [...$('#tabs').children].forEach((b,i) => b.onclick = () => go(i));
  }
  function go(i){ cur = i; const h = '#'+TABS[i][0]; if(location.hash!==h) history.replaceState(null,'',h); render(); scrollTo({top:0}); }
  function chips(list, on, pick){
    const d = document.createElement('div'); d.className = 'chips';
    d.innerHTML = list.map((x,i) => '<button type="button" class="'+(i===on?'on':'')+'" aria-pressed="'+(i===on)+'">'+x.name+'</button>').join('');
    [...d.children].forEach((b,i) => b.onclick = () => pick(i)); return d;
  }
  /* แถบเลขเรื่องย่อย ตามด้วยชื่อเรื่องที่เลือกอยู่ all = มีปุ่มคละทุกเรื่อง */
  function picker(all){
    const best = get('best',{}), box = document.createElement('div'), N = C.topics.length, on = all && mixed ? N : topic;
    const b = (i,label,ok) => '<button type="button" class="'+(i===on?'on':'')+'" aria-pressed="'+(i===on)+'"'+(i<N?' aria-label="'+C.topics[i].no+' '+C.topics[i].name+(ok?' ทำได้แล้ว':'')+'"':'')+'>'+label+(ok?'<i>✓</i>':'')+'</button>';
    box.innerHTML = '<div class="nums">'+C.topics.map((t,i) => b(i,t.no,best['d'+i]>=PASS)).join('')+(all?b(N,'คละ',best.dmix>=PASS):'')+'</div>'+
      '<h2 class="tname">'+(on===N ? 'คละทุกเรื่อง' : '<span>'+C.topics[topic].no+'</span>'+C.topics[topic].name)+'</h2>';
    [...box.querySelectorAll('button')].forEach((e,i) => e.onclick = () => { mixed = i===N; if(i<N) setTopic(i); render(); });
    return box;
  }
  function setTopic(i){ topic = i; put('topic',i); }
  /* กล่องกระดาน: โจทย์ + วิธีทำหรือผลตอบ + กระดาน + ปุ่ม
     tell(โจทย์, วิธีทำ, คำที่เน้น) = ตั้งโจทย์ ค้างไว้จนกว่าจะเปลี่ยนโจทย์ · tell(ข้อความ) = คำใบ้หรือผลตอบ โจทย์ยังอยู่ */
  function stage(box, title, touch, know){
    const p = document.createElement('section'); p.className = 'panel';
    p.innerHTML = (know ? '<div class="cap"><p aria-live="polite"></p></div>' : '<div class="ask"><b>โจทย์</b><p aria-live="polite"></p></div><div class="how" aria-live="polite"></div>')+
      '<div class="board"><canvas'+(touch?' class="touch"':'')+' role="img"></canvas></div><div class="acts"></div>';
    box.append(p);
    const cap = p.querySelector('p'), cv = p.querySelector('canvas'); cv.setAttribute('aria-label', title);
    return { el:p, cv, acts:p.querySelector('.acts'), tell:(t, how, key) => {
      if(know){ cap.textContent = t; return; } const h = p.querySelector('.how');
      if(how==null && cap.textContent){ h.textContent = t; h.className = 'how '+(/^(ถูกแล้ว|ครบ|เก่งมาก|ถึง|วางครบ|จับคู่ได้ครบ|เสร็จแล้ว)/.test(t)?'ok':'tip'); return; }
      const i = key ? t.indexOf(key) : -1; cap.textContent = i<0 ? t : t.slice(0,i); if(i>=0){ const m = document.createElement('em'); m.textContent = key; cap.append(m, t.slice(i+key.length)); }
      h.textContent = how||''; h.className = 'how'+(how?' do':''); } };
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
    L.append(picker(false));
    const g = stage(L, T.name, false, true), b = CHALK.board(g.cv);
    const back = button('‹ ย้อน','',() => show(s-1)), next = button('ต่อไป ›','main',() => { if(s<T.steps.length-1) show(s+1); else { mixed = false; go(2); } });
    const dots = document.createElement('div'); dots.className = 'dots'; dots.innerHTML = T.steps.map(()=>'<i></i>').join('');
    g.acts.append(back, dots, next);
    function show(i){ s = Math.max(0,i); g.tell(T.steps[s].say); back.style.visibility = s?'visible':'hidden';
      next.textContent = s<T.steps.length-1 ? 'ต่อไป ›' : 'ฝึกเรื่องนี้ ›';
      [...dots.children].forEach((d,k) => d.className = k<=s?'on':'');
      b.play(T.steps[s].ms||900, (c,p) => T.draw(c, k => k<s?1:k===s?p:0, s)); }
    const m = document.createElement('div'); m.className = 'homework'; m.innerHTML = '<h3>💡 จำไว้</h3><p>'+T.sum+'</p>'; L.append(m);
    show(0); close = b.stop;
  }

  /* ---------------- ฝึก / ผ่านบท ---------------- */
  const sid = () => cur===3 ? 'pass2' : mixed ? 'dmix' : 'd'+topic;      /* ชุดที่ทำค้างไว้ แยกเก็บรายเรื่อง */
  const bid = () => cur===3 ? 'pass' : sid();
  function load(fresh){
    const id = sid(); st = fresh ? null : get(id,null);
    if(st && st.ver!==C.gen.ver && st.items && [0,st.items.length].includes(Object.keys(st.ans||{}).length)) st = null;   /* ตัวสุ่มมีแนวใหม่: เปลี่ยนชุดที่ยังไม่เริ่มหรือทำจบแล้ว ชุดที่ทำค้างไว้คงเดิม */
    if(!st || !Array.isArray(st.items) || !st.items.every(C.gen.valid)){ const items = cur===3 ? C.gen.pass() : mixed ? C.gen.mixed() : C.gen.drill(topic); st = { items, ver:C.gen.ver, ord:items.map(q => q[5] ? null : shuffle(q[1].map((_,i)=>i))), ans:{}, put:{} }; put(id,st); }
  }
  /* แบบตอบของข้อเติม q[5]: [ป้าย…] แตะป้ายลงช่อง · { pad:'num'|'op'|[ค่า…] } กดแป้น · { m:[ขวา…] } โยงเส้น · { mk:[ชิ้น…] } แตะเลือกหลายชิ้น */
  const keysOf = q => Array.isArray(q[5]) ? q[5] : q[5].pad ? (Array.isArray(q[5].pad) ? q[5].pad : [1,2,3,4,5,6,7,8,9,0].map(String).concat(q[5].pad==='op'?['+','−']:[],'⌫')) : [];
  const figOf = q => { const o = q[5];
    if(o.m) return '<div class="match"><svg data-q="1" aria-hidden="true"></svg><div>'+o.l.map((h,i) => '<button type="button" class="mc" data-l="'+i+'">'+h+'</button>').join('')+'</div><div>'+o.m.map((h,i) => '<button type="button" class="mc" data-r="'+i+'">'+h+'</button>').join('')+'</div></div>';
    if(o.mk) return (q[2]||'')+'<div class="marks '+(o.c||'')+'">'+o.mk.map((h,i) => '<button type="button" class="mk" data-m="'+i+'" aria-pressed="false">'+h+'</button>').join('')+'</div>';
    return q[2].replace(/\{(\d+)\}/g, (_,i) => '<button type="button" class="slot'+(strip(q[1][i]).length>3?' wide':'')+'" data-s="'+i+'"></button>'); };
  const LC = ['#D9567F','#3E7DB5','#C9921B','#3E9A5B','#7D5BC0'];
  /* วาดเส้นโยง v[ซ้าย] = ลำดับขวา */
  function lines(el, v, col){ const m = el.querySelector('.match'), s = m.querySelector('svg'), B = m.getBoundingClientRect(); if(!B.width) return; s.setAttribute('viewBox','0 0 '+B.width+' '+B.height);
    s.innerHTML = v.map((t,i) => { if(t==null) return ''; const a = m.querySelector('[data-l="'+i+'"]').getBoundingClientRect(), b = m.querySelector('[data-r="'+t+'"]').getBoundingClientRect(), y = r => (r.top+r.height/2-B.top).toFixed(1), x1 = a.right-B.left, x2 = b.left-B.left; return '<path d="M'+x1+' '+y(a)+'L'+x2+' '+y(b)+'" stroke="'+col(i)+'"/><circle cx="'+x1+'" cy="'+y(a)+'" r="5" fill="'+col(i)+'"/><circle cx="'+x2+'" cy="'+y(b)+'" r="5" fill="'+col(i)+'"/>'; }).join(''); }
  /* ภาพในข้อเปลี่ยนขนาดได้หลังวาด จึงวาดเส้นใหม่ทุกครั้งที่กรอบเปลี่ยน */
  const keepLines = (el, f) => { f(); if(el._ro) el._ro.disconnect(); if(window.ResizeObserver){ el._ro = new ResizeObserver(f); el._ro.observe(el.querySelector('.match')); } };
  function renderQuiz(){
    load(); let h = '', pt = -1; const L = $('#list');
    h += '<div class="lead">'+(cur===2 ? '<b>แบบฝึก '+(mixed?'คละทุกเรื่อง ':C.topics[topic].no+' ')+'มี '+st.items.length+' ข้อ</b> ตอบแล้วดูคำอธิบายใต้ข้อ' : '<b>ผ่านบท '+st.items.length+' ข้อ</b> ทำเองโดยไม่มีคนช่วย ถูก '+Math.ceil(st.items.length*PASS)+' ข้อขึ้นไปถือว่าผ่าน')+'</div>';
    st.items.forEach((q,k) => {
      const pc = PARTC[q[4]%5], v = '--pc:'+pc[0]+';--pcd:'+pc[1]+';--pl:'+pc[2];
      if(cur===2 && mixed && q[4]!==pt){ pt = q[4]; h += '<div class="part" style="'+v+';padding:8px 18px">'+C.topics[pt].no+' '+C.gen.PARTS[pt]+'</div>'; }
      if(q[5]){ h += '<div class="q fill" style="'+v+'" id="q'+k+'"><div class="qh"><div class="num">'+(k+1)+'</div><div class="qt">'+q[0]+'</div></div><div class="qfig">'+
          figOf(q)+'</div><div class="bank'+(q[5].pad==='num'||q[5].pad==='op'?' keys':'')+'">'+
          keysOf(q).map((t,i) => '<button type="button" class="tile" data-t="'+i+'"'+(t==='⌫'?' aria-label="ลบ"':'')+'>'+t+'</button>').join('')+'</div><div class="ck"><button type="button" class="btn">ตรวจคำตอบ</button></div><div class="fb" aria-live="polite"></div></div>'; return; }
      const list = Math.max(...q[1].map(o => strip(o).length))>13;
      h += '<div class="q" style="'+v+'" id="q'+k+'"><div class="qh"><div class="num">'+(k+1)+'</div><div class="qt">'+q[0]+'</div></div>'+
        (q[2]?'<div class="qfig">'+q[2]+'</div>':'')+'<div class="opts'+(list?' list':'')+'">'+
        st.ord[k].map((i,p) => '<div class="optwrap"><button type="button" class="opt noem" data-k="'+k+'" data-i="'+i+'"><span class="lt">'+TL[p]+'</span><span class="lb">'+q[1][i]+'</span></button>'+
          '</div>').join('')+
        '</div><div class="fb" aria-live="polite"></div></div>';
    });
    L.innerHTML = h+'<div id="result" class="result hide"></div>'; if(cur===2) L.prepend(picker(true));
    st.items.forEach((q,k) => { if(q[5]) wire(k); });
    L.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k, +b.dataset.i));
    Object.keys(st.ans).forEach(k => show(+k)); score(false);
  }
  function show(k){
    const q = st.items[k], i = st.ans[k], el = $('#q'+k), ok = i===0;
    if(q[5] && (q[5].m || q[5].mk)){ el.classList.add(ok?'ok':'no','done');
      if(q[5].m){ const want = q[1].map(x => q[5].m.indexOf(x)), v = ok ? want : i; el.querySelectorAll('[data-l]').forEach(b => { const s = +b.dataset.l; b.classList.remove('at'); b.classList.add(v[s]===want[s]?'right':'fixed'); }); keepLines(el, () => lines(el, want, s => v[s]===want[s]?'#2F9E5B':'#E07B39')); }
      else el.querySelectorAll('.mk').forEach(b => { const s = +b.dataset.m, on = ok ? q[1][s]==='1' : i[s]==='1', w = q[1][s]==='1'; b.classList.toggle('on', on); b.classList.add(w?(on?'right':'miss'):on?'bad':'rest'); });
      const f = el.querySelector('.fb'); f.className = 'fb '+(ok?'ok':'no'); f.innerHTML = (ok?PRAISE[k%PRAISE.length]:q[5].m?'ยังไม่ถูกทุกคู่ เส้นสีส้มคือคู่ที่แก้ให้แล้ว':'ยังไม่ถูก กรอบสีเขียวคือคำตอบ')+'<small>'+q[3]+'</small>'; return; }
    if(q[5]){ const a = q[1].map((x,s) => ok ? x : q[5].pad ? i[s] : q[5][i[s]]); el.classList.add(ok?'ok':'no','done');
      el.querySelectorAll('.slot').forEach(b => { const s = +b.dataset.s, good = a[s]===q[1][s]; b.classList.add(good?'right':'wrong'); b.innerHTML = good ? a[s] : '<s>'+a[s]+'</s>'+q[1][s]; });
      const f = el.querySelector('.fb'); f.className = 'fb '+(ok?'ok':'no'); f.innerHTML = (ok?PRAISE[k%PRAISE.length]:'ยังไม่ถูก ดูคำตอบสีเขียวในช่อง')+'<small>'+q[3]+'</small>'; return; }
    el.classList.add(ok?'ok':'no');
    el.querySelectorAll('.opt').forEach(b => { const j = +b.dataset.i; b.classList.add('done', j===0?'right':j===i?'wrong':'dim'); });
    const fb = el.querySelector('.fb'); fb.className = 'fb '+(ok?'ok':'no');
    fb.innerHTML = (ok?PRAISE[k%PRAISE.length]:'คำตอบคือ '+TL[st.ord[k].indexOf(0)]+'. '+q[1][0])+'<small>'+q[3]+'</small>';
  }
  /* ข้อเติมช่อง: แตะป้าย → ลงช่องที่เลือก (หรือช่องว่างแรก) แตะช่องที่มีป้าย → เอาป้ายออก · จำที่วางค้างไว้ */
  function wire(k){
    const Q = st.items[k][5]; if(!Array.isArray(Q)) return (Q.pad ? wirePad : Q.m ? wireMatch : wireMark)(k);
    const q = st.items[k], el = $('#q'+k), slots = [...el.querySelectorAll('.slot')].sort((a,b) => a.dataset.s-b.dataset.s), bank = [...el.querySelectorAll('.tile')], ck = el.querySelector('.ck button');
    st.put = st.put||{}; const v = st.put[k] = st.put[k] || q[1].map(() => null); let at = -1;
    const draw = () => { if(v[at]!=null || at<0) at = v.indexOf(null);
      slots.forEach((b,i) => { b.innerHTML = v[i]==null ? '' : q[5][v[i]]; b.classList.toggle('at', i===at); b.setAttribute('aria-label', 'ช่องที่ '+(i+1)+(v[i]==null?' ว่าง':' '+strip(q[5][v[i]]))); });
      bank.forEach((b,i) => b.classList.toggle('used', v.includes(i))); ck.classList.toggle('off', v.includes(null)); };
    const done = () => st.ans[k]!==undefined, set = () => { put(sid(),st); draw(); };
    slots.forEach((b,i) => b.onclick = () => { if(done()) return; v[i] = null; at = i; set(); });
    bank.forEach((b,i) => b.onclick = () => { if(done() || v.includes(i)) return; const s = at<0 ? v.indexOf(null) : at; if(s<0) return; v[s] = i; at = -1; set(); });
    ck.onclick = () => { if(done() || v.includes(null)) return; pick(k, v.every((t,i) => q[5][t]===q[1][i]) ? 0 : v.slice()); };
    draw();
  }
  const box = k => { const q = st.items[k], el = $('#q'+k); st.put = st.put||{}; return { q, el, v:st.put[k] = st.put[k] || q[1].map(() => q[5].mk?'0':null), ck:el.querySelector('.ck button'), done:() => st.ans[k]!==undefined, save:() => put(sid(),st) }; };
  /* กดแป้น: พิมพ์ครบหลักแล้วเลื่อนไปช่องว่างถัดไปเอง แตะช่องเพื่อแก้ */
  function wirePad(k){
    const { q, el, v, ck, done, save } = box(k), slots = [...el.querySelectorAll('.slot')].sort((a,b) => a.dataset.s-b.dataset.s), K = keysOf(q), one = Array.isArray(q[5].pad); let at = v.indexOf(null);
    const draw = () => { slots.forEach((b,i) => { b.innerHTML = v[i]==null ? '' : v[i]; b.classList.toggle('at', i===at); b.setAttribute('aria-label', 'ช่องที่ '+(i+1)+(v[i]==null?' ว่าง':' '+strip(v[i]))); }); ck.classList.toggle('off', v.includes(null)); };
    const hit = t => { if(done()) return; if(at<0) at = v.indexOf(null); if(at<0) return;
      if(t==='⌫') v[at] = v[at] && v[at].length>1 ? v[at].slice(0,-1) : null;
      else { v[at] = one || v[at]==null || v[at].length>=q[1][at].length ? t : v[at]+t; if(one || v[at].length>=q[1][at].length){ const n = v.findIndex((x,i) => i>at && x==null); at = n<0 ? v.indexOf(null) : n; } }
      save(); draw(); };
    slots.forEach((b,i) => b.onclick = () => { if(done()) return; v[i] = null; at = i; save(); draw(); });
    el.querySelectorAll('.tile').forEach((b,i) => b.onclick = () => hit(K[i]));
    el.onkeydown = e => { const t = e.key==='Backspace'?'⌫':e.key==='-'?'−':e.key; if(!one && K.includes(t)){ e.preventDefault(); hit(t); } };
    ck.onclick = () => { if(done() || v.includes(null)) return; pick(k, v.every((t,i) => t===q[1][i]) ? 0 : v.slice()); };
    draw();
  }
  /* โยงเส้น: แตะซ้ายแล้วแตะขวา (หรือขวาก่อนก็ได้) แตะซ้ำที่คู่เดิมเพื่อโยงใหม่ */
  function wireMatch(k){
    const { q, el, v, ck, done, save } = box(k), Ls = [...el.querySelectorAll('[data-l]')], Rs = [...el.querySelectorAll('[data-r]')]; let l = -1, r = -1;
    const draw = () => { Ls.forEach((b,i) => { b.classList.toggle('at', i===l); b.classList.toggle('has', v[i]!=null); }); Rs.forEach((b,i) => { b.classList.toggle('at', i===r); b.classList.toggle('has', v.includes(i)); }); ck.classList.toggle('off', v.includes(null)); if(!done()) lines(el, v, i => LC[i%5]); };
    const join = () => { if(l>=0 && r>=0){ const o = v.indexOf(r); if(o>=0) v[o] = null; v[l] = r; l = r = -1; save(); } draw(); };
    Ls.forEach((b,i) => b.onclick = () => { if(done()) return; if(v[i]!=null && r<0) v[i] = null; l = l===i ? -1 : i; join(); });
    Rs.forEach((b,i) => b.onclick = () => { if(done()) return; r = r===i ? -1 : i; join(); });
    ck.onclick = () => { if(done() || v.includes(null)) return; pick(k, v.every((t,i) => q[5].m[t]===q[1][i]) ? 0 : v.slice()); };
    draw(); if(!done()) keepLines(el, () => { if(!done()) lines(el, v, i => LC[i%5]); });
  }
  function wireMark(k){
    const { q, el, v, ck, done, save } = box(k), M = [...el.querySelectorAll('.mk')];
    const draw = () => { M.forEach((b,i) => { b.classList.toggle('on', v[i]==='1'); b.setAttribute('aria-pressed', v[i]==='1'); }); ck.classList.toggle('off', !v.includes('1')); };
    M.forEach((b,i) => b.onclick = () => { if(done()) return; v[i] = v[i]==='1'?'0':'1'; save(); draw(); });
    ck.onclick = () => { if(done() || !v.includes('1')) return; pick(k, v.every((t,i) => t===q[1][i]) ? 0 : v.slice()); };
    draw();
  }
  function pick(k,i){ if(st.ans[k]!==undefined) return; st.ans[k] = i; put(sid(),st); show(k); score(true); }
  function score(fresh){
    const n = st.items.length, keys = Object.keys(st.ans), right = keys.filter(k => st.ans[k]===0).length, id = bid();
    $('#score').className = 'score'; $('#score').textContent = right+' / '+n;
    if(keys.length<n) return;
    const pct = right/n, ok = pct>=PASS, stars = pct>=.9?3:pct>=.7?2:1;
    const weak = [...new Set(keys.filter(k => st.ans[k]!==0).map(k => st.items[k][4]))].sort();
    const last = mixed || topic===C.topics.length-1, r = $('#result'); r.className = 'result';
    r.innerHTML = '<div class="stars">'+'⭐'.repeat(stars)+'</div><div class="big">'+right+' / '+n+'</div><p>'+
      (cur===3 ? (ok?'ผ่านบทนี้แล้ว เก่งมาก!':'ยังไม่ผ่าน ดูเรื่องที่พลาดก่อน แล้วลองชุดใหม่นะ') : (ok?'เรื่องนี้ทำได้แล้ว':'ดูเรื่องที่พลาดก่อน แล้วฝึกอีกชุดนะ'))+'</p>'+
      (weak.length?'<p>เรื่องที่ควรดูอีกครั้ง</p><div class="again">'+weak.map(t => '<button class="btn gh" type="button" data-t="'+t+'">'+C.topics[t].no+' '+C.topics[t].name+'</button>').join('')+'</div>':'')+
      '<button class="btn" type="button" id="again">🎲 โจทย์ชุดใหม่</button>'+(cur===2?'<button class="btn gh" type="button" id="nx">'+(last?'ไปผ่านบท ›':'เรื่องต่อไป ›')+'</button>':'');
    r.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { setTopic(+b.dataset.t); go(1); });
    $('#again').onclick = () => { load(true); render(); scrollTo({top:0,behavior:'smooth'}); };
    if($('#nx')) $('#nx').onclick = () => { if(last) return go(3); setTopic(topic+1); go(1); };
    if(!fresh) return;
    const best = get('best',{}); if(pct>(best[id]||0)){ best[id] = pct; put('best',best); } tabs();
    setTimeout(() => r.scrollIntoView({behavior:'smooth',block:'center'}), 900);
    if(window.KP) KP.log({ kind:'test', page:C.page, subject:C.subject, title:C.name+' · '+(cur===3 ? 'ผ่านบท' : mixed ? 'แบบฝึกคละ' : 'แบบฝึก '+C.topics[topic].no+' '+C.topics[topic].name), score:right, total:n, stars,
      wrong:keys.filter(k => st.ans[k]!==0).map(k => strip(st.items[k][0]).trim()) });
  }

  function render(){
    if(close){ close(); close = null; } tabs(); $('#score').className = 'score hide';
    [renderTry, renderKnow, renderQuiz, renderQuiz][cur]();
  }
  const fromHash = () => TABS.findIndex(t => '#'+t[0]===location.hash);
  function start(cfg){ C = cfg; topic = Math.min(+get('topic',0)||0, C.topics.length-1); cur = Math.max(0, fromHash()); addEventListener('hashchange', () => { const i = fromHash(); if(i>=0 && i!==cur) go(i); }); render(); }
  window.LESSON = { start };
})();
