/* คณิต ป.1 เล่ม 2 บทที่ 8 การบอกตำแหน่งและอันดับที่: ตัวสุ่มโจทย์ 4 เรื่องตามหนังสือเรียน เรื่องละ 8 แบบ
   ตัวหลอกมาจากจุดที่เด็กพลาดจริง: สลับซ้ายขวา · นับจากผิดฝั่ง · นับชั้นจากบนลงล่าง · ใช้เวลามากสุดแล้วคิดว่าชนะ */
(function(root){
  if(typeof module!=='undefined' && !root.KIT) require('./kit.js');
  const { R, pick, mix, some, until, opt, words, table } = root.KIT;
  const ANI = [['🐶','หมา'],['🐱','แมว'],['🐰','กระต่าย'],['🐻','หมี'],['🐸','กบ'],['🐷','หมู'],['🐵','ลิง'],['🐥','ลูกเจี๊ยบ'],['🐼','แพนด้า']];
  const OBJ = [['⚽','ลูกบอล'],['🎈','ลูกโป่ง'],['📕','หนังสือ'],['🍎','แอปเปิล'],['🧸','ตุ๊กตาหมี'],['🚗','รถ'],['🎁','กล่องของขวัญ'],['⏰','นาฬิกา'],['🌻','ดอกไม้'],['🔑','กุญแจ']];
  const KID = ['ฟ้า','ต้น','มะลิ','ภู','ใบตอง','ดิน','ฝน','ปอ'];
  const nm = x => x[0]+' '+x[1], em = x => '<i class="em1">'+x[0]+'</i>';
  const line = (a, o={}) => '<div class="line1">'+(o.head==='l'?'<span class="hd">หัวแถว</span>':'')+a.map((x,i) => '<span>'+(/^\{/.test(x)?x:x[0])+(o.num?'<small>'+(i+1)+'</small>':'')+'</span>').join('')+(o.head==='r'?'<span class="hd">หัวแถว</span>':'')+'</div>';
  const LV = ['ชั้นบน','ชั้นกลาง','ชั้นล่าง'], SD = ['ข้างซ้าย','ตรงกลาง','ข้างขวา'];
  /* ชั้นวางของ g[แถวจากบน][ซ้ายไปขวา] · num = เลขชั้นนับจากล่าง */
  const shelf = (g, num) => '<table class="shelf">'+g.map((r,i) => '<tr>'+(num?'<th>ชั้นที่ '+(g.length-i)+'</th>':'')+r.map(x => '<td>'+(x?(/^\{/.test(x)?x:x[0]):'')+'</td>').join('')+'</tr>').join('')+'</table>';
  const grid = a => [a.slice(0,3), a.slice(3,6), a.slice(6,9)];
  /* ช่องเดียวในชั้น 3×3 สำหรับเป็นตัวเลือก */
  const spot = (r,c) => '<svg class="mini" width="96" viewBox="0 0 96 96" role="img" aria-label="ชั้นวางของที่มีลูกบอลหนึ่งช่อง"><rect x="3" y="3" width="90" height="90" rx="8" fill="#FFFBF4" stroke="#D9A874" stroke-width="5"/><path d="M3 33H93M3 63H93" stroke="#D9A874" stroke-width="5"/><circle cx="'+(20+c*28)+'" cy="'+(18+r*30)+'" r="9" fill="#F07AA6"/></svg>';
  /* สนามแข่ง: d = ระยะที่วิ่งได้ 0..1 */
  const track = (a, d) => '<svg class="track" viewBox="0 0 460 '+(a.length*52+8)+'" role="img" aria-label="สนามแข่ง เส้นชัยอยู่ทางขวา"><rect x="0" y="0" width="460" height="'+(a.length*52+8)+'" rx="16" fill="#EEF6FF"/>'+
    a.map((x,i) => '<path d="M10 '+(i*52+54)+'H440" stroke="#C6DAF0" stroke-width="3"/><text x="'+(20+d[i]*330)+'" y="'+(i*52+44)+'" font-size="34">'+x[0]+'</text>').join('')+'<path d="M424 6V'+(a.length*52+2)+'" stroke="#E0563F" stroke-width="7" stroke-dasharray="10 6"/><text x="452" y="'+(a.length*26+4)+'" font-size="15" font-weight="700" fill="#B0482F" text-anchor="middle" transform="rotate(90 452 '+(a.length*26)+')">เส้นชัย</text></svg>';
  const dists = n => { const base = mix([.12,.3,.5,.68,.88]).slice(0,n); return base; };
  const order = (a, d) => a.map((x,i) => [d[i],x]).sort((p,q) => q[0]-p[0]).map(x => x[1]);
  const distinct = (n, lo, hi) => some([...Array(hi-lo+1)].map((_,i) => lo+i), n);
  const best = (names, v, less) => names.map((x,i) => [v[i],x]).sort((p,q) => less?p[0]-q[0]:q[0]-p[0]).map(x => x[1]);

  /* ---------- 8.1 ตำแหน่ง ---------- */
  const A = [
    () => { const a = some(ANI,3), l = Math.random()<.5, t = l?a[0]:a[2], w = l?a[2]:a[0]; return ['อะไรอยู่ข้าง'+(l?'ซ้าย':'ขวา')+'ของ'+a[1][1], [nm(t),nm(w),nm(a[1])], line(a), t[1]+'อยู่ข้าง'+(l?'ซ้าย':'ขวา')+'ของ'+a[1][1]]; },
    () => { const a = some(ANI,5), i = R(0,2); return ['อะไรอยู่ระหว่าง'+a[i][1]+'กับ'+a[i+2][1], [nm(a[i+1]), ...some(a.filter((_,k) => k!==i+1 && k!==i && k!==i+2),2).map(nm)], line(a), a[i+1][1]+'มี'+a[i][1]+'อยู่ข้างหนึ่ง และมี'+a[i+2][1]+'อยู่อีกข้าง']; },
    () => { const a = some(OBJ,9), g = grid(a), r = R(0,2), c = pick([0,2]); return [LV[r]+' '+SD[c]+' มีอะไร', [nm(g[r][c]), nm(g[r][2-c]), nm(g[(r+1)%3][c])], shelf(g), 'หาชั้นก่อน แล้วดูข้าง '+LV[r]+' '+SD[c]+' คือ'+g[r][c][1]]; },
    () => { const a = some(OBJ,9), g = grid(a), r = R(0,2), c = R(0,2), n = (r,c) => LV[r]+' '+SD[c]; return [nm(g[r][c])+' อยู่ที่ใด', [n(r,c), n(r===1?0:2-r,c), n(r,c===1?2:2-c)], shelf(g), g[r][c][1]+'อยู่'+n(r,c)]; },
    () => { const a = some(ANI,7), k = R(3,5), i = R(0,7-k), s = a.slice(i,i+k); return ['ตั้งแต่'+s[0][1]+'ถึง'+s[k-1][1]+' มีสัตว์กี่ตัว', opt(k, k-2, k-1), line(a), 'ตั้งแต่ ถึง ต้องนับตัวแรกและตัวสุดท้ายด้วย ได้ '+k+' ตัว']; },
    () => { const a = some(ANI,5), h = pick(['l','r']), i = R(1,3), f = Math.random()<.5, q = (h==='l')===f ? -1 : 1; return ['ใครอยู่ข้าง'+(f?'หน้า':'หลัง')+'ของ'+a[i][1]+'ติดกันพอดี', [nm(a[i+q]), nm(a[i-q]), nm(a[i])], line(a,{ head:h }), 'ข้างหน้าคือฝั่งหัวแถว '+(f?'':'ข้างหลังคืออีกฝั่ง ')+'จึงเป็น'+a[i+q][1]]; },
    () => { const a = some(ANI,3); return words('แตะคำมาเติมให้ถูก', line(a)+'<div class="lines"><div>'+a[0][1]+' อยู่ข้าง {0} ของ'+a[1][1]+'</div><div>'+a[2][1]+' อยู่ข้าง {1} ของ'+a[1][1]+'</div><div>'+a[1][1]+' อยู่ {2} '+a[0][1]+'กับ'+a[2][1]+'</div></div>', ['ซ้าย','ขวา','ระหว่าง'], a[0][1]+'อยู่ข้างซ้าย '+a[2][1]+'อยู่ข้างขวา '+a[1][1]+'อยู่ระหว่าง', 'บน'); },
    () => { const a = some(OBJ,4), i = R(1,2), up = Math.random()<.5; return ['ชั้น'+(up?'บน':'ล่าง')+'ที่ติดกับ'+a[i][1]+' มีอะไร', [nm(a[up?i-1:i+1]), nm(a[up?i+1:i-1]), nm(a[up?3:0]===a[up?i+1:i-1]?a[i]:a[up?3:0])], shelf(a.map(x => [x])), 'ขยับ'+(up?'ขึ้นบน':'ลงล่าง')+'หนึ่งชั้นจาก'+a[i][1]+' คือ'+a[up?i-1:i+1][1]]; },
  ];

  /* ---------- 8.2 อันดับที่ ---------- */
  const B = [
    () => { const a = some(ANI,6), h = pick(['l','r']), i = R(2,5), at = k => h==='l'?a[k-1]:a[6-k]; return ['ตัวที่ '+i+' นับจากหัวแถว คือตัวใด', [nm(at(i)), nm(at(7-i)), nm(at(i===3||i===4?i+(i===3?-1:1):i-1))], line(a,{ head:h }), 'เริ่มนับ 1 ที่หัวแถว นับถึง '+i+' คือ'+at(i)[1]]; },
    () => { const a = some(ANI,6), h = pick(['l','r']), i = R(1,6), at = h==='l'?a[i-1]:a[6-i]; return [at[1]+'อยู่ลำดับที่เท่าไร นับจากหัวแถว', opt(i, 7-i, i+1, i-1), line(a,{ head:h }), 'นับ 1 ที่หัวแถว '+at[1]+'อยู่ลำดับที่ '+i]; },
    () => { const a = some(OBJ,5), i = until(() => R(1,5), x => x!==3); return ['บ้านหลังนี้ ชั้นที่ 1 อยู่ล่างสุด '+nm(a[5-i])+' อยู่ชั้นที่เท่าไร', opt(i, 6-i, i===1?2:i-1), shelf(a.map(x => [x])), 'นับชั้นจากล่างขึ้นบน ได้ชั้นที่ '+i]; },
    () => { const n = some(KID,4), v = distinct(4,3,20), b = best(n,v), k = R(1,3); return ['ใครได้คะแนนมากที่สุดได้ที่ 1 ใครได้ที่ '+k, [b[k-1], b[4-k], b[k===1?1:0]], table(['ชื่อ','คะแนน'], n.map((x,i) => [x,v[i]])), 'เรียงจากมากไปน้อย '+b.join(' ')+' คนที่ '+k+' คือ '+b[k-1]]; },
    () => { const n = some(KID,4), v = distinct(4,3,20), b = best(n,v); return words('คะแนนมากที่สุดได้ที่ 1 เติมอันดับที่ของทุกคน', table(['ชื่อ','คะแนน','อันดับที่'], n.map((x,i) => [x,v[i],'{'+i+'}'])), n.map(x => String(b.indexOf(x)+1)), 'เรียงคะแนนจากมากไปน้อย '+v.slice().sort((p,q) => q-p).join(' ')); },
    () => { const a = some(ANI,7), i = until(() => R(1,7), x => x!==4), left = Math.random()<.5; return [a[i-1][1]+'เป็นตัวที่เท่าไร นับจากข้าง'+(left?'ซ้าย':'ขวา'), opt(left?i:8-i, left?8-i:i, left?i+1:7-i, 4), line(a), 'เริ่มนับ 1 ที่ข้าง'+(left?'ซ้าย':'ขวา')+' ได้ตัวที่ '+(left?i:8-i)]; },
    () => { const a = some(ANI,4), k = R(1,3), b = a.slice(k).concat(a.slice(0,k)); return ['ตัวหน้าสุดโยนบอลแล้วไปต่อท้ายแถว โยนไปแล้ว '+k+' ตัว ตอนนี้ตัวใดอยู่หน้าสุด', [nm(b[0]), nm(a[k-1]), nm(b[1]===a[k-1]?b[2]:b[1])], line(a,{ head:'l' }), 'โยนแล้ว '+k+' ตัว แถวใหม่คือ '+b.map(x => x[1]).join(' ')]; },
    () => { const k = R(3,9), n = pick(KID); return [n+'วิ่งได้ที่ '+k+' มีคนเข้าเส้นชัยก่อน'+n+'กี่คน', opt(k-1, k, k+1), '', 'คนที่ได้ที่ 1 ถึงที่ '+(k-1)+' เข้าก่อน จึงมี '+(k-1)+' คน']; },
  ];

  /* ---------- 8.3 แสดงตามตำแหน่งและอันดับ ---------- */
  const C = [
    () => { const a = some(OBJ,3), cells = some([0,1,2,3,4,5,6,7,8],3).sort((p,q) => p-q), g = grid([...Array(9)].map((_,i) => cells.includes(i)?'{'+cells.indexOf(i)+'}':'')); const w = a.map((x,i) => nm(x)+' ชั้นที่ '+(3-Math.floor(cells[i]/3))+' '+SD[cells[i]%3]); return words('วางของให้ถูกช่อง<br>'+mix(w).join('<br>'), shelf(g,true), a.map(x => x[0]), 'ชั้นที่ 1 อยู่ล่างสุด แล้วค่อยดูซ้าย กลาง ขวา'); },
    () => { const a = some(ANI,4), w = a.map((x,i) => nm(x)+' ตัวที่ '+(i+1)); return words('จัดแถวตามนี้ '+mix(w).join(' · '), line(['{0}','{1}','{2}','{3}'],{ head:'l' }), a.map(x => x[0]), 'เริ่มนับจากหัวแถว '+a.map(x => x[1]).join(' ')); },
    () => { const a = some(ANI,4), d = dists(4), o = order(a,d), k = R(1,2); return ['ทุกตัววิ่งไปทางขวา ตอนนี้ตัวใดอยู่อันดับที่ '+k, [nm(o[k-1]), nm(o[4-k]), nm(o[k===1?1:0])], track(a,d), 'ยิ่งใกล้เส้นชัย อันดับยิ่งดี เรียงได้ '+o.map(x => x[1]).join(' ')]; },
    () => { const a = some(ANI,3), d = dists(3), o = order(a,d); return words('ถ้าเข้าเส้นชัยตามลำดับนี้ ใครยืนแท่นไหน', track(a,d)+'<div class="podium"><div style="height:112px"><i>{1}</i>2</div><div style="height:142px"><i>{0}</i>1</div><div style="height:92px"><i>{2}</i>3</div></div>', o.map(x => x[0]), 'ใกล้เส้นชัยที่สุดได้ที่ 1 คือ'+o[0][1]); },
    () => { const [x,y,z] = some(ANI,3), s = a => '<i class="em1">'+a.map(v => v[0]).join('')+'</i>'; return ['ภาพใดที่'+y[1]+'อยู่ระหว่าง'+x[1]+'กับ'+z[1], [s([x,y,z]), s([y,x,z]), s([x,z,y])], '', y[1]+'ต้องอยู่ตรงกลาง มี'+x[1]+'กับ'+z[1]+'อยู่สองข้าง']; },
    () => { const a = some(ANI,4), d = dists(4), o = order(a,d); return words('ทุกตัววิ่งไปทางขวา เติมอันดับที่ของแต่ละตัว', track(a,d)+'<div class="line1" style="margin-top:10px">'+a.map((x,i) => '<span>'+x[0]+'{'+i+'}</span>').join('')+'</div>', a.map(x => String(o.indexOf(x)+1)), 'เรียงจากใกล้เส้นชัย '+o.map(x => x[1]).join(' ')); },
    () => { const [x,y,z] = some(KID,3), k = R(1,3), o = [x,y,z]; return [x+'ถึงก่อน'+y+' และ'+z+'ถึงเป็นคนสุดท้าย ใครได้ที่ '+k, [o[k-1], ...o.filter((_,i) => i!==k-1)], '', 'ลำดับที่ถึงคือ '+o.join(' ')]; },
    () => { const r = pick([0,2]), c = pick([0,2]); return ['วางลูกบอลที่ชั้นที่ '+(3-r)+' '+SD[c]+' นับชั้นจากล่าง ภาพใดถูก', [spot(r,c), spot(2-r,c), spot(r,2-c)], '', 'ชั้นที่ 1 อยู่ล่างสุด ชั้นที่ 3 อยู่บนสุด แล้วดู'+SD[c]]; },
  ];

  /* ---------- 8.4 นำไปใช้ ---------- */
  const MED = ['เหรียญทอง','เหรียญเงิน','เหรียญทองแดง'];
  const rounds = () => { const n = some(KID,3), v = until(() => n.map(() => [R(1,9),R(1,9)]), v => { const s = v.map(x => x[0]+x[1]); return new Set(s).size===3 && s.indexOf(Math.max(...s))!==v.map(x => x[0]).indexOf(Math.max(...v.map(x => x[0]))); }); return [n, v, v.map(x => x[0]+x[1])]; };
  const D = [
    () => { const [n,v,s] = rounds(), b = best(n,s); return ['รวมคะแนนสองรอบ มากที่สุดได้ที่ 1 ใครได้ที่ 1', [b[0],b[1],b[2]], table(['ชื่อ','รอบแรก','รอบสอง'], n.map((x,i) => [x,...v[i]])), n.map((x,i) => x+' '+s[i]).join(' · ')+' มากที่สุดคือ '+b[0]]; },
    () => { const n = some(KID,3), v = distinct(3,0,12), b = best(n,v,true); return ['แข่งเก็บลูกบอลออกจากตะกร้า เหลือน้อยที่สุดได้ที่ 1 ใครได้ที่ 1', [b[0],b[2],b[1]], table(['ชื่อ','ลูกบอลที่เหลือ'], n.map((x,i) => [x,v[i]])), b[0]+'เหลือน้อยที่สุด จึงได้ที่ 1']; },
    () => { const n = some(KID,4), [h,m,l] = distinct(3,3,15).sort((p,q) => q-p), v = mix([h,m,m,l]), t = n.filter((_,i) => v[i]===m), o = n.filter((_,i) => v[i]!==m); return ['คะแนนเท่ากันได้อันดับเดียวกัน สองคนใดได้อันดับที่ 2 เหมือนกัน', [t.join(' กับ '), t[0]+' กับ '+o[0], o.join(' กับ ')], table(['ชื่อ','คะแนน'], n.map((x,i) => [x,v[i]])), t.join(' กับ ')+' ได้ '+m+' คะแนนเท่ากัน']; },
    () => { const n = some(KID,3), v = distinct(3,5,20), b = best(n,v); return words('คะแนนมากที่สุดได้เหรียญทอง รองลงมาเหรียญเงิน แล้วเหรียญทองแดง', table(['ชื่อ','คะแนน','ได้เหรียญ'], n.map((x,i) => [x,v[i],'{'+i+'}'])), n.map(x => MED[b.indexOf(x)].slice(6)), 'เรียงจากมากไปน้อย '+b.join(' ')); },
    () => { const n = some(KID,3), v = distinct(3,9,20), b = best(n,v,true); return ['แข่งวิ่งระยะเท่ากัน ใครใช้เวลาน้อยที่สุดได้ที่ 1 ใครได้ที่ 1', [b[0],b[2],b[1]], table(['ชื่อ','เวลา (วินาที)'], n.map((x,i) => [x,v[i]])), 'ใช้เวลาน้อยแปลว่าเร็ว '+b[0]+'ใช้ '+Math.min(...v)+' วินาที จึงได้ที่ 1']; },
    () => { const [n,v,s] = rounds(); return root.KIT.fill('ปาเป้าสองครั้ง รวมคะแนนของแต่ละคน', table(['ชื่อ','ครั้งที่ 1','ครั้งที่ 2','รวม'], n.map((x,i) => [x,...v[i],'{'+i+'}'])), s, n.map((x,i) => v[i].join(' + ')+' = '+s[i]).join(' · '), 2, s[0]+1, s[1]-1, s[2]+2); },
    () => { const n = some(KID,3), v = distinct(3,2,18), less = Math.random()<.5, b = best(n,v,less); return ['กติกา คะแนน'+(less?'น้อย':'มาก')+'ที่สุดได้ที่ 1 ใครได้ที่ 1', [b[0],b[2],b[1]], table(['ชื่อ','คะแนน'], n.map((x,i) => [x,v[i]])), 'อ่านกติกาก่อน ข้อนี้คะแนน'+(less?'น้อย':'มาก')+'ที่สุดชนะ คือ '+b[0]]; },
    () => { const [n,v,s] = rounds(), b = best(n,s); return words('รวมคะแนนสองรอบ มากที่สุดได้ที่ 1 เติมอันดับที่', table(['ชื่อ','รอบแรก','รอบสอง','อันดับที่'], n.map((x,i) => [x,...v[i],'{'+i+'}'])), n.map(x => String(b.indexOf(x)+1)), n.map((x,i) => x+' '+s[i]).join(' · ')); },
  ];

  root.CH8 = root.KIT.pack(['บอกตำแหน่งของสิ่งต่าง ๆ','บอกอันดับที่ของสิ่งต่าง ๆ','แสดงตามตำแหน่งและอันดับที่','การนำไปใช้'], [A,B,C,D], 20, 15);
})(typeof window==='undefined' ? globalThis : window);
