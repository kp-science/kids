/* บทที่ 9: ซิมชอล์ก 3 อัน (จับคู่สิ่งของกับทรง · แตะมุมและด้าน · สร้างแบบรูปซ้ำ) และภาพอธิบายทีละขั้น 10 เรื่องตามหนังสือเรียน */
(function(){
  const { COL, clamp, tone } = CHALK, { R, pick, some, mix, until, sub, line, cross } = KIT;
  const SOL = ['ทรงสี่เหลี่ยมมุมฉาก','ทรงกลม','ทรงกระบอก','กรวย'], FLAT = ['รูปสามเหลี่ยม','รูปสี่เหลี่ยม','วงกลม','วงรี'], KC = [COL.Y,COL.O,COL.B,COL.R];
  const o = (c,p,w=5) => ({ c, w, p }), WH = CHALK.PAPER?'#FFFFFF':COL.W, LF = CHALK.PAPER?'#4E9A78':COL.Y;

  /* ---------- วาดทรง: i = 0 กล่อง 1 กลม 2 กระบอก 3 กรวย · s = ครึ่งความสูง · v = วางนอน/กลับหัว ---------- */
  function solid(c, i, x, y, s, p=1, col=KC[i], v){
    const e = (a,b,rx,ry) => c.ellipse(a,b,rx,ry,o(col,p)), l = (...a) => c.line(...a,o(col,p));
    const F = (q,k) => c.path(q,{ ...o(col,p), f:tone(col,k) }), E = (a,b,rx,ry,k) => c.ellipse(a,b,rx,ry,{ ...o(col,p), f:tone(col,k) }), A = (a,b,rx,ry,t0,t1) => [...Array(17)].map((_,k) => { const t = (t0+(t1-t0)*k/16)*Math.PI/180; return [a+Math.cos(t)*rx,b+Math.sin(t)*ry]; });
    if(CHALK.PAPER){ const Z = q => F(q.concat([q[0]]),1);      /* บนกระดาษ: ระบายแต่ละหน้าให้เห็นมิติ */
      if(i===0){ const w = s*1.1, d = s*.55, a = x-w-d/2, b = x+w-d/2; F([[a,y-s*.55],[a+d,y-s],[b+d,y-s],[b,y-s*.55],[a,y-s*.55]],1.45); F([[b+d,y-s],[b+d,y+s*.4],[b,y+s*.85],[b,y-s*.55],[b+d,y-s]],.86); Z([[a,y-s*.55],[b,y-s*.55],[b,y+s*.85],[a,y+s*.85]]); }
      else if(i===1){ E(x,y,s,s,1); if(v!=='n') c.path([[x-s*.55,y-s*.3],[x-s*.38,y-s*.55],[x-s*.12,y-s*.68]],{ c:'#FFFFFF', w:9, p }); }
      else if(i===2 && v){ Z([[x-s*.9,y-s*.62],[x+s*.9,y-s*.62]].concat(A(x+s*.9,y,s*.28,s*.62,-90,90),[[x-s*.9,y+s*.62]])); E(x-s*.9,y,s*.28,s*.62,1.45); }
      else if(i===2){ Z([[x-s*.65,y-s*.75],[x+s*.65,y-s*.75]].concat(A(x,y+s*.75,s*.65,s*.24,0,180))); E(x,y-s*.75,s*.65,s*.24,1.45); }
      else if(v){ Z([[x-s*.72,y-s*.75],[x+s*.72,y-s*.75],[x,y+s]]); E(x,y-s*.75,s*.72,s*.24,1.45); }
      else Z([[x,y-s]].concat(A(x,y+s*.75,s*.72,s*.24,0,180)));
      return; }
    if(i===0){ const w = s*1.1, d = s*.55; c.rect(x-w-d/2,y-s*.55,w*2,s*1.4,o(col,p)); c.path([[x-w-d/2,y-s*.55],[x-w+d/2,y-s],[x+w+d/2,y-s],[x+w-d/2,y-s*.55]],o(col,p)); c.path([[x+w+d/2,y-s],[x+w+d/2,y+s*.4],[x+w-d/2,y+s*.85]],o(col,p)); }
    else if(i===1){ e(x,y,s,s); c.path([[x-s*.55,y-s*.3],[x-s*.38,y-s*.55],[x-s*.12,y-s*.68]],o(COL.W,p)); }
    else if(i===2 && v){ e(x-s*.9,y,s*.28,s*.62); l(x-s*.9,y-s*.62,x+s*.9,y-s*.62); l(x-s*.9,y+s*.62,x+s*.9,y+s*.62); arcv(c,x+s*.9,y,s*.28,s*.62,-90,90,o(col,p)); }
    else if(i===2){ e(x,y-s*.75,s*.65,s*.24); l(x-s*.65,y-s*.75,x-s*.65,y+s*.75); l(x+s*.65,y-s*.75,x+s*.65,y+s*.75); arcv(c,x,y+s*.75,s*.65,s*.24,0,180,o(col,p)); }
    else { const u = v?-1:1; l(x,y-s*u,x-s*.72,y+s*.75*u); l(x,y-s*u,x+s*.72,y+s*.75*u); if(v) e(x,y+s*.75*u,s*.72,s*.24); else arcv(c,x,y+s*.75,s*.72,s*.24,0,180,o(col,p)); }
  }
  function arcv(c, x, y, rx, ry, a, b, m){ const q = []; for(let k=0;k<=16;k++){ const t = (a+(b-a)*k/16)*Math.PI/180; q.push([x+Math.cos(t)*rx,y+Math.sin(t)*ry]); } c.path(q,m); }
  /* ---------- รูปแบน ---------- */
  const PT = [[[0,-1],[.95,.75],[-.95,.75]],[[-.85,-.85],[.85,-.85],[.85,.85],[-.85,.85]]], PV = [[[-.9,-.7],[-.9,.8],[1,.8]],[[-1.15,-.6],[1.15,-.6],[1.15,.6],[-1.15,.6]]];
  const pts = (i,x,y,s,a=0,v) => (v?PV:PT)[i].map(([u,w]) => { const t = a*Math.PI/180; return [x+(u*Math.cos(t)-w*Math.sin(t))*s, y+(u*Math.sin(t)+w*Math.cos(t))*s]; });
  function flat(c, i, x, y, s, p=1, col=KC[i], a=0, v){ if(i>1) c.ellipse(x,y,i===3?s*1.15:s*.95,i===3?s*.62:s*.95,{ ...o(col,p,6), f:tone(col) }); else { const q = pts(i,x,y,s,a,v); c.path(q.concat([q[0]]),{ ...o(col,p,6), f:tone(col) }); } }
  /* ---------- สิ่งของ: วาดทรงแล้วใส่รายละเอียด ---------- */
  const THINGS = [
    ['กล่องของขวัญ',0,(c,x,y,s,p) => { c.line(x-s*.27,y-s*.55,x-s*.27,y+s*.85,o(COL.R,p)); c.line(x-s*1.37,y+s*.15,x+s*.82,y+s*.15,o(COL.R,p)); }],
    ['ลูกบอล',1,(c,x,y,s,p) => { arcv(c,x-s*1.1,y,s*.8,s*.9,-50,50,o(WH,p,7)); arcv(c,x+s*1.1,y,s*.8,s*.9,130,230,o(WH,p,7)); }],
    ['กลอง',2,(c,x,y,s,p) => c.path([[x-s*.65,y-s*.6],[x-s*.33,y+s*.9],[x,y-s*.5],[x+s*.33,y+s*.9],[x+s*.65,y-s*.6]],o(COL.R,p))],
    ['หมวกวันเกิด',3,(c,x,y,s,p) => { c.ellipse(x,y-s*1.12,s*.13,s*.13,o(COL.Y,p)); [[-.1,0],[.2,.4],[-.3,.5]].forEach(([u,w]) => c.ellipse(x+u*s,y+w*s,s*.08,s*.08,{ ...o(WH,p), f:WH })); }],
    ['กล่องรองเท้า',0,(c,x,y,s,p) => { c.line(x-s*1.37,y-s*.2,x+s*.82,y-s*.2,o(COL.W,p)); c.line(x+s*.82,y-s*.2,x+s*1.37,y-s*.65,o(COL.W,p)); }],
    ['ส้ม',1,(c,x,y,s,p) => { c.line(x,y-s,x+s*.05,y-s*1.25,o(COL.W,p)); c.ellipse(x+s*.35,y-s*1.15,s*.28,s*.13,{ ...o(LF,p), f:'#8FCBAE' }); }],
    ['กระป๋องน้ำ',2,(c,x,y,s,p) => { arcv(c,x,y-s*.3,s*.65,s*.24,0,180,o(WH,p,8)); arcv(c,x,y+s*.3,s*.65,s*.24,0,180,o(WH,p,8)); }],
    ['กรวยจราจร',3,(c,x,y,s,p) => { c.line(x-s*.27,y-s*.35,x+s*.27,y-s*.35,o(WH,p,10)); c.line(x-s*.47,y+.15*s,x+s*.47,y+.15*s,o(WH,p,10)); }],
  ];
  const obj = (c, k, x, y, s, p=1) => { const t = THINGS[k]; solid(c,t[1],x,y,s,p,KC[t[1]],k===1?'n':0); t[2](c,x,y,s,p); };

  /* ================= ซิม 1: จับคู่สิ่งของกับทรง ================= */
  function sortSim(box, L){
    const g = L.stage(box, 'สิ่งของหนึ่งชิ้นด้านบน แตะทรงด้านล่างที่คล้ายกัน', true), b = CHALK.board(g.cv); let q, at, hit, state, timer = 0; const X = i => 130+i*247;
    const draw = () => b.draw(c => { c.line(20,300,980,300,{ w:3, a:.5 }); SOL.forEach((n,i) => { solid(c,i,X(i),415,68); c.text(i?n:'ทรงสี่เหลี่ยม', X(i), 530, { size:34, c:KC[i] }); if(!i) c.text('มุมฉาก', X(0), 568, { size:34, c:KC[0] }); });
      if(hit!=null) c.rect(X(hit)-115,318,230,268,{ c:state==='ok'?COL.Y:COL.R, w:6 });
      if(at<q.length){ obj(c,q[at],500,150,92); c.text(THINGS[q[at]][0], 655, 165, { size:46, align:'left' }); c.text((at+1)+' / '+q.length, 90, 60, { size:40, c:COL.O }); } else c.text('จับคู่ครบแล้ว', 500, 180, { size:80, c:COL.Y }); });
    const say = () => at<q.length ? g.tell(THINGS[q[at]][0]+'มีรูปร่างคล้ายทรงใด', 'แตะทรงที่คล้ายกันในแถวล่าง', THINGS[q[at]][0]) : g.tell('ครบ 6 ชิ้นแล้ว ลองหาของในบ้านที่คล้ายแต่ละทรง');
    function start(){ clearTimeout(timer); timer = 0; q = some([0,1,2,3,4,5,6,7],6); at = 0; hit = null; state = ''; again.className = ''; say(); draw(); }
    g.cv.onpointerdown = e => { if(at>=q.length || timer) return; const [x,y] = b.pos(e); if(y<300) return; const i = Math.min(3,Math.floor(x/250)), w = THINGS[q[at]][1]; hit = i;
      if(i!==w){ state = 'no'; draw(); g.tell(['ทรงนี้มีหน้าเรียบเป็นรูปสี่เหลี่ยม','ทรงนี้กลมทั้งลูก','ทรงนี้มีหน้าวงกลมสองข้าง','ทรงนี้มียอดแหลม'][i]+' ลองเทียบกับ'+THINGS[q[at]][0]+'อีกครั้ง'); return; }
      state = 'ok'; draw(); g.tell('ถูกแล้ว '+THINGS[q[at]][0]+'คล้าย'+SOL[w]); timer = setTimeout(() => { timer = 0; at++; hit = null; if(at===q.length){ L.done('sort','จับคู่สิ่งของกับทรง'); again.className = 'main'; } say(); draw(); }, 1100); };
    const again = L.button('เล่นใหม่','',start); g.acts.append(again); start(); window.__sim = { get s(){ return { at, n:q.length, want:at<q.length?THINGS[q[at]][1]:-1, x:at<q.length?X(THINGS[q[at]][1]):0, busy:!!timer }; } }; return () => { clearTimeout(timer); b.stop(); };
  }

  /* ================= ซิม 2: แตะมุมและด้าน ================= */
  function sideSim(box, L){
    const g = L.stage(box, 'รูปหนึ่งรูป แตะที่มุมทุกมุม แล้วแตะที่ด้านทุกด้าน', true), b = CHALK.board(g.cv); let i, P, mode, got, round = 0, bag = [], solved = 0;
    const mid = k => { const a = P[k], d = P[(k+1)%P.length]; return [(a[0]+d[0])/2,(a[1]+d[1])/2]; };
    const draw = () => b.draw(c => { if(i<2){ P.forEach((a,k) => { const d = P[(k+1)%P.length]; c.line(...a,...d,{ c:mode==='side'&&got.includes(k)||mode==='end'?COL.B:COL.W, w:9 }); });
        P.forEach((a,k) => { if(mode!=='corner' || got.includes(k)) c.ellipse(a[0],a[1],20,20,{ c:COL.O, w:7 }); }); } else flat(c,i,370,300,200,1,COL.W);
      const m = i<2 ? (mode==='corner'?got.length:P.length) : mode==='end'?0:'?', s = i<2 ? (mode==='side'?got.length:mode==='end'?P.length:0) : mode==='end'?0:'?';
      c.text('มุม', 790, 130, { size:52, c:COL.O }); c.text(String(m), 790, 235, { size:100, c:COL.O }); c.text('ด้าน', 790, 350, { size:52, c:COL.B }); c.text(String(s), 790, 455, { size:100, c:COL.B }); if(mode==='end') c.text(FLAT[i], 790, 555, { size:50, c:COL.Y }); });
    function start(){ if(!bag.length) bag = round++ ? some([0,1,0,1,2,3],6) : [0,1,2]; i = bag.shift(); P = i<2 ? pts(i,370,300,i?190:215,pick([0,0,15,-20,35]),R(0,1)) : []; got = []; mode = i<2?'corner':'round';
      i<2 ? g.tell('รูปนี้มีกี่มุม', 'แตะที่มุมให้ครบทุกมุม', 'กี่มุม') : g.tell('รูปนี้มีมุมหรือด้านไหม', 'มองรอบขอบของรูป แล้วกดปุ่มตอบด้านล่าง'); g.acts.replaceChildren(...(i<2?[]:[L.button('ไม่มีมุม ไม่มีด้าน','main',() => end()), L.button('มี 1 ด้าน','',() => g.tell('ขอบโค้งตลอด ด้านต้องเป็นเส้นตรง'))]), L.button('รูปใหม่','',start)); draw(); }
    function end(){ mode = 'end'; draw(); solved++; g.tell(i<2 ? 'ถูกแล้ว '+FLAT[i]+'มี '+P.length+' มุม '+P.length+' ด้าน' : 'ถูกแล้ว '+FLAT[i]+'ขอบโค้งตลอด ไม่มีมุมและไม่มีด้าน'); if(solved>=3) L.done('side','แตะมุมและด้าน'); g.acts.replaceChildren(L.button('รูปต่อไป','main',start)); }
    g.cv.onpointerdown = e => { if(i>1 || mode==='end') return; const p = b.pos(e), T = P.map((a,k) => mode==='corner'?a:mid(k)), k = T.map((t,j) => [Math.hypot(t[0]-p[0],t[1]-p[1]),j]).sort((a,d) => a[0]-d[0])[0]; if(k[0]>85){ g.tell(mode==='corner'?'มุมคือจุดที่ด้านสองด้านมาเจอกัน':'ด้านคือเส้นตรงระหว่างมุม แตะตรงกลางเส้น'); return; } if(got.includes(k[1])){ g.tell('นับจุดนี้ไปแล้ว หาจุดอื่น'); return; }
      got.push(k[1]); if(got.length===P.length){ if(mode==='corner'){ mode = 'side'; got = []; g.tell('รูปนี้มีกี่ด้าน', 'แตะที่เส้นให้ครบทุกด้าน', 'กี่ด้าน'); g.tell('ถูกแล้ว มี '+P.length+' มุม ต่อไปแตะที่เส้นให้ครบทุกด้าน'); } else return end(); } else g.tell('นับได้ '+got.length+' '+(mode==='corner'?'มุม':'ด้าน')); draw(); };
    start(); window.__sim = { get s(){ return { i, mode, P, mids:P.map((_,k) => mid(k)), got, solved }; } }; return b.stop;
  }

  /* ================= ซิม 3: สร้างแบบรูปซ้ำ ================= */
  const one = (c, u, x, y, s, p=1) => flat(c,u.k,x,y,s*(u.z||1),p,u.c);
  function unit(t){ const [k,m] = some([0,1,2,3],2), [a,d] = some([COL.Y,COL.B,COL.O,COL.R],2); return t==='shape' ? [{k,c:a},{k:m,c:a}] : t==='color' ? [{k,c:a},{k,c:d}] : mix([{k,c:a,z:1},{k,c:a,z:.5}]); }
  function patSim(box, L){
    const g = L.stage(box, 'ต่อแบบรูปซ้ำ แตะรูปที่ต้องวางต่อจากแถวด้านล่าง', true), b = CHALK.board(g.cv); let u, row, ch, round = 0, t, shake; const X = i => 95+i*116;
    const draw = () => b.draw(c => { for(let i=0;i<8;i++) c.rect(X(i)-52,95,104,120,{ w:3, a:i===row.length?1:.4, c:i===row.length?COL.Y:COL.W }); row.forEach((k,i) => one(c,u[k],X(i),155,40)); c.line(20,300,980,300,{ w:3, a:.5 });
      ch.forEach((v,i) => { one(c,v,200+i*300,440,78); if(shake===i) cross(c,200+i*300,440,40); }); });
    function start(){ t = ['shape','color','size'][round++%3]; u = unit(t); row = [0,1,0,1]; shake = null; const o = t==='size' ? { k:until(() => R(0,3), k => k!==u[0].k), c:u[0].c } : { k:until(() => R(0,3), k => !u.some(v => v.k===k)), c:u[0].c }; ch = mix([u[0],u[1],o]); again.className = ''; g.tell('รูปต่อไปคือรูปใด', 'ดูแถวบนว่าอะไรซ้ำกัน แล้วแตะรูปในแถวล่าง'); draw(); }
    g.cv.onpointerdown = e => { if(row.length>=8) return; const [x,y] = b.pos(e); if(y<300) return; const i = Math.min(2,Math.max(0,Math.floor((x-50)/300))), w = u[row.length%2];
      if(ch[i]!==w){ shake = i; draw(); g.tell('ยังไม่ใช่ ดูรูปสุดท้ายในแถว แล้วดูว่าก่อนหน้านี้อะไรตามมา'); return; }
      shake = null; row.push(row.length%2); if(row.length===8){ g.tell('ครบแล้ว ชุดละ 2 รูป ซ้ำกัน 4 ชุด เปลี่ยนที่'+{ shape:'รูปร่าง', color:'สี', size:'ขนาด' }[t]); L.done('pattern','สร้างแบบรูปซ้ำ'); again.className = 'main'; } else g.tell('ถูกแล้ว ต่อไปรูปที่ '+(row.length+1)+' แตะในแถวล่าง'); draw(); };
    const again = L.button('แบบรูปใหม่','',start); g.acts.append(again); start(); window.__sim = { get s(){ return { n:row.length, x:200+300*ch.indexOf(u[row.length%2]) }; } }; return b.stop;
  }

  /* ================= เข้าใจ ================= */
  const lab = (c, t, x, y, p, col, size=44) => c.text(t, x, y, { size, c:col||COL.W, p });
  const pat = (c, u, n, y, p, s=46, miss) => { for(let i=0;i<n;i++){ const x = 500+(i-(n-1)/2)*(900/n), q = sub(p,i*.7,n); if(i===miss){ c.rect(x-52,y-58,104,116,{ c:COL.R, w:5, p:q }); c.text('?', x, y+22, { size:70, c:COL.R, p:q }); } else one(c,u[i%2],x,y,s,q); } };
  const A = [{k:0,c:COL.Y},{k:2,c:COL.Y}], B2 = [{k:1,c:COL.B},{k:1,c:COL.O}], S2 = [{k:2,c:COL.B,z:1},{k:2,c:COL.B,z:.5}];
  const brace = (c, x1, x2, y, p) => { c.path([[x1,y],[x1,y+22],[x2,y+22],[x2,y]],{ c:COL.R, w:5, p }); };
  const sten = (c, i, p) => { c.rect(250,110,500,330,{ c:COL.W, w:7, p }); c.rect(262,122,476,306,{ c:COL.W, w:3, a:.5, p }); flat(c,i,500,280,115,p,COL.B); };
  const topics = [
    { no:'9.1', name:'ทรงสี่เหลี่ยมมุมฉาก ทรงกลม ทรงกระบอก และกรวย', sum:'ดูที่หน้าและความโค้ง ทรงสี่เหลี่ยมมุมฉากมีหน้าเรียบทุกด้าน ทรงกลมไม่มีหน้าเรียบ ทรงกระบอกมีหน้าวงกลมสองข้าง กรวยมียอดแหลม', steps:[
        { say:'ทรงสี่เหลี่ยมมุมฉาก ทุกหน้าเรียบ และเป็นรูปสี่เหลี่ยม', ms:1500 }, { say:'ทรงกลม กลมทั้งลูก ไม่มีหน้าเรียบเลย', ms:1300 }, { say:'ทรงกระบอก มีหน้าเรียบเป็นวงกลมสองข้าง ตรงกลางโค้ง', ms:1500 }, { say:'กรวย มีหน้าเรียบเป็นวงกลมหนึ่งหน้า อีกข้างเป็นยอดแหลม', ms:1500 }, { say:'ทรงกระบอกวางนอน ก็ยังเป็นทรงกระบอก กรวยกลับหัว ก็ยังเป็นกรวย', ms:1700 } ],
      draw(c,P,s){ if(s<4){ solid(c,s,500,250,s===0?125:150,P(s)); lab(c,SOL[s],500,530,sub(P(s),1,2),KC[s],72); } else { solid(c,2,280,240,140,sub(P(4),0,2),COL.B,true); solid(c,3,720,240,140,sub(P(4),1,2),COL.R,true); lab(c,'ทรงกระบอก',280,480,sub(P(4),.6,2),COL.B,60); lab(c,'กรวย',720,480,sub(P(4),1.5,2),COL.R,60); } } },
    { no:'9.2', name:'สิ่งต่าง ๆ รอบตัวกับทรงเรขาคณิต', sum:'มองรูปร่างของสิ่งของ ไม่สนใจสีหรือลวดลาย แล้วเทียบกับทรงทั้งสี่', steps:[0,1,2,3].map(i => ({ say:THINGS[i][0]+'กับ'+THINGS[i+4][0]+' มีรูปร่างคล้าย'+SOL[i], ms:2000 })),
      draw(c,P,s){ const p = P(s); obj(c,s,240,190,95,sub(p,0,3)); obj(c,s+4,760,190,95,sub(p,.7,3)); lab(c,THINGS[s][0],240,350,sub(p,.6,3)); lab(c,THINGS[s+4][0],760,350,sub(p,1.2,3)); c.arrow(500,250,500,370,{ c:COL.O, w:6, p:sub(p,1.7,3) }); lab(c,SOL[s],500,480,sub(p,2,3),KC[s],70); } },
    { no:'9.3', name:'รูปสามเหลี่ยม รูปสี่เหลี่ยม วงกลม และวงรี', sum:'จำชื่อจากรูปร่าง รูปจะเล็ก ใหญ่ หรือหมุนไปทางใด ก็ยังชื่อเดิม วงกลมกลมเท่ากันทุกทาง วงรียาวกว่าไปทางหนึ่ง', steps:[
        { say:'รูปสามเหลี่ยม รูปสี่เหลี่ยม วงกลม และวงรี', ms:2200 }, { say:'ทั้งสามรูปนี้เป็นรูปสามเหลี่ยม แม้จะหมุนหรือขนาดไม่เท่ากัน', ms:1800 }, { say:'ทั้งสามรูปนี้เป็นรูปสี่เหลี่ยม', ms:1700 }, { say:'วงกลมกลมเท่ากันทุกทาง วงรียาวไปทางหนึ่งมากกว่า', ms:1700 }, { say:'หน้าเรียบของกล่องเป็นรูปสี่เหลี่ยม หน้าเรียบของกระป๋องเป็นวงกลม', ms:1900 } ],
      draw(c,P,s){ const p = P(s); if(s===0) FLAT.forEach((n,i) => { flat(c,i,135+i*243,230,85,sub(p,i,4)); lab(c,n,135+i*243,420,sub(p,i+.3,4),KC[i],35); });
        else if(s<3){ const i = s-1; [[210,120,0,0],[500,85,40,0],[790,120,i?-15:0,1]].forEach(([x,z,a,v],k) => flat(c,i,x,240,z,sub(p,k,3),[COL.Y,COL.B,COL.O][k],a,v)); lab(c,FLAT[i],500,500,sub(p,2,3),COL.W,72); }
        else if(s===3){ flat(c,2,270,240,130,sub(p,0,2)); flat(c,3,730,240,140,sub(p,1,2)); c.line(146,240,394,240,{ c:COL.W, w:4, p:sub(p,1,3) }); c.line(270,116,270,364,{ c:COL.W, w:4, p:sub(p,1,3) }); c.line(569,240,891,240,{ c:COL.W, w:4, p:sub(p,2,3) }); c.line(730,153,730,327,{ c:COL.W, w:4, p:sub(p,2,3) }); lab(c,'วงกลม',270,480,sub(p,1,2),COL.B,60); lab(c,'วงรี',730,480,sub(p,1.5,2),COL.R,60); }
        else { solid(c,0,220,200,95,sub(p,0,4)); c.arrow(370,200,520,200,{ c:COL.W, w:5, p:sub(p,1,4) }); flat(c,1,640,200,85,sub(p,1,4)); lab(c,FLAT[1],850,215,sub(p,1.5,4),COL.O,40); solid(c,2,220,450,95,sub(p,2,4)); c.arrow(370,450,520,450,{ c:COL.W, w:5, p:sub(p,3,4) }); flat(c,2,640,450,85,sub(p,3,4)); lab(c,FLAT[2],850,465,sub(p,3.2,4),COL.B,40); } } },
    { no:'9.4', name:'ลักษณะของรูปสามเหลี่ยม รูปสี่เหลี่ยม วงกลม และวงรี', sum:'รูปสามเหลี่ยมมี 3 ด้าน 3 มุม รูปสี่เหลี่ยมมี 4 ด้าน 4 มุม วงกลมและวงรีไม่มีด้านและไม่มีมุม', steps:[
        { say:'ด้านคือเส้นตรงที่เป็นขอบ มุมคือจุดที่สองด้านมาเจอกัน', ms:1700 }, { say:'รูปสามเหลี่ยมมี 3 ด้าน 3 มุม', ms:2000 }, { say:'รูปสี่เหลี่ยมมี 4 ด้าน 4 มุม', ms:2200 }, { say:'วงกลมและวงรีขอบโค้งตลอด ไม่มีด้าน ไม่มีมุม', ms:1700 } ],
      draw(c,P,s){ const p = P(s); if(s===0){ c.line(250,420,480,140,{ c:COL.B, w:8, p:sub(p,0,3) }); c.line(480,140,760,420,{ c:COL.B, w:8, p:sub(p,.6,3) }); c.ellipse(480,140,30,30,{ c:COL.O, w:7, p:sub(p,1.4,3) }); lab(c,'มุม',480,80,sub(p,1.8,3),COL.O,60); lab(c,'ด้าน',290,250,sub(p,2,3),COL.B,60); lab(c,'ด้าน',710,250,sub(p,2,3),COL.B,60); }
        else if(s<3){ const i = s-1, q = pts(i,330,310,i?180:205), n = q.length; q.forEach((a,k) => { const d = q[(k+1)%n], m = [(a[0]+d[0])/2,(a[1]+d[1])/2], u = [m[0]-330,m[1]-(i?310:340)], z = Math.hypot(...u); c.line(...a,...d,{ c:COL.B, w:8, p:sub(p,k*.8,n+2) }); lab(c,String(k+1),m[0]+u[0]/z*42,m[1]+u[1]/z*42+16,sub(p,k*.8+.4,n+2),COL.B,46); c.ellipse(a[0],a[1],18,18,{ c:COL.O, w:7, p:sub(p,n*.8+k*.3,n+2) }); }); lab(c,n+' ด้าน',760,230,sub(p,2,4),COL.B,80); lab(c,n+' มุม',760,360,sub(p,3,4),COL.O,80); }
        else { flat(c,2,280,230,130,sub(p,0,3)); flat(c,3,720,230,140,sub(p,.6,3)); lab(c,'0 ด้าน 0 มุม',500,490,sub(p,1.8,3),COL.Y,84); } } },
    { no:'9.5', name:'การเขียนรูปโดยใช้แบบของรูป', sum:'วางแบบให้นิ่ง ลากเส้นตามขอบจนรอบ แล้วยกแบบออก จะได้รูปชนิดเดียวกับช่อง', steps:[ { say:'วางแบบของรูปลงบนกระดาษ แล้วกดให้นิ่ง', ms:1300 }, { say:'ลากเส้นตามขอบช่องจนรอบ กลับมาที่จุดเริ่ม', ms:2400 }, { say:'ยกแบบออก จะได้รูปสามเหลี่ยมขนาดเท่าช่อง', ms:1300 }, { say:'ใช้แบบหลายรูปต่อกัน ก็วาดเป็นบ้านได้', ms:2000 } ],
      draw(c,P,s){ const p = P(s); if(s<2) sten(c,0,s?1:p); if(s===1){ flat(c,0,500,280,115,p,COL.Y); const q = pts(0,500,280,115), k = Math.min(2.999,p*3), i = Math.floor(k), f = k-i, a = q[i], d = q[(i+1)%3], x = a[0]+(d[0]-a[0])*f, y = a[1]+(d[1]-a[1])*f; c.line(x,y,x+34,y-62,{ c:COL.O, w:12 }); }
        if(s===2){ flat(c,0,500,280,115,1,COL.Y); lab(c,'รูปสามเหลี่ยม',500,510,p,COL.Y,72); } if(s===3){ c.path([[500,60],[740,240],[260,240],[500,60]],{ c:COL.Y, w:7, f:tone(COL.Y), p:sub(p,0,4) }); c.rect(310,240,380,270,{ c:COL.O, w:7, f:tone(COL.O,1.5), p:sub(p,1,4) }); c.rect(560,320,90,190,{ c:COL.R, w:7, f:tone(COL.R), p:sub(p,2,4) }); c.ellipse(420,355,55,55,{ c:COL.B, w:7, f:tone(COL.B), p:sub(p,3,4) }); } } },
    { no:'9.6', name:'การเขียนรูปโดยใช้สิ่งของเป็นแบบ', sum:'เลือกสิ่งของที่มีหน้าเรียบ วางหน้าเรียบลงบนกระดาษ แล้วลากเส้นตามขอบ', steps:[ { say:'ทาบก้นกระป๋องแล้วลากตามขอบ ได้วงกลม', ms:1800 }, { say:'ทาบหน้าของกล่องแล้วลากตามขอบ ได้รูปสี่เหลี่ยม', ms:1800 }, { say:'ทาบก้นของกรวย ได้วงกลม ไม่ใช่รูปสามเหลี่ยม', ms:1800 }, { say:'ลูกบอลไม่มีหน้าเรียบ จึงใช้เป็นแบบไม่ได้', ms:1500 } ],
      draw(c,P,s){ const p = P(s), k = [6,0,3,1][s], r = [2,1,2][s]; obj(c,k,270,270,125,sub(p,0,2)); lab(c,THINGS[k][0],270,500,sub(p,.5,2),COL.W,50); if(s<3){ c.arrow(450,270,570,270,{ c:COL.W, w:6, p:sub(p,1,3) }); flat(c,r,750,270,105,sub(p,2,3),COL.Y); lab(c,FLAT[r],750,500,sub(p,2,3),COL.Y,56); } else { cross(c,750,260,80,sub(p,1,2)); lab(c,'ไม่มีหน้าเรียบ',750,500,sub(p,1,2),COL.R,52); } } },
    { no:'9.7', name:'แบบรูปซ้ำของรูปเรขาคณิตและรูปอื่น ๆ', sum:'หาชุดที่ซ้ำกันก่อน ดูว่าเปลี่ยนที่รูปร่าง สี หรือขนาด แล้วจึงบอกรูปต่อไป', steps:[ { say:'สามเหลี่ยม วงกลม สามเหลี่ยม วงกลม ชุดที่ซ้ำคือสามเหลี่ยมกับวงกลม เปลี่ยนที่รูปร่าง', ms:2600 }, { say:'รูปต่อไปต้องเป็นสามเหลี่ยม เพราะรูปสุดท้ายคือวงกลม', ms:1600 }, { say:'แบบรูปนี้รูปร่างเหมือนกัน แต่เปลี่ยนที่สี', ms:2300 }, { say:'แบบรูปนี้เปลี่ยนที่ขนาด ใหญ่ เล็ก ใหญ่ เล็ก', ms:2300 } ],
      draw(c,P,s){ const p = P(s); if(s<2){ pat(c,A,6,240,s?1:sub(p,0,1.4)); for(let k=0;k<3;k++) brace(c,75+k*300,325+k*300,325,s?1:sub(p,3+k*.5,5)); if(s) { c.arrow(500,480,620,480,{ c:COL.W, w:6, p:sub(p,0,2) }); lab(c,'ต่อไป',400,495,sub(p,0,2),COL.O,52); flat(c,0,720,470,62,sub(p,1,2)); } else lab(c,'ชุดละ 2 รูป',500,460,sub(p,4,5),COL.R,64); }
        else { pat(c,s===2?B2:S2,6,240,sub(p,0,1.4),58); lab(c,s===2?'เปลี่ยนที่สี':'เปลี่ยนที่ขนาด',500,470,sub(p,3,4),COL.Y,72); } } },
    { no:'9.8', name:'รูปที่หายไปในแบบรูปซ้ำ', sum:'ดูรูปที่อยู่ข้าง ๆ ช่องว่าง แล้วหาว่าในชุดเดียวกันต้องคู่กับรูปใด', steps:[ { say:'มีหนึ่งรูปหายไป หาชุดที่ซ้ำจากรูปที่เห็นก่อน', ms:2200 }, { say:'ชุดที่ซ้ำคือสามเหลี่ยมกับวงกลม ช่องนี้อยู่หลังสามเหลี่ยม', ms:1700 }, { say:'รูปที่หายไปจึงเป็นวงกลม', ms:1400 } ],
      draw(c,P,s){ const p = P(s); pat(c,A,6,230,s?1:sub(p,0,1.2),46,s===2&&p>.35?-1:3); if(s) { brace(c,75,325,320,s>1?1:sub(p,0,2)); brace(c,375,625,320,s>1?1:sub(p,1,2)); } if(s===2) lab(c,'วงกลม',500,480,sub(p,1,2),COL.Y,84); } },
    { no:'9.9', name:'การสร้างแบบรูปซ้ำ', sum:'เลือกรูปมา 2 แบบเป็นหนึ่งชุด วางชุดนั้นซ้ำโดยเรียงเหมือนเดิมทุกครั้ง', steps:[ { say:'เลือกมา 1 ชุด มีสี่เหลี่ยมสีฟ้ากับสี่เหลี่ยมสีส้ม', ms:1300 }, { say:'วางชุดเดิมต่อไปอีก 3 ชุด เรียงเหมือนเดิม', ms:2400 }, { say:'ถ้าสลับลำดับกลางทาง จะไม่เป็นแบบรูปซ้ำ', ms:2300 } ],
      draw(c,P,s){ const p = P(s); if(s===0){ one(c,B2[0],390,250,90,sub(p,0,2)); one(c,B2[1],610,250,90,sub(p,1,2)); lab(c,'1 ชุด',500,460,sub(p,1,2),COL.Y,72); } else if(s===1){ pat(c,B2,8,230,p,46); for(let k=0;k<4;k++) brace(c,60+k*225,265+k*225,320,sub(p,k+1,5)); } else { [0,1,1,0,0,1].forEach((k,i) => one(c,B2[k],125+i*150,220,50,sub(p,i*.6,5))); cross(c,500,440,55,sub(p,4,5)); } } },
    { no:'9.10', name:'การนำไปใช้', sum:'ใช้ชื่อทรง ชื่อรูป และแบบรูปซ้ำ อธิบายของรอบตัวได้ เช่น สร้อยลูกปัด ธงราว กระเบื้อง', steps:[ { say:'ร้อยลูกปัดกลมสองสีสลับกัน เป็นแบบรูปซ้ำที่เปลี่ยนสี', ms:2300 }, { say:'ธงราวรูปสามเหลี่ยม สลับใหญ่กับเล็ก', ms:2300 }, { say:'ปราสาทนี้ใช้ทรงสี่เหลี่ยมมุมฉาก ทรงกระบอก กรวย และทรงกลม', ms:2600 } ],
      draw(c,P,s){ const p = P(s); if(s===0){ c.path([[60,200],[280,300],[500,330],[720,300],[940,200]],{ c:COL.W, w:4, p:sub(p,0,4) }); [[130,238],[250,290],[375,318],[500,330],[625,318],[750,290],[870,238]].forEach(([x,y],i) => c.ellipse(x,y,42,42,{ c:i%2?COL.B:COL.R, w:8, f:tone(i%2?COL.B:COL.R), p:sub(p,.8+i*.4,4) })); }
        else if(s===1){ c.line(40,150,960,150,{ c:COL.W, w:5, p:sub(p,0,4) }); for(let i=0;i<7;i++){ const x = 110+i*130, z = i%2?32:55; c.path([[x-z,150],[x+z,150],[x,150+z*2.4],[x-z,150]],{ c:COL.Y, w:6, f:tone(COL.Y), p:sub(p,.8+i*.4,4) }); } }
        else { solid(c,0,500,430,110,sub(p,0,4)); solid(c,2,225,390,150,sub(p,1,4)); solid(c,2,780,390,150,sub(p,1,4)); solid(c,3,225,150,95,sub(p,2,4)); solid(c,3,780,150,95,sub(p,2,4)); solid(c,1,500,260,55,sub(p,3,4)); } } },
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch9', page:'math-ch9', subject:'คณิตศาสตร์', name:'บทที่ 9 รูปเรขาคณิต',
    sims:[{ name:'จับคู่สิ่งของกับทรง', mount:sortSim },{ name:'แตะมุมและด้าน', mount:sideSim },{ name:'สร้างแบบรูปซ้ำ', mount:patSim }], topics, gen:CH9,
    home:'เดินหาของในบ้านที่คล้ายทรงสี่เหลี่ยมมุมฉาก ทรงกลม ทรงกระบอก และกรวย อย่างละหนึ่งชิ้น แล้ววางช้อนกับส้อมสลับกันให้ลูกบอกว่าอันต่อไปคืออะไร',
  }));
})();
