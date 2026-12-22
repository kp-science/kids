/* ============================================================
   คณิต ป.1 เล่ม 2 บทที่ 12 การบวกที่ผลบวกไม่เกิน 100: ตัวสุ่มโจทย์ (ใหม่ทุกครั้ง)
   5 เรื่องตามลำดับหนังสือเรียน เรื่องละ 8 ช่องข้อ G[เรื่อง][ช่อง]  รูปแบบข้อเดียวกับ ch10-gen.js
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: บวกผิดหลัก (32+7 เป็น 102) · ลืมทด (34+9 เป็น 33) · เขียน 13 ลงหลักหน่วย (34+9 เป็น 313)
   ในตั้งบวก ช่อง 0 คือหลักหน่วยเสมอ เด็กจึงเริ่มเติมจากหลักหน่วยก่อน
   ============================================================ */
(function(root){
  const R = (a,b) => a+Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)];
  const mix = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = R(0,i); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  const T = n => Math.floor(n/10), O = n => n%10, thai = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);
  const until = (make, ok) => { let v; do v = make(); while(!ok(v)); return v; };
  /* ตัวเลือก: ถูก + ตัวหลอกสองตัวแรกที่ไม่ซ้ำ · ป้าย: คำตอบทุกช่อง + ตัวหลอก n ตัว */
  const opt = (ans, ...c) => { const out = [String(ans)]; c.flat().forEach(x => { x = String(x); if(out.length<3 && !out.includes(x) && !(/^\d+$/.test(x) && +x<1)) out.push(x); }); return out; };
  const tiles = (ans, n, ...c) => { const a = ans.map(String), more = []; c.flat().forEach(x => { x = String(x); if(more.length<n && !a.includes(x) && !more.includes(x) && +x>=0 && +x<=100) more.push(x); }); return mix(a.concat(more)); };
  const fill = (q, fig, ans, why, n, ...c) => [q, ans, fig, why, tiles(ans, n, c.flat(), R(1,9), R(1,9), R(1,9))];

  /* ---------- สุ่มคู่บวก ---------- */
  const flat1 = () => until(() => [R(21,98), R(2,8)], ([a,b]) => O(a)>0 && O(a)+b<10);                       /* สองหลัก + หนึ่งหลัก ไม่ทด */
  const flat2 = () => until(() => [R(11,88), R(11,88)], ([a,b]) => O(a)>0 && O(b)>0 && O(a)+O(b)<10 && T(a)+T(b)<10 && a!==b);
  const carry1 = () => until(() => [R(14,89), R(3,9)], ([a,b]) => O(a)+b>10);
  const carry2 = () => until(() => [R(12,79), R(12,79)], ([a,b]) => O(a)+O(b)>10 && T(a)+T(b)<9 && a!==b);
  const flip = v => Math.random()<.5 ? v : [v[1],v[0]];

  /* ---------- รูป ---------- */
  function sticks(n){
    const t = T(n), o = O(n); let h = '';
    for(let b=0;b<t;b++){ const r = b>4?1:0, X = 6+(b%5)*62, Y = 6+r*62; for(let i=0;i<10;i++) h += '<path d="M'+(X+i*5)+' '+Y+'v50"/>'; h += '<path class="t" d="M'+(X-3)+' '+(Y+25)+'h51"/>'; }
    const x = 6+Math.min(t,5)*62+(t?14:0);
    for(let i=0;i<o;i++) h += '<path class="o" d="M'+(x+i*13)+' 6v50"/>';
    const W = x+o*13+4, H = t>5?124:62;
    return '<svg class="sticks" width="'+Math.round(W*1.05)+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="มัดไม้มัดละ 10 แท่ง และไม้เดี่ยว"><style>.sticks path{stroke:#D79A3A;stroke-width:3.4;stroke-linecap:round}.sticks .t{stroke:#C0455E;stroke-width:4.5}.sticks .o{stroke:#3E7DB5;stroke-width:5}</style>'+h+'</svg>';
  }
  const two = (a,b) => '<div class="twopic"><div>'+sticks(a)+'</div><b>+</b><div>'+sticks(b)+'</div></div>';
  const seq = a => '<div class="seq">'+a.map(v => /^\{/.test(v)?v:'<span>'+v+'</span>').join('')+'</div>';
  const rows = list => '<div class="lines">'+list.map(x => '<div>'+x+'</div>').join('')+'</div>';
  const chart = hot => '<div class="hchart" role="img" aria-label="ตารางจำนวน 1 ถึง 100 แถวละ 10 จำนวน">'+[...Array(100)].map((_,i) => '<i'+(hot.includes(i+1)?' class="h"':'')+'>'+(i+1)+'</i>').join('')+'</div>';
  /* แยกจำนวน: น้องสองวงใต้ตัวเลข part = [ค่า, ป้ายชื่อ] · second = แยกตัวหลัง */
  function bond(a, b, p1, p2, second){
    const n = '<div class="bn"><b>'+(second?b:a)+'</b><svg viewBox="0 0 160 30" aria-hidden="true"><path d="M72 2L36 28M88 2L124 28"/></svg><div class="bp">'+[p1,p2].map(p => '<span>'+p[0]+'<small>'+p[1]+'</small></span>').join('')+'</div></div>';
    return '<div class="bond">'+(second ? '<b>'+a+'</b><b>+</b>'+n : n+'<b>+</b><b>'+b+'</b>')+'</div>';
  }
  /* ตั้งบวก: a b = [สิบ, หน่วย] r = [ร้อย, สิบ, หน่วย] ช่องว่างใส่ '' */
  function column(a, b, r, carry, plain){
    const c = x => '<td>'+x+'</td>';
    return '<table class="vadd'+(plain?' plain':'')+'">'+(plain?'':'<tr><td></td><th>หลักสิบ</th><th>หลักหน่วย</th><td></td></tr>')+
      (carry==null?'':'<tr class="cy"><td><small>ทด</small></td>'+c(carry)+'<td></td><td></td></tr>')+
      '<tr>'+c('')+c(a[0])+c(a[1])+'<td rowspan="2" class="pl">+</td></tr><tr>'+c('')+c(b[0])+c(b[1])+'</tr>'+
      (r?'<tr class="rs">'+c(r[0])+c(r[1])+c(r[2])+'<td></td></tr>':'')+'</table>';
  }
  const dg = n => n<10 ? ['',String(n)] : [String(T(n)),String(O(n))];

  /* ---------- โจทย์ปัญหา ---------- */
  const STORY = [
    (a,b) => 'มีลูกปัด '+a+' เม็ด ได้มาอีก '+b+' เม็ด มีลูกปัดทั้งหมดกี่เม็ด',
    (a,b) => 'บนรถไฟมี '+a+' คน ขึ้นมาอีก '+b+' คน บนรถไฟมีทั้งหมดกี่คน',
    (a,b) => 'เมื่อวานอ่านหนังสือ '+a+' หน้า วันนี้อ่านอีก '+b+' หน้า อ่านแล้วทั้งหมดกี่หน้า',
    (a,b) => 'ตู้หนึ่งมีปลา '+a+' ตัว อีกตู้มีปลา '+b+' ตัว รวมมีปลากี่ตัว',
    (a,b) => 'สมุดราคา '+a+' บาท ดินสอสีราคา '+b+' บาท ซื้อทั้งสองอย่างจ่ายกี่บาท',
    (a,b) => 'ปลูกต้นดาวเรือง '+a+' ต้น ปลูกต้นทานตะวัน '+b+' ต้น ปลูกทั้งหมดกี่ต้น',
  ];
  const story = f => () => { const [a,b] = f(), s = a+b; return fill(pick(STORY)(a,b), rows([a+' + {0} = {1}']), [b,s], 'รวมกันจึงใช้การบวก '+a+' + '+b+' = '+s, 2, s>19?s-10:s+10, s+1); };
  const ONE = 'หน่วยบวกหน่วย', wrong1 = (a,b) => (T(a)+b)*10+O(a);     /* เอาหนึ่งหลักไปบวกหลักสิบ */
  const same = (a,b,...c) => { const s = a+b; return [a+' + '+b+' กับ '+b+' + '+a+' ผลบวกเป็นอย่างไร', opt('เท่ากัน ได้ '+s, 'เท่ากัน ได้ '+c.find(x => x!==s), 'ไม่เท่ากัน'), '', 'สลับที่จำนวนสองจำนวนที่บวกกัน ผลบวกยังเท่าเดิม คือ '+s]; };

  /* ---------- 12.1 สองหลักกับหนึ่งหลัก ไม่มีทด ---------- */
  const A1 = [
    () => { const [a,b] = until(flat1, v => v[1]<=4), v = [...Array(b)].map((_,i) => a+i+1); return fill(a+' + '+b+' นับต่อจาก '+a+' ทีละ 1 ไป '+b+' ครั้ง', seq([a].concat(v.map((_,i) => '{'+i+'}'))), v, 'จำนวนสุดท้ายที่นับได้คือผลบวก '+a+' + '+b+' = '+(a+b), 2, a+10, a-1, a+b+1); },
    () => { const t = R(2,9), o = R(2,9); return [t*10+' + '+o+' เท่ากับเท่าไร', opt(t*10+o, t===o?t*10+o+10:o*10+t, t+o), two(t*10,o), t+' สิบ กับ '+o+' หน่วย คือ '+(t*10+o)]; },
    () => { const t = R(2,9), o = until(() => R(2,9), x => x!==t); return [o+' + '+t*10+' เท่ากับเท่าไร', opt(t*10+o, o*10+t, t+o), '', t*10+' กับ '+o+' คือ '+(t*10+o)]; },
    () => { const [a,b] = flat1(), s = a+b, u = O(a)+b; return fill(a+' + '+b+' แยก '+a+' แล้วเติมให้ครบ', bond(a,b,['{0}','หลักสิบ'],['{1}','หลักหน่วย'])+rows([ONE+' ได้ {2}','รวมกับหลักสิบ ได้ {3}']), [T(a)*10,O(a),u,s], O(a)+' + '+b+' = '+u+' แล้ว '+T(a)*10+' + '+u+' = '+s, 1, T(a), s-10); },
    () => { const [a,b] = flat1(); return same(a, b, wrong1(a,b)); },
    () => { const [a,b] = flat1(), s = a+b, v = flip([a,b]); return [v[0]+' + '+v[1]+' เท่ากับเท่าไร', opt(s, wrong1(a,b), s+1), '', O(a)+' + '+b+' = '+(O(a)+b)+' รวมกับ '+T(a)*10+' ได้ '+s]; },
    story(flat1),
    () => { const [a,b] = flat1(), s = a+b; return ['ข้อใดบวกกันได้ '+s, [a+' + '+b, a+' + '+(b-1), T(a)*10+' + '+b], '', O(a)+' + '+b+' = '+(O(a)+b)+' จึงได้ '+a+' + '+b+' = '+s]; },
  ];

  /* ---------- 12.2 สองหลักกับสองหลัก ไม่มีทด ---------- */
  const A2 = [
    () => { const k = R(2,4), a = until(() => R(12,59), x => T(x)+k<=9), v = [...Array(k)].map((_,i) => a+(i+1)*10); return fill(a+' + '+k*10+' นับต่อจาก '+a+' ทีละ 10 ไป '+k+' ครั้ง', seq([a].concat(v.map((_,i) => '{'+i+'}'))), v, 'หลักหน่วยไม่เปลี่ยน '+a+' + '+k*10+' = '+(a+k*10), 2, a+1, a+2, a+k*10+1); },
    () => { const k = R(2,4), a = until(() => R(12,59), x => O(x)>0 && T(x)+k<=9); return ['เริ่มที่ช่องสี ลงล่าง '+k+' แถว ผลบวก '+a+' + '+k*10+' คือจำนวนใด', opt(a+k*10, a+k, a+k*10-10), chart([a]), 'ลงล่างหนึ่งแถวเพิ่ม 10 ลง '+k+' แถวเพิ่ม '+k*10+' ได้ '+(a+k*10)]; },
    () => { const t = R(2,5), b = until(() => R(12,48), x => O(x)>1 && t+T(x)<=9), m = t*10+T(b)*10; return fill(t*10+' + '+b+' นับต่อทีละ 10 ก่อน แล้วนับต่อทีละ 1', rows(['จาก '+t*10+' นับทีละ 10 ไป '+T(b)+' ครั้ง ถึง {0}','นับทีละ 1 ต่ออีก '+O(b)+' ครั้ง ถึง {1}']), [m,m+O(b)], t*10+' + '+T(b)*10+' = '+m+' แล้ว '+m+' + '+O(b)+' = '+(m+O(b)), 2, t*10+T(b), m+10, m+O(b)*10); },
    () => { const [a,x] = flat2(), b = T(x)*10, m = T(a)*10+b; return fill(a+' + '+b+' แยก '+a+' แล้วเติมให้ครบ', bond(a,b,['{0}','หลักสิบ'],['{1}','หลักหน่วย'])+rows(['สิบบวกสิบ ได้ {2}','รวมกับหลักหน่วย ได้ {3}']), [T(a)*10,O(a),m,a+b], T(a)*10+' + '+b+' = '+m+' แล้ว '+m+' + '+O(a)+' = '+(a+b), 1, T(a), a+T(b)); },
    () => { const [a,b] = flat2(), u = O(a)+O(b), t = (T(a)+T(b))*10; return fill(a+' + '+b+' บวกทีละหลัก แล้วรวมกัน', rows([O(a)+' + '+O(b)+' = {0}', T(a)*10+' + '+T(b)*10+' = {1}', 'รวมกันได้ {2}']), [u,t,t+u], 'หน่วยได้ '+u+' สิบได้ '+t+' รวมเป็น '+(t+u), 2, T(a)+T(b), t+u-10, t+u+1); },
    () => { const [a,b] = until(flat2, v => v[0]<55 && v[1]<55), s = a+b; return ['ในภาพมีไม้รวมกันกี่แท่ง มัดละ 10 แท่ง', opt(s, T(s)===O(s)?s+10:O(s)*10+T(s), s-10), two(a,b), 'มี '+T(s)+' มัด กับ '+O(s)+' แท่ง คือ '+s]; },
    () => { if(Math.random()<.25){ const t = R(1,9)*10; return [t+' + '+(100-t)+' เท่ากับเท่าไร', opt(100, 90, 10), '', T(t)+' สิบ กับ '+(10-T(t))+' สิบ รวม 10 สิบ คือ 100']; }
      const [a,b] = flat2(), s = a+b; return [a+' + '+b+' เท่ากับเท่าไร', opt(s, s+10, s-1), '', O(a)+' + '+O(b)+' = '+(O(a)+O(b))+' และ '+T(a)*10+' + '+T(b)*10+' = '+(T(a)+T(b))*10+' รวมได้ '+s]; },
    story(flat2),
  ];

  /* ---------- 12.3 สองหลักกับหนึ่งหลัก มีทด ---------- */
  const A3 = [
    () => { const a = until(() => R(21,58), x => O(x)>1), n = (T(a)+1)*10; return [a+' ต้องเพิ่มอีกเท่าไร จึงเป็น '+n, opt(n-a, O(a), n-a+1, n-a-1), sticks(a), a+' มีไม้เดี่ยว '+O(a)+' แท่ง เพิ่มอีก '+(n-a)+' ครบ 10 มัดได้อีก 1 มัด']; },
    () => { const [a,b] = until(carry1, v => v[0]<60), s = a+b; return ['ในภาพมีไม้รวมกันกี่แท่ง มัดละ 10 แท่ง', opt(s, s-10, s+10), two(a,b), 'ไม้เดี่ยวรวม '+(O(a)+b)+' แท่ง มัดได้อีก 1 มัด จึงเป็น '+s]; },
    () => { const [a,b] = carry1(), u = O(a)+b, s = a+b; return fill(a+' + '+b+' แยก '+a+' เป็นหลักสิบกับหลักหน่วย', bond(a,b,['{0}','หลักสิบ'],['{1}','หลักหน่วย'])+rows([ONE+' ได้ {2}','รวมกับหลักสิบ ได้ {3}']), [T(a)*10,O(a),u,s], O(a)+' + '+b+' = '+u+' แล้ว '+T(a)*10+' + '+u+' = '+s, 1, s-10, T(a)); },
    () => { const [a,b] = until(carry1, v => v[1]>=6), k = 10-b, s = a+b; return fill(a+' + '+b+' แยก '+a+' ให้มีส่วนที่รวมกับ '+b+' ได้ 10', bond(a,b,['{0}','ที่เหลือ'],['{1}','รวมกับ '+b+' ได้ 10'])+rows(['ที่เหลือ รวมกับ 10 ได้ {2}']), [a-k,k,s], k+' + '+b+' = 10 แล้ว '+(a-k)+' + 10 = '+s, 2, s-10, k+1, a); },
    () => { const [a,b] = carry1(), n = (T(a)+1)*10, k = n-a, s = a+b; return fill(a+' + '+b+' แยก '+b+' ไปเติม '+a+' ให้ครบ '+n, bond(a,b,['{0}','เติมให้ครบ '+n],['{1}','ที่เหลือ'],true)+rows(['ที่เหลือ รวมกับ '+n+' ได้ {2}']), [k,b-k,s], a+' + '+k+' = '+n+' แล้ว '+n+' + '+(b-k)+' = '+s, 2, s-10, b, k+1); },
    () => { const [a,b] = carry1(), s = a+b, v = flip([a,b]); return [v[0]+' + '+v[1]+' เท่ากับเท่าไร', opt(s, s-10, T(a)+''+(O(a)+b)), '', O(a)+' + '+b+' = '+(O(a)+b)+' คือ 1 สิบ กับ '+(O(a)+b-10)+' หน่วย รวมกับ '+T(a)*10+' ได้ '+s]; },
    () => { const [a,b] = carry1(), s = a+b; return ['เพื่อนคิดว่า '+a+' + '+b+' = '+(s-10)+' เพื่อนพลาดตรงไหน', ['ลืมรวม 1 สิบที่ได้จาก '+O(a)+' + '+b, 'บวกหลักหน่วยเกินไป 1', 'ไม่พลาด คำตอบนี้ถูกแล้ว'], '', O(a)+' + '+b+' = '+(O(a)+b)+' มี 1 สิบเพิ่มมา จึงได้ '+s]; },
    story(carry1),
  ];

  /* ---------- 12.4 ตั้งบวก ไม่มีทด ---------- */
  const dist = s => [O(s)+1, T(s)+1, O(s)-1, T(s)-1].filter(x => x<10);
  const col = f => () => { const [a,b] = f(), s = a+b; return fill(a+' + '+b+' หาผลบวก เริ่มจากหลักหน่วย', column(dg(a),dg(b),['','{1}','{0}']), [O(s),T(s)], 'หน่วย '+O(a)+' + '+O(b)+' = '+O(s)+' '+(T(a)&&T(b)?'สิบ '+T(a)+' + '+T(b)+' = '+T(s):'หลักสิบมี '+T(s))+' ได้ '+s, 2, dist(s)); };
  const COL1 = [
    () => { const [a,b] = until(flat1, v => T(v[0])!==O(v[0])); return [a+' + '+b+' ตั้งบวกอย่างไรจึงถูก', [column(dg(a),dg(b),null,null,true), column(dg(a),[String(b),''],null,null,true), column([String(O(a)),String(T(a))],dg(b),null,null,true)], '', b+' เป็นหลักหน่วย ต้องเขียนให้ตรงกับ '+O(a)]; },
    col(flat1),
    col(flat2),
    col(() => { const [a,b] = flat1(); return [b,a]; }),
    () => { const [a,b] = until(flat2, ([a,b]) => new Set([O(a)+O(b),T(a)+T(b),O(a)+T(b)]).size===3); return [a+' + '+b+' ตั้งบวกแล้ว ต้องบวกคู่ใดก่อน', opt(O(a)+' + '+O(b), T(a)+' + '+T(b), O(a)+' + '+T(b)), column(dg(a),dg(b),['','','']), 'เริ่มจากหลักหน่วยก่อน คือ '+O(a)+' + '+O(b)]; },
    () => { const [a,b] = flat1(), s = a+b; return fill(a+' + '+b+' เขียนตั้งบวกเอง แล้วหาผลบวก', column(['{0}','{1}'],['','{2}'],['','{4}','{3}']), [T(a),O(a),b,O(s),T(s)], 'หลักหน่วยอยู่ตรงกัน '+O(a)+' + '+b+' = '+O(s)+' ได้ '+s, 1, dist(s)); },
    () => { const [a,b] = flat2(), s = a+b; return fill(a+' + '+b+' เขียนตั้งบวกเอง แล้วหาผลบวก', column(['{0}','{1}'],['{2}','{3}'],['','{5}','{4}']), [T(a),O(a),T(b),O(b),O(s),T(s)], 'หน่วย '+O(a)+' + '+O(b)+' = '+O(s)+' สิบ '+T(a)+' + '+T(b)+' = '+T(s)+' ได้ '+s, 1, dist(s)); },
    () => { const [a,b] = flat2(), s = a+b; return [pick(STORY)(a,b)+' ตอบเป็นตัวเลขไทย', opt(thai(s), thai(T(s)===O(s)?s-1:O(s)*10+T(s)), thai(s-10)), column(dg(a),dg(b),['','','']), a+' + '+b+' = '+s+' เขียนเป็นตัวเลขไทย '+thai(s)]; },
  ];

  /* ---------- 12.5 ตั้งบวก มีทด ---------- */
  const why = (a,b) => { const u = O(a)+O(b), s = a+b; return O(a)+' + '+O(b)+' = '+u+' เขียน '+O(u)+' ทด 1 แล้ว '+(T(a)?T(a)+' + ':'')+(T(b)?T(b)+' + ':'')+'1 = '+T(s)+' ได้ '+s; };
  const colc = f => () => { const [a,b] = f(), s = a+b; return s===100
    ? fill(a+' + '+b+' หาผลบวก ผลบวกมีสามหลัก', column(dg(a),dg(b),['{3}','{2}','{0}'],'{1}'), [0,1,0,1], why(a,b).replace(/ได้ 100$/,'สิบ คือ 100'), 2, 9, 2)
    : fill(a+' + '+b+' หาผลบวก อย่าลืมตัวทด', column(dg(a),dg(b),['','{2}','{0}'],'{1}'), [O(s),1,T(s)], why(a,b), 2, T(s)-1, dist(s)); };
  const round = () => Math.random()<.3 ? until(() => { const a = R(12,88); return [a,100-a]; }, v => O(v[0])>0)
    : until(() => { const a = R(11,79), b = R(2,79); return flip([a,b]); }, ([a,b]) => O(a)+O(b)===10 && a+b<100 && a!==b);
  const COL2 = [
    colc(carry1),
    colc(carry2),
    () => { const [a,b] = carry2(), u = O(a)+O(b); return ['หลักหน่วย '+O(a)+' + '+O(b)+' = '+u+' ต้องเขียนอย่างไร', opt('เขียน '+O(u)+' ในหลักหน่วย ทด 1 ไปหลักสิบ', O(u)===1 ? 'เขียน 1 ในหลักหน่วย ไม่ต้องทด' : 'เขียน 1 ในหลักหน่วย ทด '+O(u)+' ไปหลักสิบ', 'เขียน '+u+' ในหลักหน่วย ไม่ต้องทด'), column(dg(a),dg(b),['','','']), u+' คือ 1 สิบ กับ '+O(u)+' หน่วย 1 สิบต้องไปรวมที่หลักสิบ']; },
    colc(round),
    () => { const [a,b] = carry2(), s = a+b, good = Math.random()<.4, v = good?s:s-10; return ['ตรวจงานของเพื่อน ข้อนี้ถูกหรือไม่', good ? ['ถูกแล้ว','ผิด ต้องได้ '+(s-10),'ผิด ต้องได้ '+(s+10)] : ['ผิด ลืมรวมตัวทด ต้องได้ '+s,'ผิด ต้องได้ '+(s+10),'ถูกแล้ว'], column(dg(a),dg(b),['',String(T(v)),String(O(v))]), why(a,b)]; },
    () => { const [a,b] = carry2(), f = [flat2(),flat2()]; return ['ข้อใดต้องทดไปหลักสิบ', [a+' + '+b].concat(f.map(v => v.join(' + '))), '', O(a)+' + '+O(b)+' = '+(O(a)+O(b))+' ครบสิบแล้ว จึงต้องทด']; },
    () => { const [a,b] = carry2(), s = a+b; return fill(a+' + '+b+' เขียนตั้งบวกเอง แล้วหาผลบวก', column(['{0}','{1}'],['{2}','{3}'],['','{6}','{4}'],'{5}'), [T(a),O(a),T(b),O(b),O(s),1,T(s)], why(a,b), 1, T(s)-1, dist(s)); },
    story(carry2),
  ];

  const G = [A1, A2, A3, COL1, COL2];
  const PARTS = ['บวกสองหลักกับหนึ่งหลัก ไม่มีการทด','บวกสองหลักกับสองหลัก ไม่มีการทด','บวกสองหลักกับหนึ่งหลัก มีการทด','ตั้งบวก ไม่มีการทด','ตั้งบวก มีการทด'];
  function valid(q){
    if(!Array.isArray(q) || typeof q[0]!=='string' || !Array.isArray(q[1]) || /undefined|NaN/.test(JSON.stringify(q)) || !(q[4]>=0 && q[4]<G.length)) return false;
    if(q.length===5) return q[1].length===3 && new Set(q[1]).size===3;
    const bag = q[5].slice(); return q.length===6 && (q[2].match(/\{\d\}/g)||[]).length===q[1].length && q[1].every(a => { const i = bag.indexOf(a); if(i<0) return false; bag.splice(i,1); return true; });
  }
  function make(part, i){ for(let k=0;k<80;k++){ const r = G[part][i](), q = [r[0], r[1].map(String), r[2], r[3], part]; if(r[4]) q.push(r[4]); if(valid(q)) return q; } throw new Error('gen '+part+' '+i); }
  const some = (part,n) => mix(G[part].map((_,i) => i)).slice(0,n).sort((a,b) => a-b).map(i => make(part,i));
  const all = G.map((_,i) => i);
  root.CH12 = { PARTS, G, make, valid, thai, drill:i => some(i,8), mixed:() => all.flatMap(i => some(i,4)), pass:() => mix(all.flatMap(i => some(i,3))) };
})(typeof window==='undefined' ? globalThis : window);
