/* วิทย์ หน่วย 4 บทที่ 1 หิน: ซิม 3 อัน + ภาพสอน 3 เรื่อง */
(function(){
  const S = SK, { COL, clamp } = CHALK, { mix, some, pick } = KIT, D = S.draw, row = S.row, T = (c,t,x,y,z,col,p=1) => c.text(t,x,y,{ size:z, c:col||COL.W, p });
  const TX = ['เรียบ','เป็นจุด','เป็นลาย','เป็นรู'], SH = ['กลมมน','แบน','เหลี่ยม'];
  /* หินจริงจากรูปถ่าย [ภาพ, สี, เนื้อ] */
  const REAL = [['r-white','ขาว','เรียบ'],['r-red','แดง','เรียบ'],['r-black','ดำ','เรียบ'],['r-orange-dot','ส้ม','เป็นจุด'],['r-black-dot','ดำ','เป็นจุด'],['r-grey-dot','เทา','เป็นจุด'],['r-grey-line','เทา','เป็นลาย'],['r-brown-line','น้ำตาล','เป็นลาย'],['r-black-hole','ดำ','เป็นรู'],['r-brown-hole','น้ำตาล','เป็นรู']].map(([k,n,t]) => ({ k, n, t }));
  const real = t => pick(REAL.filter(r => r.t===t));
  /* แว่นขยาย: แตะหินเพื่อส่อง แล้วตอบว่าก้อนใดมีเนื้อหินแบบที่ถาม */
  function lens(box, L){
    const g = L.stage(box,'แว่นขยายส่องหิน แตะหินเพื่อส่องดู', true), b = CHALK.board(g.cv); let won = 0, l, want, see, seen;
    const X = i => 180+i*320, ask = () => 'หินก้อนใดเนื้อ'+want;
    const paint = () => b.draw(c => { l.forEach((r,i) => { c.pic(r.k,X(i),430,118); T(c,String(i+1),X(i),575,48,seen[i]?COL.Y:COL.W); });
      if(see==null){ D(c,'lens',500,170,120); return; } const x = [230,500,770][see]; c.peek(l[see].k,x,170,150,118,3.2); c.ellipse(x,170,152,152,{ c:'#6D7F8C', w:14 }); });
    const next = () => { const t = some(TX,3); want = pick(t); l = mix(t.map(real)); see = null; seen = [0,0,0]; g.tell(ask(), 'แตะหินทีละก้อนเพื่อส่องดู แล้วกดปุ่มตอบด้านล่าง', 'เนื้อ'+want); g.acts.replaceChildren(...[0,1,2].map(i => L.button('ตอบ ก้อน '+(i+1),'pick',() => ans(i)))); paint(); };
    const ans = i => { if(!seen[i]){ g.tell('แตะก้อน '+(i+1)+' เพื่อส่องดูก่อนตอบ'); return; } if(l[i].t!==want){ g.tell('ก้อนนี้เนื้อ'+l[i].t+' ลองส่องก้อนอื่น'); return; } won++; see = i; paint(); const last = won===3; if(last) L.done('lens','แว่นขยายส่องหิน'); g.tell('ถูกแล้ว ก้อน '+(i+1)+' เนื้อ'+want+(last?' ส่องครบ 3 รอบแล้ว':'')); g.acts.replaceChildren(L.button(last?'เล่นใหม่':'ต่อไป ›','main',() => { if(last) won = 0; next(); })); };
    g.cv.onpointerdown = e => { const [x,y] = b.pos(e); if(y<330 || g.acts.children.length<3) return; see = Math.max(0,Math.min(2,Math.round((x-180)/320))); seen[see] = 1; g.tell('ก้อน '+(see+1)+' เนื้อ'+l[see].t+' ถ้าใช่ก้อนที่ถาม ให้กดปุ่มตอบ'); paint(); };
    next(); window.__sim = { get s(){ return { kind:'lens', won, want:l.findIndex(r => r.t===want), X:[0,1,2].map(X) }; } };
    return () => b.stop();
  }
  /* จับคู่หินกับคำบรรยาย: อ่านคำบรรยาย แล้วแตะหิน */
  function match(box, L){
    const g = L.stage(box,'จับคู่หินกับคำบรรยาย', true), b = CHALK.board(g.cv); let at, l, order, got, hit = null; const P = i => [175+(i%3)*325, i<3?190:475];
    const nm = r => 'สี'+r.n+' เนื้อ'+r.t;
    const paint = () => b.draw(c => l.forEach((r,i) => { const [x,y] = P(i); c.pic(r.k,x,y,118); if(got[i]) c.rect(x-150,y-128,300,250,{ c:COL.Y, w:7 }); else if(hit===i) c.rect(x-150,y-128,300,250,{ c:COL.R, w:7 }); }));
    const say = () => g.tell('หินก้อนใด '+nm(l[order[at]]), 'แตะหินที่ตรงกับคำบรรยาย', nm(l[order[at]]));
    const load = () => { at = 0; hit = null; got = []; l = some(REAL,6); order = mix([0,1,2,3,4,5]).slice(0,4); g.acts.replaceChildren(L.button('หินชุดใหม่','',load)); say(); paint(); };
    g.cv.onpointerdown = e => { if(at>=4) return; const [x,y] = b.pos(e), i = l.findIndex((_,i) => Math.abs(P(i)[0]-x)<160 && Math.abs(P(i)[1]-y)<140); if(i<0 || got[i]) return; const w = l[order[at]], r = l[i];
      if(i!==order[at]){ hit = i; paint(); g.tell((r.n!==w.n?'สียังไม่ตรง':'เนื้อหินยังไม่ตรง')+' ลองดูก้อนอื่น'); return; }
      got[i] = 1; hit = null; at++; paint(); if(at===4){ L.done('match','จับคู่หินกับคำบรรยาย'); g.tell('จับคู่ได้ครบ 4 ก้อนแล้ว'); } else say(); };
    load(); window.__sim = { get s(){ return { kind:'match', at, n:4, p:at<4?P(order[at]):[0,0], q:P((order[Math.min(at,3)]+1)%6) }; } };
    return () => b.stop();
  }
  const RK = [['s-round','กลมมน'],['s-round-dot','กลมมน'],['s-flat','แบน'],['s-flat-line','แบน'],['s-angular-dot','เหลี่ยม'],['s-angular-line','เหลี่ยม']];
  const group = S.bins('group','จัดกลุ่มหิน',[
    { t:'ดูรูปทรง', bins:['กลมมน','แบน','เหลี่ยม'], n:6, pool:RK.map(([k,s]) => ({ k, n:'หินก้อนนี้', b:SH.indexOf(s), why:'รูปทรง'+s, hint:'ลองดูขอบของหินอีกครั้ง' })) },
    { t:'ดูเนื้อหิน', bins:['เรียบ','เป็นจุด','เป็นลาย'], n:6, pool:REAL.filter(r => r.t!=='เป็นรู').map(r => ({ k:r.k, n:'หินก้อนนี้', b:TX.indexOf(r.t), why:'เนื้อ'+r.t, hint:'ลองดูที่ผิวของหินว่ามีจุดหรือลายไหม' })) } ],'หินชุดเดิม จัดกลุ่มได้หลายแบบ');
  S.start({ key:'kids-sci-u4c1', page:'sci-u4c1', name:'หน่วยที่ 4 บทที่ 1 หิน', gen:SCI,
    sims:[{ name:'แว่นขยายส่องหิน', mount:lens },{ name:'จับคู่คำบรรยาย', mount:match },{ name:'จัดกลุ่มหิน', mount:group }],
    home:'เดินเก็บหินรอบบ้าน 3 ถึง 5 ก้อน ให้ลูกบอกสี รูปทรง และผิวของหินทีละก้อน แล้วให้ผู้ใหญ่ทายว่าหมายถึงก้อนใด เสร็จแล้วล้างมือด้วยกัน' },[
    { name:'สีและรูปทรงของหิน', sum:'หินแต่ละก้อนมีสีและรูปทรงต่างกันได้', steps:[
      ['เราพบหินได้ทั่วไปในธรรมชาติ แต่ละก้อนไม่เหมือนกัน',(c,p) => { c.pic('r-nature',500,265,400,{ p:clamp(p*2) }); T(c,'หินในธรรมชาติ',500,575,54,COL.Y,clamp(p*2-1)); }],
      ['สังเกตสีของหิน หินมีได้หลายสี',(c,p) => row(c,[['r-white','สีขาว'],['r-yellow','สีเหลือง'],['r-red','สีแดง']],p,{ s:150 })],
      ['สังเกตรูปทรงของหิน บางก้อนกลมมน แบน หรือเหลี่ยม',(c,p) => row(c,SH.map((s,i) => [['s-round','s-flat','s-angular'][i],s]),p,{ s:135 })] ] },
    { name:'เนื้อหินและวิธีสังเกต', sum:'ใช้ตาดู ใช้มือสัมผัส ใช้แว่นขยายช่วย แล้วบันทึกตามที่เห็นจริง', steps:[
      ['ใช้ตาดู ใช้มือสัมผัส และใช้แว่นขยายช่วย',(c,p) => row(c,[['eye','ดู'],['hand','สัมผัส'],['lens','ส่องขยาย']],p)],
      ['เนื้อหินบางก้อนเรียบ บางก้อนเป็นจุด เป็นลาย หรือเป็นรู',(c,p) => row(c,TX.map((t,i) => [['r-black','r-orange-dot','r-grey-line','r-black-hole'][i],t]),p,{ s:118 })],
      ['บรรยายหินให้ครบ สี รูปทรง และเนื้อหิน',(c,p) => { c.pic('r-brown-line',285,300,225,{ p:clamp(p*2) }); ['สีน้ำตาล','รูปทรงเหลี่ยม','เนื้อเป็นลาย'].forEach((t,i) => c.text(t,590,200+i*110,{ size:60, align:'left', c:[COL.O,COL.W,COL.B][i], p:clamp(p*4-1-i) })); }] ] },
    { name:'ประโยชน์ของหิน', sum:'หินแข็งและทน จึงใช้สร้างบ้าน ทำถนน และทำครกได้', steps:[
      ['หินแข็งและทน เราจึงนำหินมาใช้หลายอย่าง',(c,p) => row(c,[['house','สร้างบ้าน'],['mortar','ทำครก']],p,{ y:280 })],
      ['หินใช้ทำถนน ปูทางเดิน และตกแต่งสวน',(c,p) => { [0,1,2,3,4].forEach(i => c.pic('s-flat',130+i*185,425-(i%2)*50,80,{ p:clamp(p*5-i) })); D(c,'tree',250,170,90,clamp(p*2-1)); D(c,'tree',750,170,90,clamp(p*2-1)); T(c,'ทางเดินในสวน',500,560,54,COL.Y,clamp(p*2-1)); }],
      ['เล่นกับหินอย่างปลอดภัย ไม่ขว้าง ไม่เอาเข้าปาก แล้วล้างมือ',(c,p) => { row(c,[['s-round','ไม่ขว้าง'],['eye','ดูได้'],['hand','แล้วล้างมือ']],p); if(p>=1) KIT.cross(c,177,300,90); }] ] },
  ]);
})();
