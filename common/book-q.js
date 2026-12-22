/* ============================================================
   แบบฝึกตามแนวหนังสือเรียน: เติมแนวคำถามและการจัดหน้าให้หลากหลาย (ตัวเลข เรื่อง และภาพแต่งใหม่ทั้งหมด สุ่มใหม่ทุกครั้ง)
   ใส่หลังตัวสุ่มโจทย์ของบท  เพิ่มเข้าไปในชุดฝึกของแต่ละเรื่อง (6 ข้อเดิม + แนวหนังสือไม่เกิน 4 ข้อ)
   ข้อ = [โจทย์, [คำตอบ…], รูป, คำอธิบาย, แบบตอบ]  แบบตอบดูใน common/lesson.js (ป้าย / แป้น / โยงเส้น / แตะเลือก)
   ============================================================ */
(function(root){
  if(typeof module!=='undefined' && !root.KIT) require('../math/kit.js');
  const { R, pick, mix, some, T, O, until, table, sticks } = root.KIT, M = ' − ', seqN = n => [...Array(n)].map((_,i) => i);

  /* ---------- วิธีตอบ ---------- */
  const B = () => { const a = [], s = v => { a.push(String(v)); return '{'+(a.length-1)+'}'; }; s.a = a; return s; };          /* s(คำตอบ) = ช่องถัดไป */
  const pad = (q, fig, s, why, kind='num') => [q, s.a, fig, why, { pad:kind }];
  const words = (q, fig, s, why, ...more) => [q, s.a, fig, why, mix(s.a.concat([...new Set(more.flat().map(String))].filter(x => !s.a.includes(x))))];
  const match = (q, pairs, why) => [q, pairs.map(p => String(p[1])), '', why, { m:mix(pairs.map(p => String(p[1]))), l:pairs.map(p => String(p[0])) }];
  const mark = (q, cells, why, c='', fig='') => { cells = mix(cells); return [q, cells.map(x => x[1]?'1':'0'), fig, why, { mk:cells.map(x => x[0]), c }]; };
  const ps = l => '<div class="ps">'+l.map(x => '<div>'+x+'</div>').join('')+'</div>', set4 = l => '<div class="set4">'+l.map(x => '<div>'+x+'</div>').join('')+'</div>';
  const em = x => '<i class="em1">'+x+'</i>', uniq = (n, make, key=String) => { const o = []; until(() => { const v = make(); if(!o.some(x => key(x)===key(v))) o.push(v); return o.length; }, k => k>=n); return o; };

  function attach(C, X){
    const old = C.valid;
    const ok = q => { const o = q[5]; if(!o || Array.isArray(o)) return false;
      if(typeof q[0]!=='string' || !Array.isArray(q[1]) || !q[1].length || /undefined|NaN|\[object/.test(JSON.stringify(q)) || !X[q[4]]) return false;
      const at = (q[2].match(/\{\d+\}/g)||[]);
      if(o.pad) return at.length===q[1].length && new Set(at).size===at.length && q[1].every(a => Array.isArray(o.pad) ? o.pad.includes(a) : (o.pad==='op'?/^(\d{1,3}|[+−])$/:/^\d{1,3}$/).test(a));
      if(o.m) return o.m.length===q[1].length && o.l.length===o.m.length && new Set(o.m).size===o.m.length && new Set(o.l).size===o.l.length && q[1].every(a => o.m.includes(a));
      return !!o.mk && o.mk.length===q[1].length && q[1].includes('1') && q[1].includes('0'); };
    const bank = q => { const o = q[5]; if(!Array.isArray(o) || /undefined|NaN|\[object/.test(JSON.stringify(q)) || !X[q[4]]) return false; const at = (q[2].match(/\{\d+\}/g)||[]), bag = o.slice(); return at.length===q[1].length && new Set(at).size===at.length && q[1].every(a => { const i = bag.indexOf(a); if(i<0) return false; bag.splice(i,1); return true; }); };
    const okAny = q => ok(q)||bank(q), mk = (part,i) => { for(let k=0;k<300;k++){ const r = X[part][i](), q = [r[0], r[1].map(String), r[2]||'', r[3], part, r[4]]; if(okAny(q)) return q; } throw new Error('book '+part+' '+i); };
    const ex = (part,n) => mix(seqN(X[part].length)).slice(0,n).sort((a,b) => a-b).map(i => mk(part,i)), D = C.drill, MX = C.mixed, PS = C.pass;
    C.X = X; C.mk = mk; C.ver = 2; C.valid = q => Array.isArray(q) && (q[5] && !Array.isArray(q[5]) ? q.length===6 && ok(q) : old(q) || (q.length===6 && bank(q)));
    C.drill = i => { const e = ex(i,4), b = D(i).slice(0,6), out = []; b.forEach((q,k) => { out.push(q); if(k%2 && e.length) out.push(e.shift()); }); return out.concat(e); };
    /* ชุดคละและผ่านบท: แทนข้อเดิมบางข้อด้วยแนวหนังสือ เรื่องเดียวกัน จำนวนข้อเท่าเดิม */
    const swap = (a, n) => { const at = mix(seqN(a.length).filter(i => X[a[i][4]].length)), seen = new Set(); at.forEach(i => { if(n>0 && !seen.has(a[i][4])){ seen.add(a[i][4]); a[i] = ex(a[i][4],1)[0]; n--; } }); return a; };
    C.mixed = () => swap(MX(),8); C.pass = () => swap(PS(),4);
  }

  /* ---------- ชิ้นส่วนภาพ ---------- */
  /* ตารางมีเส้น cells = [[แถว,ช่อง,ข้อความหรือ {n},เลขมุม]] */
  const board = cells => { const r0 = Math.min(...cells.map(c => c[0])), c0 = Math.min(...cells.map(c => c[1])); return '<div class="hbig">'+cells.map(c => '<'+(/^\{/.test(c[2])?'b':'span')+' style="grid-area:'+(c[0]-r0+1)+'/'+(c[1]-c0+1)+'">'+(c[3]?'<sup>'+c[3]+'</sup>':'')+c[2]+'</'+(/^\{/.test(c[2])?'b':'span')+'>').join('')+'</div>'; };
  /* ชิ้นส่วนใหญ่ของตารางร้อย: รูปร่าง = จุด (แถว,ช่อง) ต่อกัน บอกไว้ keep ช่อง */
  const run = (r,c,dr,dc,n) => seqN(n).map(i => [r+dr*i,c+dc*i]);
  const SHAPES = [
    [run(0,0,0,1,5),run(1,2,1,0,4)], [run(0,4,1,0,5),run(4,0,0,1,4)], [run(0,0,1,0,5),run(4,1,0,1,4)], [run(0,0,0,1,4),run(1,3,1,0,4),run(4,4,0,1,2)],
    [run(0,1,1,0,5),run(2,0,0,1,1),run(2,2,0,1,3)], [run(0,0,1,0,4),run(0,1,0,1,3),run(0,4,1,0,4)], [run(0,0,1,0,3),run(2,1,0,1,3),run(2,4,1,0,3)], [run(0,2,1,0,3),run(3,0,0,1,5)] ].map(a => a.flat());
  const big = keep => { const S = pick(SHAPES), h = Math.max(...S.map(p => p[0])), w = Math.max(...S.map(p => p[1])), r = R(0,9-h), c = R(0,9-w), at = S.map(p => [p[0]+r,p[1]+c]), show = new Set(some(seqN(S.length),keep)), s = B();
    return [board(at.map((p,i) => { const v = p[0]*10+p[1]+1; return [p[0],p[1],show.has(i)?String(v):s(v)]; })), s]; };
  /* กระโดดทีละ d */
  const hop = (v, hide, d, s) => '<div class="hop">'+seqN(4).map(i => '<i style="grid-column:'+(i*2+2)+'/span 2"><u>'+(d>0?'+':'−')+Math.abs(d)+'</u></i>').join('')+v.map((x,i) => '<div style="grid-column:'+(i*2+1)+'/span 2">'+(hide.includes(i)?s(x):'<span>'+x+'</span>')+'</div>').join('')+'</div>';
  const stk = l => '<div class="stk">'+l.join('')+'</div>';
  const svg = (w,h,b,l) => '<svg class="msvg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+l+'">'+b+'</svg>', tx = (t,x,y,a='middle',z=17) => '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+z+'">'+t+'</text>';
  const PC = [['#FFC2D6','#D9567F','สีชมพู'],['#BFDDFB','#3E7DB5','สีฟ้า'],['#FFE08A','#C9921B','สีเหลือง'],['#BFE8C8','#3E9A5B','สีเขียว'],['#DCCBFA','#7D5BC0','สีม่วง']];
  const rib = (x,y,w,c,h=22) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c[0]+'" stroke="'+c[1]+'" stroke-width="2.5"/>';
  /* ตั้งบวก/ตั้งลบ ที่เด็กเขียนเองทุกหลัก */
  const cal = (a, op, b, s, own, carry) => { const r = op==='+'?a+b:a-b, d = (n,own) => { const t = T(n); return [t?(own?s(t):t):'', own?s(O(n)):O(n)]; }, A = d(a,own), C = d(b,own), one = s(O(r)), ca = carry?s(1):'', ten = T(r)?s(T(r)):'';
    return '<div class="cal"><h4>'+a+(op==='+'?' + ':M)+b+'</h4>'+(carry?'<span class="ca">'+ca+'</span><span></span><span></span>':'')+[A[0],A[1],'',C[0],C[1],op,].map(x => '<span>'+x+'</span>').join('')+'<hr><span></span><span>'+ten+'</span><span>'+one+'</span><span></span></div>'; };
  const NAMES = ['ฟ้า','ต้น','มะลิ','ภู','ใบตอง','ดิน','ฝน','ปอ'];
  const sum4 = (q, make, op, why) => () => { const s = B(), l = uniq(4,make); return pad(q, set4(l.map(([a,b]) => a+(op==='+'?' + ':M)+b+' = '+s(op==='+'?a+b:a-b))), s, why+' '+l.map(([a,b]) => a+(op==='+'?' + ':M)+b+' = '+(op==='+'?a+b:a-b)).join(' · ')); };
  const cards = (q, make, op, why) => () => { const l = uniq(4,make,([a,b]) => String(op==='+'?a+b:a-b)); return match(q, l.map(([a,b]) => [a+(op==='+'?' + ':M)+b, op==='+'?a+b:a-b]), why); };
  const flatA = () => until(() => [R(11,78),R(11,78)], ([a,b]) => O(a)&&O(b)&&O(a)+O(b)<10&&a+b<100), one = () => until(() => [R(21,97),R(2,8)], ([a,b]) => O(a)&&O(a)+b<10), carA = () => until(() => [R(14,68),R(13,48)], ([a,b]) => O(a)+O(b)>10&&a+b<100), car1 = () => until(() => [R(14,88),R(3,9)], ([a,b]) => O(a)+b>10);
  const fl1 = () => until(() => [R(21,99),R(1,8)], ([a,b]) => O(a)>b), fl2 = () => until(() => [R(32,99),R(11,78)], ([a,b]) => O(b)&&O(a)>O(b)&&T(a)>T(b)), bo1 = () => until(() => [R(21,95),R(3,9)], ([a,b]) => O(a)<b), bo2 = () => until(() => [R(31,96),R(12,69)], ([a,b]) => O(a)<O(b)&&T(a)-T(b)>1);

  /* ================= บทที่ 8 ================= */
  if(root.CH8){
    const AN = [['🐶','หมา'],['🐱','แมว'],['🐰','กระต่าย'],['🐻','หมี'],['🐸','กบ'],['🐷','หมู'],['🐵','ลิง'],['🐥','ลูกเจี๊ยบ'],['🐼','แพนด้า']], IT = [['⚽','ลูกบอล'],['🎈','ลูกโป่ง'],['📕','หนังสือ'],['🍎','แอปเปิล'],['🧸','ตุ๊กตาหมี'],['🚗','รถ'],['🎁','กล่องของขวัญ'],['⏰','นาฬิกา'],['🔑','กุญแจ']];
    const line = a => '<div class="line1">'+a.map(x => '<span>'+x[0]+'</span>').join('')+'</div>', head = a => '<div class="line1"><span class="hd">หัวแถว</span>'+a.map(x => '<span>'+x[0]+'</span>').join('')+'</div>';
    const LV = ['ชั้นบน','ชั้นกลาง','ชั้นล่าง'], SD = ['ข้างซ้าย','ตรงกลาง','ข้างขวา'], shelf = g => '<table class="shelf">'+[0,1,2].map(r => '<tr>'+[0,1,2].map(c => '<td>'+(g[r*3+c]?g[r*3+c][0]:'')+'</td>').join('')+'</tr>').join('')+'</table>';
    /* แตะเลือกโดยไม่สลับลำดับในแถว */
    const inRow = (q, a, on, why) => [q, a.map((_,i) => on(i)?'1':'0'), '', why, { mk:a.map(x => em(x[0])+'<small>'+x[1]+'</small>'), c:'row' }];
    const teams = ['สีแดง','สีเขียว','สีฟ้า','สีเหลือง'];
    attach(root.CH8, [
      [ () => { const a = some(AN,5), i = R(0,1), j = i+R(2,3); return inRow('แตะทุกตัวที่อยู่ระหว่าง'+a[i][1]+'กับ'+a[j][1], a, k => k>i && k<j, 'ระหว่าง'+a[i][1]+'กับ'+a[j][1]+' มี '+a.slice(i+1,j).map(x => x[1]).join(' ')+' ไม่นับสองตัวที่อยู่ปลาย'); },
        () => { const a = some(AN,5), i = R(1,3), L = Math.random()<.5; return inRow('แตะทุกตัวที่อยู่ข้าง'+(L?'ซ้าย':'ขวา')+'ของ'+a[i][1], a, k => L?k<i:k>i, 'ข้าง'+(L?'ซ้าย':'ขวา')+'ของ'+a[i][1]+' มี '+(L?a.slice(0,i):a.slice(i+1)).map(x => x[1]).join(' ')); },
        () => { const g = some(IT,9), at = some(seqN(9),4), f = k => LV[Math.floor(k/3)]+' '+SD[k%3], q = match('ดูชั้นวางของ แล้วโยงเส้นว่าของแต่ละชิ้นอยู่ที่ใด', at.map(k => [g[k][0]+' '+g[k][1], f(k)]), at.map(k => g[k][1]+' '+f(k)).join(' · ')); q[0] += '<div style="margin-top:10px">'+shelf(g)+'</div>'; return q; },
        () => { const a = some(AN,5), s = B(), i = R(1,3); return words('ดูแถวแล้วเติมชื่อให้ครบ', line(a)+'<div class="lines"><div>'+s(a[i-1][1])+' อยู่ติดข้างซ้ายของ'+a[i][1]+'</div><div>'+s(a[i+1][1])+' อยู่ติดข้างขวาของ'+a[i][1]+'</div><div>'+s(a[2][1]===a[i-1][1]||a[2][1]===a[i+1][1]?a[i-1?0:4][1]:a[i===2?0:2][1])+' ก็อยู่ในแถวนี้</div></div>', s, 'ดูจากซ้ายไปขวา '+a.map(x => x[1]).join(' ')); } ].slice(0,3),
      [ () => { const a = some(AN,5), i = R(1,2), j = i+R(1,2), q = inRow('หัวแถวอยู่ทางซ้าย แตะตัวที่ '+i+' ถึงตัวที่ '+j, a, k => k>=i-1 && k<j, 'นับ 1 จากหัวแถว ตัวที่ '+i+' ถึงตัวที่ '+j+' คือ '+a.slice(i-1,j).map(x => x[1]).join(' ')); return q; },
        () => { const a = some(AN,5), at = some(seqN(5),4), q = match('หัวแถวอยู่ทางซ้าย โยงเส้นว่าใครอยู่ลำดับใด', at.map(k => [a[k][0]+' '+a[k][1], 'ตัวที่ '+(k+1)]), 'นับจากหัวแถว '+a.map((x,k) => (k+1)+' '+x[1]).join(' · ')); q[0] += '<div style="margin-top:10px">'+head(a)+'</div>'; return q; },
        () => { const n = some(NAMES,4), v = until(() => seqN(4).map(() => R(4,20)), v => new Set(v).size===4), s = B(), o = v.slice().sort((p,q) => q-p); return pad('โยนบอลลงตะกร้า ใครได้มากที่สุดเป็นอันดับที่ 1 เติมอันดับของทุกคน', table(['ชื่อ','ลงตะกร้า','อันดับที่'], n.map((x,i) => [x,v[i]+' ลูก',s(o.indexOf(v[i])+1)])), s, 'เรียงจากมากไปน้อย '+o.map(x => n[v.indexOf(x)]+' '+x).join(' · '), ['1','2','3','4']); } ],
      [ () => { const n = some(NAMES,4), RW = ['A','B','C'], at = until(() => seqN(4).map(() => R(0,14)), v => new Set(v).size===4).sort((p,q) => p-q), s = B(); return words('แถว A อยู่ล่างสุด จัดเพื่อนนั่งตามที่บอก', '<div class="lines" style="margin-bottom:10px">'+at.map((k,i) => [k,i]).sort(() => Math.random()-.5).map(([k,i]) => '<div>'+n[i]+' แถว '+RW[2-Math.floor(k/5)]+' คนที่ '+(k%5+1)+'</div>').join('')+'</div><table class="seat">'+[0,1,2].map(r => '<tr><th>แถว '+RW[2-r]+'</th>'+seqN(5).map(c => { const i = at.indexOf(r*5+c); return '<td'+(i>=0?' style="background:none"':'')+'>'+(i>=0?s(n[i]):'')+'</td>'; }).join('')+'</tr>').join('')+'<tr><th></th>'+seqN(5).map(c => '<th>คนที่ '+(c+1)+'</th>').join('')+'</tr></table>', s, 'หาแถวก่อน แล้วนับคนที่ 1 จากซ้าย'); },
        () => { const g = some(IT,4), at = until(() => seqN(4).map(() => R(0,8)), v => new Set(v).size===4).sort((p,q) => p-q), s = B(); return words('วางของให้ตรงตามที่บอก', '<div class="lines" style="margin-bottom:10px">'+mix(at.map((k,i) => '<div>'+g[i][0]+' '+LV[Math.floor(k/3)]+' '+SD[k%3]+'</div>')).join('')+'</div>'+shelf(seqN(9).map(k => { const i = at.indexOf(k); return i>=0?[s(g[i][0])]:null; })), s, 'ดูว่าชั้นไหนก่อน แล้วดูซ้าย กลาง ขวา'); } ],
      [ () => { const v = until(() => seqN(4).map(() => [R(1,5),R(1,5)]), v => new Set(v.map(x => x[0]+x[1])).size===4), t = v.map(x => x[0]+x[1]), o = t.slice().sort((p,q) => q-p), s = B(); return pad('แต่ละทีมได้ดาวสองรอบ ดาวรวมมากที่สุดได้อันดับที่ 1 เติมดาวรวมและอันดับ', table(['ทีม','รอบ 1','รอบ 2','รวม','อันดับ'], teams.map((x,i) => [x,v[i][0],v[i][1],s(t[i]),s(o.indexOf(t[i])+1)])), s, teams.map((x,i) => x+' '+v[i][0]+' + '+v[i][1]+' = '+t[i]).join(' · ')); },
        () => { const v = until(() => seqN(4).map(() => R(0,5)), v => new Set(v).size===4), o = v.slice().sort((p,q) => p-q), s = B(); return words('ปาลูกบอลให้กระป๋องล้ม เหลือกระป๋องน้อยที่สุดได้อันดับที่ 1 ทีมใดได้อันดับใด', '<table class="tb"><tr><th>ทีม</th><th>กระป๋องที่เหลือ</th></tr>'+teams.map((x,i) => '<tr><td>'+x+'</td><td>'+(v[i]?'🥤'.repeat(v[i]).replace(/🥤/g,'<b style="display:inline-block;width:17px;height:26px;margin:0 2px;border-radius:5px;background:#A3D0EA;border:2px solid #2B78B5"></b>'):'ไม่เหลือ')+'</td></tr>').join('')+'</table><div class="lines">'+o.map((x,k) => '<div>อันดับที่ '+(k+1)+' '+s(teams[v.indexOf(x)])+'</div>').join('')+'</div>', s, 'เรียงจากเหลือน้อยไปมาก '+o.map(x => teams[v.indexOf(x)]+' '+x).join(' · ')); },
        () => { const v = until(() => seqN(4).map(() => R(5,20)), v => new Set(v).size===4 && Math.max(...v)-Math.min(...v)>5), o = v.slice().sort((p,q) => q-p), x = until(() => R(6,19), x => !v.includes(x) && x<o[0] && x>o[3]), s = B(), all = o.concat(x).sort((p,q) => q-p); return pad('คะแนนมากที่สุดได้อันดับที่ 1 มีทีมสีขาวมาเพิ่ม ได้ '+x+' คะแนน', table(['ทีม','คะแนน'], teams.map((n,i) => [n,v[i]]))+'<div class="lines"><div>ทีมสีขาวได้อันดับที่ '+s(all.indexOf(x)+1)+'</div><div>ทีม'+teams[v.indexOf(o[3])]+'เลื่อนไปอันดับที่ '+s(5)+'</div></div>', s, 'เรียงใหม่ได้ '+all.join(' '), ['1','2','3','4','5']); } ],
    ]);
  }

  /* ================= บทที่ 9 ================= */
  if(root.CH9 && root.SHP){
    const S = root.SHP, { SOL, SID, FLAT, FID, OBJ, HUE, solid, obj, any, flat } = S, C = Object.keys(HUE), hue = () => pick(C), W4 = [0,1,2,3];
    const leg = '<div class="legend">'+SOL.map((n,i) => '<span><b>'+(i+1)+'</b> '+n+'</span>').join('')+'</div>', nump = c => '<div class="numpic">'+c.map(x => '<div>'+x+'</div>').join('')+'</div>';
    const six = () => mix(W4.concat(some(W4.concat(W4),2)));
    /* ภาพวิวที่ประกอบจากรูปเรขาคณิต: [สามเหลี่ยม สี่เหลี่ยม วงกลม วงรี] */
    const scene = () => { const n = [1,0,0,0], hc = c => 'fill="'+HUE[c][0]+'" stroke="'+HUE[c][1]+'" stroke-width="3" stroke-linejoin="round"'; let h = '<path d="M0 196H400" stroke="#8FC79A" stroke-width="6"/>';
      const rect = (x,y,w,g,c) => { n[1]++; h += '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+g+'" '+hc(c)+'/>'; }, tri = (x,y,w,g,c) => { h += '<polygon points="'+(x)+','+(y-g)+' '+(x+w/2)+','+y+' '+(x-w/2)+','+y+'" '+hc(c)+'/>'; }, cir = (x,y,r,c) => { n[2]++; h += '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+hc(c)+'/>'; }, ov = (x,y,a,b,c) => { n[3]++; h += '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" '+hc(c)+'/>'; };
      rect(145,116,110,78,'yellow'); tri(200,116,140,50,'pink'); rect(188,150,26,44,'orange'); if(Math.random()<.7) rect(154,132,24,24,'blue'); if(Math.random()<.7) rect(224,132,24,24,'blue');
      some([40,96,304,362],R(1,3)).forEach(x => { rect(x-6,160,12,34,'orange'); if(Math.random()<.6){ n[0]++; tri(x,164,54,66,'green'); } else cir(x,138,25,'green'); });
      cir(342,34,20,'orange'); some([[60,36],[150,30],[250,34]],R(1,3)).forEach(p => ov(p[0],p[1],36,15,'blue')); return [n, svg(400,204,h,'ภาพบ้าน ต้นไม้ และท้องฟ้า ประกอบจากรูปเรขาคณิต')]; };
    const DOT = { แดง:'#E8737F', ฟ้า:'#8EC5EE', เหลือง:'#F9D05C', เขียว:'#8CCB93', ม่วง:'#B79BE0' }, dot = c => '<i class="dotc" role="img" aria-label="'+c+'" style="background:'+DOT[c]+'"></i>';
    const beads = l => '<div class="beads">'+l.map(x => '<span>'+x+'</span>').join('')+'</div>';
    const unit = () => pick([[0,1],[0,1],[0,0,1],[0,1,1]]), rep = (u,n) => seqN(n).map(i => u[i%u.length]);
    const colour = (q, show) => () => { const u = unit(), c = some(Object.keys(DOT),2), k = u.length===2?4:6-0, n = u.length===2?8:8, v = rep(u,n), s = B(), up = u.length*2; return pad(q, beads(v.map((x,i) => i<up?dot(c[x]):s(dot(c[x])))), s, 'ชุดที่ซ้ำคือ '+u.map(x => 'สี'+c[x]).join(' '), mix(c.concat(pick(Object.keys(DOT).filter(x => !c.includes(x))))).map(dot)); };
    const sh = (k,c,w=40) => flat(FID[k],c,w,0,0,1), KIND = [[0,2],[0,1],[1,2],[2,3],[0,3]];
    const ROW = (u, a) => '<span style="display:flex;gap:3px;justify-content:center">'+u.map(x => a[x]).join('')+'</span>';
    attach(root.CH9, [
      [ () => { const k = six(), s = B(); return pad('เขียนเลขใต้ภาพให้ตรงกับชนิดของทรง', leg+nump(k.map(i => solid(SID[i],hue(),70,R(0,1))+s(i+1))), s, 'บางชิ้นวางนอนหรือกลับหัว ก็ยังเป็นทรงเดิม', ['1','2','3','4']); },
        () => match('โยงเส้นรูปกับชื่อทรง', some(W4,4).map(i => [solid(SID[i],hue(),64,R(0,1)), SOL[i]]), 'ดูว่ามีมุม มียอดแหลม หรือกลมทั้งลูก') ],
      [ () => { const k = six(), used = new Set(), s = B(); return pad('ของแต่ละชิ้นคล้ายทรงใด เขียนเลขใต้ภาพ', leg+nump(k.map(i => { const o = pick(OBJ.filter(o => o.k===SID[i] && !used.has(o))); used.add(o); return obj(o,66)+o.n+s(i+1); })), s, 'มองรูปร่างรวม ๆ ของสิ่งของ', ['1','2','3','4']); },
        () => match('โยงเส้นสิ่งของกับทรงที่คล้ายกัน', some(W4,4).map(i => { const o = pick(OBJ.filter(o => o.k===SID[i])); return [obj(o,60)+'<small>'+o.n+'</small>', solid(SID[i],'purple',56,0)]; }), 'เทียบมุม ยอดแหลม และส่วนที่กลม'),
        () => { const i = R(0,3), a = some(OBJ.filter(o => o.k===SID[i]),R(2,3)), b = some(OBJ.filter(o => o.k!==SID[i]),6-a.length); return mark('แตะสิ่งของทุกชิ้นที่คล้าย'+SOL[i], a.map(o => [obj(o,64)+'<small>'+o.n+'</small>',1]).concat(b.map(o => [obj(o,64)+'<small>'+o.n+'</small>',0])), a.map(o => o.n).join(' ')+' คล้าย'+SOL[i]); } ],
      [ () => { const [n,f] = scene(), s = B(); return pad('ในภาพมีรูปแต่ละชนิดกี่รูป', f+'<div class="lines">'+FLAT.map((x,i) => '<div>'+x+' '+s(n[i])+' รูป</div>').join('')+'</div>', s, 'นับทีละชนิดจนครบ '+FLAT.map((x,i) => x+' '+n[i]).join(' · ')); },
        () => { const i = R(0,3), a = seqN(R(3,4)).map(() => any(FID[i],58)), b = some(W4.filter(x => x!==i).concat(W4.filter(x => x!==i)),8-a.length).map(k => any(FID[k],58)); return mark('แตะ'+FLAT[i]+'ให้ครบทุกรูป', a.map(x => [x,1]).concat(b.map(x => [x,0])), 'รูปหมุนหรือมีขนาดต่างกัน ก็ยังเป็น'+FLAT[i]); } ],
      [ () => { const s = B(); return pad('แต่ละรูปมีกี่ด้าน กี่มุม', table(['รูป','ด้าน','มุม'], mix(W4).map(i => [any(FID[i],52), s([3,4,0,0][i]), s([3,4,0,0][i])])), s, 'สามเหลี่ยม 3 ด้าน 3 มุม · สี่เหลี่ยม 4 ด้าน 4 มุม · วงกลมและวงรีไม่มีด้าน ไม่มีมุม', ['0','3','4','5']); },
        () => { const r = pick([['ไม่มีมุมเลย',2],['ไม่มีมุมเลย',3]]); return match('โยงเส้นรูปกับลักษณะ', mix([[any('tri',56),'มี 3 ด้าน 3 มุม'],[any('quad',56),'มี 4 ด้าน 4 มุม'],[any(FID[r[1]],56),r[0]]]), 'นับด้านและมุมของแต่ละรูป'); } ],
      [ () => match('ใช้แผ่นแบบช่องใด จะได้รูปใด โยงเส้นให้ถูก', some(W4,4).map(i => [any(FID[i],54),FLAT[i]]), 'ลากตามขอบแบบ จะได้รูปเหมือนช่องนั้น') ],
      [ () => { const c = Math.random()<.5, g = o => /can|cone/.test(o.k), a = some(OBJ.filter(o => c?g(o):o.k==='box'),R(2,3)), b = some(OBJ.filter(o => c?(o.k==='box'||o.k==='ball'):(g(o)||o.k==='ball')),6-a.length); return mark('วางสิ่งของบนกระดาษแล้วลากตามขอบ แตะทุกชิ้นที่ได้'+(c?'วงกลม':'รูปสี่เหลี่ยม'), a.map(o => [obj(o,64)+'<small>'+o.n+'</small>',1]).concat(b.map(o => [obj(o,64)+'<small>'+o.n+'</small>',0])), c?'ของที่มีหน้าเป็นวงกลม วางทาบแล้วลากได้วงกลม':'ของที่มีหน้าเป็นรูปสี่เหลี่ยม วางทาบแล้วลากได้รูปสี่เหลี่ยม'); } ],
      [ () => { const [p,q] = pick(KIND), c = some(C,2), A = [sh(p,c[0],30),sh(q,c[1],30)], ok = [0,1], bad = [[0,0,1],[0,1,1],[0,0,1,1]], good = [[0,1]], two = Math.random()<.5, L = [[ROW(rep([0,1],8),A),1]].concat(some(bad,2).map(u => [ROW(rep(u,8),A),0])); return mark('แถวใดมี <span style="display:inline-flex;gap:3px;vertical-align:middle">'+A.join('')+'</span> เป็นชุดที่ซ้ำ', L, 'ต้องเห็นสองรูปนี้สลับกันไปทีละรูป', 'col'); },
        () => { const c = some(C,2), A = [flat('circle',c[0],38,0,0,1),flat('circle',c[0],38,0,0,.6)], L = mix([[0,1],[0,0,1],[0,1,1]]), t = u => u.map(x => x?'เล็ก':'ใหญ่').join(' '); return match('โยงเส้นแบบรูปกับชุดที่ซ้ำ', L.map(u => ['<span style="display:flex;gap:1px">'+rep(u,6).map(x => A[x].replace(/width="38" height="38"/,'width="22" height="22"')).join('')+'</span>', t(u)]), 'หาส่วนที่ซ้ำกันไปเรื่อย ๆ'); } ],
      [ () => { const l = uniq(3, () => { const [p,q] = pick(KIND); return [p,q]; }), s = B(), all = []; const f = l.map(([p,q]) => { const c = some(C,2), A = [sh(p,c[0],34),sh(q,c[1],34)], v = rep(unit(),6), h = R(3,5); all.push(...A); return beads(v.map((x,i) => i===h?s(A[x]):A[x])); }); return words('เติมรูปที่หายไปทั้ง 3 แถว', stk(f), s, 'หาชุดที่ซ้ำก่อน แล้วดูว่าขาดรูปใด', all); } ],
      [ colour('ระบายสีลูกปัดต่อ ให้เป็นแบบรูปซ้ำ'), () => { const [p,q] = pick(KIND), c = hue(), A = [sh(p,c,34),sh(q,c,34)], u = unit(), v = rep(u,8), s = B(); return pad('สร้างแบบรูปต่อให้ครบ', beads(v.map((x,i) => i<u.length*2-(u.length===3?1:0)?A[x]:s(A[x]))), s, 'ชุดที่ซ้ำคือ '+u.map(x => FLAT[[p,q][x]]).join(' '), mix(A)); } ],
      [ colour('ร้อยสร้อยข้อมือให้เป็นแบบรูปซ้ำ เลือกสีลูกปัดที่เหลือ'), () => { const [a,b] = some(['🌻','🎈','⭐','🍎','🐞','🔔'],2), u = unit(), v = rep(u,7), s = B(), A = [a,b]; return pad('แขวนธงประดับห้องต่อให้เป็นแบบรูปซ้ำ', beads(v.map((x,i) => i<u.length*2-(u.length===3?1:0)?em(A[x]):s(em(A[x])))), s, 'ชุดที่ซ้ำคือ '+u.map(x => A[x]).join(' '), mix(A).map(em)); } ],
    ]);
  }

  /* ================= บทที่ 10 ================= */
  if(root.CH10){
    const { word, thai } = root.CH10, nn = (lo,hi,n) => some(seqN(hi-lo+1).map(i => lo+i),n);
    const tri = (lo,hi) => [ () => { const v = nn(lo,hi,4), s = B(), miss = mix([0,1,2,R(0,2)]); return words('เติมตารางให้ครบทุกแถว', table(['ตัวเลข','เลขไทย','ตัวหนังสือ'], v.map((n,i) => [String(n),thai(n),word(n)].map((x,k) => k===miss[i]?s(x):x))), s, v.map(n => n+' '+thai(n)+' '+word(n)).join(' · '), pick(nn(lo,hi,9).filter(n => !v.includes(n)))); },
      () => match('โยงเส้นตัวเลขกับตัวหนังสือ', nn(lo,hi,4).map(n => [n,word(n)]), 'อ่านหลักสิบก่อน แล้วอ่านหลักหน่วย'),
      () => match('โยงเส้นภาพไม้กับจำนวน', nn(lo,Math.min(hi,59),3).map(n => [sticks(n),n]), 'นับมัดสิบก่อน แล้วนับไม้เดี่ยวต่อ') ];
    const two = () => until(() => R(21,98), n => O(n) && O(n)!==T(n)), EX = [['🐸','กบ'],['🐰','กระต่าย'],['🐥','ลูกเจี๊ยบ']];
    const jump = d => () => { const l = [d,Math.random()<.5?d:-d].map(k => { const a = Math.abs(d)===1 ? (k>0?R(20,95):R(26,99)) : (k>0?R(1,59):R(42,99)); return [k,seqN(5).map(i => a+k*i)]; }), s = B(), h = l.map(([k,v]) => hop(v,some(seqN(5),3).sort(),k,s)), a = pick(EX); return pad(a[0]+' '+a[1]+'กระโดดทีละ '+Math.abs(d)+' เติมจำนวนที่หายไป', stk(h), s, l.map(([k,v]) => (k>0?'เพิ่ม':'ลด')+'ทีละ '+Math.abs(k)+' '+v.join(' ')).join(' · ')); };
    const rowsOf = (ds, q) => () => { const s = B(), l = ds.map(d => { const v = Math.abs(d)===1 ? (() => { const r = R(1,9)*10, c = R(1,5); return seqN(6).map(i => r+c+i); })() : (() => { const a = R(1,49); return seqN(6).map(i => a+i*10); })(); return d<0?v.reverse():v; }); return pad(q, stk(l.map((v,k) => { const h = some(seqN(6),3); return board(v.map((x,i) => [0,i,h.includes(i)?s(x):String(x)])); })), s, l.map((v,i) => (ds[i]>0?'เพิ่ม':'ลด')+'ทีละ '+Math.abs(ds[i])+' '+v.join(' ')).join(' · ')); };
    const huge = q => () => { const [f,s] = big(4); return pad(q, f, s, 'ไปทางขวาเพิ่มทีละ 1 ไปทางซ้ายลดทีละ 1 · ลงล่างเพิ่มทีละ 10 ขึ้นบนลดทีละ 10'); };
    attach(root.CH10, [
      [ () => match('โยงเส้นภาพกับจำนวน มัดละ 10 แท่ง', nn(2,9,3).map(t => [sticks(t*10),t*10]), 'หนึ่งมัดคือ 10 นับทีละ 10'), () => { const v = nn(2,10,4), s = B(); return pad('เติมให้ครบทุกแถว', table(['จำนวนมัด','เป็นกี่สิบ','ทั้งหมด (แท่ง)'], v.map(t => [t+' มัด',s(t)+' สิบ',s(t*10)])), s, 'หนึ่งมัดมี 10 แท่ง'); } ],
      tri(21,30), tri(31,50), tri(51,99),
      [ () => { const v = uniq(2,two), s = B(); return pad('เติมเลขโดดและค่าของเลขโดด', ps(v.flatMap(n => ['<b>'+n+'</b> '+s(T(n))+' ในหลักสิบ มีค่า '+s(T(n)*10), '<b>'+n+'</b> '+s(O(n))+' ในหลักหน่วย มีค่า '+s(O(n))])), s, v.map(n => n+' คือ '+T(n)+' สิบ กับ '+O(n)+' หน่วย').join(' · ')); },
        () => { const n = two(); return match('โยงเส้นเลขโดดกับค่าของมันใน '+n+' และ '+(O(n)*10+T(n)), [[T(n)+' ใน '+n,T(n)*10+' (หลักสิบ)'],[O(n)+' ใน '+n,O(n)+' (หลักหน่วย)'],[O(n)+' ใน '+(O(n)*10+T(n)),O(n)*10+' (หลักสิบ)'],[T(n)+' ใน '+(O(n)*10+T(n)),T(n)+' (หลักหน่วย)']], 'เลขตัวเดิม อยู่คนละหลัก ค่าจึงต่างกัน'); } ],
      [ () => { const v = uniq(2,two), s = B(); return pad('อ่านคำบอก แล้วเขียนจำนวนกับรูปกระจาย', ps(v.flatMap(n => ['มี '+T(n)+' ในหลักสิบ และ '+O(n)+' ในหลักหน่วย คือ '+s(n), s(n)+' = '+s(T(n)*10)+' + '+s(O(n))])), s, v.map(n => n+' = '+T(n)*10+' + '+O(n)).join(' · ')); },
        () => match('โยงเส้นจำนวนกับรูปกระจาย', uniq(4,two).map(n => [n,T(n)*10+' + '+O(n)]), 'หลักสิบมีค่าเป็นสิบ หลักหน่วยมีค่าเท่าเดิม') ],
      [ () => { const v = seqN(6).map(i => { const a = R(12,99); return i===5?[a,a]:until(() => { const b = pick([R(12,99),T(a)*10+R(0,9),O(a)*10+T(a)]); return [a,b]; }, p => p[0]!==p[1] && p[1]>9); }), l = mix(v), s = B(), sg = ([a,b]) => a>b?'&gt;':a<b?'&lt;':'='; return pad('ใส่เครื่องหมาย &gt; &lt; หรือ = ให้ครบ 6 คู่', set4(l.map(p => p[0]+' '+s(sg(p))+' '+p[1])), s, 'ดูหลักสิบก่อน ถ้าเท่ากันค่อยดูหลักหน่วย', ['&gt;','&lt;','=']); },
        () => { const n = R(35,75), up = Math.random()<.5, a = uniq(3, () => up?R(n+1,99):R(11,n-1)), b = uniq(3, () => up?R(11,n-1):R(n+1,99)); return mark('แตะทุกจำนวนที่'+(up?'มากกว่า ':'น้อยกว่า ')+n, a.map(x => [x,1]).concat(b.map(x => [x,0])), 'จำนวนที่'+(up?'มากกว่า ':'น้อยกว่า ')+n+' คือ '+a.join(' ')); } ],
      [ () => { const v = nn(11,99,4), o = v.slice().sort((p,q) => p-q), s = B(); return pad('ดูจำนวน '+v.join(' ')+' แล้วเติมให้ครบ', ps(['มากที่สุดคือ '+s(o[3]), 'น้อยที่สุดคือ '+s(o[0]), 'น้อยไปมาก '+o.map(s).join(' '), 'มากไปน้อย '+o.slice().reverse().map(s).join(' ')]), s, 'น้อยไปมาก '+o.join(' '), v.map(String)); } ],
      [ jump(1), rowsOf([1,-1,1],'เติมจำนวนที่หายไปในแต่ละแถว') ],
      [ jump(10), rowsOf([10,-10,10],'เติมจำนวนที่หายไปในแต่ละแถว'), huge('เติมให้เป็นแบบรูปเพิ่มทีละ 1 และเพิ่มทีละ 10') ],
      [ huge('รูปนี้ตัดมาจากตารางร้อย เติมจำนวนให้ครบทุกช่อง'), rowsOf([1,10,-1,-10],'แต่ละแถวตัดมาจากตารางร้อย เติมให้ครบ'), () => { const s = B(), a = [R(0,7),R(1,8)], b = [R(1,8),R(1,8)], p = ([r,c]) => board([[r-1,c],[r,c-1],[r,c],[r,c+1],[r+1,c]].filter(x => x[0]>=0).map(x => { const v = x[0]*10+x[1]+1; return [x[0],x[1],x[0]===r&&x[1]===c?String(v):s(v)]; })); return pad('ในตารางร้อย รอบ ๆ จำนวนนี้คืออะไร', stk([p(a),p(b)]), s, 'ซ้ายขวาต่างกัน 1 บนล่างต่างกัน 10'); } ],
    ]);
  }

  /* ================= บทที่ 11 ================= */
  if(root.CH11){
    const U = 30, bars = (l, names) => svg(400, l.length*40+42, rib(90,8,U,['#FFF7D6','#C9A24A'],16)+tx('1 หน่วย',128,22,'start',14)+l.map(([n,c],i) => tx(names[i],80,54+i*40,'end',16)+rib(90,36+i*40,n*U,c)+seqN(n-1).map(k => '<path d="M'+(90+(k+1)*U)+' '+(36+i*40)+'v22" stroke="'+c[1]+'" stroke-width="1.5"/>').join('')).join(''), 'แท่งยาวแบ่งเป็นช่อง ช่องละ 1 หน่วย');
    const tower = (h, names) => svg(400, 226, '<path d="M10 196H390" stroke="#B9AFC9" stroke-width="4"/>'+rib(18,174,30,['#FFF7D6','#C9A24A'],20)+tx('1 หน่วย',34,166,'middle',13)+h.map((n,i) => { const x = 84+i*80, c = PC[i]; return seqN(n).map(k => rib(x,174-k*21,54,c,20)+'<path d="M'+(x+14)+' '+(180-k*21)+'h8M'+(x+32)+' '+(180-k*21)+'h8" stroke="'+c[1]+'" stroke-width="4"/>').join('')+tx(names[i],x+27,217); }).join(''), 'ตึกสี่หลัง ชั้นละ 1 หน่วย');
    const ruler = l => svg(400, l.length*38+52, l.map((x,i) => rib(20+x.s*28,8+i*38,x.n*28,x.c)+tx(x.t,20+(x.s+x.n)*28+8,25+i*38,'start',16)).join('')+'<rect x="8" y="'+(l.length*38+6)+'" width="384" height="40" fill="#FFF7D6" stroke="#C9A24A" stroke-width="2.5"/>'+seqN(13).map(i => '<path d="M'+(20+i*28)+' '+(l.length*38+6)+'v12" stroke="#8A6A1F" stroke-width="2"/>'+tx(i,20+i*28,l.length*38+36,'middle',15)).join(''), 'สิ่งของวางเทียบไม้บรรทัด');
    const dist = (n,lo,hi) => until(() => seqN(n).map(() => R(lo,hi)), v => new Set(v).size===n), rb = c => 'เส้น'+c[2];
    const LIST = [['โต๊ะยาว','เมตร',1,3],['กระดานยาว','เมตร',4,6],['ดินสอยาว','เซนติเมตร',12,18],['ยางลบยาว','เซนติเมตร',3,5],['ช้อนยาว','เซนติเมตร',19,24]];
    /* โจทย์เรื่องความยาว: เขียนประโยคสัญลักษณ์และตอบ */
    const LQ = [ (a,b) => [['ริบบิ้นแดงยาว '+a+' ซม.','ริบบิ้นฟ้ายาวกว่าริบบิ้นแดง '+b+' ซม.'],'ริบบิ้นฟ้ายาวเท่าไร','+'], (a,b) => [['ต้นไม้สูง '+a+' ซม.','เดือนนี้สูงขึ้นอีก '+b+' ซม.'],'ตอนนี้ต้นไม้สูงเท่าไร','+'], (a,b) => [['เชือกยาว '+a+' ซม.','ตัดไปใช้ '+b+' ซม.'],'เหลือเชือกยาวเท่าไร','−'], (a,b) => [['พู่กันยาว '+a+' ซม.','ดินสอสั้นกว่าพู่กัน '+b+' ซม.'],'ดินสอยาวเท่าไร','−'] ];
    const sheet = () => { const f = pick(LQ), a = R(11,19), b = R(2,9), s = B(), [t,k,op] = f(a,b), r = op==='+'?a+b:a-b; return pad(t.join(' ')+' '+k, ps(['<b>โจทย์บอก</b> '+s(a)+' ซม. และ '+s(b)+' ซม.','<b>ประโยคสัญลักษณ์</b> '+s(a)+' '+s(op)+' '+s(b)+' = '+s(r),'<b>ตอบ</b> '+s(r)+' เซนติเมตร']), s, a+' '+op+' '+b+' = '+r, 'op'); };
    const LU = [ (a,b,c) => ['เชือกยาว '+c+' ซม. ตัดไปบางส่วน เหลือ '+a+' ซม. ตัดไปกี่เซนติเมตร',c+M+'□ = '+a,b], (a,b,c) => ['น้ำในตู้ปลาสูง '+a+' ซม. เติมน้ำจนสูง '+c+' ซม. น้ำสูงขึ้นกี่เซนติเมตร',a+' + □ = '+c,b], (a,b,c) => ['ร้อยสร้อยได้ '+a+' ซม. ต้องการยาว '+c+' ซม. ต้องร้อยอีกกี่เซนติเมตร',a+' + □ = '+c,b] ];
    const unk = () => { const f = pick(LU), a = R(6,12), b = until(() => R(3,8), b => b!==a), c = a+b, [q,e] = f(a,b,c), s = B(); return pad(q, ps(['<b>เขียนได้ว่า</b> '+e.replace('□','<i class="bx">□</i>'),'<b>คิดจาก</b> '+s(c)+' '+s('−')+' '+s(a)+' = '+s(b),'<b>ตอบ</b> '+s(b)+' เซนติเมตร']), s, c+M+a+' = '+b, 'op'); };
    attach(root.CH11, [
      [ () => { const c = some(PC,4), v = dist(4,4,9), s = B(), o = v.slice().sort((p,q) => q-p), f = (i,j) => v[i]>v[j]?'ยาวกว่า':'สั้นกว่า', nm = i => rb(c[i]); return pad('เติมคำว่า ยาวกว่า หรือ สั้นกว่า', svg(400,170,v.map((n,i) => rib(20,10+i*40,n*38,c[i])).join(''),'ริบบิ้นสี่เส้นปลายซ้ายตรงกัน')+'<div class="lines">'+[[0,1],[2,3],[1,2]].map(([i,j]) => '<div>'+nm(i)+' '+s(f(i,j))+' '+nm(j)+'</div>').join('')+'</div>', s, 'ปลายซ้ายตรงกัน ดูปลายขวาว่าเส้นใดยื่นไปไกลกว่า', ['ยาวกว่า','สั้นกว่า']); } ],
      [ () => { const c = some(PC,4), v = dist(4,3,9), s = B(); return pad('แต่ละแท่งยาวกี่หน่วย', bars(v.map((n,i) => [n,c[i]]),c.map(x => x[2]))+'<div class="lines">'+c.map((x,i) => '<div>แท่ง'+x[2]+' ยาว '+s(v[i])+' หน่วย</div>').join('')+'</div>', s, 'นับช่องของแต่ละแท่ง'); },
        () => { const v = dist(4,3,8), n = ['ตึก A','ตึก B','ตึก C','ตึก D'], s = B(); return pad('ตึกแต่ละหลังสูงกี่หน่วย', tower(v,n)+'<div class="lines">'+n.map((x,i) => '<div>'+x+' สูง '+s(v[i])+' หน่วย</div>').join('')+'</div>', s, 'นับจากพื้นขึ้นไปทีละชั้น'); } ],
      [ () => { const v = dist(4,3,8), n = ['ตึก A','ตึก B','ตึก C','ตึก D'], o = v.slice().sort((p,q) => q-p), s = B(), K = n.map(x => x.slice(4)); return words('ดูภาพแล้วเติมคำตอบ', tower(v,n)+'<div class="lines"><div>ตึก '+s(K[v.indexOf(o[0])])+' สูงที่สุด</div><div>ตึก '+s(K[v.indexOf(o[3])])+' เตี้ยที่สุด</div><div>สองตึกนี้สูงต่างกัน '+s(o[0]-o[3])+' หน่วย</div></div>', s, 'สูงที่สุด '+o[0]+' หน่วย เตี้ยที่สุด '+o[3]+' หน่วย '+o[0]+M+o[3]+' = '+(o[0]-o[3]), K, o[0]-o[3]+1); },
        () => { const c = some(PC,3), v = dist(3,3,9), s = B(), p = (i,j) => v[i]>v[j]?[i,j]:[j,i]; return pad('แต่ละคู่ยาวต่างกันกี่หน่วย', bars(v.map((n,i) => [n,c[i]]),c.map(x => x[2]))+'<div class="lines">'+[p(0,1),p(1,2),p(0,2)].map(([i,j]) => '<div>'+c[i][2]+'ยาวกว่า'+c[j][2]+' '+s(v[i]-v[j])+' หน่วย</div>').join('')+'</div>', s, 'นำจำนวนหน่วยมาลบกัน'); } ],
      [ () => { const c = some(PC,4), v = dist(4,2,9), s = B(), n = c.map(x => x[2]); return pad('ของทุกชิ้นวางเริ่มที่ 0 ยาวกี่เซนติเมตร', ruler(v.map((x,i) => ({ s:0,n:x,c:c[i],t:n[i] })))+'<div class="lines">'+n.map((x,i) => '<div>แท่ง'+x+' ยาว '+s(v[i])+' ซม.</div>').join('')+'</div>', s, 'ปลายซ้ายอยู่ที่ 0 อ่านเลขที่ปลายขวา'); } ],
      [ () => match('ของแต่ละอย่างน่าจะยาวประมาณเท่าไร', mix([['ยางลบ','4 ซม.'],['ดินสอแท่งใหม่','18 ซม.'],['ไม้บรรทัดยาว','30 ซม.'],['เตียงนอน','2 เมตร']]), 'นึกถึงนิ้วก้อยกว้างประมาณ 1 เซนติเมตร แล้วเทียบ') ],
      [ () => { const v = dist(3,2,6), n = ['กระดาน','ผ้าม่าน','ทางเดิน'], c = some(PC,3), s = B(); return pad('ใช้ไม้ยาว 1 เมตรวางต่อกัน แต่ละอย่างยาวกี่เมตร', svg(400,186,v.map((x,i) => tx(n[i],72,30+i*60,'end',16)+rib(80,12+i*60,x*50,c[i],26)+seqN(x).map(k => rib(80+k*50,42+i*60,50,['#FFF7D6','#C9A24A'],10)).join('')).join(''),'ไม้เมตรวางต่อกันใต้สิ่งของ')+'<div class="lines">'+n.map((x,i) => '<div>'+x+'ยาว '+s(v[i])+' เมตร</div>').join('')+'</div>', s, 'นับไม้เมตรที่วางต่อกัน'); },
        () => match('ควรวัดด้วยหน่วยใด', mix([['ความยาวของยางลบ','เซนติเมตร'],['ความยาวของสนามเด็กเล่น','เมตร']]), 'ของสั้นใช้เซนติเมตร ของยาวมากใช้เมตร') ],
      [ () => { const a = some(LIST.filter(x => x[1]==='เซนติเมตร'),3).map(x => [x[0].replace('ยาว',''),R(x[2],x[3])]).sort((p,q) => q[1]-p[1]), s = B(); return pad('อ่านตาราง แล้วเติมคำตอบ', table(['สิ่งของ','ความยาว'], mix(a).map(x => [x[0],x[1]+' ซม.']))+'<div class="lines"><div>'+a[0][0]+'ยาวกว่า'+a[1][0]+' '+s(a[0][1]-a[1][1])+' ซม.</div><div>'+a[2][0]+'สั้นกว่า'+a[0][0]+' '+s(a[0][1]-a[2][1])+' ซม.</div><div>'+a[1][0]+'ยาวกว่า'+a[2][0]+' '+s(a[1][1]-a[2][1])+' ซม.</div></div>', s, 'หน่วยเดียวกันแล้ว นำมาลบกันได้เลย'); } ],
      [ sheet, sheet ].slice(0,1).concat(() => { const a = R(11,19), b = R(3,9); return match('โยงเส้นเรื่องกับประโยคสัญลักษณ์', [['เชือก '+a+' ซม. ต่อเพิ่ม '+b+' ซม.',a+' + '+b],['เชือก '+a+' ซม. ตัดออก '+b+' ซม.',a+M+b],['เชือก '+a+' ซม. สองเส้นต่อกัน',a+' + '+a]], 'ต่อให้ยาวขึ้นใช้บวก ตัดออกใช้ลบ'); }),
      [ unk ],
    ]);
  }

  /* ================= บทที่ 12 ================= */
  if(root.CH12){
    const split = (f, both) => () => { const [a,b] = f(), s = B(), c = 10-O(a), r = a+b; return pad('หาผลบวก '+a+' + '+b+' สองวิธี เติมให้ครบทุกขั้น', ps(['<b>วิธีที่ 1</b> แยก '+a+' เป็น '+s(T(a)*10)+' กับ '+s(O(a)),'หลักหน่วย '+O(a)+' + '+b+' = '+s(O(a)+b)+' แล้ว '+T(a)*10+' + '+(O(a)+b)+' = '+s(r),'<b>วิธีที่ 2</b> แยก '+b+' เป็น '+s(c)+' กับ '+s(b-c),a+' + '+c+' = '+s(a+c)+' แล้ว '+(a+c)+' + '+(b-c)+' = '+s(r)]), s, 'ทั้งสองวิธีได้ '+r+' เท่ากัน'); };
    const own = (f, carry) => () => { const s = B(), l = uniq(2,f); return pad('เขียนตั้งบวกเอง แล้วหาผลบวก', '<div class="cals">'+l.map(([a,b]) => cal(a,'+',b,s,true,carry)).join('')+'</div>', s, (carry?'หลักหน่วยครบสิบ ทด 1 ไปหลักสิบ · ':'')+l.map(([a,b]) => a+' + '+b+' = '+(a+b)).join(' · ')); };
    const flip = f => () => { const l = uniq(2,f), s = B(); return pad('หาผลบวกแต่ละคู่ แล้วดูว่าเท่ากันหรือไม่', set4(l.flatMap(([a,b]) => [a+' + '+b+' = '+s(a+b), b+' + '+a+' = '+s(a+b)])), s, 'สลับที่กันแล้ว ผลบวกยังเท่าเดิม'); };
    const chart = () => { const [a,b] = until(() => [R(12,58),R(11,34)], ([a,b]) => O(a)&&O(b)&&O(a)+O(b)<10), t = T(b), o = O(b), s = B(); return pad(a+' + '+b+' นับต่อทีละ 10 ก่อน แล้วนับต่อทีละ 1', stk([board(seqN(t+1).map(i => [i,0,i?s(a+i*10):String(a)])), o<=5?board(seqN(o+1).map(i => [0,i,i?s(a+t*10+i):String(a+t*10)])):'']), s, a+' + '+b+' = '+(a+b)); };
    attach(root.CH12, [
      [ sum4('หาผลบวกให้ครบทั้งชุด',one,'+','บวกหลักหน่วยก่อน'), flip(one), cards('จับคู่บัตรโจทย์กับบัตรผลบวก',one,'+','หาผลบวกทีละใบ') ],
      [ sum4('หาผลบวกให้ครบทั้งชุด',flatA,'+','บวกหลักหน่วยกับหลักหน่วย หลักสิบกับหลักสิบ'), cards('จับคู่บัตรโจทย์กับบัตรผลบวก',flatA,'+','หาผลบวกทีละใบ'), chart ],
      [ split(car1), sum4('หาผลบวกให้ครบทั้งชุด',car1,'+','ทำให้ครบสิบก่อน'), flip(car1) ],
      [ own(flatA), cards('จับคู่บัตรโจทย์กับบัตรผลบวก',flatA,'+','ตั้งบวกในใจทีละหลัก') ],
      [ own(carA,true), cards('จับคู่บัตรโจทย์กับบัตรผลบวก',carA,'+','อย่าลืมทด 1 ไปหลักสิบ'), sum4('หาผลบวกให้ครบทั้งชุด',carA,'+','อย่าลืมทด 1 ไปหลักสิบ') ],
    ]);
  }

  /* ================= บทที่ 13 ================= */
  if(root.CH13){
    const own = f => () => { const s = B(), l = uniq(2,f); return pad('เขียนตั้งลบเอง แล้วหาผลลบ', '<div class="cals">'+l.map(([a,b]) => cal(a,'−',b,s,true)).join('')+'</div>', s, l.map(([a,b]) => a+M+b+' = '+(a-b)+' ตรวจด้วย '+(a-b)+' + '+b+' = '+a).join(' · ')); };
    const three = () => until(() => { const a = R(12,58), b = R(11,38); return [a,b,a+b]; }, ([a,b,c]) => c<=99 && a!==b);
    const bx = '<i class="bx">□</i>';
    /* แผ่นวิธีคิด: หาตัวที่หายไป */
    const work = kinds => () => { const s = B(), k = pick(kinds), [a,b,c] = three(), F = { ap:[a+' + '+bx+' = '+c,c,'−',a,b], pa:[bx+' + '+b+' = '+c,c,'−',b,a], sm:[c+M+bx+' = '+a,c,'−',a,b], ms:[bx+M+b+' = '+a,a,'+',b,c] }[k]; return pad('หาจำนวนใน □ ของ '+F[0], ps(['<b>คิดจาก</b> '+s(F[1])+' '+s(F[2])+' '+s(F[3]),'<b>ได้</b> '+s(F[4]),'<b>แทนกลับ</b> '+F[0].replace(bx,s(F[4]))]), s, F[1]+' '+F[2]+' '+F[3]+' = '+F[4], 'op'); };
    /* ปริศนาตัวเลขไขว้ รูปขั้นบันได แต่ละช่องใส่เลขโดดหนึ่งตัว */
    const cross = () => { const d = seqN(6).map(() => R(1,9)), n = [0,1,2,3,4].map(i => d[i]*10+d[i+1]), pos = [[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]], s = B(), f = i => { const v = n[i]; if(Math.random()<.5 && v>25){ const b = R(4,Math.min(19,v-6)); return (v-b)+' + '+b; } const b = R(3,Math.min(30,99-v)||3); return v+b<=100 ? (v+b)+M+b : (v-4)+' + 4'; };
      return pad('ปริศนาตัวเลขไขว้ คิดตามคำใบ้แล้วใส่เลขช่องละตัว', board(pos.map((p,i) => [p[0],p[1],s(d[i]),i<5?i+1:'']))+'<div class="clue"><b>แนวนอน →</b><b>แนวตั้ง ↓</b><span>1) '+f(0)+'</span><span>2) '+f(1)+'</span><span>3) '+f(2)+'</span><span>4) '+f(3)+'</span><span>5) '+f(4)+'</span></div>', s, n.map((v,i) => (i+1)+') '+v).join(' · ')); };
    attach(root.CH13, [
      [ sum4('หาผลลบให้ครบทั้งชุด',fl1,'−','ลบหลักหน่วย หลักสิบเท่าเดิม'), cards('จับคู่บัตรโจทย์กับบัตรผลลบ',fl1,'−','หาผลลบทีละใบ') ],
      [ sum4('หาผลลบให้ครบทั้งชุด',fl2,'−','ลบทีละหลัก'), cards('จับคู่บัตรโจทย์กับบัตรผลลบ',fl2,'−','หาผลลบทีละใบ') ],
      [ sum4('หาผลลบให้ครบทั้งชุด',bo1,'−','หน่วยไม่พอ แกะ 1 สิบก่อน'), cards('จับคู่บัตรโจทย์กับบัตรผลลบ',bo1,'−','หน่วยไม่พอ แกะ 1 สิบก่อน') ],
      [ sum4('หาผลลบให้ครบทั้งชุด',bo2,'−','หน่วยไม่พอ แกะ 1 สิบก่อน'), cards('จับคู่บัตรโจทย์กับบัตรผลลบ',bo2,'−','แกะสิบแล้ว หลักสิบลดลง 1') ],
      [ own(fl2) ], [ own(bo2) ],
      [ () => { const [a,b,c] = three(), s = B(); return pad('ใช้จำนวนชุดเดียวกัน เติมให้ครบทุกประโยค', '<div class="fam"><div>'+a+' + '+b+' = '+s(c)+'</div><div>'+b+' + '+s(a)+' = '+s(c)+'</div><div>'+s(c)+M+a+' = '+s(b)+'</div><div>'+s(c)+M+s(b)+' = '+a+'</div></div>', s, 'ทุกประโยคใช้ '+a+' '+b+' '+c); },
        () => { const l = uniq(3,three), s = B(); return pad('รู้ผลบวกแล้ว เติมผลลบได้เลย', '<div class="fam">'+l.map(([a,b,c]) => '<div>'+a+' + '+b+' = '+c+' ดังนั้น '+c+M+b+' = '+s(a)+'</div>').join('')+'</div>', s, 'ส่วนรวมลบส่วนหนึ่ง ได้อีกส่วนหนึ่ง'); } ],
      [ work(['ap','pa']), cross ],
      [ work(['sm','ms']), cross, () => { const l = uniq(4,three), s = B(); return pad('หาจำนวนที่หายไปให้ครบทั้งชุด', set4([s(l[0][0])+' + '+l[0][1]+' = '+l[0][2], l[1][2]+M+s(l[1][1])+' = '+l[1][0], s(l[2][2])+M+l[2][1]+' = '+l[2][0], l[3][0]+' + '+s(l[3][1])+' = '+l[3][2]]), s, 'คิดย้อนกลับ แล้วแทนกลับเพื่อตรวจ'); } ],
    ]);
  }

  /* ================= บทที่ 14 ================= */
  if(root.CH14){
    const { story, un, thing, pst, txt } = root.CH14, UP = ['join','kids','more1','bus','long'], DN = ['eat','spend','part','cut'];
    const ex = x => x.a+' '+x.op+' '+x.b, unit = x => x.k.split('กี่')[1], ans = x => x.why+' '+ex(x)+' = '+x.s;
    const picFill = keys => () => { const x = story(pick(keys)), s = B(); return pad(x.q, x.fig(x.a,x.b)+ps(['<b>ประโยคสัญลักษณ์</b> '+s(x.a)+' '+s(x.op)+' '+s(x.b)+' = '+s(x.s),'<b>ตอบ</b> '+s(x.s)+' '+unit(x)]), s, ans(x), 'op'); };
    const sheet = keys => () => { const x = story(pick(keys)), s = B(); return pad(x.q, ps(['<b>โจทย์ถาม</b> '+x.k,'<b>โจทย์บอก</b> '+x.t[0].replace(String(x.a),s(x.a)),'<b>โจทย์บอก</b> '+x.t[1].replace(String(x.b),s(x.b)),'<b>ประโยคสัญลักษณ์</b> '+s(x.a)+' '+s(x.op)+' '+s(x.b)+' = '+s(x.s),'<b>ตอบ</b> '+s(x.s)+' '+unit(x)]), s, ans(x), 'op'); };
    const pairs = keys => () => { const l = some(keys,2).concat(pick(UP.concat(DN).filter(k => !keys.includes(k)))).map(k => story(k)); return match('โยงเส้นเรื่องกับประโยคสัญลักษณ์', l.map(x => [x.q,ex(x)]), 'ดูว่าเรื่องรวมกัน เพิ่มขึ้น หรือเอาออก หาส่วนต่าง'); };
    const sortOp = (up,dn) => () => { const p = Math.random()<.5, a = some(up,2).map(k => [story(k).q,p?1:0]), b = some(dn,2).map(k => [story(k).q,p?0:1]); return mark('แตะทุกเรื่องที่ใช้การ'+(p?'บวก':'ลบ'), a.concat(b), 'คิดก่อนว่าคำตอบต้องมากขึ้นหรือน้อยลง', 'col'); };
    /* ถอดรหัส: ผลลัพธ์แต่ละข้อแทนพยางค์หนึ่งพยางค์ */
    const WD = [['มะ','เขือ','เทศ'],['นา','ฬิ','กา'],['สับ','ปะ','รด'],['มะ','ละ','กอ'],['กะ','ละ','มัง'],['กะ','หล่ำ','ปลี']], EXTRA = ['ดี','โต','ไป','นม'];
    const code = () => { const w = pick(WD), y = w.concat(some(EXTRA,2)), x = uniq(5, () => { const u = Math.random()<.5, [a,b] = u?flatA():fl2(); return { a, b, op:u?'+':'−', s:u?a+b:a-b }; }, v => v.s), s = B(); return words('คิดเลขแล้วถอดรหัสเป็นคำ', table(['รหัส'].concat(mix(seqN(5)).map(i => x[i].s+'<br>'+y[i])), [])+'<div class="lines">'+w.map((t,i) => '<div>'+ex(x[i])+' คือพยางค์ '+s(t)+'</div>').join('')+'</div>', s, 'อ่านได้ว่า '+w.join('')+' · '+w.map((t,i) => ex(x[i])+' = '+x[i].s).join(' · '), y.slice(3)); };
    const usheet = keys => () => { const x = un(pick(keys)), s = B(), [p,op,q] = x.c.split(' '), [h] = x.q.match(/กี่.*$/)||['กี่']; return pad(x.q, x.fig+ps(['<b>เขียนได้ว่า</b> '+txt(x.e).replace('□','<i class="bx">□</i>'),'<b>คิดจาก</b> '+s(p)+' '+s(op)+' '+s(q)+' = '+s(x.x),'<b>ตอบ</b> '+s(x.x)+' '+h.slice(3)]), s, x.why+' '+x.c+' = '+x.x, 'op'); };
    const upairs = keys => () => { const l = some(keys,3).map(k => un(k)); return match('โยงเส้นเรื่องกับประโยคที่มี □', l.map(x => [x.q,txt(x.e)]), 'เล่าตามลำดับ เดิมมีเท่าไร เกิดอะไรขึ้น แล้วเป็นเท่าไร'); };
    const both = () => { const x = thing(), s = B(); return pad('ดูภาพ แล้วแต่งโจทย์ 2 ข้อ พร้อมหาคำตอบ', pst(x)+ps([x.at+x.n1+' '+s(x.a)+' '+x.u+' '+x.n2+' '+s(x.b)+' '+x.u,'<b>ถามแบบบวก</b> '+x.all,s(x.a)+' + '+s(x.b)+' = '+s(x.a+x.b),'<b>ถามแบบลบ</b> '+x.dif,s(x.a)+M+s(x.b)+' = '+s(x.a-x.b)]), s, x.a+' + '+x.b+' = '+(x.a+x.b)+' และ '+x.a+M+x.b+' = '+(x.a-x.b)); };
    const pq = () => { const x = thing(), q = match('ดูภาพ แล้วโยงเส้นคำถามกับวิธีหาคำตอบ', [[x.all,x.a+' + '+x.b],[x.dif,x.a+M+x.b]], 'ถามทั้งหมดให้บวก ถามว่ามากกว่ากันเท่าไรให้ลบ'); q[0] += '<div style="margin-top:10px">'+pst(x)+'</div>'; return q; };
    const make = up => () => { const x = story(pick(up?UP:DN)), s = B(), u = unit(x); return pad('แต่งโจทย์จาก '+ex(x)+' = □ แล้วหาคำตอบ', ps([x.t[0].replace(String(x.a),s(x.a)),x.t[1].replace(String(x.b),s(x.b)),x.k,'<b>ตอบ</b> '+s(x.s)+' '+u]), s, ans(x)); };
    const same = () => { const x = until(() => story(pick(UP)), x => x.a<=50), a = x.a, b = x.b, p = pick(['ฟ้า','ต้น','ภู']); return match('โยงเส้นประโยคสัญลักษณ์กับโจทย์', [[a+' + '+b,p+'มีเงิน '+a+' บาท ได้มาอีก '+b+' บาท มีเงินทั้งหมดกี่บาท'],[a+M+b,p+'มีเงิน '+a+' บาท ใช้ไป '+b+' บาท เหลือเงินกี่บาท'],[a+' + '+a,p+'มีเงิน '+a+' บาท แม่ให้อีก '+a+' บาท มีเงินทั้งหมดกี่บาท']], 'ได้มาอีกใช้บวก ใช้ไปใช้ลบ และดูจำนวนให้ตรงกัน'); };
    const k1 = ['join','over','more1','bus','kids'], k2 = ['long','rless','rshort','rlow'], k3 = ['eat','part','diff','spend'], k4 = ['cut','rmore','ldiff','rlong'], u8 = ['eaten','save','come','fly'], u9 = ['gave','was','share','sold'];
    attach(root.CH14, [ [picFill(k1),pairs(k1),code], [picFill(k2),sortOp(k2,DN)], [picFill(k3),pairs(k3),code], [picFill(k4),sortOp(UP,k4)],
      [sheet(['join','eat','part','more1','spend']),code], [sheet(['diff','fewer','rmore','hop','rlong']),pairs(['diff','fewer','rmore','hop','rlong'])], [sheet(['rless','rcheap','rshort','rlow']),sortOp(['rless','rcheap','rshort','rlow'],['fewer','rmore','rlong','diff'])],
      [usheet(u8),upairs(u8)], [usheet(u9),upairs(u9)], [both,pq], [make(true),make(false),same] ]);
  }

  root.BOOK = { B, pad, words, match, mark, ps, set4, stk, board, attach, uniq, em };
})(typeof window==='undefined' ? globalThis : window);
