/* บทที่ 10: ซิมชอล์ก 2 อัน (มัดสิบ · เดินบนตารางร้อย) และภาพอธิบายทีละขั้น 11 เรื่องตามลำดับหนังสือเรียน */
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
      bun = 0; loop = []; hot = []; busy = asking = solved = false; g.tell('ล้อมไม้ให้ได้มัดละ 10 แท่ง', 'ใช้นิ้ววาดวงรอบไม้ หรือกดปุ่ม ช่วยล้อมให้', '10 แท่ง');
      g.acts.replaceChildren(L.button('ช่วยล้อมให้','',() => { if(!busy && !asking) tie(sticks.slice(0,10)); }), L.button('โจทย์ใหม่','',start)); draw();
    }
    function tie(list){
      busy = true; hot = list; draw();
      timer = setTimeout(() => { sticks = sticks.filter(s => !list.includes(s)); bun++; loop = []; hot = []; busy = false;
        if(sticks.length>=10){ draw(); g.tell('ถูกแล้ว 1 มัด คือ 10 แท่ง ตอนนี้มี '+bun+' มัดแล้ว ล้อมต่อได้อีก'); } else ask(); }, 650);
    }
    function ask(){
      asking = true; const o = sticks.length; sticks.forEach((s,i) => { s.x = 500+(i-(o-1)/2)*70; s.y = 300; }); draw(); g.tell('มี '+bun+' มัด กับอีก '+o+' แท่ง รวมเป็นกี่แท่ง', 'กดปุ่มตัวเลขที่เป็นคำตอบ', 'รวมเป็นกี่แท่ง');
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
      at = from; steps = 0; trail = [at]; won = false; again.className = ''; g.tell('เดินจาก '+from+' ไปให้ถึง '+goal, 'กดปุ่มลูกศรด้านล่าง ใช้ก้าวให้น้อยที่สุด', String(goal)); draw();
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
  const W3 = CH10.word, TH = CH10.thai;
  /* กองไม้ของจำนวน n: มัดแถวละ 5 ไม้เดี่ยวอยู่ขวา hot = มัดสุดท้ายสีส้ม */
  function pile(c, n, p, hot, mid){
    const Y = mid && n<=50 ? 150 : 85, t = Math.floor(n/10), o = n%10, w = Math.min(t,5)*118, x0 = 500-(w+(o||hot===2?o*28+20:0))/2+59;
    for(let i=0;i<t;i++) c.bundle(x0+(i%5)*118, Y+Math.floor(i/5)*112, { gap:9, h:92, p:clamp(p*3-i*.2), c:hot===1&&i===t-1?COL.O:COL.Y });
    for(let i=0;i<o;i++) c.stick(x0+w-30+i*28, Y, { h:92, w:9, p:clamp(p*3-1.6-i*.12), c:hot===2&&i===o-1?COL.O:COL.B });
  }
  /* เรื่องอ่านเขียน: ups = จำนวนที่เพิ่มอีก 1 แล้วครบมัดใหม่ · digits = มีตารางเลขไทย */
  function readTopic(n, ups, digits){
    const t = Math.floor(n/10)*10, o = n%10, steps = [ { say:'มี '+t/10+' มัด กับอีก '+o+' แท่ง คือ '+t+' กับ '+o+' เป็น '+n, ms:1300 }, { say:n+' เขียนได้สามแบบ และอ่านว่า '+W3(n)+(o===1?' เพราะ 1 ในหลักหน่วยอ่านว่า เอ็ด':''), ms:1400 } ];
    if(digits) steps.push({ say:'ตัวเลขไทยมีสิบตัว ลองเทียบกับตัวเลขฮินดูอารบิกทีละตัว', ms:1500 });
    ups.forEach(u => steps.push({ say:u+' เพิ่มอีก 1 ไม้เดี่ยวครบ 10 แท่ง มัดได้อีก 1 มัด เป็น '+(u+1)+(u===99?' อ่านว่า หนึ่งร้อย':''), ms:2200 }));
    return { steps, draw(c,P,s){
      if(s<2){ pile(c, n, P(0), 0, true); if(s===0){ c.text(t+' กับ '+o+' คือ', 610, 460, { size:80, p:clamp(P(0)*2-1), align:'right' }); c.text(String(n), 655, 465, { size:130, c:COL.Y, p:clamp(P(0)*2-1), align:'left' }); }
        else [['ตัวเลขฮินดูอารบิก',String(n),COL.Y,110],['ตัวเลขไทย',TH(n),COL.B,110],['ตัวหนังสือ',W3(n),COL.O,66]].forEach((r,i) => { const x = 180+i*320, p = clamp(P(1)*3-i*.8); c.text(r[0], x, 360, { size:36, p }); c.text(r[1], x, 490, { size:r[3], c:r[2], p }); }); }
      else if(digits && s===2) for(let i=0;i<10;i++){ const x = 140+(i%5)*180, y = 170+Math.floor(i/5)*270, p = clamp(P(2)*4-i*.25); c.text(String(i), x, y, { size:84, p }); c.text('๐๑๒๓๔๕๖๗๘๙'[i], x, y+105, { size:88, c:COL.Y, p }); }
      else { const u = ups[s-steps.length+ups.length], p = P(s); if(p<.55) pile(c, u, 1, 0, true); else pile(c, u+1, 1, 1, true);
        if(p<.55) c.text(u+' เพิ่มอีก 1', 500, 440, { size:76, p:clamp(p*3) }); else { c.text(u+' + 1 =', 565, 450, { size:84, align:'right' }); c.text(String(u+1), 600, 455, { size:124, c:COL.Y, align:'left', p:clamp(p*4-2.4) }); } }
    } };
  }
  /* ตารางหลัก heads+เลขโดด */
  function placeTable(c, y, heads, ds, p, col){ const w = 220, x0 = 500-heads.length*w/2; c.rect(x0,y,heads.length*w,190,{ w:5, p:clamp(p*2) }); c.line(x0,y+70,x0+heads.length*w,y+70,{ w:4, p:clamp(p*2-.4) });
    heads.forEach((h,i) => { if(i) c.line(x0+i*w,y,x0+i*w,y+190,{ w:4, p:clamp(p*2-.4) }); c.text(h, x0+(i+.5)*w, y+50, { size:42, p:clamp(p*2-.7) }); c.text(String(ds[i]), x0+(i+.5)*w, y+165, { size:96, c:col[i], p:clamp(p*2-1) }); }); }
  function hundredVs(c, p){ placeTable(c, 40, ['หลักร้อย','หลักสิบ','หลักหน่วย'], [1,0,0], p, [COL.Y,COL.W,COL.W]); [['88 มีแค่ 8 สิบ กับ 8 หน่วย ไม่มีหลักร้อย',335,46,COL.W],['100 > 88',470,120,COL.Y],['สามหลัก มากกว่า สองหลัก',560,46,COL.W]].forEach((r,i) => c.text(r[0], 500, r[1], { size:r[2], c:r[3], p:clamp(p*4-1.3-i*.8) })); }
  /* แยกจำนวนลงสองสาย */
  function split(c, n, a, b, p, ans){ c.text(String(n), 500, 170, { size:150, p:clamp(p*3) }); c.line(465,200,360,290,{ c:COL.O, p:clamp(p*3-.8) }); c.line(535,200,640,290,{ c:COL.O, p:clamp(p*3-.8) });
    c.ellipse(330,350,88,70,{ c:COL.Y, p:clamp(p*3-1) }); c.ellipse(670,350,88,70,{ c:COL.B, p:clamp(p*3-1) }); c.text(String(a), 330, 376, { size:80, c:COL.Y, p:clamp(p*3-1.3) }); c.text(String(b), 670, 376, { size:80, c:COL.B, p:clamp(p*3-1.3) });
    c.text(n+' = '+a+' + '+b, 500, 545, { size:92, p:ans }); }
  const pat = V => (c,P,s) => { const v = V[s], d = v[1]-v[0], p = P(s);
        c.line(60,400,940,400,{ w:7, p:clamp(p*4) });
        v.forEach((n,i) => { const x = 140+i*240; c.line(x,382,x,418,{ w:7, p:clamp(p*4-.6) }); c.text(String(n), x, 510, { size:84, c:i?COL.W:COL.Y, p:clamp(p*5-i*1.1) });
          if(i){ c.hop(x-228,x-12,372,130,{ c:COL.O, w:7, p:clamp(p*5-i*1.1+.3) }); c.text((d>0?'+ ':'− ')+Math.abs(d), x-120, 205, { size:54, c:COL.O, p:clamp(p*5-i*1.1) }); } });
        c.text((d>0?'เพิ่มขึ้น':'ลดลง')+'ทีละ '+Math.abs(d), 500, 112, { size:58, c:COL.Y, p:clamp(p*5-4) }); };
  const G0 = 57, GX = 15, GY = 15, cell = n => [GX+((n-1)%10)*G0, GY+Math.floor((n-1)/10)*G0];
  function chartDraw(c, P, s){
    const hot = s===1||s===3 ? [32,33,34,35,36,37] : s===2 ? [15,25,35,45,55] : [], v = s===3 ? hot.slice().reverse() : hot, p = P(s);
    for(let i=0;i<=10;i++){ c.line(GX,GY+i*G0,GX+10*G0,GY+i*G0,{ w:2, a:.55, j:.6 }); c.line(GX+i*G0,GY,GX+i*G0,GY+10*G0,{ w:2, a:.55, j:.6 }); }
    const full = s===0 ? Math.round(p*100) : 100;
    for(let n=1;n<=full;n++){ const [x,y] = cell(n), k = v.indexOf(n); c.text(String(n), x+G0/2, y+G0/2+10, { size:n===100?25:28, c:k>=0 && p*7>k ? COL.Y : COL.W }); }
    if(s===0){ [['แถวละ 10',180],['มี 10 แถว',270],['ครบ 100',360]].forEach((r,i) => c.text(r[0], 800, r[1], { size:58, c:i===2?COL.Y:COL.W, p:clamp(p*5-2.5-i*.7) })); return; }
    const a = cell(v[0]), b = cell(v[v.length-1]), x = Math.min(a[0],b[0]), y = Math.min(a[1],b[1]); c.rect(x+2,y+2,Math.abs(a[0]-b[0])+G0-4,Math.abs(a[1]-b[1])+G0-4,{ c:COL.O, w:5 });
    const T = { 1:['ซ้ายไปขวา','เพิ่มขึ้นทีละ 1'], 2:['บนลงล่าง','เพิ่มขึ้นทีละ 10'], 3:['ขวาไปซ้าย','ลดลงทีละ 1'] }[s];
    c.text(T[0], 795, 150, { size:58, p:clamp(p*3) }); if(s===2) c.arrow(795,190,795,330,{ c:COL.O, w:9, p:clamp(p*3-.6) }); else c.arrow(s===1?690:900,250,s===1?900:690,250,{ c:COL.O, w:9, p:clamp(p*3-.6) });
    c.text(T[1], 795, 420, { size:s===2?50:54, c:COL.Y, p:clamp(p*3-1.2) }); c.text(v.slice(0,5).join(' '), 795, 520, { size:46, p:clamp(p*3-1.8) });
  }

  const topics = [
    { no:'10.1', name:'นับทีละ 10', sum:'10 แท่งเป็น 1 สิบ นับทีละมัดได้ สิบ ยี่สิบ สามสิบ ไปจนครบ 10 สิบ คือ หนึ่งร้อย', steps:[
        { say:'นี่คือไม้ 10 แท่ง นับทีละแท่งจะช้า' }, { say:'มัดรวมกันเป็น 1 มัด หนึ่งมัดคือ 1 สิบ' }, { say:'1 สิบ คือ สิบ · 2 สิบ คือ ยี่สิบ · 3 สิบ คือ สามสิบ', ms:1600 }, { say:'นับทีละ 10 ไปเรื่อย ๆ ครบ 10 สิบ คือ หนึ่งร้อย', ms:2000 } ],
      draw(c,P,s){
        if(s<2){ for(let i=0;i<10;i++){ const u = P(1), x0 = 140+i*80; c.stick(x0+(500+(i-4.5)*20-x0)*u, 270, { h:150, w:12, p:clamp(P(0)*3-i*.2), c:u>0?COL.Y:COL.W }); }
          c.path([[388,270],[500,276],[612,270]],{ c:COL.R, w:15, p:clamp(P(1)*3-2) }); c.text(s?'1 มัด = 1 สิบ':'10 แท่ง', 500, 480, { size:72, c:COL.Y, p:P(s) }); }
        else if(s===2){ const p = P(2); for(let r=0;r<3;r++){ const q = clamp(p*4-r), y = 105+r*190; for(let i=0;i<=r;i++) c.bundle(110+i*150, y, { gap:11, h:120, p:q }); c.text((r+1)+' สิบ', 640, y+22, { size:64, p:clamp(q*2-1) }); c.text(['สิบ','ยี่สิบ','สามสิบ'][r], 860, y+22, { size:64, c:COL.Y, p:clamp(q*2-1) }); } }
        else { const p = P(3); for(let i=0;i<10;i++){ const x = 120+(i%5)*190, y = 105+Math.floor(i/5)*200; c.bundle(x,y,{ gap:12, h:100, p:clamp(p*11-i) }); c.text(String((i+1)*10), x, y+105, { size:44, c:i===9?COL.Y:COL.W, p:clamp(p*11-i-.5) }); }
          c.text('10 สิบ = 100', 500, 535, { size:72, c:COL.Y, p:clamp(p*11-10) }); }
      } },
    Object.assign({ no:'10.2', name:'จำนวนนับ 21 ถึง 30', sum:'21 ถึง 29 คือ 2 สิบ กับไม้เดี่ยว 1 ถึง 9 แท่ง เลข 1 ท้ายจำนวนอ่านว่า เอ็ด นับต่อจาก 29 คือ 30' }, readTopic(21,[29],true)),
    Object.assign({ no:'10.3', name:'จำนวนนับ 31 ถึง 50', sum:'นับสิบก่อน แล้วนับไม้เดี่ยวต่อ ถัดจาก 39 คือ 40 และถัดจาก 49 คือ 50' }, readTopic(34,[39,49])),
    Object.assign({ no:'10.4', name:'จำนวนนับ 51 ถึง 100', sum:'จำนวนถึง 99 เขียนด้วยตัวเลขสองตัว ถัดจาก 99 คือ 100 อ่านว่า หนึ่งร้อย เขียนด้วยตัวเลขสามตัว' }, readTopic(74,[59,99])),
    { no:'10.5', name:'หลักและค่าของเลขโดด', sum:'ตัวซ้ายอยู่หลักสิบ ตัวขวาอยู่หลักหน่วย เลขโดดในหลักสิบมีค่าเป็นสิบ เลข 0 มีค่า 0 ส่วน 100 มี 1 ในหลักร้อย', steps:[
        { say:'มีไม้ 4 มัด กับอีก 3 แท่ง คือ 43' }, { say:'4 อยู่ในหลักสิบ คือ 4 สิบ มีค่า 40' }, { say:'3 อยู่ในหลักหน่วย มีค่า 3' }, { say:'50 มี 5 มัด ไม่มีไม้เดี่ยว เลข 0 ในหลักหน่วยมีค่า 0', ms:1500 }, { say:'10 สิบ รวมเป็น 1 ร้อย 100 จึงมี 1 ในหลักร้อย อีกสองหลักเป็น 0', ms:1500 } ],
      draw(c,P,s){
        if(s===3){ pile(c,50,P(3)); placeTable(c,190,['หลักสิบ','หลักหน่วย'],[5,0],P(3),[COL.Y,COL.B]); c.text('5 ในหลักสิบ มีค่า 50', 500, 465, { size:52, c:COL.Y, p:clamp(P(3)*3-1.6) }); c.text('0 ในหลักหน่วย มีค่า 0', 500, 545, { size:52, c:COL.B, p:clamp(P(3)*3-2) }); return; }
        if(s===4){ placeTable(c,60,['หลักร้อย','หลักสิบ','หลักหน่วย'],[1,0,0],P(4),[COL.Y,COL.W,COL.W]); c.text('10 สิบ = 1 ร้อย', 500, 375, { size:66, p:clamp(P(4)*3-1.4) }); c.text('1 ในหลักร้อย มีค่า 100', 500, 500, { size:66, c:COL.Y, p:clamp(P(4)*3-2) }); return; }
        for(let i=0;i<4;i++) c.bundle(170+i*150, 95, { gap:11, h:110, p:clamp(P(0)*3-i*.4) }); for(let i=0;i<3;i++) c.stick(760+i*55, 95, { h:110, w:10, p:clamp(P(0)*3-1.6-i*.2), c:COL.B });
        c.text('4', 430, 400, { size:180, c:P(1)>0?COL.Y:COL.W, p:clamp(P(0)*2-1) }); c.text('3', 570, 400, { size:180, c:P(2)>0?COL.B:COL.W, p:clamp(P(0)*2-1) });
        c.text('หลักสิบ', 175, 320, { size:52, c:COL.Y, p:P(1) }); c.text('มีค่า 40', 175, 400, { size:52, c:COL.Y, p:clamp(P(1)*2-1) }); c.arrow(285,342,362,342,{ c:COL.Y, p:P(1) });
        c.text('หลักหน่วย', 830, 320, { size:52, c:COL.B, p:P(2) }); c.text('มีค่า 3', 830, 400, { size:52, c:COL.B, p:clamp(P(2)*2-1) }); c.arrow(700,342,645,342,{ c:COL.B, p:P(2) }); } },
    { no:'10.6', name:'รูปกระจาย', sum:'รูปกระจายคือการเขียนจำนวนเป็นการบวกค่าของเลขโดดทุกหลัก ค่าของหลักสิบมาก่อน แล้วบวกค่าของหลักหน่วย', steps:[
        { say:'57 แยกได้เป็น 5 สิบ คือ 50 และ 7 หน่วย คือ 7', ms:1300 }, { say:'เขียนในรูปกระจายได้ว่า 57 = 50 + 7' }, { say:'80 หลักหน่วยเป็น 0 จึงเขียน 80 = 80 + 0', ms:1500 }, { say:'100 มีสามหลัก จึงบวกกันสามค่า 100 = 100 + 0 + 0', ms:1500 } ],
      draw(c,P,s){ if(s<2) split(c,57,50,7,P(0),P(1)); else if(s===2) split(c,80,80,0,P(2),clamp(P(2)*3-2)); else { placeTable(c,50,['หลักร้อย','หลักสิบ','หลักหน่วย'],[1,0,0],P(3),[COL.Y,COL.B,COL.O]); [['มีค่า 100',COL.Y],['มีค่า 0',COL.B],['มีค่า 0',COL.O]].forEach((r,i) => c.text(r[0], 280+i*220, 310, { size:44, c:r[1], p:clamp(P(3)*3-1.2-i*.2) })); c.text('100 = 100 + 0 + 0', 500, 490, { size:88, p:clamp(P(3)*3-2) }); } } },
    { no:'10.7', name:'เปรียบเทียบจำนวน', sum:'จำนวนที่มีหลักมากกว่าจะมากกว่า ถ้าหลักเท่ากันให้ดูหลักสิบก่อน หลักสิบเท่ากันค่อยดูหลักหน่วย ปากกว้างหันไปหาจำนวนที่มากกว่า', steps:[
        { say:'47 กับ 52 จำนวนไหนมากกว่า ดูที่หลักสิบก่อน' }, { say:'4 สิบ น้อยกว่า 5 สิบ จึงเขียนว่า 47 < 52 ปากกว้างหันไปหาจำนวนที่มากกว่า' }, { say:'ถ้าหลักสิบเท่ากัน เช่น 36 กับ 34 ให้ดูหลักหน่วย' }, { say:'6 มากกว่า 4 จึงเขียนว่า 36 > 34' }, { say:'100 กับ 88 จำนวนที่มีสามหลัก มากกว่าจำนวนที่มีสองหลัก', ms:1500 } ],
      draw(c,P,s){ if(s===4){ hundredVs(c,P(4)); return; } const A = s<2 ? [4,7,5,2] : [3,6,3,4], f = P(s<2?0:2), k = P(s<2?1:3);
        for(let i=0;i<2;i++){ const x0 = i?560:20, t = A[i*2], o = A[i*2+1], hotT = s<2; for(let j=0;j<t;j++) c.bundle(x0+48+(j%4)*100, 65+Math.floor(j/4)*100, { gap:7.8, h:78, p:clamp(f*3-j*.3) });
          for(let j=0;j<o;j++) c.stick(x0+15+j*30, 262, { h:62, p:clamp(f*3-1.4-j*.1), c:COL.B });
          const x = i?770:230; c.text(String(t), x-48, 480, { size:150, p:f, c:hotT?COL.O:COL.W }); c.text(String(o), x+48, 480, { size:150, p:f, c:hotT?COL.W:COL.O }); }
        const L = s<2 ? [[550,380],[455,430],[550,480]] : [[455,380],[550,430],[455,480]]; c.path(L,{ c:COL.Y, w:15, p:k }); 
        c.text(s<2?'4 สิบ น้อยกว่า 5 สิบ':'6 มากกว่า 4', 500, 572, { size:46, c:COL.Y, p:clamp(k*2-1) }); } },
    { no:'10.8', name:'เรียงลำดับจำนวน', sum:'หาจำนวนที่น้อยที่สุดและมากที่สุดก่อน แล้วเปรียบเทียบจำนวนที่เหลือทีละคู่', steps:[
        { say:'เรียง 46 28 71 43 จากน้อยไปมาก เริ่มจากดูหลักสิบ' }, { say:'2 สิบ น้อยที่สุดคือ 28 และ 7 สิบ มากที่สุดคือ 71', ms:1300 }, { say:'เหลือ 46 กับ 43 หลักสิบเท่ากัน ดูหลักหน่วย 3 น้อยกว่า 6 จึงให้ 43 มาก่อน 46', ms:1300 }, { say:'ถ้าเรียงจากมากไปน้อย ให้เริ่มที่จำนวนที่มากที่สุด', ms:1300 } ],
      draw(c,P,s){ const v = [46,28,71,43], X = i => 155+i*230;
        v.forEach((n,i) => { const p = clamp(P(0)*3-i*.4), tcol = P(0)>.8 && s<2 ? COL.O : COL.W, left = s===2 && (n===46||n===43); c.text(String(Math.floor(n/10)), X(i)-34, 150, { size:120, c:tcol, p }); c.text(String(n%10), X(i)+34, 150, { size:120, c:left?COL.O:COL.W, p }); });
        const slot = (a,p) => a.forEach((n,i) => { c.rect(X(i)-88,290,176,130,{ w:5, p:clamp(P(1)*3) }); if(n) c.text(String(n), X(i), 392, { size:100, c:COL.Y, p }); });
        if(s===1) slot([28,0,0,71],clamp(P(1)*2-1)); if(s===2){ slot([28,0,0,71],1); slot([0,43,46,0],clamp(P(2)*2-1)); } if(s===3) slot([71,46,43,28],P(3));
        if(s) c.text(s===3?'มากไปน้อย':'น้อยไปมาก', 500, 530, { size:60, c:COL.B, p:s===3?P(3):clamp(P(1)*2) }); } },
    { no:'10.9', name:'แบบรูปทีละ 1', sum:'เพิ่มขึ้นทีละ 1 คือนับต่อไปข้างหน้า ลดลงทีละ 1 คือนับถอยหลัง', steps:[
        { say:'57 58 59 60 เพิ่มขึ้นทีละ 1 พอถึง 59 จำนวนต่อไปคือ 60', ms:1500 }, { say:'42 41 40 39 ลดลงทีละ 1 ก่อนถึง 40 คือ 39', ms:1500 } ], draw:pat([[57,58,59,60],[42,41,40,39]]) },
    { no:'10.10', name:'แบบรูปทีละ 10', sum:'เพิ่มหรือลดทีละ 10 หลักสิบเปลี่ยนทีละ 1 ส่วนหลักหน่วยเหมือนเดิม', steps:[
        { say:'23 33 43 53 เพิ่มขึ้นทีละ 10 หลักสิบเพิ่ม แต่หลักหน่วยยังเป็น 3', ms:1500 }, { say:'90 80 70 60 ลดลงทีละ 10', ms:1500 }, { say:'86 76 66 56 ลดลงทีละ 10 หลักหน่วยยังเป็น 6', ms:1500 } ], draw:pat([[23,33,43,53],[90,80,70,60],[86,76,66,56]]) },
    { no:'10.11', name:'แบบรูปบนตารางร้อย', sum:'ไปทางขวาเพิ่มทีละ 1 ไปทางซ้ายลดทีละ 1 ลงล่างเพิ่มทีละ 10 ขึ้นบนลดทีละ 10', steps:[
        { say:'ตารางร้อยมี 1 ถึง 100 แถวละ 10 จำนวน', ms:1800 }, { say:'ดูแถวเดียวกัน จากซ้ายไปขวา เพิ่มขึ้นทีละ 1', ms:1500 }, { say:'ดูแนวตั้งเดียวกัน จากบนลงล่าง เพิ่มขึ้นทีละ 10', ms:1500 }, { say:'ถ้าอ่านย้อนทาง จำนวนจะลดลง ขวาไปซ้ายลดทีละ 1 ล่างขึ้นบนลดทีละ 10', ms:1500 } ], draw:chartDraw },
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch10', page:'math-ch10', subject:'คณิตศาสตร์', name:'บทที่ 10 จำนวนนับ 21 ถึง 100',
    sims:[{ name:'มัดสิบ', mount:bundleSim },{ name:'ตารางร้อย', mount:gridSim }], topics, gen:CH10,
    home:'หยิบหลอดหรือไม้ไอศกรีมมาหนึ่งกำ เดาก่อนว่ามีกี่อัน แล้วใช้หนังยางมัดทีละ 10 นับมัดก่อน แล้วนับอันที่เหลือต่อ',
  }));
})();
