/* วิทย์ หน่วย 4 บทที่ 1 หิน: ซิม 3 อัน + ภาพสอน 3 เรื่อง */
(function(){
  const S = SK, { COL, clamp } = CHALK, { mix, some, pick } = KIT, D = S.draw, row = S.row, T = (c,t,x,y,z,col,p=1) => c.text(t,x,y,{ size:z, c:col||COL.W, p });
  const rk = (s,t,c) => S.rock({ s, t, c }), TX = ['เรียบ','เป็นจุด','เป็นลาย','เป็นรู'], SH = ['กลมมน','แบน','เหลี่ยม'], CC = { ขาว:COL.W, เหลือง:COL.Y, แดง:COL.R };
  /* แว่นขยาย: แตะหินเพื่อส่อง แล้วตอบว่าก้อนใดมีเนื้อหินแบบที่ถาม */
  function lens(box, L){
    const g = L.stage(box,'แว่นขยายส่องหิน แตะหินเพื่อส่องดู', true), b = CHALK.board(g.cv); let won = 0, l, want, see, seen;
    const X = i => 180+i*320, ask = () => 'หินก้อนใดเนื้อ'+want+' แตะหินเพื่อส่องดูก่อน';
    const paint = () => b.draw(c => { l.forEach((r,i) => { S.rock(r,true)(c,X(i),430,82); T(c,String(i+1),X(i),575,48,seen[i]?COL.Y:COL.W); });
      if(see==null){ D(c,'lens',500,170,120); return; } const x = [230,500,770][see]; c.ellipse(x,175,150,150,{ c:COL.B, w:10 }); c.line(X(see),300+22,X(see),350,{ c:COL.B, w:8 }); S.tex(c,l[see].t,x,175,108,92,l[see].c); if(l[see].t==='เรียบ') c.path(S.arc(x,175,95,95,200,250,8),{ c:COL.W, w:5 }); });
    const next = () => { const t = some(TX,3); want = pick(t); l = t.map((t,i) => ({ t, s:SH[i], c:COL.W })); l = mix(l); see = null; seen = [0,0,0]; g.tell(ask()); g.acts.replaceChildren(...[0,1,2].map(i => L.button('ก้อน '+(i+1),'pick',() => ans(i)))); paint(); };
    const ans = i => { if(!seen[i]){ g.tell('แตะก้อน '+(i+1)+' เพื่อส่องดูก่อนตอบ'); return; } if(l[i].t!==want){ g.tell('ก้อนนี้เนื้อ'+l[i].t+' ลองส่องก้อนอื่น'); return; } won++; see = i; paint(); const last = won===3; if(last) L.done('lens','แว่นขยายส่องหิน'); g.tell('ถูกแล้ว ก้อน '+(i+1)+' เนื้อ'+want+(last?' ส่องครบ 3 รอบแล้ว':'')); g.acts.replaceChildren(L.button(last?'เล่นใหม่':'ต่อไป ›','main',() => { if(last) won = 0; next(); })); };
    g.cv.onpointerdown = e => { const [x,y] = b.pos(e); if(y<330 || g.acts.children.length<3) return; see = Math.max(0,Math.min(2,Math.round((x-180)/320))); seen[see] = 1; g.tell('ก้อน '+(see+1)+' เนื้อ'+l[see].t+' ถ้าใช่ก้อนที่เนื้อ'+want+' ให้กดตอบ'); paint(); };
    next(); window.__sim = { get s(){ return { kind:'lens', won, want:l.findIndex(r => r.t===want), X:[0,1,2].map(X) }; } };
    return () => b.stop();
  }
  /* จับคู่หินกับคำบรรยาย: อ่านคำบรรยาย แล้วแตะหิน */
  function match(box, L){
    const g = L.stage(box,'จับคู่หินกับคำบรรยาย', true), b = CHALK.board(g.cv); let at, l, order, got, hit = null; const P = i => [175+(i%3)*325, i<3?190:475];
    const nm = r => 'สี'+r.n+' '+r.s+' เนื้อ'+r.t;
    const paint = () => b.draw(c => l.forEach((r,i) => { const [x,y] = P(i); S.rock(r)(c,x,y,108); if(got[i]) c.rect(x-150,y-128,300,250,{ c:COL.Y, w:7 }); else if(hit===i) c.rect(x-150,y-128,300,250,{ c:COL.R, w:7 }); }));
    const say = () => g.tell('หาหิน '+nm(l[order[at]]));
    const load = () => { at = 0; hit = null; got = []; const all = []; Object.keys(CC).forEach(n => SH.forEach(s => TX.forEach(t => all.push({ n, c:CC[n], s, t })))); l = []; while(l.length<6){ const r = pick(all); if(!l.some(q => q===r)) l.push(r); } order = mix([0,1,2,3,4,5]).slice(0,4); g.acts.replaceChildren(L.button('หินชุดใหม่','',load)); say(); paint(); };
    g.cv.onpointerdown = e => { if(at>=4) return; const [x,y] = b.pos(e), i = l.findIndex((_,i) => Math.abs(P(i)[0]-x)<160 && Math.abs(P(i)[1]-y)<140); if(i<0 || got[i]) return; const w = l[order[at]], r = l[i];
      if(i!==order[at]){ hit = i; paint(); g.tell((r.n!==w.n?'สียังไม่ตรง':r.s!==w.s?'รูปทรงยังไม่ตรง':'เนื้อหินยังไม่ตรง')+' หาหิน '+nm(w)); return; }
      got[i] = 1; hit = null; at++; paint(); if(at===4){ L.done('match','จับคู่หินกับคำบรรยาย'); g.tell('จับคู่ได้ครบ 4 ก้อนแล้ว'); } else say(); };
    load(); window.__sim = { get s(){ return { kind:'match', at, n:4, p:at<4?P(order[at]):[0,0], q:P((order[Math.min(at,3)]+1)%6) }; } };
    return () => b.stop();
  }
  const RK = [['กลมมน','เรียบ'],['กลมมน','เป็นจุด'],['แบน','เรียบ'],['แบน','เป็นลาย'],['เหลี่ยม','เป็นจุด'],['เหลี่ยม','เป็นลาย']];
  const pool = f => RK.map(([s,t],i) => ({ k:rk(s,t,[COL.W,COL.R,COL.Y][i%3]), n:'หินก้อนนี้', b:f(s,t)[0], why:f(s,t)[1], hint:f(s,t)[2] }));
  const group = S.bins('group','จัดกลุ่มหิน',[
    { t:'ดูรูปทรง', bins:['กลมมน','แบน','เหลี่ยม'], n:6, pool:pool(s => [SH.indexOf(s),'รูปทรง'+s,'ลองดูขอบของหินอีกครั้ง']) },
    { t:'ดูเนื้อหิน', bins:['เรียบ','เป็นจุด','เป็นลาย'], n:6, pool:pool((s,t) => [TX.indexOf(t),'เนื้อ'+t,'ลองดูด้านในของหินว่ามีจุดหรือลายไหม']) } ],'หินชุดเดิม จัดกลุ่มได้หลายแบบ');
  S.start({ key:'kids-sci-u4c1', page:'sci-u4c1', name:'หน่วยที่ 4 บทที่ 1 หิน', gen:SCI,
    sims:[{ name:'แว่นขยายส่องหิน', mount:lens },{ name:'จับคู่คำบรรยาย', mount:match },{ name:'จัดกลุ่มหิน', mount:group }],
    home:'เดินเก็บหินรอบบ้าน 3 ถึง 5 ก้อน ให้ลูกบอกสี รูปทรง และผิวของหินทีละก้อน แล้วให้ผู้ใหญ่ทายว่าหมายถึงก้อนใด เสร็จแล้วล้างมือด้วยกัน' },[
    { name:'สีและรูปทรงของหิน', sum:'หินแต่ละก้อนมีสีและรูปทรงต่างกันได้', steps:[
      ['เราพบหินได้ทั่วไปในธรรมชาติ แต่ละก้อนไม่เหมือนกัน',(c,p) => row(c,[[rk('กลมมน','เรียบ',COL.W),''],[rk('แบน','เป็นลาย',COL.R),''],[rk('เหลี่ยม','เป็นจุด',COL.Y),'']],p,{ t:'หินในธรรมชาติ', y:340 })],
      ['สังเกตสีของหิน หินมีได้หลายสี',(c,p) => row(c,[[rk('กลมมน','เรียบ',COL.W),'สีขาว'],[rk('กลมมน','เรียบ',COL.Y),'สีเหลือง',COL.Y],[rk('กลมมน','เรียบ',COL.R),'สีแดง',COL.R]],p)],
      ['สังเกตรูปทรงของหิน บางก้อนกลมมน แบน หรือเหลี่ยม',(c,p) => row(c,SH.map(s => [rk(s,'เรียบ',COL.W),s]),p)] ] },
    { name:'เนื้อหินและวิธีสังเกต', sum:'ใช้ตาดู ใช้มือสัมผัส ใช้แว่นขยายช่วย แล้วบันทึกตามที่เห็นจริง', steps:[
      ['ใช้ตาดู ใช้มือสัมผัส และใช้แว่นขยายช่วย',(c,p) => row(c,[['eye','ดู'],['hand','สัมผัส'],['lens','ส่องขยาย']],p)],
      ['เนื้อหินบางก้อนเรียบ บางก้อนเป็นจุด เป็นลาย หรือเป็นรู',(c,p) => row(c,TX.map(t => [rk('กลมมน',t,COL.W),t]),p)],
      ['บรรยายหินให้ครบ สี รูปทรง และเนื้อหิน',(c,p) => { rk('แบน','เป็นลาย',COL.Y)(c,290,300,220,clamp(p*2)); ['สีเหลือง','รูปทรงแบน','เนื้อเป็นลาย'].forEach((t,i) => c.text(t,590,200+i*110,{ size:60, align:'left', c:[COL.Y,COL.W,COL.B][i], p:clamp(p*4-1-i) })); }] ] },
    { name:'ประโยชน์ของหิน', sum:'หินแข็งและทน จึงใช้สร้างบ้าน ทำถนน และทำครกได้', steps:[
      ['หินแข็งและทน เราจึงนำหินมาใช้หลายอย่าง',(c,p) => row(c,[['house','สร้างบ้าน'],['mortar','ทำครก']],p,{ y:280 })],
      ['หินใช้ทำถนน ปูทางเดิน และตกแต่งสวน',(c,p) => { [0,1,2,3,4].forEach(i => rk('แบน','เรียบ',i%2?COL.W:COL.B)(c,130+i*185,400-(i%2)*45,84,clamp(p*5-i))); D(c,'tree',250,170,90,clamp(p*2-1)); D(c,'tree',750,170,90,clamp(p*2-1)); T(c,'ทางเดินในสวน',500,560,54,COL.Y,clamp(p*2-1)); }],
      ['เล่นกับหินอย่างปลอดภัย ไม่ขว้าง ไม่เอาเข้าปาก แล้วล้างมือ',(c,p) => { row(c,[[rk('กลมมน','เรียบ',COL.W),'ไม่ขว้าง'],['eye','ดูได้'],['hand','แล้วล้างมือ']],p); if(p>=1) KIT.cross(c,177,300,90); }] ] },
  ]);
})();
