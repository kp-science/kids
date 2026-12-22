/* คณิต ป.1 เล่ม 2 บทที่ 9 รูปเรขาคณิต: ตัวสุ่มโจทย์ 10 เรื่องตามหนังสือเรียน เรื่องละ 8 แบบ
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: ทรงกระบอกวางนอนแล้วจำไม่ได้ · รูปหมุนแล้วเรียกชื่อผิด · สลับวงกลมกับวงรี · ต่อแบบรูปผิดตำแหน่ง */
(function(root){
  if(typeof module!=='undefined' && !root.SHP){ require('./kit.js'); require('./ch9-shapes.js'); }
  const { R, pick, mix, some, until, opt, words, rows, fill, table } = root.KIT, S = root.SHP;
  const { SOL, SID, FLAT, FID, OBJ, HUE, HN, solid, obj, flat, any, box } = S, C = Object.keys(HUE), hue = () => pick(C), IX = [0,1,2,3];
  const rest = (i, n=2) => some(IX.filter(k => k!==i), n), of = i => OBJ.filter(o => o.k===SID[i]), sol = (i,w) => solid(SID[i], hue(), w, R(0,1)), fl = (i,w) => any(FID[i], w);
  const lab = (h, t) => '<span class="cap9">'+h+'<small>'+t+'</small></span>', oc = o => lab(obj(o,70), o.n), big = h => '<div class="shapes">'+h+'</div>';
  const WHY = ['มีหน้าเรียบเป็นรูปสี่เหลี่ยม มีมุม','กลมทั้งลูก ไม่มีหน้าเรียบ','มีหน้าวงกลมสองข้าง ตรงกลางโค้ง','ก้นเป็นวงกลม อีกข้างเป็นยอดแหลม'];
  /* จำนวนของแต่ละชนิดในภาพ */
  const crowd = (n, draw, w) => { const c = until(() => IX.map(() => R(1,4)), v => v.reduce((p,q) => p+q)<=n); return [c, box(mix(c.flatMap((k,i) => [...Array(k)].map(() => draw(i,w)))))]; };

  const A1 = [
    () => { const i = R(0,3); return ['ทรงนี้ชื่ออะไร', [SOL[i], ...rest(i).map(k => SOL[k])], big(sol(i,120)), SOL[i]+' '+WHY[i]]; },
    () => { const i = R(0,3); return ['ข้อใดคือ'+SOL[i], [sol(i), ...rest(i).map(k => sol(k))], '', SOL[i]+' '+WHY[i]]; },
    () => { const q = pick([['ทรงใดไม่มีหน้าเรียบเลย',1],['ทรงใดมียอดแหลม',3],['ทรงใดมีหน้าวงกลมสองข้าง',2],['ทรงใดมีหน้าเรียบเป็นรูปสี่เหลี่ยม',0]]); return [q[0], [SOL[q[1]], ...rest(q[1]).map(k => SOL[k])], '', SOL[q[1]]+' '+WHY[q[1]]]; },
    () => { const [c,f] = crowd(9, (i,w) => sol(i,w), 58), i = R(0,3); return ['ในภาพมี'+SOL[i]+'กี่ชิ้น', opt(c[i], c[i]+1, c[i]-1||c[i]+2, c[i]+2), f, SOL[i]+'มี '+c[i]+' ชิ้น บางชิ้นวางนอนหรือกลับหัว ก็ยังเป็นทรงเดิม']; },
    () => { const [c,f] = crowd(8, (i,w) => sol(i,w), 58), k = some(IX,3); return fill('นับแล้วเติมจำนวน', f+rows(k.map((i,j) => SOL[i]+' {'+j+'} ชิ้น')), k.map(i => c[i]), k.map(i => SOL[i]+' '+c[i]).join(' · '), 2); },
    () => { const [i,j] = some(IX,2); return ['รูปใดไม่ใช่'+SOL[i], [sol(j), solid(SID[i],hue(),84,0), solid(SID[i],hue(),84,1)], '', 'รูปนั้นคือ'+SOL[j]+' '+WHY[j]]; },
    () => { const i = pick([0,2,3]), t = i===2?'วางนอน':i===3?'กลับหัว':'ตั้งขึ้น'; return ['ทรงนี้'+t+'อยู่ ชื่ออะไร', [SOL[i], ...rest(i).map(k => SOL[k])], big(solid(SID[i],hue(),120,1)), 'พลิกหรือวางแบบใดก็ยังเป็น'+SOL[i]]; },
    () => { const [i,j] = some(IX,2); return words('เลือกชื่อให้ตรงกับทรง', '<div class="pair9"><div>'+sol(i,100)+'{0}</div><div>'+sol(j,100)+'{1}</div></div>', [SOL[i],SOL[j]], SOL[i]+' '+WHY[i], SOL[rest(i,3).find(k => k!==j)]); },
  ];

  const A2 = [
    () => { const i = R(0,3), o = pick(of(i)); return [o.n+'มีรูปร่างคล้ายทรงใด', [SOL[i], ...rest(i).map(k => SOL[k])], big(obj(o,120)), o.n+'คล้าย'+SOL[i]+' '+WHY[i]]; },
    () => { const i = R(0,3); return ['สิ่งใดมีรูปร่างคล้าย'+SOL[i], [i,...rest(i)].map(k => oc(pick(of(k)))), '', SOL[i]+' '+WHY[i]]; },
    () => { const i = R(0,3), n = R(2,3), a = of(i).slice(0,n), b = some(OBJ.filter(o => o.k!==SID[i]), 6-n); return ['มีสิ่งของคล้าย'+SOL[i]+'กี่ชิ้น', opt(n, n+1, n-1), box(mix(a.concat(b)).map(oc)), a.map(o => o.n).join(' ')+' คล้าย'+SOL[i]]; },
    () => { const i = R(0,3), [o,p] = some(of(i),2); return ['สิ่งใดมีรูปร่างคล้ายทรงเดียวกับ'+o.n, [oc(p), ...rest(i).map(k => oc(pick(of(k))))], big(obj(o,110)), o.n+'กับ'+p.n+' คล้าย'+SOL[i]+'ทั้งคู่']; },
    () => { const [i,j] = some(IX,2), s = some(of(i),2), d = pick(of(j)); return ['สิ่งใดมีรูปร่างไม่เหมือนพวก', [oc(d), oc(s[0]), oc(s[1])], '', d.n+'คล้าย'+SOL[j]+' ส่วนอีกสองชิ้นคล้าย'+SOL[i]]; },
    () => { const [i,j] = some(IX,2), a = pick(of(i)), b = pick(of(j)); return words('สิ่งของแต่ละชิ้นคล้ายทรงใด', '<div class="pair9"><div>'+oc(a)+'{0}</div><div>'+oc(b)+'{1}</div></div>', [SOL[i],SOL[j]], a.n+'คล้าย'+SOL[i]+' · '+b.n+'คล้าย'+SOL[j], SOL[rest(i,3).find(k => k!==j)]); },
    () => { const i = R(0,3), u = some(IX.filter(k => k!==i),3), f = u.flatMap(k => some(of(k),2)); return ['กองของนี้ ไม่มีสิ่งของคล้ายทรงใด', [SOL[i], SOL[u[0]], SOL[u[1]]], box(mix(f).map(oc)), 'ไม่มีของที่คล้าย'+SOL[i]+'เลย']; },
    () => { const q = pick([['กลิ้งได้ทุกทิศ เพราะกลมทั้งลูก',1],['วางซ้อนกันได้ดี เพราะทุกหน้าเรียบ',0],['ตั้งได้ และถ้าวางนอนก็กลิ้งได้',2]]); return ['สิ่งใด'+q[0], [q[1],...rest(q[1])].map(k => oc(pick(of(k)))), '', SOL[q[1]]+' '+WHY[q[1]]]; },
  ];

  const A3 = [
    () => { const i = R(0,3); return ['รูปนี้คือรูปใด', [FLAT[i], ...rest(i).map(k => FLAT[k])], big(any(FID[i],110)), 'รูปนี้คือ'+FLAT[i]+' จะหมุนหรือเล็กใหญ่ก็ยังชื่อเดิม']; },
    () => { const i = R(0,3); return ['ข้อใดคือ'+FLAT[i], [fl(i,80), ...rest(i).map(k => fl(k,80))], '', 'ข้อนี้คือ'+FLAT[i]]; },
    () => { const [c,f] = crowd(10, (i,w) => fl(i,w), 52), i = R(0,3); return ['ในภาพมี'+FLAT[i]+'กี่รูป', opt(c[i], c[i]+1, c[i]-1||c[i]+2, c[i]+2), f, FLAT[i]+'มี '+c[i]+' รูป']; },
    () => { const [c,f] = crowd(9, (i,w) => fl(i,w), 52); return fill('นับแล้วเติมจำนวน', f+rows(FLAT.map((n,i) => n+' {'+i+'} รูป')), c, FLAT.map((n,i) => n+' '+c[i]).join(' · '), 1); },
    () => { const [o,i] = pick([['กล่องของขวัญ',1],['กล่องนม',1],['กระป๋องน้ำ',2],['กลอง',2]]); return ['หน้าเรียบของ'+o+'เป็นรูปใด', [FLAT[i], ...rest(i).map(k => FLAT[k])], big(obj(OBJ.find(x => x.n===o),110)), 'หน้าเรียบของ'+o+'เป็น'+FLAT[i]]; },
    () => { const [i,j] = pick([[0,1],[1,0],[2,3],[3,2]]), v = some([0,1,2,3],2), c = hue(); return ['รูปใดไม่ใช่'+FLAT[i], [flat(FID[j],c,80,R(0,3),R(0,3)*30), flat(FID[i],c,80,v[0],0,.75), flat(FID[i],c,80,v[1],i===2?0:25)], '', 'รูปนั้นคือ'+FLAT[j]]; },
    () => { const [i,q] = pick([[2,3],[0,1],[1,2]]), w = '<circle cx="48" cy="118" r="17" '+S.st('purple')+'/><circle cx="142" cy="118" r="17" '+S.st('purple')+'/>'; const h = '<svg width="230" viewBox="0 0 200 142" role="img" aria-label="ภาพรถบ้าน"><rect x="14" y="56" width="164" height="54" '+S.st('yellow')+'/><rect x="34" y="68" width="34" height="26" '+S.st('blue')+'/><polygon points="96,6 172,56 20,56" '+S.st('pink')+'/>'+w+'<circle cx="150" cy="78" r="9" '+S.st('orange')+'/></svg>', n = [1,2,3][i]; void q; return ['รถบ้านคันนี้มี'+FLAT[i]+'กี่รูป', opt(n, n+1, n-1||4), big(h), FLAT[i]+'มี '+n+' รูป']; },
    () => { const [i,j] = some(IX,2); return words('เลือกชื่อให้ตรงกับรูป', '<div class="pair9"><div>'+fl(i,92)+'{0}</div><div>'+fl(j,92)+'{1}</div></div>', [FLAT[i],FLAT[j]], 'รูปซ้ายคือ'+FLAT[i]+' รูปขวาคือ'+FLAT[j], FLAT[rest(i,3).find(k => k!==j)]); },
  ];

  const N = [3,4,0,0];
  const A4 = [
    () => { const i = R(0,1); return ['รูปนี้มีกี่ด้าน', opt(N[i], 7-N[i], 5, 2), big(any(FID[i],120)), FLAT[i]+'มี '+N[i]+' ด้าน']; },
    () => { const i = R(0,1); return ['รูปนี้มีกี่มุม', opt(N[i], 7-N[i], 5, 2), big(any(FID[i],120)), FLAT[i]+'มี '+N[i]+' มุม']; },
    () => fill('เติมจำนวนด้านและจำนวนมุม', table(['รูป','ด้าน','มุม'], [[fl(0,58),'{0}','{1}'],[fl(1,58),'{2}','{3}']]), [3,3,4,4], 'รูปสามเหลี่ยม 3 ด้าน 3 มุม · รูปสี่เหลี่ยม 4 ด้าน 4 มุม', 2, 5, 2),
    () => { const i = R(0,1); return ['มี '+N[i]+' ด้าน '+N[i]+' มุม คือรูปใด', [FLAT[i], FLAT[1-i], FLAT[R(2,3)]], '', FLAT[i]+'มี '+N[i]+' ด้าน '+N[i]+' มุม']; },
    () => { const i = R(2,3); return [FLAT[i]+'มีกี่ด้าน กี่มุม', ['ไม่มีด้าน ไม่มีมุม','มี 1 ด้าน ไม่มีมุม','มี 2 ด้าน 2 มุม'], big(any(FID[i],110)), 'ขอบของ'+FLAT[i]+'โค้งตลอด ไม่มีด้านตรงและไม่มีมุม']; },
    () => { const q = pick([['รูปใดไม่มีมุมเลย',R(2,3),[0,1]],['รูปใดมี 4 มุม',1,[0,R(2,3)]],['รูปใดมี 3 ด้าน',0,[1,R(2,3)]]]); return [q[0], [q[1],...q[2]].map(k => fl(k,82)), '', FLAT[q[1]]+(q[1]<2?'มี '+N[q[1]]+' ด้าน '+N[q[1]]+' มุม':'ขอบโค้งตลอด จึงไม่มีมุม')]; },
    () => { const i = R(0,1), n = R(2,3), s = N[i]*n; return [FLAT[i]+' '+n+' รูป มีด้านรวมกันกี่ด้าน', opt(s, s-1, (7-N[i])*n, s+1), box([...Array(n)].map(() => fl(i,66))), [...Array(n)].map(() => N[i]).join(' + ')+' = '+s]; },
    () => { const i = R(0,1), a = FLAT[i]; return ['รูปหมุนไปแล้ว ข้อใดถูก', ['ยังเป็น'+a+' มี '+N[i]+' ด้าน','ไม่ใช่'+a+'แล้ว','กลายเป็น'+FLAT[1-i]], big(flat(FID[i],hue(),110,i?1:0,R(2,4)*22)), 'หมุนแล้วจำนวนด้านและมุมไม่เปลี่ยน จึงยังเป็น'+a]; },
  ];

  /* แบบของรูป: แผ่นที่เจาะช่อง */
  const sten = ks => S.wrap(Math.min(300,96*ks.length), [100*ks.length,100], '<rect x="3" y="3" width="'+(100*ks.length-6)+'" height="94" rx="14" fill="#CFE7F5" stroke="#5AA0C8" stroke-width="4"/>'+ks.map((k,i) => '<g transform="translate('+(100*i+15)+' 15) scale(.7)">'+S.flatBody(FID[k],'blue',0).replace(/fill="#[0-9A-F]+"/,'fill="#fff"')+'</g>').join(''), 'แผ่นแบบของรูปที่เจาะช่องไว้');
  const house = [['บ้าน',[0,1],'<polygon points="100,8 172,66 28,66" '+S.st('pink')+'/><rect x="44" y="66" width="112" height="70" '+S.st('yellow')+'/>'],['รถเข็น',[1,2],'<rect x="30" y="30" width="140" height="62" '+S.st('blue')+'/><circle cx="62" cy="112" r="20" '+S.st('purple')+'/><circle cx="138" cy="112" r="20" '+S.st('purple')+'/>'],['ไอศกรีม',[0,2],'<circle cx="100" cy="42" r="34" '+S.st('pink')+'/><polygon points="66,58 134,58 100,140" '+S.st('orange')+'/>'],['ปลา',[0,3],'<ellipse cx="86" cy="74" rx="66" ry="36" '+S.st('green')+'/><polygon points="146,74 188,40 188,108" '+S.st('orange')+'/>']];
  const pic = h => '<svg width="190" viewBox="0 0 200 145" role="img" aria-label="ภาพจากรูปเรขาคณิต">'+h[2]+'</svg>';
  const STEP = ['วางแบบ','ลากเส้น','ยกแบบ'];
  const A5 = [
    () => { const i = R(0,3); return ['ลากตามขอบช่องนี้ จะได้รูปใด', [FLAT[i], ...rest(i).map(k => FLAT[k])], big(sten([i])), 'ช่องเป็น'+FLAT[i]+' ลากตามขอบก็ได้'+FLAT[i]]; },
    () => { const p = mix(IX).slice(0,3), i = R(0,2); return ['อยากเขียน'+FLAT[p[i]]+' ต้องใช้ช่องที่เท่าไร นับจากข้างซ้าย', opt(i+1, [1,2,3].filter(x => x!==i+1)), big(sten(p)), 'ช่องที่ '+(i+1)+' เป็น'+FLAT[p[i]]]; },
    () => words('เรียงขั้นตอนการเขียนรูปจากแบบ', rows(['ขั้นที่ 1 {0} ลงบนกระดาษ แล้วกดให้นิ่ง','ขั้นที่ 2 {1} ตามขอบจนรอบ','ขั้นที่ 3 {2} ออก แล้วดูรูปที่ได้']), STEP, 'วางให้นิ่ง ลากให้รอบ แล้วจึงยกออก', 'ระบายสี'),
    () => { const i = R(0,3), c = hue(); return ['ลากตามขอบในของช่องนี้ จะได้รูปใด', [flat(FID[i],c,70,0), flat(FID[i],c,70,0,0,.45), flat(FID[rest(i,1)[0]],c,70,0)], big(sten([i])), 'ลากตามขอบช่อง จะได้รูปชนิดเดียวกันและขนาดเท่าช่อง']; },
    () => { const h = pick(house), n = h[1].map(k => FLAT[k]), o = IX.filter(k => !h[1].includes(k)); return ['วาด'+h[0]+'นี้ ต้องใช้แบบของรูปใดบ้าง', [n.join(' กับ '), FLAT[h[1][0]]+' กับ '+FLAT[o[0]], FLAT[o[0]]+' กับ '+FLAT[o[1]]], big(pic(h)), h[0]+'มี'+n.join('และ')]; },
    () => ['เส้นที่ลากขาดและเบี้ยว ควรแก้อย่างไร', ['กดแบบให้นิ่งแล้วลากให้รอบ','ลากเร็วขึ้น','ยกแบบออกก่อนลาก'], '', 'ถ้าแบบขยับ เส้นจะไม่ต่อกัน จึงต้องกดให้นิ่ง'],
    () => { const i = R(0,1); return ['หมุนแบบไปแล้วลากตามขอบ จะได้รูปใด', [FLAT[i], FLAT[1-i], FLAT[R(2,3)]], big('<div style="transform:rotate(24deg);display:flex">'+sten([i])+'</div>'), 'หมุนแบบแล้วรูปเอียง แต่ยังเป็น'+FLAT[i]]; },
    () => { const [a,b] = [R(1,3),R(1,3)], [i,j] = some(IX,2); return fill('จะวาดภาพนี้ ต้องลากแต่ละรูปกี่ครั้ง', box(mix([...Array(a)].map(() => flat(FID[i],'pink',56)).concat([...Array(b)].map(() => flat(FID[j],'blue',56)))))+rows([FLAT[i]+' {0} ครั้ง',FLAT[j]+' {1} ครั้ง']), [a,b], FLAT[i]+' '+a+' ครั้ง · '+FLAT[j]+' '+b+' ครั้ง', 2, a+b); },
  ];

  /* ของที่ใช้ทาบ: แท่งไม้หน้าสามเหลี่ยม และจานรูปไข่ */
  const PRISM = { n:'แท่งไม้ หน้าสีชมพู', h:'<path '+S.st('yellow')+' d="M34 30l34-14l24 50L58 82z"/><path '+S.st('pink')+' d="M10 82L34 30L58 82z"/>' }, EGG = { n:'สบู่รูปไข่', h:'<ellipse cx="50" cy="60" rx="42" ry="25" '+S.st('green')+'/><ellipse cx="50" cy="51" rx="42" ry="25" '+S.st('green')+'/>' };
  const by = n => OBJ.find(o => o.n===n), FACE = (o,t='หน้าเรียบของ') => o===PRISM ? 'หน้าสีชมพูของแท่งไม้' : t+o.n, TR = () => [PRISM, by(pick(['กล่องของขวัญ','กล่องนม','กล่องไม้'])), by(pick(['กระป๋องน้ำ','กลอง','ถ่านไฟฉาย','หมวกวันเกิด'])), EGG];
  const A6 = [
    () => { const i = R(0,3), o = TR()[i]; return ['ทาบ'+FACE(o)+'แล้วลากตามขอบ ได้รูปใด', [FLAT[i], ...rest(i).map(k => FLAT[k])], big(obj(o,115)), FACE(o)+'เป็น'+FLAT[i]]; },
    () => { const i = R(0,3), t = TR(); return ['อยากเขียน'+FLAT[i]+' ใช้สิ่งใดเป็นแบบ', (i===1?[1,2,3]:[i,...rest(i)]).map(k => oc(t[k])), '', FACE(t[i])+'เป็น'+FLAT[i]]; },
    () => { const o = pick(of(1)), t = TR(); return ['สิ่งใดใช้ทาบเขียนรูปไม่ได้ เพราะไม่มีหน้าเรียบ', [oc(o), oc(t[1]), oc(t[2])], '', o.n+'กลมทั้งลูก วางแล้วไม่มีขอบให้ลากตาม']; },
    () => { const [i,j] = some(IX,2), t = TR(); return words('ทาบแล้วลากตามขอบ ได้รูปใด', '<div class="pair9"><div>'+oc(t[i])+'{0}</div><div>'+oc(t[j])+'{1}</div></div>', [FLAT[i],FLAT[j]], t[i].n+'ได้'+FLAT[i]+' · '+t[j].n+'ได้'+FLAT[j], FLAT[rest(i,3).find(k => k!==j)]); },
    () => { const h = pick(house), t = TR(), o = IX.filter(k => !h[1].includes(k)), nm = a => a.map(k => t[k].n).join(' กับ '); return ['จะเขียน'+h[0]+'นี้ ใช้สิ่งใดเป็นแบบ', [nm(h[1]), nm([h[1][0],o[0]]), nm(o)], big(pic(h)), h[0]+'มี'+h[1].map(k => FLAT[k]).join('และ')]; },
    () => { const o = by('กล่องนม'); return ['ทาบ'+o.n+'ด้านข้าง กับทาบก้น จะได้รูปใด', ['รูปสี่เหลี่ยมทั้งสองครั้ง','รูปสี่เหลี่ยมกับวงกลม','รูปสามเหลี่ยมทั้งสองครั้ง'], big(obj(o,115)), 'ทุกหน้าของกล่องเป็นรูปสี่เหลี่ยม แต่ขนาดอาจต่างกัน']; },
    () => { const o = by(pick(['หมวกวันเกิด','กรวยจราจร'])); return ['ทาบก้นของ'+o.n+'แล้วลากตามขอบ ได้รูปใด', ['วงกลม','รูปสามเหลี่ยม','วงรี'], big(obj(o,115)), 'มองข้าง ๆ เหมือนสามเหลี่ยม แต่ก้นเป็นวงกลม']; },
    () => { const i = R(0,3), t = TR(), n = R(2,3), z = rest(i,1)[0]; return ['ลากตามขอบ'+FACE(t[i],'')+' '+n+' ครั้ง จะได้ภาพใด', [box([...Array(n)].map(() => flat(FID[i],'pink',34))), box([...Array(n)].map(() => flat(FID[z],'pink',34))), box([...Array(n+1)].map(() => flat(FID[i],'pink',34)))], big(obj(t[i],100)), 'ได้'+FLAT[i]+' '+n+' รูป ขนาดเท่ากัน']; },
  ];

  /* ---------- แบบรูปซ้ำ: ชุดละ 2 รูป ---------- */
  const sh = (x,w=50) => x.e ? '<i class="em1">'+x.e+'</i>' : flat(FID[x.k], x.c, w, 0, 0, x.z||1), name = x => x.e ? x.n : FLAT[x.k]+(x.z?(x.z<1?'เล็ก':'ใหญ่'):'')+HN[x.c];
  const EM = [['🌸','ดอกไม้'],['🍎','แอปเปิล'],['🐟','ปลา'],['⭐','ดาว'],['🍌','กล้วย'],['🐞','เต่าทอง'],['🎈','ลูกโป่ง']].map(x => ({ e:x[0], n:x[1] }));
  const unit = t => { const [k,m] = some(IX,2), [c,d] = some(C,2); return t==='shape' ? [{k,c},{k:m,c}] : t==='color' ? [{k,c},{k,c:d}] : t==='size' ? mix([{k,c,z:1},{k,c,z:.55}]) : t==='both' ? [{k,c},{k:m,c:d}] : some(EM,2); };
  const KIND = { shape:'รูปร่าง', color:'สี', size:'ขนาด' }, anyT = () => pick(['shape','color','size','both','emo']);
  const run = (u, n) => [...Array(n)].map((_,i) => u[i%2]), strip = (a, hole=[]) => '<div class="pat">'+a.map((x,i) => hole.includes(i) ? (hole.slot?'{'+hole.indexOf(i)+'}':'<b>?</b>') : sh(x)).join('')+'</div>';
  const third = u => u[0].e ? pick(EM.filter(x => !u.some(y => y.e===x.e))) : { k:rest(u[0].k,3).find(k => k!==u[1].k), c:u[0].c };
  const next = t => () => { const u = unit(t), n = R(5,6), a = run(u,n+1), g = a[n], w = a[n-1]; return ['รูปต่อไปคือรูปใด', [sh(g,64),sh(w,64),sh(third(u),64)], strip(a,[n]), 'ซ้ำกันทีละ 2 รูป คือ '+name(u[0])+' กับ '+name(u[1])]; };
  const slots = (h) => { h.slot = true; return h; };
  const P7 = [
    next('shape'), next('color'), next('size'),
    () => { const u = unit(pick(['shape','color','size'])), t = third(u), j = x => '<span class="u9">'+x.map(y => sh(y,44)).join('')+'</span>'; return ['ชุดที่ซ้ำกันคือชุดใด', [j(u), j([u[0],u[0]]), j([u[0],t])], strip(run(u,6)), 'ชุดละ 2 รูป แล้วซ้ำไปเรื่อย ๆ']; },
    () => { const t = pick(['shape','color','size']), u = unit(t); return ['แบบรูปนี้เปลี่ยนที่อะไร', [KIND[t], ...Object.keys(KIND).filter(k => k!==t).map(k => KIND[k])], strip(run(u,6)), 'อย่างอื่นเหมือนกันหมด เปลี่ยนแค่'+KIND[t]]; },
    () => { const u = unit('shape'), g = run(u,4), b1 = [u[0],u[1],u[1],u[0]], b2 = [u[0],u[0],u[0],u[1]], j = x => '<span class="u9">'+x.map(y => sh(y,30)).join('')+'</span>'; return ['ข้อใดเป็นแบบรูปซ้ำ ชุดละ 2 รูป', [j(g),j(b1),j(b2)], '', 'ต้องเป็นชุดเดิมซ้ำกันทุกครั้ง']; },
    next('emo'),
    () => { const u = unit(anyT()), a = run(u,7), t = third(u); return words('เติมสองรูปต่อไป', strip(a.slice(0,7),slots([5,6])), [sh(a[5],40),sh(a[6],40)], 'ซ้ำกันทีละ 2 รูป คือ '+name(u[0])+' กับ '+name(u[1]), [sh(t,40)]); },
  ];
  const miss = (t, lo, hi) => () => { const u = unit(t), a = run(u,7), h = R(lo,hi), g = a[h], w = u.find(x => x!==g); return ['รูปที่หายไปคือรูปใด', [sh(g,64),sh(w,64),sh(third(u),64)], strip(a,[h]), 'ดูรูปข้าง ๆ แบบรูปซ้ำ '+name(u[0])+' กับ '+name(u[1])]; };
  const P8 = [
    miss('shape',2,5), miss('color',2,5), miss('size',2,5), miss('emo',2,5), miss('shape',0,0), miss('both',1,5),
    () => { const u = unit(anyT()), a = run(u,8), h = some([1,2,3,4,5,6],2).sort((p,q) => p-q); return words('เติมรูปที่หายไปทั้งสองช่อง', strip(a,slots(h)), h.map(i => sh(a[i],40)), 'ชุดที่ซ้ำคือ '+name(u[0])+' กับ '+name(u[1]), h[0]%2===h[1]%2 ? [sh(u[1-h[0]%2],40)] : [sh(third(u),40)]); },
    () => { const u = unit(pick(['shape','color','emo'])), a = run(u,7), h = R(2,5); a[h] = u.find(x => x!==a[h]); return ['มีหนึ่งรูปวางผิด อยู่รูปที่เท่าไร นับจากข้างซ้าย', opt(h+1, h, h+2), '<div class="pat cnt">'+a.map((x,i) => '<span>'+sh(x,44)+'<small>'+(i+1)+'</small></span>').join('')+'</div>', 'ชุดที่ซ้ำคือ '+name(u[0])+' กับ '+name(u[1])+' รูปที่ '+(h+1)+' จึงผิด']; },
  ];
  const create = (t, n) => () => { const u = unit(t), a = run(u,n); return words('สร้างแบบรูปซ้ำ เริ่มด้วย '+name(u[0])+' แล้ว '+name(u[1]), '<div class="pat">'+a.map((_,i) => '{'+i+'}').join('')+'</div>', a.map(x => sh(x,40)), 'วางสลับกันทีละ 2 รูปจนครบ', []); };
  const P9 = [
    create('shape',4), create('color',4), create('emo',6),
    () => { const u = unit('shape'), n = R(2,4), i = R(0,1); return ['สร้างแบบรูปที่ซ้ำ '+n+' ชุด ต้องใช้'+FLAT[u[i].k]+'กี่รูป', opt(n, n*2, n+1, 1), '<div class="pat">'+u.map(x => sh(x)).join('')+'</div>', 'ชุดละ 1 รูป '+n+' ชุดจึงใช้ '+n+' รูป']; },
    () => { const u = unit(anyT()), n = R(2,5); return ['ชุดนี้ซ้ำ '+n+' ครั้ง จะมีทั้งหมดกี่รูป', opt(n*2, n+2, n, n*2+1), '<div class="pat">'+u.map(x => sh(x)).join('')+'</div>', 'นับทีละ 2 ไป '+n+' ครั้ง ได้ '+n*2]; },
    () => { const u = unit('shape'), t = third(u), j = x => '<span class="u9">'+x.map(y => sh(y,30)).join('')+'</span>'; return ['ใช้ชุดนี้ซ้ำสองครั้ง จะได้ข้อใด', [j(run(u,4)), j([u[0],u[0],u[1],u[1]]), j([u[0],u[1],u[0],t])], '<div class="pat">'+u.map(x => sh(x)).join('')+'</div>', 'วางชุดเดิมต่อกันอีกหนึ่งชุด']; },
    () => { const u = unit(anyT()), n = R(7,10), g = u[(n-1)%2]; return ['ถ้าทำต่อไปเรื่อย ๆ รูปที่ '+n+' จะเป็นรูปใด', [sh(g,64),sh(u[n%2],64),sh(third(u),64)], strip(run(u,5)), 'รูปที่ 1 3 5 7 9 คือ '+name(u[0])+' ส่วนรูปที่ 2 4 6 8 10 คือ '+name(u[1])]; },
    () => { const u = unit('size'), a = run(u,6); return words('ต่อแบบรูปให้ครบ 6 รูป', strip(a,slots([2,3,4,5])), a.slice(2).map(x => sh(x,40)), 'สลับใหญ่กับเล็กไปเรื่อย ๆ', []); },
  ];

  const bead = (a, h) => '<div class="pat bead">'+a.map((x,i) => i===h?'<b>?</b>':sh(x,46)).join('')+'</div>';
  const robot = '<svg width="200" viewBox="0 0 200 210" role="img" aria-label="ภาพหุ่นยนต์"><polygon points="100,4 122,34 78,34" '+S.st('orange')+'/><rect x="62" y="34" width="76" height="54" '+S.st('blue')+'/><circle cx="84" cy="58" r="9" '+S.st('yellow')+'/><circle cx="116" cy="58" r="9" '+S.st('yellow')+'/><rect x="50" y="94" width="100" height="70" '+S.st('pink')+'/><circle cx="100" cy="128" r="16" '+S.st('green')+'/><ellipse cx="70" cy="184" rx="26" ry="14" '+S.st('purple')+'/><ellipse cx="130" cy="184" rx="26" ry="14" '+S.st('purple')+'/></svg>';
  const P10 = [
    () => { const u = unit(pick(['color','both','shape'])), a = run(u,8), h = R(3,6), w = u.find(x => x!==a[h]); return ['ร้อยลูกปัดเป็นแบบรูปซ้ำ ลูกปัดที่หายไปคือข้อใด', [sh(a[h],64),sh(w,64),sh(third(u),64)], bead(a,h), 'ลูกปัดสลับกัน '+name(u[0])+' กับ '+name(u[1])]; },
    () => fill('หุ่นยนต์ตัวนี้ใช้รูปใดกี่รูป', big(robot)+rows(FLAT.map((n,i) => n+' {'+i+'} รูป')), [1,2,3,2], 'รูปสามเหลี่ยม 1 · รูปสี่เหลี่ยม 2 · วงกลม 3 · วงรี 2', 2, 4, 5),
    () => { const q = pick([['มีหน้าวงกลมสองข้าง ตั้งได้ และวางนอนกลิ้งได้',2],['กลิ้งได้ทุกทิศ ไม่มีมุม ไม่มีหน้าเรียบ',1],['มียอดแหลม ก้นเป็นวงกลม',3],['ทุกหน้าเป็นรูปสี่เหลี่ยม วางซ้อนกันได้',0]]); return ['ทายซิ '+q[0]+' คือทรงใด', [SOL[q[1]], ...rest(q[1]).map(k => SOL[k])], '', SOL[q[1]]+' '+WHY[q[1]]]; },
    () => { const [a,b] = pick([[['ตบมือ','👏'],['กระโดด','🦘']],[['ร้องเพลง','🎵'],['นั่ง','🪑']],[['ก้าวซ้าย','⬅️'],['ก้าวขวา','➡️']]]), n = R(5,6), s = [...Array(n)].map((_,i) => (i%2?b:a)[0]); return ['ทำท่าเป็นแบบรูปซ้ำ ท่าต่อไปคือท่าใด', [(n%2?b:a)[0], (n%2?a:b)[0], 'หมุนตัว'], '<div class="say2">'+s.join(' · ')+' · ?</div>', 'สลับกัน '+a[0]+' กับ '+b[0]]; },
    () => { const i = pick([0,2]), q = i===0?['สร้างกำแพงให้วางซ้อนกันสูง ๆ ใช้ทรงใดดีที่สุด',0,[1,3]]:['ต้องการล้อที่กลิ้งไปข้างหน้าและมีหน้าเรียบสองข้าง ใช้ทรงใด',2,[0,3]]; return [q[0], [sol(q[1]),...q[2].map(k => sol(k))], '', SOL[q[1]]+' '+WHY[q[1]]]; },
    () => { const u = unit('both'), a = run(u,8), h = some([2,3,4,5,6,7],2).sort((p,q) => p-q); return words('ปูกระเบื้องเป็นแบบรูปซ้ำ เติมแผ่นที่หายไป', strip(a,slots(h)), h.map(i => sh(a[i],40)), 'ชุดที่ซ้ำคือ '+name(u[0])+' กับ '+name(u[1]), [sh(third(u),40)]); },
    () => { const [i,j] = pick([[0,1],[1,0]]), n = R(1,2), s = N[i]*n+N[j]; return ['วาด'+FLAT[i]+' '+n+' รูป และ'+FLAT[j]+' 1 รูป มีด้านรวมกันกี่ด้าน', opt(s, s+1, s-1), box([...Array(n)].map(() => fl(i,62)).concat([fl(j,62)])), [...Array(n)].map(() => N[i]).concat([N[j]]).join(' + ')+' = '+s]; },
    () => { const u = unit('color'), n = R(3,4), i = R(0,1); return ['ติดธงเป็นแบบรูปซ้ำ '+n+' ชุด ต้องใช้ธง'+HN[u[i].c]+'กี่ผืน', opt(n, n*2, n-1), '<div class="pat">'+u.map(x => flat('tri',x.c,56,0,180)).join('')+'</div>', 'ชุดหนึ่งมีธง'+HN[u[i].c]+' 1 ผืน '+n+' ชุดใช้ '+n+' ผืน']; },
  ];

  root.CH9 = root.KIT.pack(['ทรงสี่เหลี่ยมมุมฉาก ทรงกลม ทรงกระบอก กรวย','สิ่งรอบตัวกับทรงต่าง ๆ','รูปสามเหลี่ยม รูปสี่เหลี่ยม วงกลม วงรี','ด้านและมุมของรูป','เขียนรูปโดยใช้แบบของรูป','เขียนรูปโดยใช้สิ่งของเป็นแบบ','แบบรูปซ้ำ','รูปที่หายไปในแบบรูปซ้ำ','สร้างแบบรูปซ้ำ','การนำไปใช้'], [A1,A2,A3,A4,A5,A6,P7,P8,P9,P10], 20, 15);
})(typeof window==='undefined' ? globalThis : window);
