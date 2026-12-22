/* รูปเรขาคณิตของบทที่ 9 วาดด้วย SVG ใช้ในแบบฝึก: ทรงสี่แบบ รูปสี่ชนิด สิ่งของที่มีรูปร่างคล้ายทรง */
(function(root){
  const { R, pick } = root.KIT, S = root.SHP = {};
  const HUE = S.HUE = { pink:['#FFC2D6','#D9567F'], blue:['#BFDDFB','#3E7DB5'], yellow:['#FFE08A','#C9921B'], green:['#BFE8C8','#3E9A5B'], purple:['#DCCBFA','#7D5BC0'], orange:['#FFCFA8','#D2752C'] };
  S.HN = { pink:'สีชมพู', blue:'สีฟ้า', yellow:'สีเหลือง', green:'สีเขียว', purple:'สีม่วง', orange:'สีส้ม' };
  const wrap = (w,vb,h,label) => '<svg width="'+w+'" height="'+Math.round(w*vb[1]/vb[0])+'" viewBox="0 0 '+vb[0]+' '+vb[1]+'" role="img" aria-label="'+label+'">'+h+'</svg>';
  const st = c => 'fill="'+HUE[c][0]+'" stroke="'+HUE[c][1]+'" stroke-width="3.5" stroke-linejoin="round"';
  /* ---------- ทรง ---------- */
  S.SOL = ['ทรงสี่เหลี่ยมมุมฉาก','ทรงกลม','ทรงกระบอก','กรวย']; S.SID = ['box','ball','can','cone'];
  const dk = c => ' fill="'+HUE[c][1]+'" fill-opacity=".22" stroke="'+HUE[c][1]+'" stroke-width="3.5" stroke-linejoin="round"';
  S.body = (k, c, v=0) => k==='box' ? (v ? '<path '+st(c)+' d="M28 24h40v68H28z"/><path '+dk(c)+' d="M28 24l14-14h40L68 24zM68 24l14-14v68L68 92z"/>' : '<path '+st(c)+' d="M10 40h60v46H10z"/><path '+dk(c)+' d="M10 40l20-22h60L70 40zM70 40l20-22v46L70 86z"/>')
    : k==='ball' ? '<circle '+st(c)+' cx="50" cy="52" r="'+(v?34:40)+'"/><path d="M28 '+(v?44:38)+'q8 -14 22 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
    : k==='can' ? (v ? '<path '+st(c)+' d="M22 30h56a11 23 0 0 1 0 46H22a11 23 0 0 1 0-46z"/><ellipse '+dk(c)+' cx="22" cy="53" rx="11" ry="23"/>' : '<path '+st(c)+' d="M20 22v56a30 12 0 0 0 60 0V22z"/><ellipse '+st(c)+' cx="50" cy="22" rx="30" ry="12"/>')
    : (v ? '<path '+st(c)+' d="M20 22L50 94L80 22z"/><ellipse '+st(c)+' cx="50" cy="22" rx="30" ry="11"/>' : '<path '+st(c)+' d="M50 8L16 80a34 12 0 0 0 68 0z"/><path d="M16 80a34 12 0 0 1 68 0" fill="none" stroke="'+HUE[c][1]+'" stroke-width="2.5" stroke-dasharray="5 5"/>');
  S.solid = (k, c, w=84, v) => wrap(w,[100,100], S.body(k,c,v), 'ทรงหนึ่งทรง');
  /* ---------- สิ่งของ [ชื่อ, ทรง, รูป] ---------- */
  const g = (k,c,x,v) => S.body(k,c,v)+x, ln = (d,c,w=4) => '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  S.OBJ = [
    ['กล่องของขวัญ','box',g('box','pink',ln('M40 40v46M40 40l20-22M10 62h60M80 29v46','#D9567F')+ln('M50 29q-16-22-20-8q4 8 20 8q16-22 20-8q-4 8-20 8','#C0455E'))],
    ['กล่องนม','box',g('box','blue','<rect x="34" y="42" width="28" height="22" rx="4" fill="#fff"/>'+ln('M48 78v0','#3E7DB5',10),1)],
    ['กล่องไม้','box',g('box','orange',ln('M20 52q18 8 40 0M20 70q18 8 40 0','#D2752C',2.5))],
    ['ลูกบอล','ball',g('ball','orange',ln('M50 12q-22 40 0 80M50 12q22 40 0 80M10 52h80','#D2752C',3))],
    ['ลูกแก้ว','ball',g('ball','blue',ln('M36 70q18-8 26-34','#7D5BC0',7),1)],
    ['ส้ม','ball',g('ball','yellow','<path d="M50 14q16-16 28-6q-10 14-28 6z" fill="#7CC97F" stroke="#3E9A5B" stroke-width="3"/>')],
    ['กระป๋องน้ำ','can',g('can','green',ln('M42 20h16','#3E9A5B',5)+'<path d="M20 44a30 12 0 0 0 60 0v20a30 12 0 0 1-60 0z" fill="#fff"/>')],
    ['กลอง','can',g('can','pink',ln('M20 30L35 88L50 34L65 88L80 30','#D9567F',3))],
    ['ถ่านไฟฉาย','can',g('can','yellow','<rect x="42" y="4" width="16" height="13" rx="3" fill="#C9921B"/>'+ln('M50 48v16M42 56h16','#C9921B',4))],
    ['หมวกวันเกิด','cone',g('cone','purple','<circle cx="50" cy="9" r="8" fill="#FFE08A" stroke="#C9921B" stroke-width="3"/><circle cx="44" cy="50" r="5" fill="#fff"/><circle cx="60" cy="64" r="5" fill="#fff"/><circle cx="36" cy="74" r="5" fill="#fff"/>')],
    ['กรวยจราจร','cone',g('cone','orange','<path d="M34 42l-9 19a28 9 0 0 0 50 0l-9-19a17 6 0 0 1-32 0z" fill="#fff"/>')],
    ['กรวยไอศกรีม','cone',g('cone','yellow',ln('M30 34l34 24M27 26l1 6M70 34L36 58','#C9921B',2.5)+'<path d="M20 22a30 26 0 0 1 60 0z" fill="#FFC2D6" stroke="#D9567F" stroke-width="3.5"/>',1)],
  ].map(x => ({ n:x[0], k:x[1], h:x[2] }));
  S.obj = (o, w=84) => wrap(w,[100,100], o.h, o.n);
  /* ---------- รูปแบน ---------- */
  S.FLAT = ['รูปสามเหลี่ยม','รูปสี่เหลี่ยม','วงกลม','วงรี']; S.FID = ['tri','quad','circle','oval'];
  const pt = a => a.map(p => p.join(',')).join(' ');
  const TRI = [[[50,10],[90,82],[10,82]],[[14,14],[14,84],[88,84]],[[8,74],[92,74],[66,26]],[[50,6],[70,90],[30,90]]];
  const QUAD = [[[14,14],[86,14],[86,86],[14,86]],[[6,28],[94,28],[94,74],[6,74]],[[30,22],[72,22],[94,80],[8,80]],[[50,6],[86,50],[50,94],[14,50]],[[26,24],[96,24],[74,78],[4,78]]];
  /* k ชนิด · v แบบย่อย · a มุมหมุน · z ขนาด .4–1 */
  S.flatBody = (k, c, v=0, a=0, z=1) => { const s = st(c), t = ' transform="rotate('+a+' 50 50) translate('+(50-50*z)+' '+(50-50*z)+') scale('+z+')"';
    return k==='tri' ? '<polygon '+s+t+' points="'+pt(TRI[v%4])+'"/>' : k==='quad' ? '<polygon '+s+t+' points="'+pt(QUAD[v%5])+'"/>' : k==='penta' ? '<polygon '+s+t+' points="50,8 92,40 76,90 24,90 8,40"/>'
      : k==='circle' ? '<circle '+s+t+' cx="50" cy="50" r="40"/>' : '<ellipse '+s+t+' cx="50" cy="50" rx="45" ry="'+(v%2?22:27)+'"/>'; };
  S.flat = (k, c, w=70, v=0, a=0, z=1) => wrap(w,[108,108], '<g transform="translate(4 4)">'+S.flatBody(k,c,v,a,z)+'</g>', 'รูปหนึ่งรูป');
  S.any = (k, w=70, c) => S.flat(k, c||pick(Object.keys(HUE)), w, R(0,19), pick(k==='quad'?[0,0,12,-15,20]:[0,0,20,-25,40,90,180]), pick([1,1,.85,.7]));
  S.box = list => '<div class="shapes">'+list.join('')+'</div>';
  S.wrap = wrap; S.st = st;
})(typeof window==='undefined' ? globalThis : window);
