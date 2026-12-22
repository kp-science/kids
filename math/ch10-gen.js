/* ============================================================
   คณิต ป.1 เล่ม 2 บทที่ 10 จำนวนนับ 21 ถึง 100: ตัวสุ่มโจทย์ (ใหม่ทุกครั้ง ไม่มีคลังตายตัว)
   ข้อ = [โจทย์, [ถูก, หลอก, หลอก], รูป, คำอธิบาย, เลขตอน]
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: สลับหลัก · อ่านค่าตามหน้าเลข · เขียน 60+8 เป็น 608 · เพิ่มผิดหลัก
   ============================================================ */
(function(root){
  const R = (a,b) => a+Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)];
  const D = ['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];
  const word = n => { if(n===100) return 'หนึ่งร้อย'; const t = Math.floor(n/10), o = n%10;
    return (t?(t===1?'':t===2?'ยี่':D[t])+'สิบ':'')+(o===1&&t?'เอ็ด':D[o]); };
  const thai = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);
  /* จำนวนสองหลักที่สลับหลักแล้วได้คนละจำนวน และหลักหน่วยไม่เป็นศูนย์ */
  const two = (min=2) => { let t,o; do{ t = R(min,9); o = R(1,9); }while(t===o); return { t, o, n:t*10+o, s:o*10+t }; };

  function sticks(t,o){
    let x = 6, h = '';
    for(let b=0;b<t;b++){ const r = b>4?1:0, X = 6+(b%5)*62, Y = 6+r*62; for(let i=0;i<10;i++) h += '<path d="M'+(X+i*5)+' '+Y+'v50"/>'; h += '<path class="t" d="M'+(X-3)+' '+(Y+25)+'h51"/>'; }
    x = 6+Math.min(t,5)*62+14;
    for(let i=0;i<o;i++) h += '<path class="o" d="M'+(x+i*13)+' 6v50"/>';
    const W = x+o*13+4, H = t>5?124:62;
    return '<svg class="sticks" width="'+Math.round(W*1.35)+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="มัดไม้มัดละ 10 แท่ง และไม้เดี่ยว"><style>.sticks path{stroke:#D79A3A;stroke-width:3.4;stroke-linecap:round}.sticks .t{stroke:#C0455E;stroke-width:4.5}.sticks .o{stroke:#3E7DB5;stroke-width:5}</style>'+h+'</svg>';
  }
  const seq = a => '<div class="seq">'+a.map(v => v==='□'?'<span class="qm">□</span>':'<span>'+v+'</span>').join('')+'</div>';
  const big = t => '<div class="nbig">'+t+'</div>';

  const COUNT = [
    () => { const a = two(); return ['มัดละ 10 แท่ง ในภาพมีไม้ทั้งหมดกี่แท่ง', [a.n, a.s, a.t+a.o], sticks(a.t,a.o), 'นับมัดก่อน '+a.t+' มัด คือ '+a.t*10+' แล้วนับต่ออีก '+a.o+' เป็น '+a.n]; },
    () => { const a = two(); return ['ไม้มัดละ 10 แท่ง มี '+a.t+' มัด กับอีก '+a.o+' แท่ง รวมกี่แท่ง', [a.n, a.s, a.t+a.o], '', a.t+' มัด คือ '+a.t*10+' รวมกับ '+a.o+' เป็น '+a.n]; },
    () => { const a = two(); return ['มีหลอด '+a.n+' หลอด มัดมัดละ 10 หลอด ได้กี่มัด เหลือกี่หลอด', [a.t+' มัด เหลือ '+a.o+' หลอด', a.o+' มัด เหลือ '+a.t+' หลอด', (a.t-1)+' มัด เหลือ '+a.o+' หลอด'], '', a.n+' คือ '+a.t*10+' กับ '+a.o+' จึงได้ '+a.t+' มัด เหลือ '+a.o]; },
    () => { const t = R(3,9); return ['มีไม้ '+t*10+' แท่ง เพิ่มอีก 1 มัด มัดละ 10 แท่ง เป็นกี่แท่ง', [t*10+10, t*10+1, t*10-10], sticks(t,0), 'นับทีละ 10 ต่อจาก '+t*10+' คือ '+(t*10+10)]; },
  ];
  const VALUE = [
    () => { const a = two(), up = Math.random()<.6; return up
      ? ['เลข '+a.t+' ใน '+a.n+' มีค่าเท่าไร', [a.t*10, a.t, a.n], '', a.t+' อยู่ในหลักสิบ คือ '+a.t+' สิบ มีค่า '+a.t*10]
      : ['เลข '+a.o+' ใน '+a.n+' มีค่าเท่าไร', [a.o, a.o*10, a.n], '', a.o+' อยู่ในหลักหน่วย มีค่า '+a.o]; },
    () => { const a = two(); return [a.n+' เขียนในรูปกระจายได้อย่างไร', [a.t*10+' + '+a.o, a.t+' + '+a.o, a.o*10+' + '+a.t], '', a.t+' ในหลักสิบมีค่า '+a.t*10+' และ '+a.o+' ในหลักหน่วยมีค่า '+a.o]; },
    () => { const a = two(); return [a.t*10+' + '+a.o+' คือจำนวนใด', [a.n, a.s, a.t+'0'+a.o], '', a.t*10+' กับอีก '+a.o+' เป็น '+a.n+' มีแค่สองหลัก']; },
    () => { const a = two(); return ['จำนวนใดมี '+a.t+' ในหลักสิบ และ '+a.o+' ในหลักหน่วย', [a.n, a.s, a.t*10], '', 'หลักสิบอยู่ซ้าย หลักหน่วยอยู่ขวา จึงเป็น '+a.n]; },
  ];
  const READ = [
    () => { const a = Math.random()<.5 ? (o => ({t:o,o:1,n:o*10+1,s:10+o}))(R(2,9)) : two(); return ['จำนวนนี้อ่านว่าอย่างไร', [word(a.n), word(a.s), word(a.t*10+(a.o===9?8:a.o+1))], big(a.n), 'หลักสิบอ่าน '+word(a.t*10)+(a.o===1?' และ 1 ที่อยู่ท้ายอ่านว่า เอ็ด':' แล้วอ่านหลักหน่วยต่อ เป็น '+word(a.n))]; },
    () => { const a = two(); return [word(a.n)+' เขียนเป็นตัวเลขอย่างไร', [a.n, a.s, a.t+'0'+a.o], '', word(a.n)+' คือ '+a.t+' สิบ กับ '+a.o+' เขียน '+a.n]; },
    () => { const a = two(); return ['ตัวเลขไทยนี้คือจำนวนใด', [a.n, a.s, a.t*10+(a.o===9?8:a.o+1)], big(thai(a.n)), thai(a.t)+' คือ '+a.t+' และ '+thai(a.o)+' คือ '+a.o+' จึงเป็น '+a.n]; },
    () => { const a = two(); return [a.n+' เขียนเป็นตัวเลขไทยอย่างไร', [thai(a.n), thai(a.s), thai((a.t===9?8:a.t+1)*10+a.o)], '', a.t+' คือ '+thai(a.t)+' และ '+a.o+' คือ '+thai(a.o)]; },
  ];
  const why = (a,b) => { const A = Math.floor(a/10), B = Math.floor(b/10); return a===b ? 'หลักสิบเท่ากัน หลักหน่วยก็เท่ากัน'
    : A!==B ? 'ดูหลักสิบก่อน '+Math.max(A,B)+' สิบ มากกว่า '+Math.min(A,B)+' สิบ' : 'หลักสิบเท่ากัน จึงดูหลักหน่วย '+Math.max(a%10,b%10)+' มากกว่า '+Math.min(a%10,b%10); };
  const near = () => { const a = two(), k = R(0,9); let b = k<4 ? a.s : k<8 ? a.t*10+R(0,9) : k<9 ? R(21,99) : a.n; if(b<21) b = a.t*10; return [a.n,b]; };
  const COMPARE = [
    () => { const [a,b] = near(), s = a>b?'&gt;':a<b?'&lt;':'='; return [a+' □ '+b+' ใส่เครื่องหมายใด', [s].concat(['&gt;','&lt;','='].filter(x => x!==s)), seq([a,'□',b]), why(a,b)+(a===b?'':' ปากกว้างหันไปหาจำนวนที่มากกว่า')]; },
    () => { const most = Math.random()<.5, a = two(), v = [a.n, a.s, a.t*10+(a.o===9?7:a.o+1)].sort((x,y)=>x-y); if(most) v.reverse(); return ['จำนวนใด'+(most?'มาก':'น้อย')+'ที่สุด', v, '', 'ดูหลักสิบก่อน ถ้าเท่ากันค่อยดูหลักหน่วย '+v[0]+(most?' มาก':' น้อย')+'ที่สุด']; },
    () => { const up = Math.random()<.6, a = two(), v = [a.n, a.s, a.t*10+(a.o===9?7:a.o+1)].sort((x,y)=>x-y); if(!up) v.reverse(); const j = (x,y,z) => [x,y,z].join(', ');
      return ['เรียง'+(up?'จากน้อยไปมาก':'จากมากไปน้อย')+' ข้อใดถูก', [j(v[0],v[1],v[2]), j(v[2],v[1],v[0]), j(v[1],v[0],v[2])], '', 'เริ่มที่ '+v[0]+' ซึ่ง'+(up?'น้อย':'มาก')+'ที่สุด แล้วจบที่ '+v[2]]; },
    () => { const x = two(), y = two(), z = two(), hi = Math.max(x.n,x.s), lo = Math.min(x.n,x.s); return ['ข้อใดถูกต้อง', [hi+' &gt; '+lo, Math.min(y.n,y.s)+' &gt; '+Math.max(y.n,y.s), z.n+' = '+z.s], '', hi+' มากกว่า '+lo+' เพราะ '+Math.floor(hi/10)+' สิบ มากกว่า '+Math.floor(lo/10)+' สิบ']; },
  ];
  /* แบบรูป 4 จำนวน เว้นหนึ่งช่อง d = เพิ่ม/ลดทีละเท่าไร */
  const pat = d => { const span = 3*d, a = d>0 ? R(21,100-span) : R(21-span,100), v = [0,1,2,3].map(i => a+i*d), k = R(1,3), c = v[k], s = v.slice(); s[k] = '□'; return { v, k, c, s }; };
  const dir = d => (d>0?'เพิ่มขึ้น':'ลดลง')+'ทีละ '+Math.abs(d);
  const miss = d => () => { const p = pat(d), prev = p.v[p.k-1], other = Math.abs(d)===10 ? [prev+Math.sign(d), p.c+(p.c<100?1:-1)] : [prev+Math.sign(d)*10, p.c+(p.c>50?-10:10)];
    return ['จำนวนใน □ คือจำนวนใด', [p.c].concat(other), seq(p.s), 'แบบรูปนี้'+dir(d)+' ต่อจาก '+prev+' คือ '+p.c]; };
  const PATTERN = [ miss(1), miss(10), miss(-1), miss(-10),
    () => { const d = pick([1,10,-1,-10]), p = pat(d); return ['แบบรูปนี้เพิ่มขึ้นหรือลดลงทีละเท่าไร', [dir(d), dir(-d), dir(Math.abs(d)===10?d/10:d*10)], seq(p.v), 'จาก '+p.v[0]+' ไป '+p.v[1]+' '+dir(d)]; },
    () => { const a = two(3), up = a.t<9 && Math.random()<.6, c = a.n+(up?10:-10); return ['จำนวนที่'+(up?'มากกว่า ':'น้อยกว่า ')+a.n+' อยู่ 10 คือจำนวนใด', [c, a.n+(up?1:-1), a.n+(up?-10:10)], '', (up?'เพิ่ม':'ลด')+' 1 ในหลักสิบ หลักหน่วยยังเป็น '+a.o+' เหมือนเดิม']; },
  ];
  const G = [COUNT, VALUE, READ, COMPARE, PATTERN];
  const PARTS = ['นับทีละสิบ','หลักและค่าของเลข','อ่านและเขียน','เปรียบเทียบ','แบบรูปของจำนวน'];
  const num = o => /^\d+$/.test(o);
  function valid(q){ return Array.isArray(q) && q.length===5 && typeof q[0]==='string' && !/undefined|NaN/.test(JSON.stringify(q)) && q[1].length===3 && new Set(q[1].map(String)).size===3 &&
    q[1].every(o => !num(o) || +o>0) && q[4]>=0 && q[4]<5; }
  function make(part, i){ for(let k=0;k<50;k++){ const r = G[part][i](), q = [r[0], r[1].map(String), r[2], r[3], part]; if(valid(q)) return q; } throw new Error('gen '+part+' '+i); }
  function build(counts, inOrder){
    const out = [];
    counts.forEach((n,part) => { const ix = G[part].map((_,i)=>i); while(ix.length>n) ix.splice(R(0,ix.length-1),1); ix.forEach(i => out.push(make(part,i))); });
    if(!inOrder) for(let i=out.length-1;i>0;i--){ const j = R(0,i); [out[i],out[j]] = [out[j],out[i]]; }
    return out;
  }
  root.CH10 = { PARTS, G, make, valid, word, thai, drill:() => build([2,3,2,3,2],true), pass:() => build([2,2,2,2,2],false) };
})(typeof window==='undefined' ? globalThis : window);
