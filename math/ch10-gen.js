/* ============================================================
   คณิต ป.1 เล่ม 2 บทที่ 10 จำนวนนับ 21 ถึง 100: ตัวสุ่มโจทย์ (ใหม่ทุกครั้ง ไม่มีคลังตายตัว)
   แบ่ง 11 เรื่องตามลำดับหนังสือเรียน เรื่องละ 8 ช่องข้อ G[เรื่อง][ช่อง]
   ข้อเลือกตอบ = [โจทย์, [ถูก, หลอก, หลอก], รูป, คำอธิบาย, เลขเรื่อง]
   ข้อเติมช่อง = [โจทย์, [คำตอบช่อง 0, 1, ...], รูปที่มี {0} {1} แทนช่อง, คำอธิบาย, เลขเรื่อง, [ป้ายทั้งหมดรวมตัวหลอก]]
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: สลับหลัก · อ่านค่าตามหน้าเลข · เขียน 60+8 เป็น 608 · เพิ่มผิดหลัก
   ============================================================ */
(function(root){
  const R = (a,b) => a+Math.floor(Math.random()*(b-a+1)), pick = a => a[R(0,a.length-1)];
  const mix = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = R(0,i); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  const D = ['','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];
  const word = n => { if(n===100) return 'หนึ่งร้อย'; const t = Math.floor(n/10), o = n%10;
    return (t?(t===1?'':t===2?'ยี่':D[t])+'สิบ':'')+(o===1&&t?'เอ็ด':D[o]); };
  const thai = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);
  const T = n => Math.floor(n/10), O = n => n%10, swap = n => O(n)*10+T(n);
  /* จำนวนสองหลักที่สลับหลักแล้วได้คนละจำนวน และหลักหน่วยไม่เป็นศูนย์ */
  const two = (min=2) => { let t,o; do{ t = R(min,9); o = R(1,9); }while(t===o); return t*10+o; };
  /* ตัวเลือก: ถูก + ตัวหลอกสองตัวแรกที่ไม่ซ้ำ */
  const opt = (ans, ...c) => { const out = [String(ans)]; c.flat().forEach(x => { x = String(x); if(out.length<3 && !out.includes(x) && !(/^\d+$/.test(x) && +x<1)) out.push(x); }); return out; };
  const near = n => mix([n+1, n-1, n+10, n-10]).filter(v => v>0 && v<=100);
  /* ป้าย = คำตอบทุกช่อง + ตัวหลอกที่ไม่ซ้ำคำตอบ n ตัว */
  const tiles = (ans, n, ...c) => { const a = ans.map(String), more = []; c.flat().forEach(x => { x = String(x); if(more.length<n && !a.includes(x) && !more.includes(x)) more.push(x); }); return mix(a.concat(more)); };

  /* ---------- รูป ---------- */
  function sticks(t,o){
    let h = '';
    for(let b=0;b<t;b++){ const r = b>4?1:0, X = 6+(b%5)*62, Y = 6+r*62; for(let i=0;i<10;i++) h += '<path d="M'+(X+i*5)+' '+Y+'v50"/>'; h += '<path class="t" d="M'+(X-3)+' '+(Y+25)+'h51"/>'; }
    const x = 6+Math.min(t,5)*62+14;
    for(let i=0;i<o;i++) h += '<path class="o" d="M'+(x+i*13)+' 6v50"/>';
    const W = x+o*13+4, H = t>5?124:62;
    return '<svg class="sticks" width="'+Math.round(W*1.35)+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="มัดไม้มัดละ 10 แท่ง และไม้เดี่ยว"><style>.sticks path{stroke:#D79A3A;stroke-width:3.4;stroke-linecap:round}.sticks .t{stroke:#C0455E;stroke-width:4.5}.sticks .o{stroke:#3E7DB5;stroke-width:5}</style>'+h+'</svg>';
  }
  const seq = a => '<div class="seq">'+a.map(v => v==='□'?'<span class="qm">□</span>':/^\{/.test(v)?v:'<span>'+v+'</span>').join('')+'</div>';
  const big = t => '<div class="nbig">'+t+'</div>';
  const table = (heads, cells) => '<table class="pv"><tr>'+heads.map(h => '<th>'+h+'</th>').join('')+'</tr><tr>'+cells.map(c => '<td>'+c+'</td>').join('')+'</tr></table>';
  const rows = list => '<div class="lines">'+list.map(x => '<div>'+x+'</div>').join('')+'</div>';
  /* ชิ้นส่วนของตารางร้อย cells = [[แถว,ช่อง],...] blanks = ลำดับช่องที่เว้น */
  function piece(cells, blanks){
    const r0 = Math.min(...cells.map(c=>c[0])), c0 = Math.min(...cells.map(c=>c[1])), val = c => c[0]*10+c[1]+1; let k = 0; const ans = [];
    const h = cells.map((c,i) => { const at = 'style="grid-area:'+(c[0]-r0+1)+'/'+(c[1]-c0+1)+'"'; if(!blanks.includes(i)) return '<span '+at+'>'+val(c)+'</span>'; ans.push(val(c)); return '<b '+at+'>{'+(k++)+'}</b>'; }).join('');
    return { html:'<div class="hund">'+h+'</div>', ans };
  }
  const chart = (hot) => '<div class="hchart" role="img" aria-label="ตารางจำนวน 1 ถึง 100 แถวละ 10 จำนวน">'+[...Array(100)].map((_,i) => '<i'+(hot.includes(i+1)?' class="h"':'')+'>'+(i+1)+'</i>').join('')+'</div>';

  const PACK = [['ไข่','แผง','ฟอง'],['ดินสอ','กล่อง','แท่ง'],['ส้ม','ถุง','ผล'],['หลอด','มัด','หลอด'],['ขนม','กล่อง','ชิ้น']];

  /* ---------- 10.1 นับทีละ 10 ---------- */
  const ten = t => t===10 ? 'หนึ่งร้อย' : word(t*10);
  const nb = t => mix([t-1,t+1,t-2,t+2]).filter(v => v>0 && v<=10);
  const TENS = [
    () => { const t = R(2,10); return ['มัดละ 10 แท่ง ในภาพมีกี่สิบ', opt(t+' สิบ', nb(t).map(v => v+' สิบ')), sticks(t,0), 'นับมัดได้ '+t+' มัด จึงเป็น '+t+' สิบ']; },
    () => { const t = R(3,10); return ['นับทีละ 10 ในภาพมีไม้ทั้งหมดกี่แท่ง', opt(t*10, t, t<10?t*10+10:90), sticks(t,0), t+' มัด คือ '+t+' สิบ เท่ากับ '+t*10]; },
    () => { const t = R(2,10); return [t+' สิบ อ่านว่าอย่างไร', opt(ten(t), nb(t).map(ten)), '', t+' สิบ คือ '+t*10+' อ่านว่า '+ten(t)]; },
    () => { const t = R(2,10); return [ten(t)+' เท่ากับกี่สิบ', opt(t+' สิบ', nb(t).map(v => v+' สิบ')), '', ten(t)+' คือ '+t*10+' เท่ากับ '+t+' สิบ']; },
    () => { const p = pick(PACK), t = R(3,10); return [p[0]+p[1]+'ละ 10 '+p[2]+' มี '+t+' '+p[1]+' รวมกี่'+p[2], opt(t*10, t+10, t<10?t*10+10:90), '', 'นับทีละ 10 จำนวน '+t+' ครั้ง ได้ '+t*10]; },
    () => { const t = R(2,10); return ['อยากได้ไม้ '+t*10+' แท่ง ต้องหยิบมัดละ 10 แท่ง กี่มัด', opt(t+' มัด', t*10+' มัด', nb(t).map(v => v+' มัด')), '', t*10+' คือ '+t+' สิบ จึงหยิบ '+t+' มัด']; },
    () => { const a = R(1,5), v = [0,1,2,3,4].map(i => (a+i)*10), b = mix([1,2,3,4]).slice(0,2).sort(), s = v.slice(), ans = b.map((i,k) => { s[i] = '{'+k+'}'; return v[i]; });
      return ['นับเพิ่มทีละ 10 เติมจำนวนในช่องว่าง', ans, seq(s), 'นับทีละ 10 ได้ '+v.join(' '), tiles(ans,2,ans[0]+1,ans[1]+5,ans[1]-1)]; },
    () => { const t = R(3,9); return ['ในภาพมีไม้มัดละ 10 แท่ง เติมให้ครบ', [t, t*10], sticks(t,0)+rows(['มี {0} มัด รวม {1} แท่ง']), t+' มัด คือ '+t+' สิบ เท่ากับ '+t*10, tiles([t,t*10],2,t+1,t*10+10,t-1)]; },
  ];

  /* ---------- 10.2 ถึง 10.4 อ่าน เขียน นับ ในช่วงที่กำหนด ---------- */
  function range(lo, hi){
    const any = () => R(lo,hi), mid = () => { let n; do n = any(); while(O(n)===0); return n; };
    const cand = n => (n<100 && O(n) && T(n)!==O(n) && swap(n)>9 ? [swap(n)] : []).concat(near(n));
    const parts = n => n===100 ? '10 มัด คือ 100' : O(n) ? T(n)+' มัด คือ '+T(n)*10+' กับอีก '+O(n)+' เป็น '+n : T(n)+' มัด คือ '+n;
    return [
      () => { const n = any(); return ['มัดละ 10 แท่ง ในภาพมีไม้ทั้งหมดกี่แท่ง', opt(n, cand(n)), sticks(T(n),O(n)), parts(n)]; },
      () => { const n = mid(); return [T(n)*10+' กับ '+O(n)+' คือจำนวนใด', opt(n, T(n)+'0'+O(n), cand(n)), '', 'นับต่อจาก '+T(n)*10+' อีก '+O(n)+' เป็น '+n]; },
      () => { const n = any(); return [word(n)+' เขียนเป็นตัวเลขอย่างไร', opt(n, Math.random()<.5 && n<100 ? T(n)+'0'+O(n) : [], cand(n)), '', word(n)+' คือ '+(n===100?'10 สิบ':O(n)?T(n)+' สิบ กับ '+O(n):T(n)+' สิบ')+' เขียน '+n]; },
      () => { const n = any(); return ['จำนวนนี้อ่านว่าอย่างไร', opt(word(n), cand(n).map(word)), big(n), n===100 ? '100 อ่านว่า หนึ่งร้อย' : O(n)===1 ? '1 ที่อยู่ในหลักหน่วย อ่านว่า เอ็ด จึงอ่านว่า '+word(n) : T(n)+' สิบ อ่านว่า '+word(T(n)*10)+(O(n)?' ตามด้วย '+D[O(n)]:'')]; },
      () => { const n = any(); return ['ตัวเลขไทยนี้คือจำนวนใด', opt(n, cand(n)), big(thai(n)), thai(n)+' คือ '+n]; },
      () => { const n = any(); return [n+' เขียนเป็นตัวเลขไทยอย่างไร', opt(thai(n), cand(n).map(thai)), '', n+' เขียนเป็นตัวเลขไทยว่า '+thai(n)]; },
      () => { const n = any(), m = near(n)[0], ans = [n, thai(n), word(n)]; return ['ดูภาพ แล้วเติมให้ครบทั้งสามแบบ', ans, sticks(T(n),O(n))+table(['ตัวเลขฮินดูอารบิก','ตัวเลขไทย','ตัวหนังสือ'],['{0}','{1}','{2}']), parts(n)+' อ่านว่า '+word(n), tiles(ans,3,m,thai(m),word(m))]; },
      () => { const a = R(lo,hi-4), v = [0,1,2,3,4].map(i => a+i), b = mix([1,2,3,4]).slice(0,2).sort(), s = v.slice(), ans = b.map((i,k) => { s[i] = '{'+k+'}'; return v[i]; });
        return ['นับเพิ่มทีละ 1 เติมจำนวนในช่องว่าง', ans, seq(s), 'นับต่อกันได้ '+v.join(' '), tiles(ans,2,mix([v[0]+10,v[0]-1,v[4]+1,v[0]+20].filter(x => x>0 && x<=100)))]; },
    ];
  }

  /* ---------- 10.5 หลักและค่าของเลขโดด ---------- */
  const PLACE = [
    () => { const n = two(); return ['เลข '+T(n)+' ใน '+n+' มีค่าเท่าไร', opt(T(n)*10, T(n), n), '', T(n)+' อยู่ในหลักสิบ คือ '+T(n)+' สิบ มีค่า '+T(n)*10]; },
    () => { const n = two(); return ['เลข '+O(n)+' ใน '+n+' มีค่าเท่าไร', opt(O(n), O(n)*10, n), '', O(n)+' อยู่ในหลักหน่วย มีค่า '+O(n)]; },
    () => { const n = R(21,99), ans = [T(n),O(n)]; return [n+' เติมเลขโดดให้ตรงหลัก', ans, table(['หลักสิบ','หลักหน่วย'],['{0}','{1}']), n+' มี '+T(n)+' ในหลักสิบ และ '+O(n)+' ในหลักหน่วย', tiles(ans,2,mix([1,2,3,4,5,6,7,8,9]))]; },
    () => { const n = two(), ans = [T(n)*10,O(n)]; return ['ดูจำนวน '+n+' แล้วเติมค่าของเลขโดด', ans, rows([T(n)+' ในหลักสิบ มีค่า {0}', O(n)+' ในหลักหน่วย มีค่า {1}']), 'หลักสิบนับเป็นสิบ '+T(n)+' สิบ คือ '+T(n)*10+' ส่วนหลักหน่วยมีค่า '+O(n), tiles(ans,2,T(n),O(n)*10)]; },
    () => { const n = two(); return ['จำนวนใดมี '+O(n)+' ในหลักหน่วย และ '+T(n)+' ในหลักสิบ', opt(n, swap(n), T(n)*10), '', 'หลักสิบอยู่ซ้าย หลักหน่วยอยู่ขวา จึงเป็น '+n]; },
    () => { const n = R(2,9)*10; return ['เลข 0 ใน '+n+' อยู่ในหลักใด และมีค่าเท่าไร', opt('หลักหน่วย มีค่า 0','หลักสิบ มีค่า 0','หลักหน่วย มีค่า 10'), '', n+' คือ '+T(n)+' สิบ กับ 0 หน่วย']; },
    () => ['100 เติมเลขโดดให้ตรงหลัก', [1,0,0], table(['หลักร้อย','หลักสิบ','หลักหน่วย'],['{0}','{1}','{2}']), '10 สิบ รวมเป็น 1 ร้อย จึงมี 1 ในหลักร้อย อีกสองหลักเป็น 0', tiles([1,0,0],1,10)],
    () => { if(Math.random()<.4) return ['เลข 1 ใน 100 มีค่าเท่าไร', opt(100,10,1), '', '1 อยู่ในหลักร้อย มีค่า 100']; const n = two(); return [n+' คือกี่สิบ กับกี่หน่วย', opt(T(n)+' สิบ กับ '+O(n)+' หน่วย', O(n)+' สิบ กับ '+T(n)+' หน่วย', T(n)*10+' สิบ กับ '+O(n)+' หน่วย'), '', T(n)+' อยู่ในหลักสิบ '+O(n)+' อยู่ในหลักหน่วย']; },
  ];

  /* ---------- 10.6 รูปกระจาย ---------- */
  const EXPAND = [
    () => { const n = two(); return [n+' เขียนในรูปกระจายได้อย่างไร', opt(T(n)*10+' + '+O(n), T(n)+' + '+O(n), O(n)*10+' + '+T(n)), '', T(n)+' ในหลักสิบมีค่า '+T(n)*10+' และ '+O(n)+' ในหลักหน่วยมีค่า '+O(n)]; },
    () => { const n = two(); return [T(n)*10+' + '+O(n)+' คือจำนวนใด', opt(n, T(n)+'0'+O(n), swap(n)), '', T(n)*10+' กับอีก '+O(n)+' เป็น '+n+' มีแค่สองหลัก']; },
    () => { const n = two(), ans = [T(n)*10,O(n)]; return ['เขียน '+n+' ในรูปกระจาย', ans, rows([n+' = {0} + {1}']), T(n)+' ในหลักสิบมีค่า '+T(n)*10+' และ '+O(n)+' ในหลักหน่วยมีค่า '+O(n), tiles(ans,2,T(n),O(n)*10)]; },
    () => { const n = two(), ans = [n,T(n)*10,O(n)]; return ['จำนวนสองหลัก มี '+O(n)+' ในหลักหน่วย และ '+T(n)+' ในหลักสิบ', ans, rows(['จำนวนนี้คือ {0}','รูปกระจายคือ {1} + {2}']), 'หลักสิบอยู่ซ้าย จึงเป็น '+n+' เท่ากับ '+T(n)*10+' + '+O(n), tiles(ans,2,swap(n),O(n)*10)]; },
    () => { const n = two(); return ['□ + '+O(n)+' = '+n+' จำนวนใน □ คือจำนวนใด', opt(T(n)*10, T(n), n), '', n+' คือ '+T(n)*10+' + '+O(n)]; },
    () => { const n = R(2,9)*10; return [n+' เขียนในรูปกระจายได้อย่างไร', opt(n+' + 0', T(n)+' + 0', n+' + '+T(n)), '', 'หลักหน่วยเป็น 0 มีค่า 0 จึงเขียน '+n+' + 0']; },
    () => ['เขียน 100 ในรูปกระจาย', [100,0,0], rows(['100 = {0} + {1} + {2}']), '1 ในหลักร้อยมีค่า 100 หลักสิบและหลักหน่วยเป็น 0', tiles([100,0,0],2,10,1)],
    () => { const a = two(), b = two(); return ['ข้อใดถูกต้อง', opt(a+' = '+T(a)*10+' + '+O(a), b+' = '+T(b)+' + '+O(b), b+' = '+O(b)*10+' + '+T(b)), '', T(a)+' สิบ คือ '+T(a)*10+' รวมกับ '+O(a)+' เป็น '+a]; },
  ];

  /* ---------- 10.7 เปรียบเทียบ ---------- */
  const why = (a,b) => { if(a===b) return 'หลักสิบเท่ากัน หลักหน่วยก็เท่ากัน'; const h = Math.max(a,b), l = Math.min(a,b); if(h===100) return '100 มีสามหลัก จึงมากกว่า '+l+' ที่มีสองหลัก';
    return T(h)!==T(l) ? 'ดูหลักสิบก่อน '+T(h)+' สิบ มากกว่า '+T(l)+' สิบ' : 'หลักสิบเท่ากัน จึงดูหลักหน่วย '+O(h)+' มากกว่า '+O(l); };
  const sg = (a,b) => a>b?'&gt;':a<b?'&lt;':'=', SG = ['&gt;','&lt;','='];
  const sign = (a,b) => [a+' □ '+b+' ใส่เครื่องหมายใด', opt(sg(a,b), SG), seq([a,'□',b]), why(a,b)+(a===b?'':' ปากกว้างหันไปหาจำนวนที่มากกว่า')];
  const flip = (a,b) => Math.random()<.5 ? [a,b] : [b,a];
  const same = () => { const t = R(2,9), o = mix([0,1,2,3,4,5,6,7,8,9]); return [t*10+o[0], t*10+o[1]]; };
  const COMPARE = [
    () => { const n = two(); return sign(...flip(n, swap(n)<21 ? n-20 : swap(n))); },
    () => sign(...same()),
    () => sign(...flip(100, R(10,99))),
    () => { const n = R(21,99); return Math.random()<.5 ? sign(n,n) : sign(n, R(21,100)); },
    () => { const n = R(31,89), a = R(n+1,99), b = R(21,n-1), up = Math.random()<.5, c = up ? R(21,n-1) : R(n+1,99); return ['จำนวนใด'+(up?'มากกว่า ':'น้อยกว่า ')+n, up ? opt(a,b,c) : opt(b,a,c), '', why(n, up?a:b)]; },
    () => { const x = two(), y = two(), z = two(), hi = Math.max(x,swap(x)), lo = Math.min(x,swap(x)); return ['ข้อใดถูกต้อง', opt(hi+' &gt; '+lo, Math.min(y,swap(y))+' &gt; '+Math.max(y,swap(y)), z+' = '+swap(z)), '', why(hi,lo)]; },
    () => { const p = [flip(two(),two()), same(), mix([1,2])[0]===1 ? [R(21,99),R(21,99)] : (n => [n,n])(R(21,99))], ans = p.map(x => sg(x[0],x[1])); return ['เติมเครื่องหมายให้ถูกทุกคู่', ans, rows(p.map((x,i) => x[0]+' {'+i+'} '+x[1])), 'ดูหลักสิบก่อน ถ้าเท่ากันค่อยดูหลักหน่วย ปากกว้างหันไปหาจำนวนที่มากกว่า', tiles(ans,2,SG)]; },
    () => { let a,b; do{ a = two(); b = two(); }while(T(a)===T(b)); return ['จะเปรียบเทียบ '+a+' กับ '+b+' ควรดูหลักใดก่อน', opt('หลักสิบ','หลักหน่วย','หลักใดก่อนก็ได้'), '', why(a,b)+' ไม่ต้องดูหลักหน่วยแล้ว']; },
  ];

  /* ---------- 10.8 เรียงลำดับ ---------- */
  const pool = k => { const n = two(), s = new Set([n]); s.add(T(n)*10+(O(n)===9?7:O(n)+1)); if(k>3 && swap(n)>20) s.add(swap(n)); while(s.size<k) s.add(R(21,100)); return mix([...s].slice(0,k)); };
  const order = (k,up) => { const v = pool(k), a = v.slice().sort((x,y) => up?x-y:y-x);
    return ['เรียง '+v.join(' ')+' '+(up?'จากน้อยไปมาก':'จากมากไปน้อย'), a, seq(a.map((_,i) => '{'+i+'}')), 'ดูหลักสิบก่อน เริ่มที่ '+a[0]+' ซึ่ง'+(up?'น้อย':'มาก')+'ที่สุด ได้ '+a.join(' '), v.map(String)]; };
  const ORDER = [
    () => { const v = pool(3).sort((a,b)=>b-a); return ['จำนวนใดมากที่สุด', opt(...v), '', 'ดูหลักสิบก่อน ถ้าเท่ากันค่อยดูหลักหน่วย '+v[0]+' มากที่สุด']; },
    () => { const v = pool(3).sort((a,b)=>a-b); return ['จำนวนใดน้อยที่สุด', opt(...v), '', 'ดูหลักสิบก่อน ถ้าเท่ากันค่อยดูหลักหน่วย '+v[0]+' น้อยที่สุด']; },
    () => order(3,true), () => order(3,false), () => order(4,true), () => order(4,false),
    () => { const up = Math.random()<.5, v = pool(4).sort((a,b) => up?a-b:b-a), j = a => a.join(' '); return ['เรียง'+(up?'จากน้อยไปมาก':'จากมากไปน้อย')+' ข้อใดถูก', opt(j(v), j(v.slice().reverse()), j([v[0],v[2],v[1],v[3]])), '', 'เริ่มที่ '+v[0]+' ซึ่ง'+(up?'น้อย':'มาก')+'ที่สุด แล้วจบที่ '+v[3]]; },
    () => order(5,Math.random()<.5),
  ];

  /* ---------- 10.9 และ 10.10 แบบรูปทีละ 1 และทีละ 10 ---------- */
  function pattern(k){
    const dir = d => (d>0?'เพิ่มขึ้น':'ลดลง')+'ทีละ '+Math.abs(d);
    const run = (d,len) => { const s = (len-1)*k, a = d>0 ? R(k===10?1:21,100-s) : R(s+(k===10?1:21),100); return [...Array(len)].map((_,i) => a+i*d); };
    const other = (v,d) => mix([v+d/Math.abs(d)*(k===10?1:10), v-d, v+(k===10?1:10)*-Math.sign(d)]).filter(x => x>0 && x<=100);
    const fill = (d,n) => () => { const v = run(d,5), b = mix([1,2,3,4]).slice(0,n).sort(), s = v.slice(), ans = b.map((i,j) => { s[i] = '{'+j+'}'; return v[i]; });
      return ['เติมจำนวนที่หายไปในแบบรูป', ans, seq(s), 'แบบรูปนี้'+dir(d)+' ได้ '+v.join(' '), tiles(ans,2,ans.flatMap(x => other(x,d)).filter(x => !v.includes(x)))]; };
    const next = up => () => { const n = k===10 ? R(up?21:31, up?90:100) : pick(up ? [29,39,49,59,69,79,89,99,R(21,98)] : [30,40,50,60,70,80,90,100,R(22,99)]), c = n+(up?k:-k);
      return ['จำนวนที่'+(up?'มากกว่า ':'น้อยกว่า ')+n+' อยู่ '+k+' คือจำนวนใด', opt(c, other(n,up?k:-k).filter(x => x!==c)), '', (up?'เพิ่ม ':'ลด ')+k+' จาก '+n+' เป็น '+c+(k===10?' หลักหน่วยไม่เปลี่ยน':'')]; };
    return [ fill(k,1), fill(-k,1), fill(k,2), fill(-k,2),
      () => { const d = Math.random()<.5?k:-k, v = run(d,4); return ['แบบรูปนี้เพิ่มขึ้นหรือลดลงทีละเท่าไร', opt(dir(d), dir(-d), dir(Math.sign(d)*(k===10?1:10))), seq(v), 'จาก '+v[0]+' ไป '+v[1]+' '+dir(d)]; },
      () => { const d = Math.random()<.5?k:-k, v = run(d,5), i = R(3,4), s = v.slice(), ans = [v[i], d>0?'เพิ่มขึ้น':'ลดลง']; s[i] = '{0}';
        return ['เติมจำนวน และบอกว่าเพิ่มขึ้นหรือลดลง', ans, seq(s)+rows(['แบบรูปของจำนวนที่ {1} ทีละ '+k]), 'จาก '+v[0]+' ไป '+v[1]+' '+dir(d), tiles(ans,2,d>0?'ลดลง':'เพิ่มขึ้น',other(v[i],d).filter(x => !v.includes(x)))]; },
      next(true), next(false) ];
  }

  /* ---------- 10.11 แบบรูปบนตารางร้อย ---------- */
  const strip = (cells,b,txt) => { const p = piece(cells,b), lim = v => v>0 && v<=100 && !cells.some(c => c[0]*10+c[1]+1===v);
    return ['นี่คือส่วนหนึ่งของตารางร้อย เติมจำนวนในช่องว่าง', p.ans, p.html, txt, tiles(p.ans,2,mix(p.ans.flatMap(v => [v+1,v-1,v+10,v-10]).filter(lim)))]; };
  const five = [0,1,2,3,4], HOR = 'ไปทางขวาเพิ่มทีละ 1', VER = 'ลงล่างเพิ่มทีละ 10';
  const step = (d,name) => () => { let n; do n = R(12,89); while(O(n)<2); return ['จาก '+n+' ในตารางร้อย '+name+' คือจำนวนใด', opt(n+d, d%10===0 ? [n+d/10, n-d] : [n+d*10, n-d]), '', (Math.abs(d)===10?'ขึ้นลงหนึ่งแถว เปลี่ยนทีละ 10':'ซ้ายขวาหนึ่งช่อง เปลี่ยนทีละ 1')+' จึงเป็น '+(n+d)]; };
  const CHART = [
    () => { const r = R(2,9), c = R(0,5); return strip(five.map(i => [r,c+i]), mix(five).slice(0,2).sort(), 'แถวเดียวกัน '+HOR); },
    () => { const r = R(0,5), c = R(0,9); return strip(five.map(i => [r+i,c]), mix(five).slice(0,2).sort(), 'แนวตั้งเดียวกัน '+VER); },
    step(10,'ลงล่างหนึ่งแถว'), step(-1,'ไปทางซ้ายหนึ่งช่อง'), step(-10,'ขึ้นบนหนึ่งแถว'),
    () => { const down = Math.random()<.5, r = R(1,4), c = R(2,4), v = down ? five.map(i => (r+i)*10+c+1) : five.map(i => r*10+c+i+1), rev = Math.random()<.5, d = (down?10:1)*(rev?-1:1), nm = x => (x>0?'เพิ่มขึ้น':'ลดลง')+'ทีละ '+Math.abs(x);
      return ['ดูช่องสี จาก'+(down?(rev?'ล่างขึ้นบน':'บนลงล่าง'):(rev?'ขวาไปซ้าย':'ซ้ายไปขวา'))+' เป็นแบบรูปอย่างไร', opt(nm(d), nm(-d), nm(down?d/10:d*10)), chart(v), 'อ่านได้ '+(rev?v.slice().reverse():v).join(' ')+' จึง'+nm(d)]; },
    () => { const r = R(1,7), c = R(1,8); return strip([[r-1,c],[r,c-1],[r,c],[r,c+1],[r+1,c]], mix([0,1,3,4]).slice(0,3).sort(), HOR+' และ'+VER); },
    () => { const r = R(0,6), c = R(0,6), L = [[r,c],[r+1,c],[r+2,c],[r+2,c+1],[r+2,c+2],[r+2,c+3]]; return strip(L, mix([1,2,3,4,5]).slice(0,3).sort(), HOR+' และ'+VER); },
  ];

  const G = [TENS, range(21,30), range(31,50), range(51,100), PLACE, EXPAND, COMPARE, ORDER, pattern(1), pattern(10), CHART];
  const PARTS = ['นับทีละ 10','จำนวนนับ 21 ถึง 30','จำนวนนับ 31 ถึง 50','จำนวนนับ 51 ถึง 100','หลักและค่าของเลขโดด','รูปกระจาย','เปรียบเทียบจำนวน','เรียงลำดับจำนวน','แบบรูปทีละ 1','แบบรูปทีละ 10','แบบรูปบนตารางร้อย'];
  function valid(q){
    if(!Array.isArray(q) || typeof q[0]!=='string' || !Array.isArray(q[1]) || /undefined|NaN/.test(JSON.stringify(q)) || !(q[4]>=0 && q[4]<G.length)) return false;
    if(q.length===5) return q[1].length===3 && new Set(q[1]).size===3;
    const bag = q[5].slice(); return q.length===6 && (q[2].match(/\{\d\}/g)||[]).length===q[1].length && q[1].every(a => { const i = bag.indexOf(a); if(i<0) return false; bag.splice(i,1); return true; });
  }
  function make(part, i){ for(let k=0;k<80;k++){ const r = G[part][i](), q = [r[0], r[1].map(String), r[2], r[3], part]; if(r[4]) q.push(r[4]); if(valid(q)) return q; } throw new Error('gen '+part+' '+i); }
  const some = (part,n) => mix(G[part].map((_,i) => i)).slice(0,n).sort((a,b) => a-b).map(i => make(part,i));
  const all = G.map((_,i) => i);
  root.CH10 = { PARTS, G, make, valid, word, thai,
    drill:i => some(i,8), mixed:() => all.flatMap(i => some(i,2)), pass:() => mix(all.concat([4,5,7,10])).map(i => some(i,1)[0]) };
})(typeof window==='undefined' ? globalThis : window);
