/* บทที่ 10: ซิมชอล์ก 2 อัน (มัดสิบ · เดินบนตารางร้อย) และภาพอธิบายทีละขั้น 5 เรื่อง */
(function(){
  const { COL, rs, clamp } = CHALK, R = (a,b) => a+Math.floor(Math.random()*(b-a+1));

  /* ================= ซิม 1: มัดสิบ ================= */
  function bundleSim(box, L){
    const g = L.stage(box, 'กระดานมีไม้หลายแท่ง วาดวงล้อมให้ได้ 10 แท่ง หรือกดปุ่มช่วยล้อม', true), cv = g.cv, b = CHALK.board(cv);
    let sticks, bun, n, loop = [], drag = false, hot = [], busy = false, asking = false, solved = false, timer = 0, q = 0;
    const draw = () => b.draw(c => {
      for(let i=0;i<bun;i++) c.bundle(100+i*185, 72);
      c.line(30,142,970,142,{ c:COL.B, w:4 });
      sticks.forEach(s => c.stick(s.x, s.y, { r:s.r, c:hot.includes(s)?COL.O:COL.W }));
      if(loop.length>1) c.path(loop, { c:COL.O, w:7, j:.8 });
      if(asking){ c.text(bun*10+' + '+sticks.length+' = ', 520, 560, { size:62, align:'right' }); c.text(solved?String(n):'?', 540, 560, { size:62, align:'left', c:COL.Y }); }
    });
    function start(){
      clearTimeout(timer); const t = R(2,4); let o; do o = R(1,8); while(o===t); n = t*10+o;
      sticks = [...Array(n)].map((_,i) => ({ x:62+(i%12)*79+rs(i+n)*22-11, y:198+Math.floor(i/12)*92+rs(i*2+n)*12-6, r:rs(i*5+n)*.5-.25 }));
      bun = 0; loop = []; hot = []; busy = asking = solved = false; g.tell('ใช้นิ้ววาดวงล้อมไม้ให้ได้ 10 แท่งพอดี');
      g.acts.replaceChildren(L.button('ช่วยล้อมให้','',() => { if(!busy && !asking) tie(sticks.slice(0,10)); }), L.button('โจทย์ใหม่','',start)); draw();
    }
    function tie(list){
      busy = true; hot = list; draw();
      timer = setTimeout(() => { sticks = sticks.filter(s => !list.includes(s)); bun++; loop = []; hot = []; busy = false;
        if(sticks.length>=10){ draw(); g.tell('ได้ 1 มัด คือ 10 แท่ง ตอนนี้มี '+bun+' มัดแล้ว ล้อมต่อได้อีก'); } else ask(); }, 650);
    }
    function ask(){
      asking = true; const o = sticks.length; sticks.forEach((s,i) => { s.x = 500+(i-(o-1)/2)*70; s.y = 300; }); draw(); g.tell('มี '+bun+' มัด กับอีก '+o+' แท่ง รวมเป็นเท่าไร');
      g.acts.replaceChildren(...L.shuffle([n, o*10+bun, n+10]).map(v => { const e = L.button(v,'num',() => {
        if(solved) return;
        if(v===n){ solved = true; e.classList.add('right'); draw(); g.tell('ถูกแล้ว '+bun+' มัด คือ '+bun*10+' กับอีก '+o+' เป็น '+n); L.done('bundle','มัดสิบ'); g.acts.append(L.button('โจทย์ใหม่','main',start)); }
        else { e.classList.add('wrong'); g.tell(v===n+10 ? 'ลองนับมัดอีกครั้ง มี '+bun+' มัด คือ '+bun*10 : 'ดูที่มัดก่อน มี '+bun+' มัด ไม่ใช่ '+o+' มัด'); } }); return e; }));
    }
    const inside = (p,s) => { let r = false; for(let i=0,j=p.length-1;i<p.length;j=i++){ const [a,y1] = p[i], [d,y2] = p[j]; if((y1>s.y)!==(y2>s.y) && s.x<(d-a)*(s.y-y1)/(y2-y1)+a) r = !r; } return r; };
    cv.onpointerdown = e => { if(busy||asking||drag) return; try{ cv.setPointerCapture(e.pointerId); }catch(_){} drag = true; loop = [b.pos(e)]; };
    cv.onpointermove = e => { if(!drag) return; const p = b.pos(e), l = loop[loop.length-1]; if(Math.hypot(p[0]-l[0],p[1]-l[1])<7) return; loop.push(p); if(!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
    cv.onpointerup = () => {
      if(!drag) return; drag = false; if(loop.length<8){ loop = []; draw(); return; }
      loop.push(loop[0]); const got = sticks.filter(s => inside(loop,s)), k = got.length; if(k===10) return tie(got);
      hot = got; busy = true; draw(); g.tell(k ? 'ล้อมได้ '+k+' แท่ง '+(k<10?'ขาดอีก '+(10-k):'เกินไป '+(k-10))+' ลองใหม่นะ' : 'ยังไม่ได้ล้อมไม้เลย ลองวาดวงรอบไม้');
      timer = setTimeout(() => { loop = []; hot = []; busy = false; draw(); }, 1000);
    };
    cv.onpointercancel = () => { drag = false; loop = []; draw(); };
    start(); window.__sim = { get s(){ return { n, bun, left:sticks.length, asking, solved, sticks }; } };
    return () => { clearTimeout(timer); b.stop(); };
  }

  /* ================= ซิม 2: เดินบนตารางร้อย ================= */
  function gridSim(box, L){
    const g = L.stage(box, 'ตารางจำนวน 1 ถึง 100 แถวละ 10 จำนวน'), wide = innerWidth>=600, b = CHALK.board(g.cv, wide?1000:600, 600);
    const S = 57, X0 = 15, Y0 = 15; let at, goal, from, steps, trail, hide = false, won;
    const xy = n => [X0+((n-1)%10)*S, Y0+Math.floor((n-1)/10)*S], mid = n => { const [x,y] = xy(n); return [x+S/2,y+S/2]; };
    const least = d => { let m = 99; for(let k=-10;k<=10;k++) m = Math.min(m, Math.abs(k)+Math.abs(d-10*k)); return m; };
    const draw = () => b.draw(c => {
      for(let i=0;i<=10;i++){ c.line(X0,Y0+i*S,X0+10*S,Y0+i*S,{ w:2, a:.55, j:.6 }); c.line(X0+i*S,Y0,X0+i*S,Y0+10*S,{ w:2, a:.55, j:.6 }); }
      for(let n=1;n<=100;n++){ if(hide && n!==goal && !trail.includes(n)) continue; const [x,y] = mid(n); c.text(String(n), x, y+10, { size:n===100?25:28, c:n===at?COL.Y:n===goal?COL.O:trail.includes(n)?COL.B:COL.W }); }
      const [gx,gy] = xy(goal); c.rect(gx+4,gy+4,S-8,S-8,{ c:COL.O, w:5 });
      const [ax,ay] = mid(at); c.ellipse(ax,ay,26,26,{ c:COL.Y, w:6, j:.8 });
      if(wide){ const t = Math.floor(at/10), o = at%10; c.text(String(at), 800, 112, { size:104, c:COL.Y });
        for(let i=0;i<t;i++) c.bundle(655+(i%4)*96, 190+Math.floor(i/4)*92, { gap:7.6, h:66 });
        for(let i=0;i<o;i++) c.stick(630+i*24, 480, { h:56 });
        c.text(t*10+' + '+o, 800, 575, { size:46 }); }
    });
    function start(){
      do{ from = R(21,90); goal = R(21,100); }while(least(goal-from)<3 || least(goal-from)>8 || Math.abs(goal-from)<11);
      at = from; steps = 0; trail = [at]; won = false; again.className = ''; g.tell('เริ่มที่ '+from+' เดินไปให้ถึง '+goal+' ใช้ก้าวให้น้อยที่สุด'); draw();
    }
    function move(d){
      if(won) return; const to = at+d;
      if(to<1 || to>100){ g.tell('เดินทางนี้ไม่ได้ ตารางมีแค่ 1 ถึง 100'); return; }
      const was = at; at = to; steps++; trail.push(at);
      if(at===goal){ won = true; const m = least(goal-from); g.tell('ถึง '+goal+' แล้ว ใช้ '+steps+' ก้าว '+(steps<=m?'น้อยที่สุดแล้ว เก่งมาก':'ยังมีทางที่ใช้แค่ '+m+' ก้าว ลองอีกครั้งได้')); again.className = 'main'; L.done('grid','ตารางร้อย'); }
      else g.tell(was+(d>0?' เพิ่ม ':' ลด ')+Math.abs(d)+' เป็น '+at+(Math.abs(d)===10?' หลักหน่วยไม่เปลี่ยน':'')+' จะไป '+goal);
      draw();
    }
    const pad = document.createElement('div'); pad.className = 'pad';
    const key = (d,t,s,col,row) => { const e = L.button('','',() => move(d)); e.innerHTML = t+'<small>'+s+'</small>'; e.style.gridArea = row+'/'+col; e.dataset.d = d; return e; };
    pad.append(key(-10,'− 10','ขึ้นหนึ่งแถว',2,1), key(-1,'− 1','ไปซ้าย',1,2), key(10,'+ 10','ลงหนึ่งแถว',2,2), key(1,'+ 1','ไปขวา',3,2));
    g.acts.before(pad);
    const again = L.button('โจทย์ใหม่','',start), hb = L.button('ซ่อนตัวเลข ท้าทายขึ้น','',() => { hide = !hide; hb.textContent = hide?'แสดงตัวเลข':'ซ่อนตัวเลข ท้าทายขึ้น'; draw(); });
    g.acts.append(again, hb); start(); window.__sim = { get s(){ return { at, goal, from, steps, won, least:least(goal-from) }; } };
    return b.stop;
  }

  /* ================= เข้าใจ: draw(c, P) โดย P(k) = ความคืบหน้าของขั้นที่ k ================= */
  const topics = [
    { name:'นับทีละสิบ', steps:[
        { say:'นี่คือไม้ 10 แท่ง นับทีละแท่งจะช้า' }, { say:'มัดรวมกันเป็น 1 มัด หนึ่งมัดคือ 10' },
        { say:'นับทีละมัด 10 20 30 แล้วนับต่ออีก 2 เป็น 32', ms:1600 }, { say:'ถ้ามีครบ 10 มัด นับได้ 10 20 30 ไปจนถึง 100', ms:2000 } ],
      draw(c,P,s){
        if(s<2){ for(let i=0;i<10;i++){ const u = P(1), x0 = 140+i*80; c.stick(x0+(500+(i-4.5)*20-x0)*u, 270, { h:150, w:12, p:clamp(P(0)*3-i*.2), c:u>0?COL.Y:COL.W }); }
          c.path([[388,270],[500,276],[612,270]],{ c:COL.R, w:15, p:clamp(P(1)*3-2) }); c.text(s?'1 มัด = 10':'10 แท่ง', 500, 480, { size:72, c:COL.Y, p:P(s) }); }
        else if(s===2){ const p = P(2); for(let i=0;i<3;i++){ c.bundle(150+i*220, 220, { gap:15, h:130, p:clamp(p*4-i) }); c.text(String((i+1)*10), 150+i*220, 365, { size:60, p:clamp(p*4-i-.4) }); }
          for(let i=0;i<2;i++){ c.stick(790+i*90, 220, { h:130, w:11, p:clamp(p*5-3.4-i*.5) }); c.text(String(31+i), 790+i*90, 365, { size:50, c:COL.B, p:clamp(p*5-3.7-i*.5) }); }
          c.text('30 + 2 = 32', 500, 510, { size:78, c:COL.Y, p:clamp(p*5-4) }); }
        else { const p = P(3); for(let i=0;i<10;i++){ const x = 120+(i%5)*190, y = 105+Math.floor(i/5)*200; c.bundle(x,y,{ gap:12, h:100, p:clamp(p*11-i) }); c.text(String((i+1)*10), x, y+105, { size:44, c:i===9?COL.Y:COL.W, p:clamp(p*11-i-.5) }); }
          c.text('10 มัด = 100', 500, 535, { size:72, c:COL.Y, p:clamp(p*11-10) }); }
      } },
    { name:'หลักและค่า', steps:[
        { say:'มีไม้ 4 มัด กับอีก 3 แท่ง คือ 43' }, { say:'4 อยู่ในหลักสิบ คือ 4 สิบ มีค่า 40' }, { say:'3 อยู่ในหลักหน่วย มีค่า 3' }, { say:'จึงเขียน 43 ในรูปกระจายได้ว่า 40 + 3' } ],
      draw(c,P){ for(let i=0;i<4;i++) c.bundle(95+i*150, 95, { gap:11, h:110, p:clamp(P(0)*3-i*.4) }); for(let i=0;i<3;i++) c.stick(740+i*60, 95, { h:110, w:10, p:clamp(P(0)*3-1.6-i*.2), c:COL.B });
        c.text('4', 400, 330, { size:150, c:P(1)>0?COL.Y:COL.W, p:clamp(P(0)*2-1) }); c.text('3', 600, 330, { size:150, c:P(2)>0?COL.B:COL.W, p:clamp(P(0)*2-1) });
        c.text('หลักสิบ', 175, 260, { size:46, c:COL.Y, p:P(1) }); c.text('มีค่า 40', 175, 325, { size:46, c:COL.Y, p:clamp(P(1)*2-1) }); c.arrow(268,280,335,280,{ c:COL.Y, p:P(1) });
        c.text('หลักหน่วย', 835, 260, { size:46, c:COL.B, p:P(2) }); c.text('มีค่า 3', 835, 325, { size:46, c:COL.B, p:clamp(P(2)*2-1) }); c.arrow(715,280,665,280,{ c:COL.B, p:P(2) });
        c.text('43 = 40 + 3', 500, 510, { size:88, p:P(3) }); } },
    { name:'อ่านและเขียน', steps:[
        { say:'จำนวนนี้คือ 21 มี 2 ในหลักสิบ และ 1 ในหลักหน่วย' }, { say:'2 ในหลักสิบ อ่านว่า ยี่สิบ' }, { say:'1 ที่อยู่ท้าย อ่านว่า เอ็ด รวมกันอ่านว่า ยี่สิบเอ็ด' }, { say:'เขียนเป็นตัวเลขไทยได้แบบนี้ ลองเทียบทีละตัว', ms:1500 } ],
      draw(c,P,s){ c.text('2', 440, 175, { size:150, c:P(1)>0?COL.Y:COL.W, p:P(0) }); c.text('1', 555, 175, { size:150, c:P(2)>0?COL.B:COL.W, p:P(0) });
        if(s<3){ c.text('ยี่สิบ', 380, 370, { size:88, c:COL.Y, p:P(1) }); c.arrow(425,205,395,270,{ c:COL.Y, p:P(1) }); c.text('เอ็ด', 640, 370, { size:88, c:COL.B, p:P(2) }); c.arrow(575,205,615,270,{ c:COL.B, p:P(2) }); }
        else { c.text('๒๑', 500, 325, { size:120, c:COL.Y, p:clamp(P(3)*3) }); for(let i=0;i<10;i++){ const x = 68+i*96; c.text(String(i), x, 450, { size:54, p:clamp(P(3)*4-1-i*.2) }); c.text('๐๑๒๓๔๕๖๗๘๙'[i], x, 540, { size:54, c:COL.Y, p:clamp(P(3)*4-1.2-i*.2) }); } } } },
    { name:'เปรียบเทียบ', steps:[
        { say:'47 กับ 52 จำนวนไหนมากกว่า ดูที่หลักสิบก่อน' }, { say:'4 สิบ น้อยกว่า 5 สิบ จึงเขียนว่า 47 < 52 ปากกว้างหันไปหาจำนวนที่มากกว่า' }, { say:'ถ้าหลักสิบเท่ากัน เช่น 36 กับ 34 ให้ดูหลักหน่วย' }, { say:'6 มากกว่า 4 จึงเขียนว่า 36 > 34' } ],
      draw(c,P,s){ const A = s<2 ? [4,7,5,2] : [3,6,3,4], f = P(s<2?0:2), k = P(s<2?1:3);
        for(let i=0;i<2;i++){ const x0 = i?560:20, t = A[i*2], o = A[i*2+1], hotT = s<2; for(let j=0;j<t;j++) c.bundle(x0+48+(j%4)*100, 65+Math.floor(j/4)*100, { gap:7.8, h:78, p:clamp(f*3-j*.3) });
          for(let j=0;j<o;j++) c.stick(x0+15+j*30, 262, { h:62, p:clamp(f*3-1.4-j*.1), c:COL.B });
          const x = i?770:230; c.text(String(t), x-48, 480, { size:150, p:f, c:hotT?COL.O:COL.W }); c.text(String(o), x+48, 480, { size:150, p:f, c:hotT?COL.W:COL.O }); }
        const L = s<2 ? [[550,380],[455,430],[550,480]] : [[455,380],[550,430],[455,480]]; c.path(L,{ c:COL.Y, w:15, p:k }); 
        c.text(s<2?'4 สิบ น้อยกว่า 5 สิบ':'6 มากกว่า 4', 500, 572, { size:46, c:COL.Y, p:clamp(k*2-1) }); } },
    { name:'แบบรูป', steps:[
        { say:'58 59 60 61 เพิ่มขึ้นทีละ 1 พอถึง 59 จำนวนต่อไปคือ 60', ms:1500 }, { say:'23 33 43 53 เพิ่มขึ้นทีละ 10 หลักสิบเพิ่ม แต่หลักหน่วยยังเป็น 3', ms:1500 }, { say:'90 80 70 60 ลดลงทีละ 10', ms:1500 } ],
      draw(c,P,s){ const v = [[58,59,60,61],[23,33,43,53],[90,80,70,60]][s], d = v[1]-v[0], p = P(s);
        c.line(60,400,940,400,{ w:7, p:clamp(p*4) });
        v.forEach((n,i) => { const x = 140+i*240; c.line(x,382,x,418,{ w:7, p:clamp(p*4-.6) }); c.text(String(n), x, 510, { size:84, c:i?COL.W:COL.Y, p:clamp(p*5-i*1.1) });
          if(i){ c.hop(x-228,x-12,372,130,{ c:COL.O, w:7, p:clamp(p*5-i*1.1+.3) }); c.text((d>0?'+ ':'− ')+Math.abs(d), x-120, 205, { size:54, c:COL.O, p:clamp(p*5-i*1.1) }); } });
        c.text((d>0?'เพิ่มขึ้น':'ลดลง')+'ทีละ '+Math.abs(d), 500, 112, { size:58, c:COL.Y, p:clamp(p*5-4) }); } },
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch10', page:'math-ch10', subject:'คณิตศาสตร์', name:'บทที่ 10 จำนวนนับ 21 ถึง 100',
    sims:[{ name:'มัดสิบ', mount:bundleSim },{ name:'ตารางร้อย', mount:gridSim }], topics, gen:CH10,
    home:'หยิบหลอดหรือไม้ไอศกรีมมาหนึ่งกำ เดาก่อนว่ามีกี่อัน แล้วใช้หนังยางมัดทีละ 10 นับมัดก่อน แล้วนับอันที่เหลือต่อ',
  }));
})();
