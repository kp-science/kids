/* ============================================================
   เครื่องมือร่วมของบทเรียนคณิต ป.1 เล่ม 2 (บทที่ 8 9 11 13 14)
   ส่วนที่ 1 ตัวช่วยสุ่มโจทย์และรูป HTML/SVG · ส่วนที่ 2 ตัวช่วยวาดกระดานชอล์ก (รับ c จาก CHALK)
   ข้อเลือกตอบ [โจทย์,[ถูก,ลวง,ลวง],รูป,คำอธิบาย]  ข้อเติมช่อง [โจทย์,[คำตอบ..],รูปที่มี {0},คำอธิบาย,ป้าย]
   ============================================================ */
(function(root){
  const K = root.KIT = {};
  const R = K.R = (a,b) => a+Math.floor(Math.random()*(b-a+1)), pick = K.pick = a => a[R(0,a.length-1)];
  const mix = K.mix = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = R(0,i); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  K.some = (a,n) => mix(a).slice(0,n);
  const T = K.T = n => Math.floor(n/10), O = K.O = n => n%10;
  K.until = (make, ok) => { let v, k = 0; do { v = make(); if(++k>9999) throw new Error('until'); } while(!ok(v)); return v; };
  /* ถูก + ตัวหลอกสองตัวแรกที่ไม่ซ้ำ (ตัวเลขต้องไม่ติดลบ) */
  K.opt = (ans, ...c) => { const out = [String(ans)]; c.flat().forEach(x => { x = String(x); if(out.length<3 && !out.includes(x) && !/^-/.test(x)) out.push(x); }); return out; };
  /* ป้ายตัวเลข: คำตอบทุกช่อง + ตัวหลอก n ตัว */
  const tiles = K.tiles = (ans, n, ...c) => { const a = ans.map(String), more = []; c.flat(9).concat([R(1,9),R(1,9),R(1,9)]).forEach(x => { x = String(x); if(more.length<n && !a.includes(x) && !more.includes(x) && +x>=0 && +x<=100) more.push(x); }); return mix(a.concat(more)); };
  K.fill = (q, fig, ans, why, n, ...c) => [q, ans, fig, why, tiles(ans, n, c)];
  /* ป้ายคำ */
  K.words = (q, fig, ans, why, ...c) => { const more = [...new Set(c.flat())].filter(x => !ans.includes(x)); return [q, ans, fig, why, mix(ans.concat(more))]; };

  /* ---------- รูป ---------- */
  K.rows = list => '<div class="lines">'+list.map(x => '<div>'+x+'</div>').join('')+'</div>';
  K.seq = a => '<div class="seq">'+a.map(v => /^\{/.test(v)?v:'<span>'+v+'</span>').join('')+'</div>';
  K.sticks = (n, cut=0) => {          /* cut = จำนวนไม้เดี่ยวที่ขีดออก, cut>=10 ขีดมัดก่อน */
    const t = T(n), o = O(n), ct = T(cut), co = O(cut); let h = '';
    const x = (a,b,w) => '<path class="x" d="M'+a+' '+b+'l'+w+' 50M'+(a+w)+' '+b+'l'+-w+' 50"/>';
    for(let b=0;b<t;b++){ const X = 6+(b%5)*62, Y = 6+Math.floor(b/5)*62; for(let i=0;i<10;i++) h += '<path d="M'+(X+i*5)+' '+Y+'v50"/>'; h += '<path class="t" d="M'+(X-3)+' '+(Y+25)+'h51"/>'; if(b>=t-ct) h += x(X,Y,45); }
    const s = 6+Math.min(t,5)*62+(t?14:0);
    for(let i=0;i<o;i++){ h += '<path class="o" d="M'+(s+i*13)+' 6v50"/>'; if(i>=o-co) h += '<path class="x" d="M'+(s+i*13-6)+' 44l12 -26"/>'; }
    const W = s+o*13+4, H = t>5?124:62;
    return '<svg class="sticks" width="'+Math.round(W*1.05)+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="มัดไม้มัดละ 10 แท่ง และไม้เดี่ยว"><style>.sticks path{stroke:#D79A3A;stroke-width:3.4;stroke-linecap:round;fill:none}.sticks .t{stroke:#C0455E;stroke-width:4.5}.sticks .o{stroke:#3E7DB5;stroke-width:5}.sticks .x{stroke:#E0563F;stroke-width:4}</style>'+h+'</svg>';
  };
  K.panel = h => '<div class="twopic"><div>'+h+'</div></div>';
  K.table = (head, body) => '<table class="tb"><tr>'+head.map(x => '<th>'+x+'</th>').join('')+'</tr>'+body.map(r => '<tr>'+r.map(x => '<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>';

  /* แผนภาพแถบ: ส่วนย่อยสองส่วน + รวม (ป้าย '?' ได้) */
  const sv = (h,H,l) => '<svg class="wsvg barm" viewBox="0 0 460 '+H+'" role="img" aria-label="'+l+'">'+h+'</svg>', tx = (t,x,y,a,z) => '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="'+(z||20)+'">'+t+'</text>';
  K.partbar = (a, b, s, ra=.5, na='', nb='') => { const w = 400, x = 30, m = Math.max(90, Math.min(310, w*ra)); return sv('<path class="br" d="M'+x+' 42v-10h'+w+'v10"/>'+tx(s,230,24)+'<rect class="p1" x="'+x+'" y="46" width="'+m+'" height="46"/><rect class="p2" x="'+(x+m)+'" y="46" width="'+(w-m)+'" height="46"/>'+tx(a,x+m/2,76)+tx(b,x+m+(w-m)/2,76)+tx(na,x+m/2,113,0,17)+tx(nb,x+m+(w-m)/2,113,0,17), na||nb?127:100, 'แผนภาพแถบส่วนย่อยกับส่วนรวม'); };
  /* แถบเปรียบเทียบ: n1 ยาวกว่า n2 อยู่ d */
  K.cmpbar = (n1, v1, n2, v2, d, r=.6) => { const x = 104, w = 330, m = Math.max(80, Math.min(255, w*r)); return sv(tx(n1,x-8,42,'end',17)+tx(n2,x-8,98,'end',17)+'<rect class="p1" x="'+x+'" y="14" width="'+w+'" height="42"/><rect class="p2" x="'+x+'" y="70" width="'+m+'" height="42"/>'+tx(v1,x+w/2,42)+tx(v2,x+m/2,98)+'<path class="ds" d="M'+(x+m)+' 56v64"/><path class="br" d="M'+(x+m+3)+' 78v10h'+(w-m-6)+'v-10"/>'+tx(d,x+m+(w-m)/2,110,0,18), 122, 'แผนภาพแถบเปรียบเทียบ'); };
  /* เติมเครื่องหมาย ตัวที่สอง และคำตอบ */
  K.eq = (q, fig, a, op, b, r, why, ...c) => { const ans = [op,String(b),String(r)], more = []; c.flat().forEach(x => { x = String(x); if(more.length<2 && !ans.includes(x) && !more.includes(x) && +x>=0 && +x<=100) more.push(x); }); return [q, ans, (fig||'')+'<div class="lines"><div>'+a+' {0} {1} = {2}</div></div>', why, mix(ans.concat(op==='+'?'−':'+', more))]; };

  /* ---------- ประกอบชุดข้อ ---------- */
  const box = s => String(s).replace(/□/g, '<i class="bx">□</i>');        /* ช่องว่างในประโยคสัญลักษณ์ ใหญ่พอให้เด็กเห็น */
  K.pack = (PARTS, G, nMix, nPass) => {
    const valid = q => {
      if(!Array.isArray(q) || typeof q[0]!=='string' || !Array.isArray(q[1]) || /undefined|NaN|\[object/.test(JSON.stringify(q)) || !(q[4]>=0 && q[4]<G.length)) return false;
      if(q.length===5) return q[1].length===3 && new Set(q[1]).size===3;
      const bag = q[5].slice(), at = (q[2].match(/\{\d\}/g)||[]);
      return q.length===6 && at.length===q[1].length && new Set(at).size===at.length && q[1].every(a => { const i = bag.indexOf(a); if(i<0) return false; bag.splice(i,1); return true; });
    };
    const make = (part,i) => { for(let k=0;k<200;k++){ const r = G[part][i](), q = [box(r[0]), r[1].map(box), box(r[2]||''), box(r[3]), part]; if(r[4]) q.push(r[4].map(box)); if(valid(q)) return q; } throw new Error('gen '+part+' '+i); };
    const some = (part,n) => mix(G[part].map((_,i) => i)).slice(0,n).sort((a,b) => a-b).map(i => make(part,i));
    /* กระจายจำนวนข้อให้เรื่องต่าง ๆ เท่ากันที่สุด */
    const share = n => { const base = Math.floor(n/G.length), more = new Set(mix(G.map((_,i) => i)).slice(0, n%G.length)); return G.flatMap((_,i) => some(i, base+(more.has(i)?1:0))); };
    return { PARTS, G, make, valid, drill:i => some(i,8), mixed:() => share(nMix), pass:() => mix(share(nPass)) };
  };

  /* ================= กระดานชอล์ก ================= */
  if(!root.CHALK) return;
  const { COL, clamp, tone } = root.CHALK;
  K.part = (P,s,lo,hi) => clamp((P(s)-lo)/(hi-lo));
  K.line = (c, t, y, p, col, size) => c.text(t, 500, y, { size:size||64, c:col||COL.W, p });
  K.sub = (p, i, n) => { const a = Math.min(i/n, .85); return clamp((p-a)/Math.min(1/n, 1-a)); };   /* จังหวะที่ i จาก n จบครบเสมอเมื่อ p = 1 */
  K.pile = (c, t, o, x, y, p, col, per=5) => { const w = Math.min(t,per)*78;
    for(let i=0;i<t;i++) c.bundle(x+38+(i%per)*78, y+Math.floor(i/per)*92, { gap:6.2, h:76, c:col||COL.Y, p:clamp(p*3-i*.2) });
    for(let i=0;i<o;i++) c.stick(x+w+18+(i%10)*24, y, { h:76, w:8, c:col||COL.B, p:clamp(p*3-1.3-i*.1) }); };
  K.split = (c, n, l, r, x, p, cl=COL.Y, cr=COL.B) => { c.line(x-22,150,x-72,205,{ c:COL.O, p:clamp(p*3) }); c.line(x+22,150,x+72,205,{ c:COL.O, p:clamp(p*3) });
    [[l,x-85,cl],[r,x+85,cr]].forEach(([v,q,k]) => { c.ellipse(q,255,60,50,{ c:k, p:clamp(p*3-.6) }); c.text(String(v), q, 275, { size:58, c:k, p:clamp(p*3-1.2) }); }); };
  K.cross = (c,x,y,s,p=1,col=COL.R) => { c.line(x-s,y-s,x+s,y+s,{ c:col, w:6, p:clamp(p*2) }); c.line(x+s,y-s,x-s,y+s,{ c:col, w:6, p:clamp(p*2-1) }); };
  /* ของง่าย ๆ ขนาด s ศูนย์กลาง x y */
  K.THING = { ball:'ลูกบอล', star:'ดาว', cup:'ถ้วย', book:'หนังสือ', flower:'ดอกไม้', box:'กล่อง', apple:'แอปเปิล', fish:'ปลา', key:'กุญแจ' };
  K.thing = (c, k, x, y, s=40, p=1, col) => { if(!col && c.pic(k,x,y,s,{ p })) return; const o = (d,m) => Object.assign({ w:5, p, c:col||d }, m);
    if(k==='ball'){ c.ellipse(x,y,s,s,o(COL.O)); c.path([[x-s*.8,y-s*.5],[x,y-s*.05],[x+s*.8,y-s*.5]],o(COL.O)); c.path([[x-s*.75,y+s*.6],[x,y+s*.25],[x+s*.75,y+s*.6]],o(COL.O)); }
    else if(k==='star'){ const q = []; for(let i=0;i<=10;i++){ const a = -Math.PI/2+i*Math.PI/5, r = i%2?s*.45:s*1.08; q.push([x+Math.cos(a)*r,y+Math.sin(a)*r]); } c.path(q,o(COL.Y)); }
    else if(k==='cup'){ c.path([[x-s*.75,y-s*.8],[x-s*.55,y+s*.85],[x+s*.45,y+s*.85],[x+s*.65,y-s*.8],[x-s*.75,y-s*.8]],o(COL.B)); c.ellipse(x+s*.85,y-s*.05,s*.3,s*.36,o(COL.B)); }
    else if(k==='book'){ c.rect(x-s*.7,y-s*.9,s*1.4,s*1.8,o(COL.R)); c.line(x-s*.4,y-s*.9,x-s*.4,y+s*.9,o(COL.R)); c.line(x-s*.1,y-s*.4,x+s*.45,y-s*.4,o(COL.W)); }
    else if(k==='flower'){ for(let i=0;i<5;i++){ const a = -Math.PI/2+i*Math.PI*.4; c.ellipse(x+Math.cos(a)*s*.55,y-s*.25+Math.sin(a)*s*.55,s*.3,s*.3,o(COL.R)); } c.ellipse(x,y-s*.25,s*.2,s*.2,o(COL.Y)); c.line(x,y+s*.6,x,y+s*1.05,o(COL.Y)); }
    else if(k==='box'){ c.rect(x-s*.9,y-s*.6,s*1.8,s*1.5,o(COL.Y)); c.line(x,y-s*.6,x,y+s*.9,o(COL.R)); c.line(x-s*.9,y+.1*s,x+s*.9,y+.1*s,o(COL.R)); c.ellipse(x-s*.25,y-s*.8,s*.25,s*.17,o(COL.R)); c.ellipse(x+s*.25,y-s*.8,s*.25,s*.17,o(COL.R)); }
    else if(k==='apple'){ c.ellipse(x,y+s*.15,s*.85,s*.78,o(COL.R)); c.line(x,y-s*.6,x+s*.15,y-s*1.05,o(COL.W)); c.ellipse(x+s*.45,y-s*.88,s*.28,s*.13,o(COL.Y)); }
    else if(k==='fish'){ c.ellipse(x-s*.15,y,s*.8,s*.5,o(COL.B)); c.path([[x+s*.6,y],[x+s*1.1,y-s*.45],[x+s*1.1,y+s*.45],[x+s*.6,y]],o(COL.B)); c.ellipse(x-s*.55,y-s*.1,4,4,o(COL.W)); }
    else { c.ellipse(x-s*.55,y,s*.38,s*.38,o(COL.Y)); c.line(x-s*.17,y,x+s,y,o(COL.Y)); c.line(x+s*.6,y,x+s*.6,y+s*.4,o(COL.Y)); c.line(x+s,y,x+s,y+s*.45,o(COL.Y)); } };
  /* เด็ก: y = เท้า s = สูง · บนกระดาษใช้ภาพวาด เสื้อตามสี o.pose = 'run'|'yay' o.flip = หันซ้าย */
  K.kid = (c, x, y, s, col, p=1, label, o={}) => { const L = { [COL.Y]:'y', [COL.B]:'b', [COL.O]:'o', [COL.R]:'r', [COL.W]:'w' }[col]||'b';
    if(c.pic((o.pose||'kid')+'-'+L,x,y,s,{ p, flip:o.flip }) || c.pic('kid-'+L,x,y,s,{ p, flip:o.flip })){ if(label) c.text(label, x, y-s*.43, { size:Math.round(s*.18), c:COL.W, p }); return; }
    const h = s*.2; c.ellipse(x,y-s+h,h,h,{ c:COL.W, w:5, p }); c.ellipse(x-h*.38,y-s+h*.9,2.5,2.5,{ c:COL.W, w:4, p }); c.ellipse(x+h*.38,y-s+h*.9,2.5,2.5,{ c:COL.W, w:4, p }); c.path([[x-h*.4,y-s+h*1.35],[x,y-s+h*1.55],[x+h*.4,y-s+h*1.35]],{ c:COL.W, w:4, p });
    c.path([[x-s*.13,y-s*.58],[x-s*.2,y-s*.25],[x+s*.2,y-s*.25],[x+s*.13,y-s*.58],[x-s*.13,y-s*.58]],{ c:col, w:6, p }); c.line(x-s*.09,y-s*.25,x-s*.09,y,{ c:COL.W, w:5, p }); c.line(x+s*.09,y-s*.25,x+s*.09,y,{ c:COL.W, w:5, p });
    c.line(x-s*.14,y-s*.52,x-s*.27,y-s*.34,{ c:COL.W, w:5, p }); c.line(x+s*.14,y-s*.52,x+s*.27,y-s*.34,{ c:COL.W, w:5, p }); if(label) c.text(label, x, y-s*.33, { size:Math.round(s*.2), c:col, p }); };
  /* แผนภาพแถบบนกระดาน: ส่วนย่อยกับส่วนรวม / เปรียบเทียบ */
  K.bars = (c, a, b, s, r, y, p, na='', nb='') => { const x = 120, w = 760, m = w*r, o = (k,q) => ({ c:k, w:6, p:q }), S = K.sub;
    c.rect(x,y,m,90,{ ...o(COL.B,S(p,0,4)), f:tone(COL.B,1.35) }); c.rect(x+m,y,w-m,90,{ ...o(COL.Y,S(p,.8,4)), f:tone(COL.Y,1.35) }); c.text(String(a),x+m/2,y+64,{ size:56, c:COL.B, p:S(p,.5,4) }); c.text(String(b),x+m+(w-m)/2,y+64,{ size:56, c:COL.Y, p:S(p,1.3,4) });
    c.path([[x,y-18],[x,y-40],[x+w,y-40],[x+w,y-18]],o(COL.R,S(p,2,4))); c.text(String(s),500,y-62,{ size:58, c:COL.R, p:S(p,2.6,4) }); if(na) c.text(na,x+m/2,y+140,{ size:38, c:COL.B, p:S(p,.5,4) }); if(nb) c.text(nb,x+m+(w-m)/2,y+140,{ size:38, c:COL.Y, p:S(p,1.3,4) }); };
  /* ภาพหน้าชื่อแถบ (เฉพาะบนกระดาษ) y = ขอบบนแถบ */
  K.who = (c, n, x, y, p=1) => { const k = { ต้น:'kid-b', ฟ้า:'kid-o', มะลิ:'kid-y', ภู:'kid-r', ฝน:'kid-w', ดิน:'kid-b' }[n], t = { ดินสอ:'pencil', สมุด:'book', กล่อง:'box' }[n]; if(k) c.pic(k,x,y+88,98,{ p }); else if(t) c.pic(t,x-15,y+40,t==='pencil'?44:36,{ p }); };
  K.cbars = (c, n1, v1, n2, v2, d, r, y, p) => { const x = 250, w = 660, m = w*r, o = (k,q) => ({ c:k, w:6, p:q }), S = K.sub;
    K.who(c,n1,90,y,S(p,0,4)); K.who(c,n2,90,y+110,S(p,1,4));
    c.text(n1,x-25,y+52,{ size:42, align:'right', c:COL.B, p:S(p,0,4) }); c.rect(x,y,w,80,{ ...o(COL.B,S(p,0,4)), f:tone(COL.B,1.35) }); c.text(String(v1),x+w/2,y+60,{ size:54, c:COL.B, p:S(p,.5,4) }); c.text(n2,x-25,y+162,{ size:42, align:'right', c:COL.Y, p:S(p,1,4) }); c.rect(x,y+110,m,80,{ ...o(COL.Y,S(p,1,4)), f:tone(COL.Y,1.35) }); c.text(String(v2),x+m/2,y+170,{ size:54, c:COL.Y, p:S(p,1.5,4) });
    c.line(x+m,y+84,x+m,y+205,{ c:COL.W, w:3, a:.6, p:S(p,2,4) }); c.path([[x+m+6,y+128],[x+m+6,y+148],[x+w-6,y+148],[x+w-6,y+128]],o(COL.R,S(p,2.2,4))); c.text(String(d),x+m+(w-m)/2,y+205,{ size:50, c:COL.R, p:S(p,2.7,4) }); };
})(typeof window==='undefined' ? globalThis : window);
