/* บทที่ 8: ซิมชอล์ก 3 อัน (จัดชั้นวางของ · แข่งวิ่ง · แถวโยนบอล) และภาพอธิบายทีละขั้น 4 เรื่องตามหนังสือเรียน */
(function(){
  const { COL, clamp } = CHALK, { R, some, thing, kid, cross, THING, sub, line } = KIT, KEYS = Object.keys(THING);
  const SD = ['ข้างซ้าย','ตรงกลาง','ข้างขวา'], KC = [COL.Y,COL.B,COL.O,COL.R], CN = ['เสื้อเหลือง','เสื้อฟ้า','เสื้อส้ม','เสื้อแดง'];

  /* ชั้นวาง 3×3: ช่องกว้าง w สูง h มุมซ้ายบน x y */
  function shelf(c, x, y, w, h, p=1, rows=3, cols=3, num=true){
    c.rect(x,y,w*cols,h*rows,{ c:COL.W, w:7, p, f:'#FBE6C4' }); for(let i=1;i<rows;i++) c.line(x,y+i*h,x+w*cols,y+i*h,{ c:COL.W, w:6, p });
    if(num) for(let i=0;i<rows;i++) c.text('ชั้นที่ '+(rows-i), x-22, y+i*h+h*.6, { size:34, c:COL.O, align:'right', p });
  }

  /* ================= ซิม 1: จัดชั้นวางของ ================= */
  function shelfSim(box, L){
    const g = L.stage(box, 'ชั้นวางของสามชั้น แตะช่องที่ต้องวางของ', true), b = CHALK.board(g.cv), X = 170, Y = 60, W = 165, H = 160;
    let list, at, put, bad;
    const want = () => list[at], where = q => 'ชั้นที่ '+(3-Math.floor(q.cell/3))+' '+SD[q.cell%3];
    const draw = () => b.draw(c => { shelf(c,X,Y,W,H); SD.forEach((t,i) => c.text(t.replace('ข้าง',''), X+W*(i+.5), 44, { size:32, c:COL.B }));
      put.forEach(q => thing(c, q.k, X+W*(q.cell%3+.5), Y+H*(Math.floor(q.cell/3)+.52), 46));
      if(bad!=null) cross(c, X+W*(bad%3+.5), Y+H*(Math.floor(bad/3)+.5), 34);
      if(at<list.length){ c.text('ต้องวาง', 832, 150, { size:40 }); thing(c, want().k, 832, 265, 66); c.text(THING[want().k], 832, 400, { size:44, c:COL.Y }); c.text((at+1)+' / '+list.length, 832, 480, { size:36, c:COL.O }); }
      else { c.text('ครบแล้ว', 832, 300, { size:58, c:COL.Y }); } });
    const say = () => at<list.length ? g.tell('วาง'+THING[want().k]+'ที่ '+where(want()), 'แตะช่องในชั้นวาง ชั้นที่ 1 อยู่ล่างสุด', where(want())) : g.tell('วางครบทุกชิ้น ลองเล่าให้ฟังว่าแต่ละชิ้นอยู่ตรงไหน');
    function start(){ const cells = some([0,1,2,3,4,5,6,7,8],4); list = some(KEYS,4).map((k,i) => ({ k, cell:cells[i] })); at = 0; put = []; bad = null; again.className = ''; say(); draw(); }
    g.cv.onpointerdown = e => { if(at>=list.length) return; const [x,y] = b.pos(e), q = Math.floor((x-X)/W), r = Math.floor((y-Y)/H); if(q<0||q>2||r<0||r>2) return; const cell = r*3+q, w = want().cell;
      if(put.some(v => v.cell===cell)){ g.tell('ช่องนี้มีของแล้ว ลองดูช่องอื่น'); return; }
      if(cell!==w){ bad = cell; draw(); g.tell(r!==Math.floor(w/3) ? 'ยังไม่ใช่ชั้นนี้ นับชั้นที่ 1 จากล่างขึ้นบน' : 'ชั้นถูกแล้ว ดูซ้าย กลาง ขวาอีกครั้ง'); return; }
      bad = null; put.push(want()); at++; if(at===list.length){ L.done('shelf','จัดชั้นวางของ'); again.className = 'main'; } say(); draw(); };
    const again = L.button('จัดใหม่','',start); g.acts.append(again); start(); window.__sim = { get s(){ return { at, want:want()&&want().cell, X, Y, W, H }; } }; return b.stop;
  }

  /* ================= ซิม 2: แข่งวิ่ง ================= */
  function raceSim(box, L){
    const g = L.stage(box, 'เด็กสี่คนวิ่งไปเส้นชัยทางขวา แตะตามอันดับที่', true), b = CHALK.board(g.cv); let sp, state, next, prog = 0;
    const X = i => 90+prog*sp[i]*770, order = () => [0,1,2,3].sort((p,q) => sp[q]-sp[p]);
    const paint = c => { c.line(900,20,900,585,{ c:COL.R, w:8 }); c.text('เส้นชัย', 950, 60, { size:25, c:COL.R });
      for(let i=0;i<4;i++){ c.line(40,150+i*142,880,150+i*142,{ w:3, a:.5 }); kid(c, X(i), 148+i*142, 128, KC[i], 1, '', { pose:state==='ready'?'':state==='end'&&order()[0]===i?'yay':'run' }); const k = order().indexOf(i); if(state==='ask' && k<next || state==='end') c.text('ที่ '+(k+1), X(i)-105>60?X(i)-95:X(i)+105, 105+i*142, { size:48, c:KC[i] }); } };
    const draw = () => b.draw(paint);
    function start(){ sp = some([.52,.66,.8,.94],4); prog = 0; state = 'ready'; next = 0; g.tell('ใครวิ่งได้อันดับที่ 1', 'กดปุ่ม เริ่มวิ่ง แล้วดูว่าใครอยู่ใกล้เส้นชัยที่สุด', 'อันดับที่ 1'); g.acts.replaceChildren(L.button('เริ่มวิ่ง','main',run)); draw(); }
    function run(){ state = 'run'; g.acts.replaceChildren(); g.tell('วิ่งแล้ว ดูให้ดีว่าใครอยู่ใกล้เส้นชัยที่สุด'); b.play(1700, (c,t) => { prog = clamp(t); paint(c); }, () => { prog = 1; state = 'ask'; g.tell('ใครได้อันดับที่ 1', 'แตะคนที่อยู่ใกล้เส้นชัยที่สุด', 'อันดับที่ 1'); g.acts.replaceChildren(L.button('แข่งใหม่','',start)); draw(); }); }
    g.cv.onpointerdown = e => { if(state!=='ask') return; const y = b.pos(e)[1], i = Math.min(3,Math.max(0,Math.floor((y-14)/142))), k = order().indexOf(i);
      if(k<next){ g.tell(CN[i]+'ได้ที่ '+(k+1)+' ไปแล้ว'); return; }
      if(k!==next){ g.tell('มีคนที่อยู่ใกล้เส้นชัยกว่า'+CN[i]+' ลองดูอีกครั้ง'); return; }
      next++; if(next===4){ state = 'end'; g.tell('ครบแล้ว '+order().map((v,j) => 'ที่ '+(j+1)+' '+CN[v]).join(' · ')); L.done('race','แข่งวิ่ง'); g.acts.replaceChildren(L.button('แข่งใหม่','main',start)); } else { g.tell('ใครได้อันดับที่ '+(next+1), 'แตะที่ตัวคน', 'อันดับที่ '+(next+1)); g.tell('ถูกแล้ว '+CN[i]+'ได้ที่ '+next+' แตะคนต่อไปได้เลย'); } draw(); };
    start(); window.__sim = { get s(){ return { state, next, order:order() }; } }; return b.stop;
  }

  /* ================= ซิม 3: แถวโยนบอล ================= */
  function queueSim(box, L){
    const g = L.stage(box, 'แถวเด็กห้าคน แตะคนตามลำดับที่ แล้วคนหน้าสุดไปต่อท้ายแถว', true), b = CHALK.board(g.cv); let q, left, n, won, timer = 0;
    const COLS = [COL.Y,COL.B,COL.O,COL.R,COL.W], LB = ['ก','ข','ค','ง','จ'], X = k => left ? 250+k*160 : 750-k*160;       /* k = ลำดับจากหัวแถว เริ่ม 0 */
    const draw = hit => b.draw(c => { c.line(30,470,970,470,{ w:4, a:.7 }); const hx = left?95:905; c.text('หัวแถว', hx, 215, { size:40, c:COL.O }); c.arrow(hx,235,hx,300,{ c:COL.O, w:6 }); thing(c,'ball',hx,410,44);
      q.forEach((v,k) => { kid(c, X(k), 462, 235, COLS[v], 1, LB[v], { flip:left }); if(hit!=null && k<=hit) c.text(String(k+1), X(k), 545, { size:56, c:k===hit?COL.Y:COL.W }); }); c.text('ได้แล้ว '+won+' / 5', 500, 70, { size:42, c:COL.B }); });
    const ask = () => { n = R(1,5); g.tell('คนที่ '+n+' นับจากหัวแถว คือใคร', 'แตะที่ตัวคน เริ่มนับ 1 ที่หัวแถว', 'คนที่ '+n); draw(); };
    function start(){ clearTimeout(timer); q = some([0,1,2,3,4],5); left = Math.random()<.5; won = 0; again.className = ''; timer = 0; ask(); }
    g.cv.onpointerdown = e => { if(won>=5 || timer) return; const x = b.pos(e)[0], k = [0,1,2,3,4].sort((p,r) => Math.abs(X(p)-x)-Math.abs(X(r)-x))[0]; if(Math.abs(X(k)-x)>80) return;
      if(k!==n-1){ draw(k); g.tell(k===5-n ? 'คนนี้คือคนที่ '+n+' ถ้านับจากท้ายแถว ต้องเริ่มที่หัวแถว' : 'คนนี้คือคนที่ '+(k+1)+' ลองนับใหม่จากหัวแถว'); return; }
      won++; draw(k); if(won===5){ g.tell('เก่งมาก นับจากหัวแถวถูกครบ 5 ครั้ง'); L.done('queue','แถวโยนบอล'); again.className = 'main'; return; }
      g.tell('ถูกแล้ว '+LB[q[k]]+' เป็นคนที่ '+n+' คนหน้าสุดโยนบอลแล้วไปต่อท้ายแถว'); timer = setTimeout(() => { timer = 0; q.push(q.shift()); if(won===3) left = !left; ask(); }, 1500); };
    const again = L.button('เริ่มใหม่','',start); g.acts.append(again); start(); window.__sim = { get s(){ return { n, left, won, busy:!!timer, xs:[0,1,2,3,4].map(X) }; } }; return () => { clearTimeout(timer); b.stop(); };
  }

  /* ================= เข้าใจ ================= */
  const Q = (c, cols, y, h, p, labels) => cols.forEach((v,i) => kid(c, 200+i*150, y, h, v, sub(p,i*.6,cols.length*.6+1), labels&&labels[i], { flip:true }));
  function runners(c, d, p, rank){ c.line(890,40,890,470,{ c:COL.R, w:8, p:sub(p,0,2) }); c.text('เส้นชัย', 890, 515, { size:36, c:COL.R, p:sub(p,0,2) }); d.forEach((v,i) => { c.line(60,170+i*145,870,170+i*145,{ w:3, a:.5, p:sub(p,0,2) }); kid(c, 90+v*760, 168+i*145, 125, KC[i], sub(p,.3,2), '', { pose:'run' }); if(rank) c.text('ที่ '+rank[0][i], 90+v*760-(v<.2?-100:100), 120+i*145, { size:48, c:KC[i], p:sub(rank[1],rank[0][i]-1,3) }); }); }
  function podium(c, p, cols){ [[500,250,1],[330,310,2],[670,350,3]].forEach(([x,y,n],i) => { const q = sub(p,i,3); c.rect(x-80,y,160,500-y,{ c:COL.W, w:6, p:q, f:['#F8D977','#DDE3EA','#EBBE93'][i] }); c.text(String(n), x, y+80, { size:64, c:COL.O, p:q }); kid(c, x, y-6, 165, cols[i], q, '', { pose:'yay' }); }); }
  function score(c, rows, p, head, last){ const xs = last ? [170,400,620,850] : [260,560,820]; head.forEach((h,i) => c.text(h, xs[i], 80, { size:38, c:COL.O, p:sub(p,0,3) })); c.line(80,105,940,105,{ w:4, p:sub(p,0,3) });
    rows.forEach((r,k) => r.forEach((v,i) => { const end = i===r.length-1; c.text(String(v), xs[i], 185+k*105, { size:56, c:i?(end?COL.Y:COL.W):KC[k], p:sub(p,end?1.5+k*.4:.4+k*.3,3) }); })); }
  const topics = [
    { no:'8.1', name:'บอกตำแหน่งของสิ่งต่าง ๆ', sum:'บอกตำแหน่งด้วยคำว่า ซ้าย ขวา บน ล่าง ข้างหน้า ข้างหลัง และ ระหว่าง ต้องบอกด้วยว่าเทียบกับสิ่งใด', steps:[
        { say:'ลูกบอลอยู่ข้างซ้ายของถ้วย ดาวอยู่ข้างขวาของถ้วย', ms:1700 }, { say:'ถ้วยอยู่ระหว่างลูกบอลกับดาว คือมีของอยู่สองข้าง', ms:1500 }, { say:'ในแถว คนที่อยู่ใกล้หัวแถวกว่าคือคนข้างหน้า คนที่อยู่ถัดไปคือคนข้างหลัง', ms:1900 }, { say:'ตั้งแต่ ข ถึง ง ต้องนับทั้ง ข และ ง ได้ 3 คน', ms:1500 }, { say:'บนชั้นวางของ บอกชั้นก่อน แล้วบอกข้าง หนังสืออยู่ชั้นบน ข้างขวา', ms:1700 } ],
      draw(c,P,s){ const p = P(s);
        if(s<2){ const q = s?1:p; ['ball','cup','star'].forEach((k,i) => thing(c,k,230+i*270,240,80,sub(q,i,3.5)));
          if(!s){ c.text('ข้างซ้าย', 230, 420, { size:56, c:COL.O, p:sub(p,2,3.5) }); c.text('ข้างขวา', 770, 420, { size:56, c:COL.Y, p:sub(p,2.5,3.5) }); } else { c.rect(370,120,260,240,{ c:COL.R, w:6, p }); c.arrow(500,470,330,390,{ c:COL.O, w:6, p }); c.arrow(500,470,670,390,{ c:COL.O, w:6, p }); c.text('ระหว่าง', 500, 530, { size:64, c:COL.Y, p }); } }
        else if(s<4){ const q = s===2?p:1; c.text('หัวแถว', 68, 270, { size:34, c:COL.O, p:q }); Q(c, [COL.Y,COL.B,COL.O,COL.R,COL.W], 430, 220, q, ['ก','ข','ค','ง','จ']); c.line(40,436,960,436,{ w:4, a:.6, p:q });
          if(s===2){ c.arrow(470,170,370,170,{ c:COL.Y, w:6, p:sub(p,2,3) }); c.text('ข้างหน้า ค', 330, 130, { size:42, c:COL.Y, p:sub(p,2,3) }); c.arrow(530,170,630,170,{ c:COL.B, w:6, p:sub(p,2,3) }); c.text('ข้างหลัง ค', 680, 130, { size:42, c:COL.B, p:sub(p,2,3) }); }
          else { c.rect(275,190,450,262,{ c:COL.Y, w:6, p }); [1,2,3].forEach(k => c.text(String(k), 200+k*150, 520, { size:64, c:COL.Y, p:sub(p,k-.5,3.5) })); } }
        else { shelf(c,250,60,190,160,sub(p,0,2)); [['book',2,0],['flower',0,1],['fish',1,2],['cup',2,2]].forEach(([k,x,y],i) => thing(c,k,345+x*190,143+y*160,48,sub(p,.6+i*.2,2))); c.rect(636,66,178,148,{ c:COL.Y, w:6, p:sub(p,1.4,2) }); } } },
    { no:'8.2', name:'บอกอันดับที่ของสิ่งต่าง ๆ', sum:'ต้องรู้ก่อนว่าเริ่มนับ 1 จากที่ใด นับจากหัวแถว นับจากชั้นล่าง หรือเรียงคะแนนจากมากไปน้อย', steps:[
        { say:'นับจากหัวแถว ก คนที่ 1 ข คนที่ 2 ค คนที่ 3 ง คนที่ 4 จ คนที่ 5', ms:2200 }, { say:'ถ้านับจากท้ายแถว จ จะเป็นคนที่ 1 ก เป็นคนที่ 5', ms:2200 }, { say:'บ้านนับชั้นจากล่างขึ้นบน ชั้นที่ 1 อยู่ล่างสุด', ms:1700 }, { say:'คะแนนมากที่สุดได้ที่ 1 เรียงจากมากไปน้อย 9 7 4', ms:1900 } ],
      draw(c,P,s){ const p = P(s);
        if(s<2){ const n = i => s?5-i:i+1; c.text(s?'ท้ายแถว':'หัวแถว', s?925:68, 250, { size:34, c:COL.O, p:sub(p,0,3) }); Q(c, [COL.Y,COL.B,COL.O,COL.R,COL.W], 400, 220, s?1:sub(p,0,2), ['ก','ข','ค','ง','จ']); for(let i=0;i<5;i++) c.text('ที่ '+n(i), 200+i*150, 490, { size:54, c:n(i)===1?COL.Y:COL.W, p:sub(p,1.5+n(i)*.7,5.5) }); }
        else if(s===2){ shelf(c,400,95,260,110,sub(p,0,3),4,1); c.path([[380,95],[530,20],[680,95],[380,95]],{ c:COL.R, w:7, f:'#F2A9A6', p:sub(p,0,3) }); ['ball','star','cup','fish'].forEach((k,i) => thing(c,k,530,483-i*110,36,sub(p,1+i*.45,3))); c.arrow(790,510,790,130,{ c:COL.Y, w:7, p:sub(p,1.6,3) }); c.text('นับขึ้นบน', 895, 330, { size:36, c:COL.Y, p:sub(p,2,3) }); }
        else score(c, [['เหลือง',7,'ที่ 2'],['ฟ้า',9,'ที่ 1'],['ส้ม',4,'ที่ 3']], p, ['เสื้อ','คะแนน','อันดับ']); } },
    { no:'8.3', name:'แสดงตามตำแหน่งและอันดับที่', sum:'ฟังหรืออ่านคำบอกให้ครบ หาชั้นหรือลำดับก่อน แล้วจึงวางของหรือจัดแถว ผู้ที่ใกล้เส้นชัยที่สุดอยู่อันดับที่ 1', steps:[
        { say:'วางดาวที่ชั้นที่ 3 ข้างซ้าย นับชั้นจากล่างขึ้นบน 1 2 3 แล้วเลือกช่องซ้าย', ms:2000 }, { say:'วางถ้วยที่ชั้นที่ 1 ตรงกลาง ชั้นที่ 1 อยู่ล่างสุด', ms:1500 }, { say:'แข่งวิ่ง คนที่อยู่ใกล้เส้นชัยที่สุดคืออันดับที่ 1', ms:2200 }, { say:'ยืนบนแท่นตามอันดับ ที่ 1 อยู่ตรงกลางสูงสุด ที่ 2 และที่ 3 อยู่สองข้าง', ms:1900 } ],
      draw(c,P,s){ const p = P(s);
        if(s<2){ shelf(c,280,60,190,160,s?1:sub(p,0,3)); if(!s) [3,2,1].forEach((n,i) => c.ellipse(195,140+i*160,85,42,{ c:COL.Y, w:5, p:sub(p,1+(2-i)*.4,3) })); thing(c,'star',375,140,56,s?1:sub(p,2.1,3)); if(s){ c.rect(476,386,178,148,{ c:COL.Y, w:6, p:sub(p,0,2) }); thing(c,'cup',565,462,50,sub(p,1,2)); } }
        else if(s===2) runners(c, [.5,.9,.7], sub(p,0,2), [[3,1,2], sub(p,1,2)]); else podium(c, p, [COL.B,COL.O,COL.Y]); } },
    { no:'8.4', name:'การนำไปใช้', sum:'อ่านกติกาก่อนเสมอ บางเกมคะแนนมากที่สุดได้ที่ 1 บางเกมเหลือน้อยที่สุดหรือใช้เวลาน้อยที่สุดได้ที่ 1', steps:[
        { say:'เล่นสองรอบ ให้รวมคะแนนก่อน 5 + 6 = 11 · 8 + 2 = 10 · 7 + 7 = 14', ms:2200 }, { say:'รวมมากที่สุดคือ 14 เสื้อส้มได้ที่ 1 เหลืองได้ที่ 2 ฟ้าได้ที่ 3', ms:1700 }, { say:'เกมเก็บลูกบอล ใครเหลือน้อยที่สุดได้ที่ 1 ฟ้าเหลือ 0 ลูก จึงได้ที่ 1', ms:1900 }, { say:'ถ้าได้คะแนนเท่ากัน ก็ได้อันดับเดียวกัน', ms:1700 }, { say:'ที่ 1 ได้เหรียญทอง ที่ 2 ได้เหรียญเงิน ที่ 3 ได้เหรียญทองแดง', ms:1700 } ],
      draw(c,P,s){ const p = P(s);
        if(s===0) score(c, [['เหลือง',5,6,11],['ฟ้า',8,2,10],['ส้ม',7,7,14]], p, ['เสื้อ','รอบแรก','รอบสอง','รวม'], true);
        else if(s===1) podium(c, p, [COL.O,COL.Y,COL.B]);
        else if(s===2) score(c, [['เหลือง',4,'ที่ 3'],['ฟ้า',0,'ที่ 1'],['ส้ม',2,'ที่ 2']], p, ['เสื้อ','เหลือ (ลูก)','อันดับ']);
        else if(s===3) score(c, [['เหลือง',8,'ที่ 1'],['ฟ้า',6,'ที่ 2'],['ส้ม',6,'ที่ 2']], p, ['เสื้อ','คะแนน','อันดับ']);
        else [['ทอง',COL.Y],['เงิน',COL.W],['ทองแดง',COL.O]].forEach(([t,k],i) => { const x = 190+i*310, q = sub(p,i,3); if(c.pic('medal-'+(i+1),x,250,118,{ p:q })){ c.text(String(i+1), x, 372, { size:92, p:q }); c.text('เหรียญ'+t, x, 540, { size:46, p:q }); return; } c.line(x-40,70,x-8,190,{ c:COL.R, w:8, p:q }); c.line(x+40,70,x+8,190,{ c:COL.R, w:8, p:q }); c.ellipse(x,280,90,90,{ c:k, w:8, p:q }); c.text(String(i+1), x, 312, { size:92, c:k, p:q }); c.text('เหรียญ'+t, x, 460, { size:42, c:k, p:q }); }); } },
  ];

  addEventListener('DOMContentLoaded', () => LESSON.start({
    key:'kids-math-ch8', page:'math-ch8', subject:'คณิตศาสตร์', name:'บทที่ 8 ตำแหน่งและอันดับที่',
    sims:[{ name:'จัดชั้นวางของ', mount:shelfSim },{ name:'แข่งวิ่ง', mount:raceSim },{ name:'แถวโยนบอล', mount:queueSim }], topics, gen:CH8,
    home:'ให้ช่วยเก็บของเข้าตู้ตามคำบอก เช่น วางแก้วชั้นบน ข้างขวา แล้วสลับให้ลูกเป็นคนบอกบ้าง ตอนต่อแถวให้บอกว่าตัวเองเป็นคนที่เท่าไรนับจากหัวแถว',
  }));
})();
