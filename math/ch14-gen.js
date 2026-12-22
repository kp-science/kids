/* คณิต ป.1 เล่ม 2 บทที่ 14 โจทย์ปัญหาการบวกและการลบ: ตัวสุ่มโจทย์ 9 เรื่องตามหนังสือเรียน เรื่องละ 8 แบบ
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: เห็นคำว่า มากกว่า แล้วบวกทันที เห็นคำว่า น้อยกว่า แล้วลบทันที · สลับส่วนรวมกับส่วนย่อย · ลืมทดหรือลืมแกะสิบ */
(function(root){
  if(typeof module!=='undefined' && !root.KIT) require('./kit.js');
  const { R, pick, mix, some, until, opt, fill, words, rows, partbar, cmpbar, eq } = root.KIT;
  const NAMES = ['ฟ้า','ต้น','มะลิ','ภู','ใบตอง','ดิน','ฝน','ปอ'], M = ' − ';
  const addN = () => until(() => [R(14,68),R(6,39)], ([a,b]) => a>b+3 && a+b<=100), subN = () => until(() => [R(24,98),R(7,70)], ([a,b]) => a-b>=6 && a!==2*b && a+b<=100);
  const nm = () => some(NAMES,2);

  /* เรื่อง: t = สิ่งที่โจทย์บอก (2 ส่วน) · k = สิ่งที่โจทย์ถาม · op · fig(a,b) · why */
  const lab = (f,...n) => Object.assign(f,{ n });
  const cUp = (n1,n2) => lab((a,b) => cmpbar(n2,'?',n1,a,b,a/(a+b)),n1,n2), cDn = (n1,n2) => lab((a,b) => cmpbar(n1,a,n2,'?',b,(a-b)/a),n1,n2), cDf = (n1,n2) => lab((a,b) => cmpbar(n1,a,n2,b,'?',b/a),n1,n2);
  const pUp = (x,y) => lab((a,b) => partbar(a,b,'?',a/(a+b),x,y),x,y), pDn = (x,y) => lab((a,b) => partbar(b,'?',a,b/a,x,y),y,x);
  const S = {
    join:  (a,b) => ({ t:['มีลูกแก้วสีแดง '+a+' ลูก','สีเขียว '+b+' ลูก'], k:'มีลูกแก้วทั้งหมดกี่ลูก', op:'+', fig:pUp('สีแดง','สีเขียว'), why:'นำสองส่วนมารวมกัน' }),
    kids:  (a,b) => ({ t:['ห้องหนึ่งมีเด็กหญิง '+a+' คน','เด็กชาย '+b+' คน'], k:'มีเด็กทั้งหมดกี่คน', op:'+', fig:pUp('เด็กหญิง','เด็กชาย'), why:'นำสองส่วนมารวมกัน' }),
    more1: (a,b) => ({ t:['ในตะกร้ามีไข่ '+a+' ฟอง','ใส่เพิ่มอีก '+b+' ฟอง'], k:'มีไข่ทั้งหมดกี่ฟอง', op:'+', fig:pUp('เดิม','เพิ่ม'), why:'ใส่เพิ่ม ต้องมีมากขึ้น' }),
    bus:   (a,b) => ({ t:['บนรถมีคน '+a+' คน','ขึ้นมาอีก '+b+' คน'], k:'บนรถมีคนทั้งหมดกี่คน', op:'+', fig:pUp('เดิม','ขึ้นมา'), why:'ขึ้นมาเพิ่ม ต้องมีมากขึ้น' }),
    over:  (a,b) => { const [p,q] = nm(); return { t:[p+'มีสติกเกอร์ '+a+' ดวง',q+'มีมากกว่า'+p+' '+b+' ดวง'], k:q+'มีสติกเกอร์กี่ดวง', op:'+', fig:cUp(p,q), why:q+'มีมากกว่า '+a+' ดวง' }; },
    long:  (a,b) => ({ t:['เชือกสีฟ้ายาว '+a+' ซม.','นำเชือกสีแดงยาว '+b+' ซม. มาต่อ'], k:'ยาวทั้งหมดกี่เซนติเมตร', op:'+', fig:pUp('สีฟ้า','สีแดง'), why:'นำมาต่อกัน ต้องยาวขึ้น' }),
    rless: (a,b) => { const [p,q] = nm(); return { t:[p+'มีเปลือกหอย '+a+' อัน',p+'มีน้อยกว่า'+q+' '+b+' อัน'], k:q+'มีเปลือกหอยกี่อัน', op:'+', fig:cUp(p,q), why:p+'น้อยกว่า แสดงว่า'+q+'มากกว่า '+a+' อัน' }; },
    rshort:(a,b) => ({ t:['ไม้ไผ่ยาว '+a+' ซม.','ไม้ไผ่สั้นกว่าท่อเหล็ก '+b+' ซม.'], k:'ท่อเหล็กยาวกี่เซนติเมตร', op:'+', fig:cUp('ไม้ไผ่','ท่อเหล็ก'), why:'ไม้ไผ่สั้นกว่า แสดงว่าท่อเหล็กยาวกว่า '+a+' ซม.' }),
    rlow:  (a,b) => ({ t:['เก้าอี้สูง '+a+' ซม.','เก้าอี้เตี้ยกว่าโต๊ะ '+b+' ซม.'], k:'โต๊ะสูงกี่เซนติเมตร', op:'+', fig:cUp('เก้าอี้','โต๊ะ'), why:'เก้าอี้เตี้ยกว่า แสดงว่าโต๊ะสูงกว่า '+a+' ซม.' }),
    rcheap:(a,b) => ({ t:['ยางลบราคา '+a+' บาท','ยางลบถูกกว่าสมุด '+b+' บาท'], k:'สมุดราคากี่บาท', op:'+', fig:cUp('ยางลบ','สมุด'), why:'ยางลบถูกกว่า แสดงว่าสมุดแพงกว่า '+a+' บาท' }),
    eat:   (a,b) => ({ t:['มีคุกกี้ '+a+' ชิ้น','กินไป '+b+' ชิ้น'], k:'เหลือคุกกี้กี่ชิ้น', op:'−', fig:pDn('กินไป','เหลือ'), why:'กินไปแล้ว ต้องเหลือน้อยลง' }),
    spend: (a,b) => ({ t:['มีเงิน '+a+' บาท','ซื้อดินสอสี '+b+' บาท'], k:'เหลือเงินกี่บาท', op:'−', fig:pDn('ใช้ไป','เหลือ'), why:'ใช้ไปแล้ว ต้องเหลือน้อยลง' }),
    part:  (a,b) => ({ t:['มีนักเรียน '+a+' คน','ใส่หมวก '+b+' คน'], k:'ไม่ใส่หมวกกี่คน', op:'−', fig:pDn('ใส่หมวก','ไม่ใส่'), why:'เอาส่วนที่ใส่หมวกออกจากทั้งหมด' }),
    diff:  (a,b) => { const [p,q] = nm(); return { t:[p+'เก็บใบไม้ได้ '+a+' ใบ',q+'เก็บได้ '+b+' ใบ'], k:'เก็บได้ต่างกันกี่ใบ', op:'−', fig:cDf(p,q), why:'หาส่วนที่ต่างกัน' }; },
    cut:   (a,b) => ({ t:['ผ้ายาว '+a+' ซม.','ตัดไปใช้ '+b+' ซม.'], k:'เหลือผ้ายาวกี่เซนติเมตร', op:'−', fig:pDn('ตัดไป','เหลือ'), why:'ตัดออก ต้องสั้นลง' }),
    rmore: (a,b) => { const [p,q] = nm(); return { t:[p+'มีลูกอม '+a+' เม็ด',p+'มีมากกว่า'+q+' '+b+' เม็ด'], k:q+'มีลูกอมกี่เม็ด', op:'−', fig:cDn(p,q), why:p+'มากกว่า แสดงว่า'+q+'น้อยกว่า '+a+' เม็ด' }; },
    ldiff: (a,b) => ({ t:['สายยางสีเขียวยาว '+a+' เมตร','สายยางสีส้มยาว '+b+' เมตร'], k:'สีเขียวยาวกว่ากี่เมตร', op:'−', fig:cDf('สีเขียว','สีส้ม'), why:'หาส่วนที่ต่างกัน' }),
    rlong: (a,b) => ({ t:['ริบบิ้นยาว '+a+' ซม.','ริบบิ้นยาวกว่าลวด '+b+' ซม.'], k:'ลวดยาวกี่เซนติเมตร', op:'−', fig:cDn('ริบบิ้น','ลวด'), why:'ริบบิ้นยาวกว่า แสดงว่าลวดสั้นกว่า '+a+' ซม.' }),
    fewer: (a,b) => { const [p,q] = nm(); return { t:[p+'อ่านหนังสือ '+a+' หน้า',q+'อ่านน้อยกว่า'+p+' '+b+' หน้า'], k:q+'อ่านกี่หน้า', op:'−', fig:cDn(p,q), why:q+'อ่านน้อยกว่า '+a+' หน้า' }; },
    hop:   (a,b) => { const [p,q] = nm(); return { t:[p+'กระโดดเชือกได้ '+a+' ครั้ง',q+'ได้ '+b+' ครั้ง'], k:p+'ได้มากกว่า'+q+'กี่ครั้ง', op:'−', fig:cDf(p,q), why:'หาส่วนที่ต่างกัน' }; },
  };
  const make = key => { const isAdd = S[key](30,10).op==='+', [a,b] = (isAdd?addN:subN)(), o = S[key](a,b); return Object.assign(o,{ a, b, s:isAdd?a+b:a-b, w:isAdd?a-b:a+b, q:o.t.join(' ')+' '+o.k }); };
  const expr = x => x.a+' '+x.op+' '+x.b, full = x => x.why+' '+expr(x)+' = '+x.s, slip = x => x.op==='+' ? (x.a%10+x.b%10>9?x.s-10:x.s+10) : (x.a%10<x.b%10?x.s+10:x.s>10?x.s-10:x.s+10);
  /* รูปแถบผิดโครงสร้างสองแบบ */
  const badFig = x => { const [m,n] = x.fig.n, { a, b } = x; return x.op==='+' ? [partbar(b,'?',a,b/a,n,m), cmpbar(m,a,n,'?',b,(a-b)/a)] : [partbar(a,b,'?',a/(a+b),m,n), cmpbar(n,'?',m,a,b,a/(a+b))]; };
  const UPS = ['join','more1','bus','kids'], DNS = ['eat','spend','part','cut'];
  const F = {
    fig:  x => eq(x.q, x.fig(x.a,x.b), x.a, x.op, x.b, x.s, full(x), x.w, slip(x)),
    bare: x => eq(x.q, '', x.a, x.op, x.b, x.s, full(x), x.w, slip(x)),
    sent: x => [x.q+' ใช้ประโยคใด', x.op==='+' ? [expr(x), x.a+M+x.b, x.a+' + '+x.a] : [expr(x), x.a+' + '+x.b, x.b+M+x.a], '', full(x)],
    ans:  x => [x.q, opt(x.s, x.w, slip(x), x.s+1), '', full(x)],
    pic:  x => [x.q+' แผนภาพใดตรงกับเรื่อง', [x.fig(x.a,x.b), ...badFig(x)], '', full(x)],
    tale: x => { const o = some(x.op==='+'?DNS:UPS,2).map(k => { const y = S[k](x.a,x.b); return y.t.join(' ')+' '+y.k; }); return ['เรื่องใดใช้ '+expr(x), [x.q, ...o], '', full(x)]; },
    slip: x => { const ok = Math.random()<.4, u = x.op==='+'; return [x.q+' เพื่อนตอบ '+(ok?x.s:x.w), ok ? ['ถูกแล้ว','ผิด ต้องใช้การ'+(u?'ลบ':'บวก')] .concat('ผิด ต้องได้ '+(x.s+10)) : ['ผิด ต้องใช้การ'+(u?'บวก':'ลบ'),'ถูกแล้ว','ผิด ต้องได้ '+(x.w+10)], '', full(x)]; },
    word: x => { const u = x.op==='+'; return words(x.q, rows(['เรื่องนี้ใช้การ {0}','คำตอบต้อง {1} '+x.a,'คำตอบคือ {2}']), [u?'บวก':'ลบ',u?'มากกว่า':'น้อยกว่า',String(x.s)], full(x), u?'ลบ':'บวก', u?'น้อยกว่า':'มากกว่า'); },
    ask:  x => [x.q+' โจทย์ถามอะไร', [x.k, x.t[0], x.t[1]], '', 'โจทย์ถามว่า '+x.k+' ส่วนที่เหลือคือสิ่งที่โจทย์บอก '+expr(x)+' = '+x.s],
    who:  x => { const u = x.op==='+'; return [x.t.join(' ')+' คำตอบของข้อ '+x.k+' ควรเป็นอย่างไร', [(u?'มากกว่า ':'น้อยกว่า ')+x.a, (u?'น้อยกว่า ':'มากกว่า ')+x.a, 'เท่ากับ '+x.a], '', full(x)]; },
  };
  const topic = (keys, forms) => forms.map((f,i) => () => F[f](make(keys[(i+Math.floor(i/keys.length))%keys.length])));
  const SIT = ['fig','sent','ans','pic','tale','slip','word','bare'], PRO = ['ask','fig','sent','pic','ans','slip','word','bare'], CMP = ['who','fig','sent','pic','ans','slip','ask','bare'];

  /* ---------- 14.8 / 14.9 ตัวไม่ทราบค่า ---------- */
  const three = () => until(() => { const a = R(12,60), b = R(6,38); return [a,b,a+b]; }, ([a,b,s]) => s<=100 && a>b+2 && s>20), Q = '□';
  const U = {
    eaten: (a,b,s) => ({ q:'มีองุ่น '+s+' ผล กินไปบางส่วน เหลือ '+a+' ผล กินไปกี่ผล', e:[s,'−',Q,a], x:b, c:s+M+a, bad:[s+' + '+a,a+M+s], w:[Q+M+s+' = '+a, s+' + '+Q+' = '+a], fig:partbar('?',a,s,b/s,'กินไป','เหลือ'), lim:'น้อยกว่า '+s, no:s+a>100?s+5:s+a, why:'ส่วนรวมคือ '+s+' ลบส่วนที่เหลือ' }),
    fly:   (a,b,s) => ({ q:'มีนก '+s+' ตัว บินไปบางส่วน เหลือ '+a+' ตัว บินไปกี่ตัว', e:[s,'−',Q,a], x:b, c:s+M+a, bad:[s+' + '+a,a+M+s], w:[Q+M+s+' = '+a, s+' + '+Q+' = '+a], fig:partbar('?',a,s,b/s,'บินไป','เหลือ'), lim:'น้อยกว่า '+s, no:s+a>100?s+5:s+a, why:'ส่วนรวมคือ '+s+' ลบส่วนที่เหลือ' }),
    save:  (a,b,s) => ({ q:'ของเล่นราคา '+s+' บาท มีเงินอยู่ '+a+' บาท ต้องเก็บเงินอีกกี่บาท', e:[a,'+',Q,s], x:b, c:s+M+a, bad:[s+' + '+a,a+M+s], w:[a+M+Q+' = '+s, s+' + '+Q+' = '+a], fig:partbar(a,'?',s,a/s,'มีแล้ว','เก็บอีก'), lim:'น้อยกว่า '+s, no:s+a>100?s+5:s+a, why:'ส่วนรวมคือ '+s+' ลบส่วนที่มีแล้ว' }),
    come:  (a,b,s) => ({ q:'ในสนามมีเด็ก '+a+' คน มีเด็กเดินมาเพิ่ม ตอนนี้มี '+s+' คน เดินมาเพิ่มกี่คน', e:[a,'+',Q,s], x:b, c:s+M+a, bad:[s+' + '+a,a+M+s], w:[a+M+Q+' = '+s, s+' + '+Q+' = '+a], fig:partbar(a,'?',s,a/s,'เดิม','มาเพิ่ม'), lim:'น้อยกว่า '+s, no:s+a>100?s+5:s+a, why:'ส่วนรวมคือ '+s+' ลบจำนวนเดิม' }),
    gave:  (a,b,s) => ({ q:'มีแสตมป์อยู่จำนวนหนึ่ง ให้เพื่อนไป '+b+' ดวง เหลือ '+a+' ดวง เดิมมีกี่ดวง', e:[Q,'−',b,a], x:s, c:a+' + '+b, bad:[a+M+b,b+M+a], w:[Q+' + '+b+' = '+a, b+M+Q+' = '+a], fig:partbar(b,a,'?',b/s,'ให้ไป','เหลือ'), lim:'มากกว่า '+a, no:a-b, why:'ของเดิมคือส่วนรวม นำสองส่วนมารวมกัน' }),
    sold:  (a,b,s) => ({ q:'แม่ค้ามีส้มอยู่จำนวนหนึ่ง ขายไป '+b+' ผล เหลือ '+a+' ผล เดิมมีกี่ผล', e:[Q,'−',b,a], x:s, c:a+' + '+b, bad:[a+M+b,b+M+a], w:[Q+' + '+b+' = '+a, b+M+Q+' = '+a], fig:partbar(b,a,'?',b/s,'ขายไป','เหลือ'), lim:'มากกว่า '+a, no:a-b, why:'ของเดิมคือส่วนรวม นำสองส่วนมารวมกัน' }),
    was:   (a,b,s) => ({ q:'มีปลาอยู่จำนวนหนึ่ง ซื้อมาเพิ่ม '+b+' ตัว รวมเป็น '+s+' ตัว เดิมมีปลากี่ตัว', e:[Q,'+',b,s], x:a, c:s+M+b, bad:[s+' + '+b,b+M+s], w:[Q+M+b+' = '+s, s+' + '+b+' = '+Q], fig:partbar('?',b,s,a/s,'เดิม','เพิ่ม'), lim:'น้อยกว่า '+s, no:s+b>100?s+5:s+b, why:'ส่วนรวมคือ '+s+' ลบส่วนที่เพิ่ม' }),
    share: (a,b,s) => { const [p,q] = nm(); return { q:p+'กับ'+q+'มีลูกปัดรวมกัน '+s+' เม็ด '+p+'มี '+a+' เม็ด '+q+'มีกี่เม็ด', e:[a,'+',Q,s], x:b, c:s+M+a, bad:[s+' + '+a,a+M+s], w:[a+M+Q+' = '+s, s+' + '+Q+' = '+a], fig:partbar(a,'?',s,a/s,p,q), lim:'น้อยกว่า '+s, no:s+a>100?s+5:s+a, why:'ส่วนรวมคือ '+s+' ลบส่วนของ'+p }; },
  };
  const un = k => { const v = three(); return Object.assign(U[k](...v),{ v }); }, txt = (e,x) => e.slice(0,3).join(' ').replace('−','−')+' = '+e[3], end = x => x.why+' '+x.c+' = '+x.x;
  const near = x => [x.x+10,x.x>10?x.x-10:x.x+2,x.x+1];
  const G = {
    fig:  x => fill(x.q, x.fig+rows([txt(x.e).replace(Q,'{0}')]), [x.x], end(x), 3, x.no, near(x)),
    bare: x => fill(x.q, rows([txt(x.e).replace(Q,'{0}')]), [x.x], end(x)+' ตรวจ '+txt(x.e).replace(Q,x.x), 3, x.no, near(x)),
    sent: x => [x.q+' ข้อใดตรงกับเรื่อง', [txt(x.e), ...x.w], '', end(x)],
    ans:  x => [x.q, opt(x.x, x.no, near(x)), '', end(x)],
    calc: x => [x.q+' หาคำตอบได้จากข้อใด', [x.c, ...x.bad], x.fig, end(x)],
    ok:   x => { const good = Math.random()<.4; return [x.q+' เพื่อนตอบ '+(good?x.x:x.no)+' สมเหตุสมผลไหม', good ? ['สมเหตุสมผล เพราะ'+x.lim, 'ไม่สมเหตุสมผล มากไป', 'ไม่สมเหตุสมผล น้อยไป'] : ['ไม่สมเหตุสมผล ต้อง'+x.lim, 'สมเหตุสมผลแล้ว', 'ไม่สมเหตุสมผล ต้องเป็น 0'], '', 'คำตอบต้อง'+x.lim+' '+end(x)]; },
    chk:  x => fill(x.q+' หาคำตอบแล้วแทนกลับเพื่อตรวจ', rows([x.c+' = {0}','ตรวจ '+txt(x.e).replace(Q,'{1}')]), [x.x,x.x], end(x)+' ตรวจ '+txt(x.e).replace(Q,x.x), 2, x.no, near(x)),
    pic:  x => { const [a,b,s] = x.v, k = x.x===a?b:a, [m,n] = [...x.fig.matchAll(/font-size="17">([^<]+)</g)].map(r => r[1]); return [x.q+' แผนภาพใดตรงกับเรื่อง', x.x===s ? [x.fig, partbar(b,'?',a,b/a,m,n), cmpbar(n,a,m,'?',b,(a-b)/a)] : [x.fig, partbar(s,k,'?',.6,m,n), cmpbar(m,'?',n,s,k,.6)], '', end(x)]; },
  };
  const utopic = (keys, forms) => forms.map((f,i) => () => G[f](un(keys[(i+Math.floor(i/keys.length))%keys.length])));

  root.CH14 = root.KIT.pack(['สถานการณ์การบวก (1)','สถานการณ์การบวก (2)','สถานการณ์การลบ (1)','สถานการณ์การลบ (2)','โจทย์ปัญหา (1) รวม เหลือ ส่วนย่อย','โจทย์ปัญหา (2) เปรียบเทียบ','โจทย์ปัญหา (3) น้อยกว่าแต่ต้องบวก','โจทย์ปัญหา (4) ส่วนที่หายไป','โจทย์ปัญหา (5) เดิมมีเท่าไร'], [
    topic(['join','over','more1','bus','kids'],SIT), topic(['long','rless','rshort','rlow'],SIT), topic(['eat','part','diff','spend'],SIT), topic(['cut','rmore','ldiff','rlong'],SIT),
    topic(['join','eat','part','more1','spend'],PRO), topic(['diff','fewer','rmore','hop','rlong'],CMP), topic(['rless','rcheap','rshort','rlow'],CMP),
    utopic(['eaten','save','come','fly'],['fig','sent','ans','calc','pic','ok','chk','bare']), utopic(['gave','was','share','sold'],['fig','sent','ans','calc','pic','ok','chk','bare']),
  ], 20, 15);
})(typeof window==='undefined' ? globalThis : window);
