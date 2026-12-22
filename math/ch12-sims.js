/* บทที่ 12: ซิมชอล์ก 3 อัน (รวมไม้มัดสิบ · บวกบนตารางร้อย · ตั้งบวก) และภาพอธิบายทีละขั้น 5 เรื่องตามลำดับหนังสือเรียน */
(function(){
  const { COL, clamp } = CHALK, R = (a,b) => a+Math.floor(Math.random()*(b-a+1)), T = n => Math.floor(n/10), O = n => n%10;
  const until = (make, ok) => { let v; do v = make(); while(!ok(v)); return v; };

  /* ================= ซิม 1: รวมไม้ มัดสิบ ================= */
  function joinSim(box, L){
    const g = L.stage(box, 'ไม้สองกอง แตะไม้เดี่ยวใส่กล่องให้ครบ 10 แท่งแล้วมัด', true), b = CHALK.board(g.cv);
    let a, n, tens, loose, inbox, state, timer = 0, round = 0;
    const slot = i => [118+i*62, 505];
    const draw = () => b.draw(c => {
      c.line(560,20,560,400,{ c:COL.W, w:3, a:.6 }); c.text('หลักสิบ', 285, 48, { size:36, c:COL.Y }); c.text('หลักหน่วย', 775, 48, { size:36, c:COL.B });
      for(let i=0;i<tens;i++) c.bundle(90+(i%4)*125, 125+Math.floor(i/4)*110, { gap:9.4, h:86, c:state!=='sum' && i>=T(a)+T(n) ? COL.O : COL.Y });
      loose.forEach(s => c.stick(s.x, s.y, { h:78, w:11, c:s.c }));
      if(state==='pick'){ c.rect(82,455,632,102,{ c:COL.W, w:4 }); c.text(inbox+' / 10', 830, 525, { size:58, c:COL.O }); for(let i=0;i<inbox;i++){ const [x,y] = slot(i); c.stick(x,y,{ h:78, w:11, c:COL.O }); } }
      else c.text(a+' + '+n+' = '+(state==='sum' ? a+n : '?'), 500, 530, { size:84, c:state==='sum'?COL.Y:COL.W });
    });
    function lay(){ const k = loose.length; loose.forEach((s,i) => { s.x = 615+(i%8)*48; s.y = 125+Math.floor(i/8)*110; }); }
    function start(){
      clearTimeout(timer); const carry = round++%3!==2;                      /* ทุกข้อที่สามไม่ต้องมัด ให้คิดเองว่าครบสิบไหม */
      [a,n] = until(() => [R(12,48), R(3,39)], ([x,y]) => O(x)>0 && O(y)>0 && (carry ? O(x)+O(y)>=11 : O(x)+O(y)<10));
      tens = T(a)+T(n); inbox = 0; state = 'pick'; loose = [...Array(O(a)+O(n))].map((_,i) => ({ c:i<O(a)?COL.B:COL.W })); lay();
      g.tell(a+' + '+n+' ไม้เดี่ยวรวมกันครบ 10 แท่งไหม', 'แตะไม้เดี่ยวทีละแท่งใส่กล่อง ถ้าไม่ครบ กดปุ่ม ไม่ครบสิบ', 'ครบ 10 แท่งไหม');
      g.acts.replaceChildren(L.button('ไม่ครบสิบ มัดไม่ได้','',nope), L.button('โจทย์ใหม่','',start)); draw();
    }
    function nope(){
      if(state!=='pick') return;
      if(loose.length+inbox>=10){ g.tell('ไม้เดี่ยวมี '+(loose.length+inbox)+' แท่ง ครบสิบแล้ว ลองใส่กล่องให้ครบ 10'); return; }
      while(inbox>0){ loose.push({ c:COL.B }); inbox--; } lay(); ask();
    }
    function put(){
      inbox++; draw(); if(inbox<10){ g.tell('ใส่แล้ว '+inbox+' แท่ง ขาดอีก '+(10-inbox)+' แท่งจะครบสิบ'); return; }
      state = 'tie'; draw(); g.tell('ครบ 10 แท่ง มัดเป็น 1 สิบ แล้วย้ายไปหลักสิบ'); tens++; inbox = 0; g.acts.replaceChildren();
      timer = setTimeout(() => { lay(); ask(); }, 900);
    }
    function ask(){
      state = 'ask'; draw(); const s = a+n, u = O(s); g.tell(a+' + '+n+' เท่ากับเท่าไร', 'มี '+tens+' มัด กับ '+u+' แท่ง กดปุ่มตัวเลขที่เป็นคำตอบ', 'เท่าไร');
      g.acts.replaceChildren(...L.shuffle([s, s-10, s+10]).map(v => { const e = L.button(v,'num',() => {
        if(state!=='ask') return;
        if(v===s){ state = 'sum'; e.classList.add('right'); draw(); g.tell('ถูกแล้ว '+tens+' สิบ กับ '+u+' หน่วย คือ '+s); L.done('join','รวมไม้มัดสิบ'); g.acts.append(L.button('โจทย์ใหม่','main',start)); }
        else { e.classList.add('wrong'); g.tell('ลองนับมัดอีกครั้ง มัดหนึ่งคือ 10 แท่ง'); } }); return e; }));
    }
    g.cv.onpointerdown = e => { if(state!=='pick') return; const [x,y] = b.pos(e);
      const s = loose.map(q => [Math.abs(q.x-x)+Math.max(0,Math.abs(q.y-y)-45)*2, q]).sort((p,q) => p[0]-q[0])[0];
      if(s && s[0]<34){ loose.splice(loose.indexOf(s[1]),1); put(); }
      else if(inbox && y>445 && x<730){ inbox--; loose.push({ c:COL.B }); lay(); g.tell('เอาออกหนึ่งแท่ง ในกล่องมี '+inbox+' แท่ง'); draw(); } };
    start(); window.__sim = { get s(){ return { a, n, tens, inbox, state, loose }; } };
    return () => { clearTimeout(timer); b.stop(); };
  }

  /* ================= ตารางร้อย (ใช้ทั้งซิมและภาพสอน) ================= */
  const S = 57, xy = n => [15+((n-1)%10)*S, 15+T(n-1)*S], mid = n => xy(n).map(v => v+S/2);
  function grid(c, color){ for(let i=0;i<=10;i++){ c.line(15,15+i*S,15+10*S,15+i*S,{ w:2, a:.55, j:.6 }); c.line(15+i*S,15,15+i*S,15+10*S,{ w:2, a:.55, j:.6 }); }
    for(let n=1;n<=100;n++){ const [x,y] = mid(n); c.text(String(n), x, y+10, { size:n===100?25:28, c:color(n) }); } }

  /* ================= ซิม 2: บวกบนตารางร้อย ================= */
  function walkSim(box, L){
    const g = L.stage(box, 'ตารางจำนวน 1 ถึง 100 ใช้นับต่อเพื่อหาผลบวก'), wide = innerWidth>=600, b = CHALK.board(g.cv, wide?1000:600, 600); let a, n, at, t, o, won, trail;
    const draw = () => b.draw(c => { grid(c, k => k===at?COL.Y:trail.includes(k)?COL.B:COL.W); const [x,y] = mid(at); c.ellipse(x,y,26,26,{ c:COL.Y, w:6, j:.8 });
      if(wide){ c.text(a+' + '+n, 795, 110, { size:84 }); [['+ 10',t,T(n)],['+ 1',o,O(n)]].forEach((r,i) => { c.text(r[0], 735, 240+i*95, { size:46, c:COL.O, align:'right' }); c.text(r[1]+' / '+r[2]+' ครั้ง', 765, 240+i*95, { size:42, align:'left', c:r[1]===r[2]?COL.Y:COL.W }); });
        c.text(won?'= '+at:'ถึง '+at, 795, 480, { size:92, c:won?COL.Y:COL.W }); } });
    function start(){ [a,n] = until(() => [R(12,69), R(11,49)], ([x,y]) => x+y<=100 && T(y)+O(y)<=9 && O(y)>0); at = a; t = o = 0; won = false; trail = [a]; again.className = ''; g.tell(a+' + '+n+' เท่ากับเท่าไร', 'เริ่มที่ '+a+' กดปุ่ม + 10 และ + 1 จนบวกครบ '+n, 'เท่าไร'); draw(); }
    function go(d){
      if(won) return; const k = d===10 ? T(n)-t : O(n)-o;
      if(k<=0){ g.tell(d===10 ? 'บวกสิบครบแล้ว '+n+' มี '+T(n)+' สิบ' : 'บวกหนึ่งครบแล้ว '+n+' มี '+O(n)+' หน่วย'); return; }
      const was = at; at += d; trail.push(at); if(d===10) t++; else o++;
      if(t===T(n) && o===O(n)){ won = true; g.tell('ถึงแล้ว '+a+' + '+n+' = '+at); again.className = 'main'; L.done('walk','บวกบนตารางร้อย'); }
      else g.tell(was+' เพิ่ม '+d+' เป็น '+at+' · '+a+' + '+n+' ยังเหลือ + 10 อีก '+(T(n)-t)+' ครั้ง และ + 1 อีก '+(O(n)-o)+' ครั้ง'); draw();
    }
    const big = (d,s) => { const e = L.button('+ '+d,'num',() => go(d)); e.dataset.d = d; e.setAttribute('aria-label','บวก '+d+' '+s); return e; }, again = L.button('โจทย์ใหม่','',start);
    g.acts.append(big(10,'ลงหนึ่งแถว'), big(1,'ไปขวาหนึ่งช่อง'), again); start(); window.__sim = { get s(){ return { a, n, at, t, o, won }; } }; return b.stop;
  }

  /* ================= วาดตั้งบวก + กระดานไม้ ใช้ทั้งซิมและภาพสอน ================= */
  /* o: ones carry tens = ความคืบหน้า 0..1 ของแต่ละช่อง · hot = 'ones' | 'tens' · mark = ช่องที่รอเติม */
  function column(c, a, b, X, o){
    const s = a+b, u = O(a)+O(b), xs = [X, X+130], p = o.p==null?1:o.p, z = 100;
    const tint = (k,d) => o.hot===k ? COL.O : d||COL.W;
    c.text('หลักสิบ', xs[0]-8, 62, { size:33, c:tint('tens'), p }); c.text('หลักหน่วย', xs[1]+22, 62, { size:33, c:tint('ones'), p });
    [a,b].forEach((n,i) => { if(n>9) c.text(String(T(n)), xs[0], 215+i*115, { size:z, c:tint('tens'), p }); c.text(String(O(n)), xs[1], 215+i*115, { size:z, c:tint('ones'), p }); });
    c.text('+', X+225, 262, { size:70, p }); c.line(X-70,365,X+195,365,{ w:5, p });
    if(o.carry) c.text('1', xs[0], 118, { size:50, c:COL.R, p:o.carry });
    if(o.ones) c.text(String(u%10), xs[1], 475, { size:z, c:COL.Y, p:o.ones });
    if(o.tens){ c.text(String(O(T(s))), xs[0], 475, { size:z, c:COL.Y, p:o.tens }); if(s>=100) c.text('1', xs[0]-90, 475, { size:z, c:COL.Y, p:o.tens }); }
    if(o.mark) { const [x,y,w,h] = { ones:[xs[1]-48,387,96,108], carry:[xs[0]-34,74,68,56], tens:[xs[0]-48,387,96,108] }[o.mark]; c.rect(x,y,w,h,{ c:COL.O, w:5 }); }
    c.line(X-70,510,X+195,510,{ w:4, p }); c.line(X-70,524,X+195,524,{ w:4, p });
  }

  /* ================= ซิม 3: ตั้งบวก ================= */
  function columnSim(box, L){
    const g = L.stage(box, 'ตั้งบวก เติมทีละช่องจากหลักหน่วย'), b = CHALK.board(g.cv); let a, n, step, need, bad = 0;
    const draw = () => b.draw(c => { const at = step<need.length ? need[step] : null, done = k => need.includes(k) && need.indexOf(k)<step ? 1 : 0;
      column(c, a, n, 200, { ones:done('ones'), carry:done('carry'), tens:done('tens'), mark:at, hot:at==='carry'?'':at });
      const u = O(a)+O(n); c.text(a+' + '+n, 760, 110, { size:72 });
      const row = (list,y) => list.forEach(([txt,col],i) => c.text(txt, 760, y+i*62, { size:44, c:col }));
      if(at==='ones') row([['หลักหน่วย',COL.B],[O(a)+' + '+O(n)+' = ?',COL.W]], 230); else if(at==='carry') row([[O(a)+' + '+O(n)+' = '+u,COL.W],['1 สิบ กับ '+u%10+' หน่วย',COL.Y],['ทด 1 สิบไปไหน',COL.O]], 230);
      else if(at==='tens') row([['หลักสิบ',COL.Y],[[need.includes('carry')?1:0,T(a),T(n)].filter(Boolean).join(' + ')+' = ?',COL.W]], 230); else c.text('= '+(a+n), 760, 330, { size:110, c:COL.Y }); });
    const say = () => { const at = need[step], u = O(a)+O(n);
      at==='ones' ? g.tell('หลักหน่วย '+O(a)+' + '+O(n)+' ต้องเขียนเลขใด', 'กดปุ่มตัวเลขที่ต้องเขียนในหลักหน่วย', 'หลักหน่วย') : at==='carry' ? g.tell('ต้องทดเท่าไรไปหลักสิบ', u+' คือ 1 สิบ กับ '+u%10+' หน่วย กดปุ่มตัวเลขที่ต้องทด', 'ทดเท่าไร') : at==='tens' ? g.tell('หลักสิบ รวมแล้วต้องเขียนเลขใด', (need.includes('carry')?'อย่าลืมรวมตัวทด 1 แล้ว':'บวกหลักสิบ แล้ว')+'กดปุ่มตัวเลขที่ได้', 'หลักสิบ') : g.tell('เสร็จแล้ว '+a+' + '+n+' = '+(a+n)); };
    function start(){ [a,n] = until(() => [R(12,79), R(3,79)], ([x,y]) => x+y<100 && O(y)>0 && O(x)>0 && (Math.random()<.35 || O(x)+O(y)>=10)); need = O(a)+O(n)>9 ? ['ones','carry','tens'] : ['ones','tens']; step = bad = 0; pad.style.display = ''; again.className = ''; say(); draw(); }
    function tap(d,e){
      const at = need[step], u = O(a)+O(n), want = at==='ones' ? u%10 : at==='carry' ? 1 : T(a+n); if(!at) return;
      if(d!==want){ bad++; e.classList.add('wrong'); setTimeout(() => e.classList.remove('wrong'), 600);
        g.tell(at==='ones' ? (d===1 && u>9 ? 'ได้ '+u+' แต่ช่องหลักหน่วยเขียนได้ตัวเดียว ให้เขียนส่วนที่เป็นหน่วย' : 'ลองบวก '+O(a)+' + '+O(n)+' อีกครั้ง') : at==='carry' ? u+' มีกี่สิบ ให้ทดเท่านั้น' : need.includes('carry') && d===want-1 ? 'ลืมตัวทด 1 หรือเปล่า' : 'ลองบวกหลักสิบอีกครั้ง'); return; }
      step++; if(step===need.length){ L.done('column','ตั้งบวก'); pad.style.display = 'none'; again.className = 'main'; } say(); draw();
    }
    const pad = document.createElement('div'); pad.className = 'digs'; for(let d=0;d<10;d++){ const e = L.button(String(d),'',() => tap(d,e)); pad.append(e); }
    g.acts.before(pad); const again = L.button('โจทย์ใหม่','',start); g.acts.append(again); start(); window.__sim = { get s(){ return { a, n, step, need }; } }; return b.stop;
  }

  /* ================= เข้าใจ: draw(c, P, s) โดย P(k) = ความคืบหน้าของขั้นที่ k ================= */
  /* กองไม้ เริ่มที่ x ซ้าย y กลางแถวแรก แถวละ per มัด */
  function pile(c, t, o, x, y, p, col, per=5){ const w = Math.min(t,per)*78;
    for(let i=0;i<t;i++) c.bundle(x+38+(i%per)*78, y+Math.floor(i/per)*92, { gap:6.2, h:76, c:col||COL.Y, p:clamp(p*3-i*.2) });
    for(let i=0;i<o;i++) c.stick(x+w+18+(i%10)*24, y, { h:76, w:8, c:col||COL.B, p:clamp(p*3-1.3-i*.1) }); }
  /* แยกจำนวนลงสองวง n อยู่ที่ (x,130) */
  function split(c, n, l, r, x, p, cl=COL.Y, cr=COL.B){ c.line(x-22,150,x-72,205,{ c:COL.O, p:clamp(p*3) }); c.line(x+22,150,x+72,205,{ c:COL.O, p:clamp(p*3) });
    [[l,x-85,cl],[r,x+85,cr]].forEach(([v,q,k]) => { c.ellipse(q,255,60,50,{ c:k, p:clamp(p*3-.6) }); c.text(String(v), q, 275, { size:58, c:k, p:clamp(p*3-1.2) }); }); }
  /* นับต่อเป็นก้าว */
  function hops(c, v, d, p){ const n = v.length-1, x = i => 120+i*760/n; c.line(60,330,940,330,{ w:5, p:clamp(p*4) });
    v.forEach((k,i) => { const q = clamp(p*(n+1)-i); c.line(x(i),316,x(i),344,{ w:5, p:q }); c.text(String(k), x(i), 420, { size:66, c:i===n?COL.Y:i?COL.W:COL.B, p:q });
      if(i){ c.hop(x(i-1)+8, x(i)-8, 305, 95, { c:COL.O, w:6, p:q }); c.text('+ '+d, (x(i-1)+x(i))/2, 182, { size:42, c:COL.O, p:q }); } }); }
  const line = (c, t, y, p, col, size) => c.text(t, 500, y, { size:size||64, c:col||COL.W, p });
  /* ภาพสองวิธี: แยก แล้วสองบรรทัด */
  function way(c, a, b, l, r, second, l1, l2, P){
    if(second){ c.text(a+' +', 395, 130, { size:92, align:'right' }); c.text(String(b), 500, 130, { size:92 }); split(c, b, l, r, 500, P(0)); }
    else { c.text(String(a), 440, 130, { size:92 }); c.text('+ '+b, 530, 130, { size:92, align:'left' }); split(c, a, l, r, 440, P(0)); }
    line(c, l1, 410, P(1)); line(c, l2, 520, P(2), COL.Y, 72);
  }
  const part = (P,s,lo,hi) => clamp((P(s)-lo)/(hi-lo));
  const seq = (P,s) => k => part(P,s,k/3,(k+1)/3);        /* ขั้นเดียวแบ่งเป็นสามจังหวะ */

  /* กระดานไม้คู่กับตั้งบวก: แถว a แถว b แล้วกรอบไม้เดี่ยวที่ครบสิบ */
  function mat(c, a, b, p, k, q){ const cy = O(a)+O(b)>9 && k>0, tied = cy && k>1; let m = 0;      /* k = จังหวะ 0 ตั้ง 1 หน่วย 2 สิบ: ครบสิบเป็นสีส้ม แล้วกลายเป็นมัด */ c.line(265,30,265,505,{ w:3, a:.6, p }); c.text('สิบ', 140, 62, { size:33, c:COL.Y, p }); c.text('หน่วย', 380, 62, { size:33, c:COL.B, p });
    [a,b].forEach((n,k) => { const y = 135+k*190; for(let i=0;i<T(n);i++) c.bundle(50+(i%4)*58, y+Math.floor(i/4)*78, { gap:4.7, h:64, c:k?COL.W:COL.Y, p:clamp(p*2-i*.1) });
      for(let i=0;i<O(n);i++){ const hot = cy && m++<10; if(hot && tied) continue; c.stick(295+(i%5)*38, y+Math.floor(i/5)*78, { h:62, w:8, c:hot?COL.O:k?COL.W:COL.B, p:clamp(p*2-.6-i*.05) }); } });
    if(tied) c.bundle(50, 480, { gap:4.7, h:64, c:COL.O, p:q });
    if(cy) c.text(tied?'ทด 1 สิบ มาอยู่ตรงนี้':'หน่วยครบ 10 แล้ว มัดได้ 1 สิบ', 250, 570, { size:34, c:COL.O, p:q }); }
  function colTopic(ex, extra){       /* ex = [[a,b],...] ข้อละ 3 ขั้น: ตั้งให้ตรงหลัก → หน่วย → สิบ */
    const steps = []; ex.forEach(([a,b]) => { const u = O(a)+O(b), s = a+b, cy = u>9;
      steps.push({ say:a+' + '+b+' เขียนตั้งบวก ให้หลักหน่วยตรงกับหลักหน่วย หลักสิบตรงกับหลักสิบ', ms:1500 },
        { say:'บวกหลักหน่วยก่อน '+O(a)+' + '+O(b)+' = '+u+(cy?' คือ 1 สิบ กับ '+u%10+' หน่วย เขียน '+u%10+' แล้วทด 1 ไปหลักสิบ':' เขียน '+u+' ในหลักหน่วย'), ms:1500 },
        { say:(T(b)||cy ? 'บวกหลักสิบ '+(cy?'อย่าลืมตัวทด ':'')+[T(a),T(b),cy?1:0].filter(Boolean).join(' + ')+' = '+T(s) : 'หลักสิบมี '+T(a)+' ไม่มีอะไรมาบวก เขียน '+T(a))+(s===100?' สิบ คือ 100':' จึงได้ '+s), ms:1500 }); });
    return { steps:steps.concat(extra?extra.steps:[]), draw(c,P,s){ const e = Math.floor(s/3); if(e>=ex.length) return extra.draw(c, P(s)); const [a,b] = ex[e], k = s%3, base = e*3, u = O(a)+O(b);
      mat(c, a, b, clamp(P(base)*1.4), k, k?P(base+k):0);
      column(c, a, b, 640, { p:clamp(P(base)*2-.6), ones:k>0?clamp(P(base+1)*2-.4):0, carry:k>0&&u>9?clamp(P(base+1)*2-1):0, tens:k>1?clamp(P(base+2)*2-.5):0, hot:k===1?'ones':k===2?'tens':'' }); } };
  }

  const topics = [
    { no:'12.1', name:'บวกสองหลักกับหนึ่งหลัก ไม่มีการทด', sum:'นับต่อทีละ 1 ก็ได้ หรือบวกหลักหน่วยกับหลักหน่วยก่อน แล้วรวมกับหลักสิบ สลับที่กันบวก ผลบวกยังเท่าเดิม', steps:[
        { say:'42 + 3 นับต่อจาก 42 ทีละ 1 ไป 3 ครั้ง ได้ 43 44 45', ms:2200 }, { say:'60 + 4 มี 6 มัด กับอีก 4 แท่ง รวมเป็น 64', ms:1500 }, { say:'53 + 6 แยก 53 เป็น 50 กับ 3', ms:1300 }, { say:'บวกหลักหน่วยก่อน 3 + 6 = 9 แล้วรวมกับหลักสิบ 50 + 9 = 59', ms:1800 }, { say:'สลับที่กันบวก 6 + 53 ก็ได้ 59 เท่ากัน', ms:1500 } ],
      draw(c,P,s){ if(s===0) hops(c, [42,43,44,45], 1, P(0)), line(c, '42 + 3 = 45', 545, clamp(P(0)*4-3), COL.Y, 76);
        else if(s===1){ pile(c, 6, 4, 230, 110, P(1)); line(c, '60 + 4 = 64', 460, clamp(P(1)*2-1), COL.Y, 110); }
        else if(s<4) way(c, 53, 6, 50, 3, false, '3 + 6 = 9', '50 + 9 = 59', k => k===0?P(2):s===3?part(P,3,(k-1)/2,k/2):0);
        else { line(c, '53 + 6 = 59', 230, clamp(P(4)*2), COL.W, 110); line(c, '6 + 53 = 59', 400, clamp(P(4)*2-1), COL.Y, 110); } } },
    { no:'12.2', name:'บวกสองหลักกับสองหลัก ไม่มีการทด', sum:'นับต่อทีละ 10 ก่อน แล้วนับต่อทีละ 1 หรือแยกบวกทีละหลัก สิบบวกสิบ หน่วยบวกหน่วย แล้วรวมกัน', steps:[
        { say:'36 + 20 นับต่อจาก 36 ทีละ 10 ไป 2 ครั้ง ได้ 46 56', ms:1900 }, { say:'30 + 24 บนตารางร้อย ลงล่าง 2 แถวถึง 50 แล้วไปทางขวา 4 ช่องถึง 54', ms:2600 }, { say:'42 + 35 รวมมัดกับมัด ได้ 7 มัด รวมไม้เดี่ยวกับไม้เดี่ยว ได้ 7 แท่ง', ms:1700 }, { say:'แยกบวกทีละหลัก 2 + 5 = 7 และ 40 + 30 = 70 รวมกันได้ 77', ms:2200 }, { say:'70 + 30 คือ 7 สิบ กับ 3 สิบ รวม 10 สิบ เท่ากับ 100', ms:1700 } ],
      draw(c,P,s){ const p = P(s);
        if(s===0){ hops(c, [36,46,56], 10, p); line(c, '36 + 20 = 56', 545, clamp(p*4-3), COL.Y, 76); }
        else if(s===1){ const v = [30,40,50,51,52,53,54], k = Math.floor(p*7.99); grid(c, n => { const i = v.indexOf(n); return i>=0 && i<k ? (n===54||n===30?COL.Y:n>50?COL.B:COL.O) : COL.W; });
          const [x,y] = xy(30), [u,w] = xy(51); c.rect(x+3,y+3,S-6,3*S-6,{ c:COL.O, w:5, p:clamp(p*2) }); c.rect(u+3,w+3,4*S-6,S-6,{ c:COL.B, w:5, p:clamp(p*3-1.6) });
          [['30 + 24',110,72,COL.W],['+ 10 สองครั้ง',235,46,COL.O],['+ 1 สี่ครั้ง',325,46,COL.B],['= 54',470,110,COL.Y]].forEach((r,i) => c.text(r[0], 795, r[1], { size:r[2], c:r[3], p:clamp(p*4-i*.9) })); }
        else if(s===2){ pile(c, 4, 2, 60, 100, clamp(p*2), COL.Y); pile(c, 3, 5, 560, 100, clamp(p*2), COL.B); c.text('+', 505, 120, { size:80 }); c.text('42', 240, 220, { size:62, c:COL.Y }); c.text('35', 720, 220, { size:62, c:COL.B });
          const q = clamp(p*2-1); for(let i=0;i<7;i++) c.bundle(110+i*82, 355, { gap:6.4, h:88, c:i<4?COL.Y:COL.B, p:clamp(q*3-i*.2) }); for(let i=0;i<7;i++) c.stick(710+i*30, 355, { h:88, w:9, c:i<2?COL.Y:COL.B, p:clamp(q*3-1.4-i*.1) }); line(c, '7 สิบ กับ 7 หน่วย = 77', 520, clamp(q*2-1), COL.Y, 76); }
        else if(s===3){ const k = i => part(P,3,i/4,(i+1)/4); c.text('42', 300, 130, { size:92 }); c.text('+', 500, 130, { size:92 }); c.text('35', 700, 130, { size:92 }); split(c, 42, 40, 2, 300, k(0)); split(c, 35, 30, 5, 700, k(0));
          c.text('2 + 5 = 7', 720, 400, { size:60, c:COL.B, p:k(1) }); c.text('40 + 30 = 70', 290, 400, { size:60, c:COL.Y, p:k(2) }); line(c, '70 + 7 = 77', 530, k(3), COL.W, 88); }
        else { for(let i=0;i<10;i++) c.bundle(120+(i%5)*190, 110+Math.floor(i/5)*150, { gap:11, h:112, c:i<7?COL.Y:COL.B, p:clamp(p*12-i) }); line(c, '70 + 30 = 100', 500, clamp(p*4-3), COL.Y, 104); } } },
    { no:'12.3', name:'บวกสองหลักกับหนึ่งหลัก มีการทด', sum:'ถ้าหลักหน่วยรวมกันครบ 10 จะได้เพิ่มอีก 1 สิบ เลือกแยกจำนวนแบบที่ทำให้ครบ 10 ง่ายที่สุดได้', steps:[
        { say:'36 + 8 มีไม้เดี่ยว 6 แท่ง กับอีก 8 แท่ง รวมเป็น 14 แท่ง ครบสิบแล้ว', ms:1700 }, { say:'มัด 10 แท่งเป็น 1 สิบ ตอนนี้มี 4 มัด กับ 4 แท่ง คือ 44', ms:1700 }, { say:'วิธีที่ 1 แยก 36 เป็น 30 กับ 6 คิด 6 + 8 = 14 แล้ว 30 + 14 = 44', ms:2400 }, { say:'วิธีที่ 2 แยก 36 เป็น 34 กับ 2 เพราะ 2 + 8 ครบ 10 แล้ว 34 + 10 = 44', ms:2400 }, { say:'วิธีที่ 3 แยก 8 เป็น 4 กับ 4 เติม 36 ให้ครบ 40 แล้ว 40 + 4 = 44', ms:2400 } ],
      draw(c,P,s){ if(s<2){ const p = P(s); for(let i=0;i<3;i++) c.bundle(110+i*130, 150, { gap:10, h:110, p:s?1:clamp(p*3-i*.3) });
          if(s===0) for(let i=0;i<14;i++) c.stick(560+(i%7)*55, i<7?110:235, { h:100, w:10, c:i<6?COL.B:COL.O, p:clamp(p*3-1-i*.08) });
          else { c.bundle(500, 150, { gap:10, h:110, c:COL.O, p }); for(let i=0;i<4;i++) c.stick(640+i*50, 150, { h:110, w:10, c:COL.O }); }
          line(c, s?'4 สิบ กับ 4 หน่วย':'6 + 8 = 14', 400, clamp(p*2-.8), COL.W, 66); line(c, s?'36 + 8 = 44':'ครบ 10 แล้ว มัดได้', 520, clamp(p*2-1), COL.Y, 84); }
        else if(s===2) way(c, 36, 8, 30, 6, false, '6 + 8 = 14', '30 + 14 = 44', seq(P,2)); else if(s===3) way(c, 36, 8, 34, 2, false, '2 + 8 = 10', '34 + 10 = 44', seq(P,3)); else way(c, 36, 8, 4, 4, true, '36 + 4 = 40', '40 + 4 = 44', seq(P,4)); } },
    Object.assign({ no:'12.4', name:'ตั้งบวก ไม่มีการทด', sum:'เขียนเลขโดดในหลักเดียวกันให้ตรงกัน แล้วบวกหลักหน่วยก่อน จากนั้นบวกหลักสิบ' }, colTopic([[45,3],[34,52]], { steps:[{ say:'ระวัง 45 + 3 เลข 3 เป็นหลักหน่วย ต้องอยู่ตรงกับ 5 ไม่ใช่ตรงกับ 4', ms:1700 }],
      draw(c,p){ [[270,'ถูก',COL.Y,350],[730,'ยังไม่ถูก',COL.R,680]].forEach(([x,t,k,q],i) => { const v = clamp(p*2-i*.8); c.text(t, x, 90, { size:60, c:k, p:v }); c.text('4', x-50, 240, { size:110, p:v }); c.text('5', x+80, 240, { size:110, p:v }); c.text('3', i?x-50:x+80, 370, { size:110, c:k, p:v }); c.text('+', x+165, 305, { size:70, p:v }); c.line(x-110,410,x+140,410,{ w:5, p:v }); c.text(i?'กลายเป็น 3 สิบ':'48', x+(i?10:15), 520, { size:i?48:100, c:k, p:clamp(p*2-1) }); }); } })),
    Object.assign({ no:'12.5', name:'ตั้งบวก มีการทด', sum:'ถ้าหลักหน่วยรวมกันได้ 10 หรือมากกว่า ให้เขียนเฉพาะหน่วย แล้วทด 1 สิบไปรวมที่หลักสิบ' }, colTopic([[27,15],[65,35]])),
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch12', page:'math-ch12', subject:'คณิตศาสตร์', name:'บทที่ 12 การบวก ผลบวกไม่เกิน 100',
    sims:[{ name:'รวมไม้มัดสิบ', mount:joinSim },{ name:'บวกบนตารางร้อย', mount:walkSim },{ name:'ตั้งบวก', mount:columnSim }], topics, gen:CH12,
    home:'หยิบหลอดที่มัดไว้ทีละ 10 มาสองกอง บอกว่าแต่ละกองมีเท่าไร แล้วรวมกัน ถ้าหลอดเดี่ยวครบ 10 ให้มัดเพิ่มอีก 1 มัด แล้วนับว่าได้เท่าไร',
  }));
})();
