/* ============================================================
   ภาพในแบบฝึก (ขั้น "ฝึก" และ "ผ่านบท"): เปลี่ยนอีโมจิและรูป SVG ที่ตัวสุ่มโจทย์สร้าง ให้เป็นลายสีเทียนชุดเดียวกับกระดานและคลิป
   ทำบนหน้าจอหลังวาดข้อเสร็จเท่านั้น ตัวโจทย์ คำตอบ และข้อที่ทำค้างไว้ไม่เปลี่ยน   ใส่ต่อจาก pics.js
   mini.webp = ของชิ้นละ 140×140 แถวละ 10 · stones.webp = หิน รูปทรง 3 × สี 5 × เนื้อ 4 แถวละ 8
   ============================================================ */
(function(){
  const EX = {"🐶":[0,"หมา"],"🐱":[1,"แมว"],"🐰":[2,"กระต่าย"],"🐻":[3,"หมี"],"🐸":[4,"กบ"],"🐷":[5,"หมู"],"🐵":[6,"ลิง"],"🐥":[7,"ลูกเจี๊ยบ"],"🐼":[8,"แพนด้า"],"⚽":[9,"ลูกบอล"],"🎈":[10,"ลูกโป่ง"],"📕":[11,"หนังสือ"],"🍎":[12,"แอปเปิล"],"🧸":[13,"ตุ๊กตาหมี"],"🚗":[14,"รถยนต์"],"🎁":[15,"กล่องของขวัญ"],"⏰":[16,"นาฬิกาปลุก"],"🌻":[17,"ดอกไม้"],"🌸":[18,"ดอกไม้"],"🔑":[19,"กุญแจ"],"🐟":[20,"ปลา"],"⭐":[21,"ดาว"],"🍌":[22,"กล้วย"],"🐞":[23,"เต่าทอง"],"👏":[24,"ตบมือ"],"🦘":[25,"กระโดด"],"🎵":[26,"ร้องเพลง"],"🪑":[27,"นั่ง"],"⬅":[28,"ก้าวซ้าย"],"➡":[29,"ก้าวขวา"],"👕":[30,"เสื้อยืด"],"🧦":[31,"ถุงเท้า"],"🧣":[32,"ผ้าพันคอ"],"🥄":[33,"ช้อนโลหะ"],"🔔":[34,"กระดิ่ง"],"🪵":[35,"ท่อนไม้"],"🚪":[36,"ประตูไม้"],"📰":[37,"หนังสือพิมพ์"],"📒":[38,"สมุด"],"🪟":[39,"กระจกหน้าต่างใส"],"🔍":[40,"แว่นขยาย"],"🪨":[41,"ก้อนหิน"],"🧱":[42,"ก้อนอิฐ"],"➰":[43,"ยางรัดของ"],"🥤":[44,"หลอดพลาสติก"],"🧴":[45,"ขวดแชมพู"],"🪣":[46,"ถังน้ำพลาสติก"],"🧽":[47,"ฟองน้ำ"],"🍶":[48,"ขวดแก้วใส"],"📄":[49,"แผ่นกระดาษ"],"🚿":[50,"กระจกฝ้า"],"🥢":[51,"ตะเกียบไม้"],"✂":[52,"กรรไกร"],"🔨":[53,"ค้อน"],"👟":[54,"รองเท้าผ้าใบ"],"☂":[55,"ร่ม"],"🎒":[56,"กระเป๋า"],"🖼":[57,"รูปในกรอบไม้"],"⛈":[58,"ฟ้าร้อง"],"☁":[59,"เมฆ"],"🌧":[60,"ฝนตก"],"🌊":[61,"คลื่นทะเล"],"🐦":[62,"นก"],"🍃":[63,"ลมพัดใบไม้"],"🏞":[64,"น้ำตก"],"📻":[65,"วิทยุ"],"🥁":[66,"กลอง"],"🎸":[67,"กีตาร์"],"🚑":[68,"รถพยาบาล"],"✈":[69,"เครื่องบิน"],"🗣":[70,"พูด"],"🦗":[71,"จิ้งหรีด"],"🪈":[72,"ขลุ่ย"],"🎹":[73,"เปียโน"],"🎻":[74,"ไวโอลิน"],"🎺":[75,"แตร"],"👂":[76,"หู"],"🏠":[77,"บ้าน"],"🗿":[78,"รูปแกะสลักหิน"],"🛣":[79,"ถนน"],"🪴":[80,"หินจัดสวน"],"🥣":[81,"ครกหิน"],"☀":[82,"ดวงอาทิตย์"],"🌙":[83,"ดวงจันทร์"],"🪁":[84,"ว่าว"],"🌈":[85,"รุ้ง"],"🦋":[86,"ผีเสื้อ"],"🛌":[87,"เข้านอน"],"🍱":[88,"ข้าวเที่ยง"],"🔦":[89,"ไฟฉาย"]}, N = Object.keys(EX).length, ROWS = Math.ceil(N/10), SH = 155;
  const base = document.currentScript.src.replace(/common\/pics-q\.js.*$/, 'img/pics/'), NS = 'http://www.w3.org/2000/svg', INK = '#4A3A35';
  const RX = new RegExp('('+Object.keys(EX).join('|')+')\uFE0F?','gu');

  /* เม็ดสีเทียน: หน้ากากจุดเล็ก ๆ ทับรูป SVG */
  const g = document.createElement('canvas'); g.width = g.height = 160; const gx = g.getContext('2d'), im = gx.createImageData(160,160);
  let sd = 7; const rnd = () => (sd = (sd*16807)%2147483647)/2147483647;
  for(let i=0;i<im.data.length;i+=4) im.data[i+3] = rnd()<.13 ? 120+rnd()*70 : 228+rnd()*27; gx.putImageData(im,0,0);
  const css = document.createElement('style'); css.textContent =
    '.pq{display:inline-block;width:1.3em;height:1.3em;vertical-align:-.32em;background:url("'+base+'mini.webp") 0 0/1000% '+ROWS*100+'% no-repeat;font-style:normal;flex:none}'+
    '.opt .lb>.pq,.qfig .tb td>.pq{width:2em;height:2em;vertical-align:-.65em}.tile>.pq,.slot>.pq{width:1.7em;height:1.7em;vertical-align:middle}.qt>.pq{width:1.7em;height:1.7em;vertical-align:-.5em}'+
    '.opt .pq.st{display:block;margin:0 auto 2px;width:2.3em;height:2.3em}.opts:not(.list) .opt:has(.pq.st){padding-top:12px}.slot.wrong>.pq{width:1.15em;height:1.15em}.slot s .pq{width:.95em;height:.95em}.line1 .slot.wrong,.shelf .slot.wrong,.podium .slot.wrong{gap:0;font-size:1rem;flex-wrap:nowrap}'+
    '.opts:not(.list) .em1{display:inline-flex;gap:2px;max-width:100%;justify-content:center}.opts:not(.list) .opt .em1:has(.pq+.pq){font-size:min(1.9rem,7vw)}.opts:not(.list) .opt .em1:has(.pq+.pq) .pq{width:.98em;height:.98em}.opts:not(.list) .opt .em1>.pq:only-child{width:1.7em;height:1.7em}'+
    '.slot.wrong:has(>svg){gap:1px;padding:0 2px}.slot.wrong>svg{width:26px;height:auto;max-height:40px}.slot.wrong s svg{width:15px;height:auto;max-height:24px}'+
    '.opts:not(.list) .opt svg.sp{margin-top:22px}'+
    '.line1 .pq,.shelf .pq,.podium .pq{width:1.36em;height:1.36em;vertical-align:middle}.line1 .slot.wrong .pq,.shelf .slot.wrong .pq,.podium .slot.wrong .pq{width:1.45em;height:1.45em}.line1 .slot.wrong s .pq,.shelf .slot.wrong s .pq,.podium .slot.wrong s .pq{width:1em;height:1em}.em3 .pq{width:1.16em;height:1.16em;margin:0 .04em}'+
    '.q svg.gr{-webkit-mask:url('+g.toDataURL()+') 0 0/80px 80px;mask:url('+g.toDataURL()+') 0 0/80px 80px}'+
    '.shelf{border-color:#C98F55;background:#FFF3DC}.shelf td,.shelf th{border-bottom-color:#C98F55}'+
    '.barm .p1{fill:#C9E3F3;stroke:#2B78B5}.barm .p2{fill:#FBE7AE;stroke:#BC7600}.barm .br{stroke:#CF4455}.barm .ds{stroke:#8A7A72}'+
    '.sticks path{stroke:#E3B36C!important;stroke-width:3.1!important}.sticks path.o{stroke:#7DB9E0!important;stroke-width:5.2!important}.sticks path.ol{stroke:#7D5233!important;stroke-width:5!important}.sticks path.o.ol{stroke:#2B5F8A!important;stroke-width:7.6!important}.sticks path.t{stroke:#CF4455!important;stroke-width:4.6!important}.sticks path.x{stroke:#CF4455!important;stroke-width:4!important}';
  document.head.append(css);

  const pic = e => { const [i,n] = EX[e], s = document.createElement('i'); s.className = 'pq'; s.setAttribute('role','img'); s.setAttribute('aria-label',n);
    s.style.backgroundPosition = (i%10)/9*100+'% '+(ROWS>1?Math.floor(i/10)/(ROWS-1)*100:0)+'%'; return s; };
  const mk = (t,a) => { const e = document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); return e; };
  /* ภาพตัดจากแผ่นรวม วางใน SVG กลาง (x,y) กว้างสูงไม่เกิน s */
  const cut = (file, W, H, c, x, y, w, h) => { const v = mk('svg',{ x:x-w/2, y:y-h/2, width:w, height:h, viewBox:c.join(' ') }); v.append(mk('image',{ href:base+file, width:W, height:H })); return v; };
  const mini = (e,x,y,s) => { const i = EX[e][0]; return cut('mini.webp',1400,ROWS*140,[i%10*140,Math.floor(i/10)*140,140,140],x,y,s,s); };
  /* เด็กยืน: y = เท้า h = ส่วนสูง */
  const kid = (k,x,y,h) => { const p = PICS.draw['kid-'+k], q = h/p[6], v = cut('draw.webp',1600,2396,p.slice(0,4),0,0,p[2]*q,p[3]*q); v.setAttribute('x',x-p[4]*q); v.setAttribute('y',y-p[5]*q); return v; };
  const SEX = { ฟ้า:'o', ต้น:'b', มะลิ:'y', ภู:'r', ใบตอง:'w', ดิน:'b', ฝน:'w', ปอ:'r', ก้อย:'o', แก้ว:'y', นิด:'y', นุ่น:'w', เอก:'r', บอย:'b' }, who = (n,used) => { let k = SEX[(n||'').trim()]||'b'; if(used.has(k)) k = ('br'.includes(k)?['b','r']:['o','y','w']).find(z => !used.has(z))||k; used.add(k); return k; };

  /* สีเดิม → สีชุดสีเทียน */
  const MAP = { '#FFC2D6':'#F5A8BA','#D9567F':'#B9486A','#BFDDFB':'#A3D0EA','#3E7DB5':'#2B78B5','#FFE08A':'#F9DA7C','#C9921B':'#A8740F','#BFE8C8':'#A9D6A5','#3E9A5B':'#3A8560','#DCCBFA':'#CDB9E8','#7D5BC0':'#77569E','#FFCFA8':'#F5B27A','#D2752C':'#C25E1C',
    '#FFF7D6':'#FBE9B0','#C9A24A':'#A8740F','#EEF6FF':'#EAF4F8','#C6DAF0':'#B4A79C','#E0563F':'#CF4455','#C0455E':'#CF4455','#FFD36B':'#F9D05C','#C98A12':'#A8740F','#D9A874':'#C98F55','#FFFBF4':'#FFF3DC','#BFE3FB':'#CFE9F5','#3E4C7A':'#4A5A8C','#9BD3A0':'#A9D6A5','#54736A':'#557F72','#FFE79A':'#FFDE7A','#B98A5E':'#D9A566','#7FA6C4':'#2B78B5','#FFF0C9':'#FFF3DC','#E0AE2B':'#BC7600','#F1F7FD':'#EAF4F8','#D9D0E4':'#D5C9BC','#B9AFC9':'#4A3A35' };
  const recol = v => v.querySelectorAll('[fill],[stroke]').forEach(e => ['fill','stroke'].forEach(k => { const c = MAP[(e.getAttribute(k)||'').toUpperCase()]; if(c) e.setAttribute(k,c); }));

  /* เส้นมือวาด: สั่นเล็กน้อย ค่าคงที่ตามตำแหน่ง ความยาวรูปไม่เปลี่ยน */
  const wob = (x,y,k) => { const v = Math.sin(x*12.99+y*78.23+k*37.7)*43758.5; return (v-Math.floor(v)-.5)*2; };
  function rough(v){
    const vb = v.viewBox.baseVal, A = Math.min(1.1, Math.max(vb.width,100)/170);
    const put = (e,d) => { const p = mk('path',{ d }); for(const a of e.attributes) if(!/^(x|y|width|height|rx|ry|cx|cy|r|points)$/.test(a.name)) p.setAttribute(a.name,a.value); p.setAttribute('stroke-linejoin','round'); e.replaceWith(p); };
    const poly = (e,P) => put(e, 'M'+P.map((a,i) => { const b = P[(i+1)%P.length], m = [(a[0]+b[0])/2+wob(a[0],b[1],1)*A, (a[1]+b[1])/2+wob(a[1],b[0],2)*A], q = i?'':a.join(' '); return q+'Q'+m.map(n => n.toFixed(1)).join(' ')+' '+b.join(' '); }).join('')+'Z');
    v.querySelectorAll('rect').forEach(e => { const n = k => +e.getAttribute(k)||0; if(!(e.getAttribute('stroke')||e.classList.contains('p1')||e.classList.contains('p2'))) return; const x = n('x'), y = n('y'), w = n('width'), h = n('height'); poly(e,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]); });
    v.querySelectorAll('polygon').forEach(e => poly(e, e.getAttribute('points').trim().split(/[ ,]+/).map(Number).reduce((a,n,i) => (i%2?a[a.length-1].push(n):a.push([n]),a),[])));
    v.querySelectorAll('circle,ellipse').forEach(e => { const n = k => +e.getAttribute(k)||0, r = n('r'), rx = r||n('rx'), ry = r||n('ry'); if(!e.getAttribute('stroke') || rx<7) return; const cx = n('cx'), cy = n('cy'), P = [...Array(12)].map((_,i) => { const t = i*Math.PI/6, q = 1+wob(cx+i,cy,rx)*.012; return [cx+rx*q*Math.cos(t), cy+ry*q*Math.sin(t)]; });
      put(e, P.map((b,i) => { const a = P[(i+11)%12], z = P[(i+10)%12], d = P[(i+1)%12]; const f = p => p.toFixed(2); return (i?'':'M'+f(a[0])+' '+f(a[1]))+'C'+[a[0]+(b[0]-z[0])/6,a[1]+(b[1]-z[1])/6,b[0]-(d[0]-a[0])/6,b[1]-(d[1]-a[1])/6,b[0],b[1]].map(f).join(' '); }).join('')+'Z'); });
  }

  const CS = { '#F5F3EC':0,'#A9AEB4':1,'#4A4B52':2,'#B0794D':3,'#C9695B':4 };
  function stone(v){ const p = v.querySelector('path'), d = p.getAttribute('d'), s = d[1]==='8'?1:/L/.test(d)?2:0, c = CS[p.getAttribute('fill')], t = v.querySelector('ellipse')?3:v.querySelector('circle')?1:v.querySelectorAll('path').length>1?2:0;
    if(c==null) return; const i = s*20+c*4+t; v.setAttribute('viewBox','0 0 240 '+SH); v.replaceChildren(cut('stones.webp',1920,SH*8,[i%8*240,Math.floor(i/8)*SH,240,SH],120,SH/2,240,SH)); }

  /* คลิปหนีบกระดาษในกรอบ w×h */
  const clip = (x,y,w,h,c) => { const r = h/2, a = x+r, b = x+w-r; return mk('path',{ d:'M'+(x+w*.34)+' '+(y+h*.3)+'H'+(b-1)+'a'+h*.22+' '+h*.22+' 0 0 1 0 '+h*.44+'H'+(a-1)+'a'+h*.35+' '+h*.35+' 0 0 1 0 '+-h*.7+'H'+b+'a'+r+' '+r+' 0 0 1 0 '+h+'H'+(x+w*.34), fill:'none', stroke:c, 'stroke-width':2.4, 'stroke-linecap':'round' }); };

  function svg(v){
    if(v.dataset.q || v.closest('.pq') || v.parentNode.closest('svg')) return; v.dataset.q = 1;
    if(v.classList.contains('rock')) return stone(v);
    if(v.classList.contains('sticks')){ v.querySelectorAll('path:not(.t):not(.x)').forEach(p => { const q = p.cloneNode(); q.classList.add('ol'); p.before(q); }); v.classList.add('gr'); return; }
    if(v.closest('.bn')) return;
    /* อีโมจิในรูป */
    v.querySelectorAll('text').forEach(t => { const m = t.textContent.match(RX); if(!m) return; const z = +t.getAttribute('font-size')||28, a = t.getAttribute('text-anchor'), x = +t.getAttribute('x')+(a==='middle'?0:z*.62), y = +t.getAttribute('y')-z*.34; t.replaceWith(mini(m[0].replace('\uFE0F',''),x,y,z*1.24)); });
    /* เด็กยืนเทียบความสูง */
    const used = new Set();
    v.querySelectorAll('circle[fill="#FFE3C9"]').forEach(c => { const r = +c.getAttribute('r'), x = +c.getAttribute('cx'), top = +c.getAttribute('cy')-r, b = c.nextSibling, l = b.nextSibling, n = l.nextSibling; b.remove(); l.remove(); c.replaceWith(kid(who(n&&n.textContent,used),x,158,158-top)); });
    if(v.getAttribute('aria-label')==='คนยืนรอบแหล่งกำเนิดเสียง') v.querySelectorAll('circle[r="15"]').forEach(c => { const n = c.nextSibling; c.replaceWith(kid(who(n.textContent,used),+c.getAttribute('cx'),+c.getAttribute('cy')+(/^(40|260)$/.test(c.getAttribute('cx'))?15:22),44)); });
    /* ท้องฟ้า */
    v.querySelectorAll('g[stroke="#F0A81F"]').forEach(s => { const c = s.querySelector('circle'); s.replaceWith(mini('☀',+c.getAttribute('cx'),+c.getAttribute('cy'),74)); });
    v.querySelectorAll('g[fill="#fff"]').forEach(s => { const c = s.querySelector('circle'); if(c) s.replaceWith(mini('☁',+c.getAttribute('cx')+18,+c.getAttribute('cy')-2,72)); });
    v.querySelectorAll('path[d*="a22 22 0 1 0 18 34"]').forEach(p => { const m = p.getAttribute('d').match(/^M([\d.]+) ([\d.]+)/); p.replaceWith(mini('🌙',+m[1],+m[2]+22,48)); });
    /* ลูกบอลบนชั้น · คลิป · ดินสอ */
    v.querySelectorAll('circle[fill="#F07AA6"]').forEach(c => { v.classList.add('sp'); c.replaceWith(mini('⚽',+c.getAttribute('cx'),+c.getAttribute('cy'),22)); });
    v.querySelectorAll('rect[height="17"][rx="8"]').forEach((r,i) => r.replaceWith(clip(+r.getAttribute('x')-.5,+r.getAttribute('y'),+r.getAttribute('width')+1,17,i%2?'#2B78B5':'#D95A1E')));
    v.querySelectorAll('path').forEach(p => { const m = (p.getAttribute('d')||'').match(/^M([\d.]+) ([\d.]+)h([\d.]+)l16 11l-16 11/); if(!m) return; const x = +m[1], y = +m[2], e = x+ +m[3]; p.after(mk('path',{ d:'M'+x+' '+y+'h10v22h-10z', fill:'#F0989C' }), mk('path',{ d:'M'+e+' '+y+'l16 11l-16 11z', fill:'#F6DDB6' }), mk('path',{ d:'M'+(e+10)+' '+(y+6.9)+'l6 4.1l-6 4.1z', fill:INK }), mk('path',{ d:'M'+x+' '+y+'h'+m[3]+'l16 11l-16 11h-'+m[3]+'z', fill:'none', stroke:p.getAttribute('stroke'), 'stroke-width':2.5, 'stroke-linejoin':'round' })); });
    recol(v); rough(v); if(!v.querySelector('image')) v.classList.add('gr');
  }

  function text(n){
    const s = n.nodeValue; RX.lastIndex = 0; if(!RX.test(s)) return; RX.lastIndex = 0;
    const f = document.createDocumentFragment(); let k = 0, m; while((m = RX.exec(s))){ if(m.index>k) f.append(s.slice(k,m.index)); f.append(pic(m[1])); k = m.index+m[0].length; } if(k<s.length) f.append(s.slice(k)); const h = n.parentNode; n.replaceWith(f);
    if(h.matches('.opts:not(.list) .lb') && h.children.length===1 && h.firstElementChild.className==='pq' && h.textContent.trim()) h.firstElementChild.classList.add('st');
  }
  function run(el){
    if(!el.closest || !(el.closest('.q') || el.querySelector('.q'))) return;
    const T = [], w = document.createTreeWalker(el,NodeFilter.SHOW_TEXT); while(w.nextNode()) if(!w.currentNode.parentNode.closest('svg') && w.currentNode.parentNode.closest('.q')) T.push(w.currentNode); T.forEach(text);
    if(el.matches('svg')) svg(el); el.querySelectorAll('.q svg').forEach(svg); if(el.closest('.q')) el.querySelectorAll('svg').forEach(svg);
  }
  const L = document.getElementById('list'), ob = new MutationObserver(ms => { new Set(ms.flatMap(m => [...m.addedNodes].map(n => n.nodeType===1?n:n.nodeType===3?n.parentNode:null))).forEach(n => { if(n && n.isConnected && !n.closest('svg svg')) run(n); }); });
  run(L); ob.observe(L,{ childList:true, subtree:true });
})();
