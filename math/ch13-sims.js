/* บทที่ 13: ซิมชอล์ก 3 อัน (เอาไม้ออก แกะมัด · ลบบนตารางร้อย · ตั้งลบ) และภาพอธิบายทีละขั้น 9 เรื่องตามหนังสือเรียน */
(function(){
  const { COL, clamp } = CHALK, { R, T, O, until, sub, line, pile, split, cross, bars, cbars } = KIT;

  /* ================= ซิม 1: เอาไม้ออก แกะมัดเมื่อไม่พอ ================= */
  function takeSim(box, L){
    const g = L.stage(box, 'ไม้เป็นมัดสิบกับไม้เดี่ยว เอาออกให้ครบ แกะมัดเมื่อไม้เดี่ยวไม่พอ'), b = CHALK.board(g.cv); let a, n, t, o, lt, lo, state, round = 0, opened;
    const draw = () => b.draw(c => { c.line(560,20,560,400,{ c:COL.W, w:3, a:.6 }); c.text('หลักสิบ',285,48,{ size:36, c:COL.Y }); c.text('หลักหน่วย',775,48,{ size:36, c:COL.B });
      for(let i=0;i<t;i++) c.bundle(90+(i%4)*125,125+Math.floor(i/4)*110,{ gap:9.4, h:86 }); for(let i=0;i<o;i++) c.stick(615+(i%8)*48,125+Math.floor(i/8)*100,{ h:78, w:11, c:opened&&i>=o-opened?COL.O:COL.B });
      c.text(a+' − '+n+' = '+(state==='sum'?a-n:'?'),500,490,{ size:84, c:state==='sum'?COL.Y:COL.W }); c.text(state==='pick'?'ยังต้องเอาออก '+(lt*10+lo):'เอาออกครบแล้ว',500,570,{ size:42, c:COL.O }); });
    function start(){ const bor = round++%3!==2; [a,n] = until(() => [R(21,79),R(3,48)], ([x,y]) => O(y)>0 && x-y>=5 && O(x)>0 && (bor?O(x)<O(y):O(x)>=O(y))); t = T(a); o = O(a); lt = T(n); lo = O(n); opened = 0; state = 'pick';
      g.tell('มีไม้ '+a+' แท่ง เอาออก '+n+' แท่ง', 'กดปุ่มเอาออก เริ่มที่ไม้เดี่ยวก่อน ถ้าไม้เดี่ยวไม่พอ กด แกะ 1 มัด', 'เอาออก '+n+' แท่ง'); g.acts.replaceChildren(L.button('เอาออก 1 แท่ง','main',one), L.button('แกะ 1 มัด','',open), L.button('เอาออก 1 มัด','',ten)); draw(); }
    function one(){ if(!lo){ g.tell(lt?'ไม้เดี่ยวครบแล้ว เหลือเอาออกอีก '+lt+' มัด':'เอาออกครบแล้ว'); return; } if(!o){ g.tell('ไม้เดี่ยวหมดแล้ว แต่ยังเอาออกไม่ครบ ต้องแกะ 1 มัด'); return; } o--; lo--; if(opened) opened = Math.min(opened,o); g.tell(lo?'เอาออกอีก '+lo+' แท่ง':'ไม้เดี่ยวเอาออกครบแล้ว'); next(); }
    function open(){ if(o>=lo){ g.tell('ไม้เดี่ยวมีพอแล้ว ไม่ต้องแกะ'); return; } t--; o += 10; opened = 10; g.tell('แกะ 1 มัดได้ 10 แท่ง ตอนนี้มีไม้เดี่ยว '+o+' แท่ง'); draw(); }
    function ten(){ if(!lt){ g.tell(T(n)?'เอามัดออกครบแล้ว':n+' ไม่มีหลักสิบ ไม่ต้องเอามัดออก'); return; } if(lo){ g.tell('เริ่มจากไม้เดี่ยวให้ครบก่อน เหลืออีก '+lo+' แท่ง'); return; } t--; lt--; g.tell(lt?'เอาออกอีก '+lt+' มัด':'เอามัดออกครบแล้ว'); next(); }
    function next(){ if(!lt && !lo){ state = 'ask'; const s = a-n; g.tell(a+' − '+n+' เท่ากับเท่าไร', 'เหลือ '+t+' มัด กับ '+o+' แท่ง กดปุ่มตัวเลขที่เป็นคำตอบ', 'เท่าไร'); g.acts.replaceChildren(...L.shuffle([s,s+10,s>10?s-10:s+1]).map(v => { const e = L.button(v,'num',() => { if(state!=='ask') return; if(v===s){ state = 'sum'; e.classList.add('right'); g.tell('ถูกแล้ว '+t+' สิบ กับ '+o+' หน่วย คือ '+s); L.done('take','เอาไม้ออก'); g.acts.append(L.button('โจทย์ใหม่','main',start)); draw(); } else { e.classList.add('wrong'); g.tell('นับมัดอีกครั้ง มัดหนึ่งคือ 10 แท่ง'); } }); return e; })); } draw(); }
    start(); window.__sim = { get s(){ return { a, n, t, o, lt, lo, state }; } }; return b.stop;
  }

  /* ================= ซิม 2: ลบบนตารางร้อย ================= */
  const S = 57, mid = n => [15+((n-1)%10)*S+S/2, 15+T(n-1)*S+S/2];
  function grid(c, color){ for(let i=0;i<=10;i++){ c.line(15,15+i*S,15+10*S,15+i*S,{ w:2, a:.55, j:.6 }); c.line(15+i*S,15,15+i*S,15+10*S,{ w:2, a:.55, j:.6 }); } for(let n=1;n<=100;n++){ const [x,y] = mid(n); c.text(String(n),x,y+10,{ size:n===100?25:28, c:color(n) }); } }
  function walkSim(box, L){
    const g = L.stage(box, 'ตารางจำนวน 1 ถึง 100 ใช้นับถอยหลังเพื่อหาผลลบ'), wide = innerWidth>=600, b = CHALK.board(g.cv, wide?1000:600, 600); let a, n, at, t, o, won, trail;
    const draw = () => b.draw(c => { grid(c, k => k===at?COL.Y:trail.includes(k)?COL.B:COL.W); const [x,y] = mid(at); c.ellipse(x,y,26,26,{ c:COL.Y, w:6, j:.8 });
      if(wide){ c.text(a+' − '+n,795,110,{ size:84 }); [['− 10',t,T(n)],['− 1',o,O(n)]].forEach((r,i) => { c.text(r[0],735,240+i*95,{ size:46, c:COL.O, align:'right' }); c.text(r[1]+' / '+r[2]+' ครั้ง',765,240+i*95,{ size:42, align:'left', c:r[1]===r[2]?COL.Y:COL.W }); }); c.text(won?'= '+at:'ถึง '+at,795,480,{ size:92, c:won?COL.Y:COL.W }); } });
    function start(){ [a,n] = until(() => [R(35,99),R(11,49)], ([x,y]) => x-y>=2 && T(y)+O(y)<=9 && O(y)>0); at = a; t = o = 0; won = false; trail = [a]; again.className = ''; g.tell(a+' − '+n+' เท่ากับเท่าไร', 'เริ่มที่ '+a+' กดปุ่ม − 10 และ − 1 จนลบครบ '+n, 'เท่าไร'); draw(); }
    function go(d){ if(won) return; const k = d===10?T(n)-t:O(n)-o; if(k<=0){ g.tell(d===10?'ลบสิบครบแล้ว '+n+' มี '+T(n)+' สิบ':'ลบหนึ่งครบแล้ว '+n+' มี '+O(n)+' หน่วย'); return; } const was = at; at -= d; trail.push(at); if(d===10) t++; else o++;
      if(t===T(n) && o===O(n)){ won = true; g.tell('ถึงแล้ว '+a+' − '+n+' = '+at); again.className = 'main'; L.done('back','ลบบนตารางร้อย'); } else g.tell(was+' ลด '+d+' เป็น '+at+' ยังเหลือ − 10 อีก '+(T(n)-t)+' ครั้ง และ − 1 อีก '+(O(n)-o)+' ครั้ง'); draw(); }
    const big = (d,s) => { const e = L.button('− '+d,'num',() => go(d)); e.dataset.d = d; e.setAttribute('aria-label','ลบ '+d+' '+s); return e; }, again = L.button('โจทย์ใหม่','',start);
    g.acts.append(big(10,'ขึ้นหนึ่งแถว'), big(1,'ไปซ้ายหนึ่งช่อง'), again); start(); window.__sim = { get s(){ return { a, n, at, t, o, won }; } }; return b.stop;
  }

  /* ================= ตั้งลบ (ใช้ทั้งซิมและภาพสอน) ================= */
  /* o: ones tens open = 0..1 · hot = 'ones' | 'tens' · mark = ช่องที่รอเติม · p = ตัวโจทย์ */
  function column(c, a, b, X, o){
    const s = a-b, xs = [X,X+130], p = o.p==null?1:o.p, z = 100, op = o.open||0, tint = k => o.hot===k?COL.O:COL.W;
    c.text('หลักสิบ',xs[0]-8,50,{ size:33, c:tint('tens'), p }); c.text('หลักหน่วย',xs[1]+22,50,{ size:33, c:tint('ones'), p });
    [a,b].forEach((n,i) => { const h = i===0&&op; if(n>9) c.text(String(T(n)),xs[0],215+i*115,{ size:z, c:h?COL.W:tint('tens'), a:h?.5:1, p }); c.text(String(O(n)),xs[1],215+i*115,{ size:z, c:h?COL.W:tint('ones'), a:h?.5:1, p }); });
    if(op){ xs.forEach(x => c.line(x-34,205,x+34,155,{ c:COL.R, w:6, p:clamp(op*2) })); c.text(String(T(a)-1),xs[0],125,{ size:60, c:COL.R, p:clamp(op*2-.5) }); c.text(String(10+O(a)),xs[1],125,{ size:60, c:COL.R, p:clamp(op*2-1) }); }
    c.text('−',X+225,262,{ size:70, p }); c.line(X-70,365,X+195,365,{ w:5, p });
    if(o.ones) c.text(String(O(s)),xs[1],475,{ size:z, c:COL.Y, p:o.ones }); if(o.tens && T(s)) c.text(String(T(s)),xs[0],475,{ size:z, c:COL.Y, p:o.tens });
    if(o.mark) c.rect(xs[o.mark==='ones'?1:0]-48,387,96,108,{ c:COL.O, w:5 });
    c.line(X-70,510,X+195,510,{ w:4, p }); c.line(X-70,524,X+195,524,{ w:4, p });
  }
  function columnSim(box, L){
    const g = L.stage(box, 'ตั้งลบ ดูก่อนว่าหลักหน่วยลบได้ไหม แล้วเติมทีละช่อง'), b = CHALK.board(g.cv); let a, n, st, bor;
    const top = () => bor?10+O(a):O(a), ten = () => bor?T(a)-1:T(a);
    const draw = () => b.draw(c => { const k = st==='ones'||st==='tens'?st:null; column(c,a,n,200,{ open:bor&&st!=='judge'?1:0, ones:st==='tens'||st==='end'?1:0, tens:st==='end'?1:0, mark:k, hot:st==='judge'?'ones':k }); c.text(a+' − '+n,760,110,{ size:72 });
      const row = (l,y) => l.forEach(([x,q],i) => c.text(x,760,y+i*66,{ size:46, c:q })); if(st==='judge') row([['หลักหน่วย',COL.B],[O(a)+' − '+O(n),COL.W],['ลบได้ไหม',COL.O]],230); else if(st==='ones') row([['หลักหน่วย',COL.B],[top()+' − '+O(n)+' = ?',COL.W]],230); else if(st==='tens') row([['หลักสิบ',COL.Y],[ten()+(T(n)?' − '+T(n):'')+' = ?',COL.W]],230); else c.text('= '+(a-n),760,330,{ size:110, c:COL.Y }); });
    function start(){ const need = Math.random()<.65; [a,n] = until(() => [R(31,98),R(3,69)], ([x,y]) => O(y)>0 && O(x)>0 && x-y>=10 && (need?O(x)<O(y):O(x)>O(y))); bor = O(a)<O(n); st = 'judge'; pad.style.display = 'none'; g.tell('หลักหน่วย '+O(a)+' ลบ '+O(n)+' ได้ไหม', 'กดปุ่มตอบด้านล่าง', 'ได้ไหม'); g.acts.replaceChildren(L.button('ลบได้เลย','',() => judge(false)), L.button('ต้องแกะ 1 สิบ','',() => judge(true))); draw(); }
    function judge(v){ if(v!==bor){ g.tell(bor ? O(a)+' น้อยกว่า '+O(n)+' ยังลบไม่ได้' : O(a)+' มากกว่า '+O(n)+' ลบได้เลย ไม่ต้องแกะ'); return; } st = 'ones'; pad.style.display = ''; g.acts.replaceChildren(L.button('โจทย์ใหม่','',start)); g.tell('หลักหน่วย '+top()+' − '+O(n)+' ได้เท่าไร', (bor ? 'แกะ 1 สิบแล้ว หลักหน่วยเป็น '+top()+' หลักสิบเหลือ '+ten()+' ' : '')+'กดปุ่มตัวเลขที่เป็นคำตอบ', 'เท่าไร'); draw(); }
    function tap(d,e){ if(st!=='ones' && st!=='tens') return; const want = st==='ones'?O(a-n):T(a-n);
      if(d!==want){ e.classList.add('wrong'); setTimeout(() => e.classList.remove('wrong'),600); g.tell(st==='ones' ? (bor && d===O(n)-O(a) ? 'อย่าสลับเอา '+O(n)+' ตั้ง ตอนนี้หลักหน่วยคือ '+top() : 'ลอง '+top()+' − '+O(n)+' อีกครั้ง') : bor && d===want+1 ? 'หลักสิบถูกแกะไป 1 แล้ว เหลือ '+ten() : 'ลองลบหลักสิบอีกครั้ง'); return; }
      if(st==='ones'){ st = 'tens'; g.tell('หลักสิบ '+ten()+(T(n)?' − '+T(n):' ไม่มีตัวลบ')+' ได้เท่าไร', 'กดปุ่มตัวเลขที่เป็นคำตอบ', 'เท่าไร'); } else { st = 'end'; pad.style.display = 'none'; g.tell('ถูกแล้ว '+a+' − '+n+' = '+(a-n)+' ตรวจด้วย '+(a-n)+' + '+n+' = '+a); L.done('minus','ตั้งลบ'); g.acts.replaceChildren(L.button('โจทย์ใหม่','main',start)); } draw(); }
    const pad = document.createElement('div'); pad.className = 'digs'; for(let d=0;d<10;d++){ const e = L.button(String(d),'',() => tap(d,e)); pad.append(e); }
    g.acts.before(pad); start(); window.__sim = { get s(){ return { a, n, st, bor }; } }; return b.stop;
  }

  /* ================= เข้าใจ ================= */
  /* กองไม้ที่ขีดออก ct มัด co แท่ง (ขีดจากตัวท้าย) */
  function take(c, t, o, ct, co, x, y, p, q){ const w = Math.min(t,5)*78; pile(c,t,o,x,y,p); for(let i=0;i<ct;i++){ const k = t-1-i; cross(c,x+38+(k%5)*78,y+Math.floor(k/5)*92,34,clamp(q*3-i*.4)); } for(let i=0;i<co;i++){ const X = x+w+18+(o-1-i)*24; c.line(X-10,y+34,X+10,y-34,{ c:COL.R, w:5, p:clamp(q*3-1-i*.2) }); } }
  /* นับถอยหลัง: จำนวนมากอยู่ขวา */
  function back(c, v, d, p){ const n = v.length-1, x = i => 880-i*760/n; c.line(60,330,940,330,{ w:5, p:clamp(p*4) }); v.forEach((k,i) => { const q = sub(p,i,n+1); c.line(x(i),316,x(i),344,{ w:5, p:q }); c.text(String(k),x(i),420,{ size:66, c:i===n?COL.Y:i?COL.W:COL.B, p:q }); if(i){ c.hop(x(i-1)-8,x(i)+8,305,95,{ c:COL.O, w:6, p:q }); c.text('− '+d,(x(i-1)+x(i))/2,182,{ size:42, c:COL.O, p:q }); } }); }
  const way = (a, b, l, r, l1, l2) => (c,p) => { c.text(String(a),440,130,{ size:92 }); c.text('− '+b,530,130,{ size:92, align:'left' }); split(c,a,l,r,440,sub(p,0,3)); line(c,l1,410,sub(p,1,3)); line(c,l2,520,sub(p,2,3),COL.Y,72); };
  const E = (t,y=520,col=COL.Y,z=84,i=2,n=3) => (c,p) => line(c,t,y,sub(p,i,n),col,z);
  const mk = (no,name,sum,steps) => ({ no, name, sum, steps:steps.map(([say,ms]) => ({ say, ms })), draw(c,P,s){ steps[s][2](c,P(s)); } });
  const colT = (no, name, sum, a, b, bor) => { const s = a-b, u = bor?10+O(a):O(a), t = bor?T(a)-1:T(a), st = [];
    const note = (c,l,p) => l.forEach(([x,k],i) => c.text(x,770,230+i*75,{ size:52, c:k, p:sub(p,i,l.length+1) }));
    st.push(['เขียนหลักหน่วยให้ตรงกัน หลักสิบให้ตรงกัน แล้วเริ่มที่หลักหน่วย',1300,(c,p) => { column(c,a,b,200,{ p, hot:'ones' }); note(c,[[a+' − '+b,COL.W],bor?[O(a)+' ลบ '+O(b)+' ไม่ได้',COL.R]:['เริ่มที่หลักหน่วย',COL.O]],p); }]);
    if(bor) st.push(['แกะ 1 สิบ มาเป็น 10 หน่วย หลักหน่วยเป็น '+u+' หลักสิบเหลือ '+t,1700,(c,p) => { column(c,a,b,200,{ open:p }); note(c,[['แกะ 1 สิบ',COL.R],['10 + '+O(a)+' = '+u,COL.W],['หลักสิบเหลือ '+t,COL.W]],p); }]);
    st.push(['ลบหลักหน่วย '+u+' − '+O(b)+' = '+O(s)+' เขียน '+O(s)+' ในหลักหน่วย',1300,(c,p) => { column(c,a,b,200,{ open:bor?1:0, ones:sub(p,1,2), hot:'ones' }); note(c,[[u+' − '+O(b)+' = '+O(s),COL.Y]],p); }]);
    st.push(['ลบหลักสิบ '+t+' − '+T(b)+' = '+T(s)+' จึงได้ '+s,1300,(c,p) => { column(c,a,b,200,{ open:bor?1:0, ones:1, tens:sub(p,1,2), hot:'tens' }); note(c,[[t+' − '+T(b)+' = '+T(s),COL.Y],['ได้ '+s,COL.Y]],p); }]);
    st.push(['ตรวจคำตอบ นำผลลบบวกกับตัวลบ '+s+' + '+b+' = '+a+' ตรงกับตัวตั้ง',1500,(c,p) => { line(c,a+' − '+b+' = '+s,230,sub(p,0,2),COL.W,104); line(c,s+' + '+b+' = '+a,410,sub(p,1,2),COL.Y,104); }]);
    return mk(no,name,sum,st); };

  const topics = [
    mk('13.1','การลบจำนวนสองหลักกับจำนวนหนึ่งหลัก ไม่มีการกระจาย','ลบหลักหน่วยก่อน หลักสิบยังเท่าเดิม ถ้าเอาหลักหน่วยออกหมดจะเหลือเต็มสิบ และลบด้วย 0 ได้เท่าเดิม',[
      ['มีไม้ 47 แท่ง เอาออก 3 แท่ง เหลือ 4 มัดกับ 4 แท่ง',2200,(c,p) => { take(c,4,7,0,3,180,190,sub(p,0,3),sub(p,1,3)); E('47 − 3 = 44',450)(c,p); }],
      ['นับถอยหลังทีละ 1 จาก 47 ไป 3 ครั้ง ถึง 44',2400,(c,p) => back(c,[47,46,45,44],1,p)],
      ['แยก 47 เป็น 40 กับ 7 คิด 7 − 3 = 4 แล้วรวม 40 + 4 = 44',2400,way(47,3,40,7,'7 − 3 = 4','40 + 4 = 44')],
      ['47 − 7 เอาไม้เดี่ยวออกหมด เหลือ 40 ส่วน 47 − 0 ไม่ได้เอาออก เหลือ 47',1800,(c,p) => { line(c,'47 − 7 = 40',230,sub(p,0,2),COL.Y,104); line(c,'47 − 0 = 47',410,sub(p,1,2),COL.B,104); }]]),
    mk('13.2','การลบจำนวนสองหลักกับจำนวนสองหลัก ไม่มีการกระจาย','ลบหน่วยกับหน่วย ลบสิบกับสิบ แล้วรวมกัน หรือจะนับต่อจากตัวน้อยไปตัวมากก็ได้',[
      ['มีไม้ 48 แท่ง เอาออก 25 แท่ง คือ 2 มัดกับ 5 แท่ง เหลือ 23',2400,(c,p) => { take(c,4,8,2,5,170,190,sub(p,0,3),sub(p,1,3)); E('48 − 25 = 23',450)(c,p); }],
      ['ลบทีละหลัก 8 − 5 = 3 และ 40 − 20 = 20 รวมกันได้ 23',2000,(c,p) => { line(c,'8 − 5 = 3',170,sub(p,0,3),COL.B,88); line(c,'40 − 20 = 20',310,sub(p,1,3),COL.W,88); line(c,'20 + 3 = 23',470,sub(p,2,3),COL.Y,96); }],
      ['ลบเต็มสิบ นับถอยหลังทีละ 10 จาก 76 ไป 3 ครั้ง 76 − 30 = 46',2400,(c,p) => back(c,[76,66,56,46],10,p)],
      ['สีฟ้า 48 สีเหลือง 25 ต่างกันเท่าไร ใช้การลบเช่นกัน ต่างกัน 23',2000,(c,p) => { cbars(c,'สีฟ้า',48,'สีเหลือง',25,23,.52,100,clamp(p*1.4)); E('48 − 25 = 23',490)(c,p); }]]),
    mk('13.3','การลบจำนวนสองหลักกับจำนวนหนึ่งหลัก มีการกระจาย','ถ้าไม้เดี่ยวไม่พอเอาออก ให้แกะ 1 มัดเป็น 10 แท่ง หลักสิบจะลดลง 1',[
      ['43 − 8 มีไม้เดี่ยวแค่ 3 แท่ง เอาออก 8 แท่งไม่ได้',1700,(c,p) => { pile(c,4,3,220,190,sub(p,0,2)); line(c,'3 แท่ง ไม่พอเอาออก 8',430,sub(p,1,2),COL.R,68); }],
      ['แกะ 1 มัดเป็น 10 แท่ง ได้ 3 มัดกับ 13 แท่ง',2000,(c,p) => { pile(c,3,0,130,190,1); for(let i=0;i<13;i++) c.stick(430+i*34,190,{ h:76, w:9, c:i<10?COL.O:COL.B, p:clamp(p*3-i*.12) }); line(c,'43 คือ 30 กับ 13',430,sub(p,2,3),COL.O,80); }],
      ['เอาออก 8 แท่ง 13 − 8 = 5 เหลือ 3 มัดกับ 5 แท่ง คือ 35',2200,(c,p) => { pile(c,3,0,130,190,1); for(let i=0;i<13;i++){ c.stick(430+i*34,190,{ h:76, w:9, c:i<10?COL.O:COL.B }); if(i<8) c.line(420+i*34,224,440+i*34,156,{ c:COL.R, w:5, p:clamp(p*3-i*.2) }); } line(c,'13 − 8 = 5',400,sub(p,1,3),COL.W,80); line(c,'30 + 5 = 35',520,sub(p,2,3),COL.Y,88); }],
      ['อีกวิธี แยก 10 ออกมาลบ 8 ก่อน 10 − 8 = 2 แล้วรวมกับ 33 ได้ 35',2400,way(43,8,33,10,'10 − 8 = 2','33 + 2 = 35')]]),
    mk('13.4','การลบจำนวนสองหลักกับจำนวนสองหลัก มีการกระจาย','แกะ 1 สิบมาเป็น 10 หน่วยก่อน แล้วลบหน่วยกับหน่วย สิบกับสิบ หรือแยกให้เป็นเต็มสิบที่ลบง่าย',[
      ['52 − 27 หลักหน่วย 2 ลบ 7 ไม่ได้ แกะ 1 สิบ ได้ 40 กับ 12',2000,(c,p) => { c.text('52',440,130,{ size:92 }); c.text('− 27',530,130,{ size:92, align:'left' }); split(c,52,40,12,440,sub(p,0,2)); line(c,'2 ลบ 7 ไม่ได้ จึงแกะ 1 สิบ',440,sub(p,1,2),COL.R,64); }],
      ['12 − 7 = 5 และ 40 − 20 = 20 รวมกันได้ 25',2000,(c,p) => { line(c,'12 − 7 = 5',170,sub(p,0,3),COL.B,88); line(c,'40 − 20 = 20',310,sub(p,1,3),COL.W,88); line(c,'20 + 5 = 25',470,sub(p,2,3),COL.Y,96); }],
      ['อีกวิธี แยก 30 ออกมาลบ 27 ได้ 3 แล้วรวมกับ 22 ได้ 25',2400,way(52,27,22,30,'30 − 27 = 3','22 + 3 = 25')],
      ['หรือนับต่อจาก 27 ไป 30 เพิ่ม 3 จาก 30 ไป 52 เพิ่ม 22 รวมเพิ่ม 25',2400,(c,p) => { c.line(60,330,940,330,{ w:5, p:sub(p,0,4) }); [[120,27,COL.B],[300,30,COL.W],[880,52,COL.Y]].forEach(([x,k,q],i) => { c.line(x,316,x,344,{ w:5, p:sub(p,i,4) }); c.text(String(k),x,410,{ size:62, c:q, p:sub(p,i,4) }); }); c.hop(128,292,305,80,{ c:COL.O, w:6, p:sub(p,1,4) }); c.text('+ 3',210,190,{ size:48, c:COL.O, p:sub(p,1,4) }); c.hop(308,872,305,120,{ c:COL.O, w:6, p:sub(p,2,4) }); c.text('+ 22',590,150,{ size:48, c:COL.O, p:sub(p,2,4) }); line(c,'3 + 22 = 25',540,sub(p,3,4),COL.Y,84); }]]),
    colT('13.5','การหาผลลบโดยการตั้งลบ ไม่มีการกระจาย','เขียนหลักให้ตรงกัน เริ่มลบที่หลักหน่วย แล้วจึงลบหลักสิบ ตรวจด้วยการนำผลลบบวกกับตัวลบ',68,25,false),
    colT('13.6','การหาผลลบโดยการตั้งลบ มีการกระจาย','หลักหน่วยลบไม่ได้ ให้แกะ 1 สิบ อย่าสลับเอาตัวมากตั้ง และอย่าลืมว่าหลักสิบเหลือน้อยลง 1',72,38,true),
    mk('13.7','ความสัมพันธ์ของการบวกและการลบ','รู้การบวกหนึ่งข้อ ก็รู้การลบอีกสองข้อ ส่วนรวมลบส่วนหนึ่ง เหลืออีกส่วนหนึ่ง',[
      ['24 กับ 15 รวมกันได้ 39 เขียนเป็น 24 + 15 = 39',2000,(c,p) => { bars(c,24,15,39,.6,190,clamp(p*1.4)); E('24 + 15 = 39',500,COL.W,96)(c,p); }],
      ['เอา 15 ออกจากส่วนรวม 39 เหลือ 24 เขียนเป็น 39 − 15 = 24',1700,(c,p) => { bars(c,24,15,39,.6,190,1); cross(c,728,235,44,sub(p,0,2)); line(c,'39 − 15 = 24',500,sub(p,1,2),COL.B,96); }],
      ['เอา 24 ออกจากส่วนรวม 39 เหลือ 15 เขียนเป็น 39 − 24 = 15',1700,(c,p) => { bars(c,24,15,39,.6,190,1); cross(c,348,235,44,sub(p,0,2)); line(c,'39 − 24 = 15',500,sub(p,1,2),COL.Y,96); }],
      ['ใช้การบวกตรวจการลบได้ 15 + 24 = 39 แสดงว่า 39 − 24 = 15 ถูกต้อง',1600,(c,p) => { line(c,'39 − 24 = 15',230,sub(p,0,2),COL.W,104); line(c,'15 + 24 = 39',410,sub(p,1,2),COL.Y,104); }]]),
    mk('13.8','การหาค่าของตัวไม่ทราบค่าในประโยคสัญลักษณ์ (1)','ถามตัวเองว่า □ คือส่วนย่อยหรือส่วนรวม ถ้าเป็นส่วนย่อยให้ลบ ถ้าเป็นส่วนรวมให้บวก',[
      ['□ + 23 = 58 ส่วนรวมคือ 58 ส่วนที่รู้คือ 23 หาส่วนที่หายไป',1900,(c,p) => { bars(c,'?',23,58,.6,190,clamp(p*1.4)); E('□ + 23 = 58',500,COL.W,96)(c,p); }],
      ['ส่วนรวมลบส่วนที่รู้ 58 − 23 = 35 ดังนั้น □ คือ 35',1400,(c,p) => { bars(c,35,23,58,.6,190,1); line(c,'58 − 23 = 35',500,p,COL.Y,96); }],
      ['□ − 14 = 35 ตัวที่หายไปคือส่วนรวม',1900,(c,p) => { bars(c,14,35,'?',.32,190,clamp(p*1.4)); E('□ − 14 = 35',500,COL.W,96)(c,p); }],
      ['ส่วนรวมหาด้วยการบวก 35 + 14 = 49 ดังนั้น □ คือ 49',1400,(c,p) => { bars(c,14,35,49,.32,190,1); line(c,'35 + 14 = 49',500,p,COL.Y,96); }],
      ['67 − □ = 42 ส่วนรวม 67 เหลือ 42 ส่วนที่เอาออกคือ 67 − 42 = 25',2000,(c,p) => { bars(c,'?',42,67,.38,190,clamp(p*1.4)); E('67 − 42 = 25',500,COL.Y,96)(c,p); }]]),
    mk('13.9','การหาค่าของตัวไม่ทราบค่าในประโยคสัญลักษณ์ (2)','วิธีคิดเหมือนเดิม แต่ตัวเลขต้องแกะสิบหรือทดสิบ แล้วแทนค่ากลับเพื่อตรวจทุกครั้ง',[
      ['47 + □ = 75 ส่วนรวมคือ 75 ส่วนที่รู้คือ 47',1900,(c,p) => { bars(c,47,'?',75,.62,190,clamp(p*1.4)); E('47 + □ = 75',500,COL.W,96)(c,p); }],
      ['75 − 47 = 28 ต้องแกะ 1 สิบ ดังนั้น □ คือ 28',1400,(c,p) => { bars(c,47,28,75,.62,190,1); line(c,'75 − 47 = 28',500,p,COL.Y,96); }],
      ['81 − □ = 54 ส่วนที่เอาออกคือ 81 − 54 = 27',2000,(c,p) => { bars(c,'?',54,81,.36,190,clamp(p*1.4)); E('81 − 54 = 27',500,COL.Y,96)(c,p); }],
      ['แทนค่ากลับเพื่อตรวจ 47 + 28 = 75 และ 81 − 27 = 54 เป็นจริงทั้งคู่',1600,(c,p) => { line(c,'47 + 28 = 75',230,sub(p,0,2),COL.B,104); line(c,'81 − 27 = 54',410,sub(p,1,2),COL.Y,104); }]]),
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch13', page:'math-ch13', subject:'คณิตศาสตร์', name:'บทที่ 13 การลบ ตัวตั้งไม่เกิน 100',
    sims:[{ name:'เอาไม้ออก', mount:takeSim },{ name:'ตารางร้อย', mount:walkSim },{ name:'ตั้งลบ', mount:columnSim }], topics, gen:CH13,
    home:'มัดไม้จิ้มฟันหรือหลอดเป็นมัดละ 10 ให้ลูกหยิบออกตามโจทย์ เช่น 32 − 7 แล้วถามว่าเมื่อไรต้องแกะมัด จากนั้นให้ตรวจด้วยการบวกกลับ',
  }));
})();
