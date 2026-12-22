/* ============================================================
   เครื่องมือร่วมของบทเรียนวิทยาศาสตร์ ป.1 เล่ม 2 (หน่วย 3 และ 4) ใช้ต่อจาก math/kit.js และ common/chalk.js
   ส่วนที่ 1 ตัวช่วยสร้างข้อ · ส่วนที่ 2 คลังรูปชอล์กและซิมจัดกลุ่ม
   ============================================================ */
(function(root){
  if(typeof module!=='undefined' && !root.KIT) require('../math/kit.js');
  const S = root.SK = {}, { R, pick, mix, some, opt, words, table } = root.KIT;
  const nm = S.nm = o => (o.e?o.e+' ':'')+o.n, val = f => typeof f==='function' ? f : () => f;
  S.em = o => '<i class="em1">'+o.e+'</i>';
  S.line = a => '<div class="line1 pics">'+a.map(o => '<span>'+o.e+'<small>'+o.n+'</small></span>').join('')+'</div>';
  S.say = t => '<div class="say2">'+t+'</div>';
  /* ถูกหนึ่งจาก ok ลวงสองจาก no */
  S.which = (q, ok, no, why, f=nm, fig) => { const a = pick(ok); return [val(q)(a), [f(a), ...some(no.filter(x => f(x)!==f(a)),2).map(f)], fig?fig(a):'', val(why)(a)]; };
  /* ถามคุณสมบัติของสิ่งหนึ่ง: คำตอบ = key(o) ลวงจากรายการคำ */
  S.prop = (q, pool, key, all, why, fig) => { const a = pick(pool), t = key(a); return [val(q)(a), opt(t, mix(all.filter(x => x!==t))), fig?fig(a):'', val(why)(a)]; };
  /* นับจำนวนในภาพ */
  S.count = (q, ok, no, why, total=5) => { const n = R(1,Math.min(3,ok.length)), a = some(ok,n), b = some(no,total-n); return [q, opt(n, n+1, n>1?n-1:n+2, n+2), S.line(mix(a.concat(b))), val(why)(a)]; };
  /* เติมป้ายในตาราง */
  S.fillt = (q, items, key, heads, why, ...more) => words(q, table(heads, items.map((o,i) => [nm(o),'{'+i+'}'])), items.map(key), val(why)(items), ...more);
  S.names = a => a.map(o => o.n).join(' ');
  /* ข้อความที่เขียนไว้เป็นชุด [ถาม, ถูก, ลวง, ลวง, เหตุผล] สุ่มมาหนึ่งข้อ */
  S.bank = list => { const q = pick(list); return [q[0], [q[1],q[2],q[3]], '', q[4]]; };
  S.order = (q, steps, why) => [q, steps, '<div class="lines">'+steps.map((_,i) => '<div>'+(i+1)+' {'+i+'}</div>').join('')+'</div>', why, mix(steps)];

  if(!root.CHALK) return;
  const { COL, clamp } = root.CHALK, K = root.KIT;
  const arc = (x,y,rx,ry,a,b,n=20) => [...Array(n+1)].map((_,i) => { const t = (a+(b-a)*i/n)*Math.PI/180; return [x+Math.cos(t)*rx, y+Math.sin(t)*ry]; });
  S.arc = arc;
  const P = {
    shirt(c,x,y,s,o){ c.path([[-.35,-.8],[-1,-.45],[-.8,0],[-.5,-.15],[-.5,.85],[.5,.85],[.5,-.15],[.8,0],[1,-.45],[.35,-.8]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.B)); c.path(arc(x,y-s*.8,s*.35,s*.25,180,0),o(COL.B)); },
    spoon(c,x,y,s,o){ c.ellipse(x,y-s*.6,s*.32,s*.42,o(COL.W)); c.line(x,y-s*.18,x,y+s,o(COL.W,9)); },
    table(c,x,y,s,o){ c.path([[-.7,-.5],[.95,-.5],[.7,-.1],[-.95,-.1],[-.7,-.5]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O)); [[-.85,-.1],[.62,-.1],[.86,-.35]].forEach(([a,b]) => c.line(x+a*s,y+b*s,x+a*s,y+(b+.95)*s,o(COL.O,7))); },
    pillow(c,x,y,s,o){ c.path([[-1,-.5],[0,-.4],[1,-.5],[.9,0],[1,.5],[0,.42],[-1,.5],[-.9,0],[-1,-.5]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.R)); },
    window(c,x,y,s,o){ c.rect(x-s*.8,y-s*.9,s*1.6,s*1.8,o(COL.O,7)); c.line(x,y-s*.9,x,y+s*.9,o(COL.O)); c.line(x-s*.8,y,x+s*.8,y,o(COL.O)); c.line(x-s*.6,y-s*.3,x-s*.3,y-s*.65,o(COL.B,4)); c.line(x+s*.2,y+s*.6,x+s*.5,y+s*.25,o(COL.B,4)); },
    log(c,x,y,s,o){ c.ellipse(x-s*.8,y,s*.3,s*.5,o(COL.O)); c.ellipse(x-s*.8,y,s*.13,s*.22,o(COL.O,4)); c.line(x-s*.8,y-s*.5,x+s*.8,y-s*.5,o(COL.O)); c.line(x-s*.8,y+s*.5,x+s*.8,y+s*.5,o(COL.O)); c.path(arc(x+s*.8,y,s*.3,s*.5,-90,90),o(COL.O)); },
    rock(c,x,y,s,o){ c.path([[-.95,.6],[-.8,-.2],[-.3,-.75],[.4,-.65],[.9,-.1],[.95,.6],[-.95,.6]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.W)); c.path([[-.3,-.75],[-.1,-.1],[.5,.1],[.95,.6]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.W,4)); },
    brick(c,x,y,s,o){ for(let r=0;r<3;r++) for(let i=0;i<2;i++) c.rect(x-s*.95+i*s*.85+(r%2)*s*.2,y-s*.7+r*s*.48,s*.8,s*.42,o(COL.R)); },
    doll(c,x,y,s,o){ c.ellipse(x-s*.5,y-s*.75,s*.2,s*.2,o(COL.O)); c.ellipse(x+s*.5,y-s*.75,s*.2,s*.2,o(COL.O)); c.ellipse(x,y-s*.35,s*.55,s*.5,o(COL.O)); c.ellipse(x,y+s*.55,s*.45,s*.42,o(COL.O)); c.ellipse(x-s*.2,y-s*.4,4,4,o(COL.W)); c.ellipse(x+s*.2,y-s*.4,4,4,o(COL.W)); c.path(arc(x,y-s*.22,s*.15,s*.12,20,160),o(COL.W,4)); },
    sock(c,x,y,s,o){ c.path([[-.4,-.9],[.25,-.9],[.25,.15],[.85,.45],[.8,.8],[.1,.85],[-.4,.4],[-.4,-.9]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.Y)); c.line(x-s*.4,y-s*.6,x+s*.25,y-s*.6,o(COL.Y)); },
    band(c,x,y,s,o){ c.ellipse(x,y,s*.85,s*.5,o(COL.Y,9)); c.ellipse(x+s*.15,y+s*.1,s*.6,s*.62,o(COL.R,6)); },
    balloon(c,x,y,s,o){ c.ellipse(x,y-s*.3,s*.6,s*.7,o(COL.R)); c.path([[x,y+s*.4],[x-s*.1,y+s*.55],[x+s*.1,y+s*.55],[x,y+s*.4]],o(COL.R)); c.path([[x,y+s*.55],[x+s*.1,y+s*.8],[x-s*.05,y+s*1.1]],o(COL.W,4)); },
    pot(c,x,y,s,o){ c.path([[-.75,-.35],[-.65,.75],[.65,.75],[.75,-.35]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.W)); c.ellipse(x,y-s*.35,s*.8,s*.2,o(COL.W)); c.line(x-s*1.1,y-s*.1,x-s*.74,y-s*.1,o(COL.W,8)); c.line(x+s*.74,y-s*.1,x+s*1.1,y-s*.1,o(COL.W,8)); },
    glass(c,x,y,s,o){ c.path([[-.6,-.85],[-.42,.85],[.42,.85],[.6,-.85]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.B)); c.ellipse(x,y-s*.85,s*.6,s*.16,o(COL.B)); c.line(x-s*.3,y-s*.4,x-s*.22,y+s*.5,o(COL.W,4)); },
    bag(c,x,y,s,o){ c.rect(x-s*.8,y-s*.35,s*1.6,s*1.2,o(COL.B)); c.path(arc(x,y-s*.35,s*.4,s*.5,180,360),o(COL.O)); c.path([[x-s*.8,y-s*.35],[x,y+s*.25],[x+s*.8,y-s*.35]],o(COL.B)); c.ellipse(x,y+s*.25,s*.12,s*.12,o(COL.Y)); },
    scissors(c,x,y,s,o){ c.ellipse(x-s*.4,y+s*.65,s*.28,s*.28,o(COL.R)); c.ellipse(x+s*.4,y+s*.65,s*.28,s*.28,o(COL.R)); c.line(x-s*.25,y+s*.42,x+s*.4,y-s*.95,o(COL.W,7)); c.line(x+s*.25,y+s*.42,x-s*.4,y-s*.95,o(COL.W,7)); },
    shoe(c,x,y,s,o){ c.path([[-.9,-.4],[-.3,-.45],[.1,0],[.9,.15],[.95,.45],[-.95,.45],[-.9,-.4]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.B)); c.line(x-s*.98,y+s*.6,x+s*.98,y+s*.6,o(COL.W,9)); c.line(x-s*.15,y-s*.1,x-s*.4,y,o(COL.Y,5)); },
    cloud(c,x,y,s,o){ c.path([[-.9,.1]].concat(arc(-.55,-.1,.35,.35,150,290,8),arc(0,-.35,.45,.4,200,340,8),arc(.55,-.1,.38,.35,250,400,8),[[-.9,.1]]).map(([a,b]) => [x+a*s,y+b*s]),o(COL.W)); c.path([[.05,.15],[-.25,.6],[.05,.6],[-.2,1.05]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.Y,7)); },
    fall(c,x,y,s,o){ c.path([[-.95,-.7],[-.45,-.7],[-.45,.7]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O)); c.path([[.95,-.7],[.45,-.7],[.45,.7]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O)); [-.25,0,.25].forEach(a => c.line(x+a*s,y-s*.75,x+a*s,y+s*.65,o(COL.B))); c.path(arc(x-s*.4,y+s*.8,s*.4,s*.15,180,360).concat(arc(x+s*.4,y+s*.8,s*.4,s*.15,180,360)),o(COL.B)); },
    bird(c,x,y,s,o){ c.ellipse(x-s*.05,y+s*.15,s*.6,s*.42,o(COL.Y)); c.ellipse(x+s*.5,y-s*.35,s*.28,s*.28,o(COL.Y)); c.path([[.76,-.4],[1.05,-.28],[.76,-.2]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O)); c.ellipse(x+s*.55,y-s*.4,3,3,o(COL.W)); c.path([[-.62,.1],[-1.05,-.15],[-1,.3],[-.62,.25]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.Y)); c.path(arc(x-s*.1,y+s*.08,s*.32,s*.25,10,170),o(COL.W,4)); [-.15,.1].forEach(a => c.line(x+a*s,y+s*.56,x+a*s,y+s*.9,o(COL.O,4))); },
    car(c,x,y,s,o){ c.path([[-1,.4],[-1,0],[-.6,-.05],[-.35,-.5],[.35,-.5],[.6,-.05],[1,.05],[1,.4],[-1,.4]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.R)); c.line(x,y-s*.5,x,y-s*.02,o(COL.R,4)); c.line(x-s*.6,y-s*.03,x+s*.6,y-s*.03,o(COL.R,4)); [-.55,.55].forEach(a => c.ellipse(x+a*s,y+s*.45,s*.23,s*.23,o(COL.W))); },
    bell(c,x,y,s,o){ c.path([[-.75,.55]].concat(arc(0,-.15,.5,.6,180,360,14),[[.75,.55],[-.75,.55]]).map(([a,b]) => [x+a*s,y+b*s]),o(COL.Y)); c.ellipse(x,y+s*.72,s*.14,s*.14,o(COL.O)); c.ellipse(x,y-s*.86,s*.12,s*.12,o(COL.Y)); },
    drum(c,x,y,s,o){ c.ellipse(x,y-s*.35,s*.85,s*.25,o(COL.W)); c.line(x-s*.85,y-s*.35,x-s*.75,y+s*.55,o(COL.R)); c.line(x+s*.85,y-s*.35,x+s*.75,y+s*.55,o(COL.R)); c.path(arc(x,y+s*.55,s*.75,s*.22,0,180),o(COL.R)); c.line(x+s*.25,y-s*.45,x+s*.95,y-s*1.05,o(COL.O,7)); },
    radio(c,x,y,s,o){ c.rect(x-s*.9,y-s*.4,s*1.8,s*1.1,o(COL.B)); c.ellipse(x-s*.42,y+s*.15,s*.33,s*.33,o(COL.B)); c.ellipse(x-s*.42,y+s*.15,s*.12,s*.12,o(COL.W,4)); c.line(x+s*.15,y-s*.1,x+s*.7,y-s*.1,o(COL.Y)); c.ellipse(x+s*.42,y+s*.35,s*.15,s*.15,o(COL.O)); c.line(x+s*.6,y-s*.4,x+s*.9,y-s*1.05,o(COL.W)); },
    guitar(c,x,y,s,o){ c.ellipse(x,y+s*.55,s*.55,s*.45,o(COL.O)); c.ellipse(x,y,s*.4,s*.32,o(COL.O)); c.ellipse(x,y+s*.35,s*.15,s*.15,o(COL.W,4)); c.rect(x-s*.1,y-s*1.05,s*.2,s*.8,o(COL.O)); c.line(x,y-s,x,y+s*.75,o(COL.B,4)); },
    flute(c,x,y,s,o){ c.rect(x-s,y-s*.13,s*2,s*.26,o(COL.Y)); [-.2,.1,.4,.7].forEach(a => c.ellipse(x+a*s,y,s*.05,s*.05,o(COL.W,4))); c.line(x-s*.75,y-s*.13,x-s*.6,y+s*.02,o(COL.W,4)); },
    leaf(c,x,y,s,o){ c.path([[0,1],[0,.55]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O,8)); [[0,-.3,.5],[-.5,.15,.35],[.5,.15,.35]].forEach(([a,b,r]) => c.ellipse(x+a*s,y+b*s,r*s,r*s*.85,o(COL.Y))); [-.5,-.15].forEach(b => c.path(arc(x+s*1.1,y+b*s,s*.3,s*.1,180,360),o(COL.W,4))); },
    sun(c,x,y,s,o){ c.ellipse(x,y,s*.55,s*.55,o(COL.Y,8)); for(let i=0;i<8;i++){ const a = i*Math.PI/4; c.line(x+Math.cos(a)*s*.72,y+Math.sin(a)*s*.72,x+Math.cos(a)*s,y+Math.sin(a)*s,o(COL.Y,7)); } },
    moon(c,x,y,s,o){ const a = arc(x,y,s*.75,s*.75,-70,-290,26); c.path(a.concat(arc(x+s*.35,y,s*.62,s*.71,-262,-98,20)).concat([a[0]]),o(COL.W,7)); },
    lens(c,x,y,s,o){ c.ellipse(x-s*.15,y-s*.2,s*.6,s*.6,o(COL.B,8)); c.line(x+s*.28,y+s*.24,x+s*.85,y+s*.85,o(COL.O,12)); },
    mortar(c,x,y,s,o){ c.path([[-.8,-.3],[-.55,.55],[.55,.55],[.8,-.3]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.W)); c.ellipse(x,y-s*.3,s*.8,s*.2,o(COL.W)); c.line(x-s*.55,y+s*.7,x+s*.55,y+s*.7,o(COL.W,9)); c.line(x+s*.1,y-s*.25,x+s*.55,y-s*1.05,o(COL.O,12)); },
    house(c,x,y,s,o){ c.rect(x-s*.7,y-s*.1,s*1.4,s,o(COL.Y)); c.path([[-.95,-.1],[0,-.9],[.95,-.1],[-.95,-.1]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.R)); c.rect(x-s*.18,y+s*.35,s*.36,s*.55,o(COL.O)); },
    hand(c,x,y,s,o){ c.path([[-.4,.9],[-.45,.1],[-.8,-.25],[-.62,-.42],[-.32,-.12],[-.32,-.85],[-.12,-.85],[-.08,-.2],[-.04,-.98],[.16,-.98],[.16,-.2],[.24,-.85],[.42,-.8],[.38,-.1],[.5,-.6],[.66,-.5],[.5,.4],[.35,.9]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O,5)); },
    push(c,x,y,s,o){ c.path([[-.35,-.9],[-.4,-.1],[-.78,.25],[-.62,.42],[-.32,.12],[-.32,.85],[-.12,.85],[-.08,.2],[-.04,.98],[.16,.98],[.16,.2],[.24,.85],[.42,.8],[.38,.1],[.5,.6],[.66,.5],[.5,-.4],[.35,-.9]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.O,5)); }, /* มือคว่ำ ปลายนิ้วลง */
    tree(c,x,y,s,o){ c.path([[x,y+s],[x,y+s*.55]],o(COL.O,8)); [[0,-.3,.5],[-.5,.15,.35],[.5,.15,.35]].forEach(([a,b,r]) => c.ellipse(x+a*s,y+b*s,r*s,r*s*.85,o(COL.Y))); },
    gib(c,x,y,s,o){ c.path(arc(x,y,s*.7,s*.7,90,270).concat(arc(x,y,s*.42,s*.7,-90,90)),o(COL.W,6)); c.ellipse(x-s*.25,y-s*.15,s*.1,s*.1,o(COL.W,3)); c.ellipse(x+s*.05,y+s*.25,s*.13,s*.12,o(COL.W,3)); }, /* ดวงจันทร์ค่อนดวง ด้านสว่างหันหาดวงอาทิตย์ทางซ้าย */
    eye(c,x,y,s,o){ c.path(arc(x,y+s*.35,s,s*.85,200,340).concat(arc(x,y-s*.35,s,s*.85,20,160)).concat([arc(x,y+s*.35,s,s*.85,200,340)[0]]),o(COL.W)); c.ellipse(x,y,s*.28,s*.28,o(COL.B,8)); },
    sheet(c,x,y,s,o){ c.rect(x-s*.7,y-s*.9,s*1.4,s*1.8,o(COL.W)); [-.45,-.1,.25].forEach(b => c.line(x-s*.45,y+b*s,x+s*.45,y+b*s,o(COL.B,4))); },
    pencil(c,x,y,s,o){ c.path([[-.95,.2],[.55,.2],[.95,0],[.55,-.2],[-.95,-.2],[-.95,.2]].map(([a,b]) => [x+a*s,y+b*s]),o(COL.Y)); c.line(x+s*.55,y-s*.2,x+s*.55,y+s*.2,o(COL.Y)); c.line(x-s*.7,y-s*.2,x-s*.7,y+s*.2,o(COL.R)); },
  };
  S.has = k => !!P[k] || k in K.THING || k==='kid';
  const draw = S.draw = (c, k, x, y, s, p=1, col) => {
    if(p<=0) return;
    if(typeof k==='function') return k(c,x,y,s,p);
    if(!col && c.pic(k,x,y,s,{ p })) return;
    if(P[k]) return P[k](c,x,y,s,(d,w=6) => ({ c:col||d, w:s<45?Math.max(3,w*.65):w, p }));
    if(k==='kid') return K.kid(c,x,y+s,s*2,col||COL.B,p);
    K.thing(c,k,x,y,s,p,col);
  };
  /* แถวของสิ่งของพร้อมชื่อ [[รูป,ชื่อ,สี?],..] */
  S.row = (c, a, p, o={}) => { const n = a.length, w = 960/n, s = o.s||[0,130,115,95,76,62][n], y = o.y||300; if(o.t) c.text(o.t, 500, o.ty||95, { size:o.tz||56, c:o.tc||COL.Y, p:K.sub(p,0,n+1) });
    a.forEach(([k,t,col,tint],i) => { const x = 20+w*(i+.5), q = K.sub(p,i+(o.t?.6:0),n+(o.t?.6:0)); draw(c,k,x,y,s,q,tint?col:undefined); if(t) t.split('|').forEach((z,j) => c.text(z, x, y+s+72+j*48, { size:o.z||[0,54,50,42,36,30][n], c:col||COL.W, p:q })); }); };

  /* คำถามท้ายซิม: opts[0] ถูก */
  S.ask = (g, L, q, opts, hint, ok) => { g.tell(q, 'กดปุ่มคำตอบด้านล่าง'); g.acts.replaceChildren(...mix(opts).map(t => L.button(t,'pick',() => t===opts[0] ? ok() : g.tell(hint)))); };

  /* ซิมจัดกลุ่ม: rounds [{ t, bins:[ชื่อ], pool:[{k,n,b,why}], n }] แตะกลุ่มที่ถูกให้สิ่งที่อยู่ด้านบน */
  S.bins = (id, title, rounds, end) => (box, L) => {
    const g = L.stage(box, title+' แตะกลุ่มด้านล่าง', true), b = CHALK.board(g.cv); let r, at, q, hit, bad, timer = 0;
    const rd = () => rounds[r], W = () => 1000/rd().bins.length;
    const paint = () => b.draw(c => { const n = rd().bins.length, w = W();
      rd().bins.forEach((t,i) => { c.rect(i*w+14,300,w-28,280,{ c:hit===i?(bad?COL.R:COL.Y):COL.W, w:hit===i?8:5 }); c.text(t, (i+.5)*w, 352, { size:n>3?32:n>2?36:44, c:COL.Y });
        const got = q.slice(0,at).filter(x => x.b===i), per = Math.max(2,Math.floor((w-40)/86)); got.forEach((x,j) => draw(c, x.k, (i+.5)*w+((j%per)-(Math.min(per,got.length)-1)/2)*84, 420+Math.floor(j/per)*90, 32)); });
      if(at<q.length){ draw(c, q[at].k, 330, 150, 88); c.text(q[at].n, 470, 168, { size:q[at].n.length>13?38:50, align:'left' }); c.text((at+1)+' / '+q.length, 90, 60, { size:38, c:COL.O }); } else c.text('จัดกลุ่มครบแล้ว', 500, 180, { size:72, c:COL.Y }); });
    const say = () => at<q.length ? g.tell(q[at].n+' อยู่กลุ่มใด', rd().t+' แล้วแตะกลุ่มด้านล่าง', 'กลุ่มใด') : g.tell(r<rounds.length-1 ? 'ครบแล้ว ต่อไปลองจัดกลุ่มอีกแบบ' : 'ครบแล้ว '+end);
    function load(i){ clearTimeout(timer); timer = 0; r = i; at = 0; hit = null; bad = false; const bs = rd().bins.length, all = mix(rd().pool), must = [...Array(bs)].map((_,k) => all.find(x => x.b===k)); q = mix(must.concat(all.filter(x => !must.includes(x)).slice(0,rd().n-bs))); g.acts.replaceChildren(L.button('เริ่มใหม่','',() => load(0))); say(); paint(); }
    g.cv.onpointerdown = e => { if(at>=q.length || timer) return; const [x,y] = b.pos(e); if(y<290) return; hit = Math.min(rd().bins.length-1,Math.max(0,Math.floor(x/W())));
      if(hit!==q[at].b){ bad = true; paint(); g.tell('ยังไม่ใช่ '+(q[at].hint||q[at].why)); return; }
      bad = false; paint(); g.tell('ถูกแล้ว '+q[at].why); timer = setTimeout(() => { timer = 0; at++; hit = null; if(at===q.length){ if(r<rounds.length-1) g.acts.replaceChildren(L.button('จัดกลุ่มอีกแบบ ›','main',() => load(r+1))); else { L.done(id,title); g.acts.replaceChildren(L.button('เล่นใหม่','main',() => load(0))); } } say(); paint(); }, 1500); };
    load(0); window.__sim = { get s(){ return { kind:'bins', r, rounds:rounds.length, at, n:q.length, x:at<q.length?(q[at].b+.5)*W():0, bins:rd().bins.length, busy:!!timer }; } };
    return () => { clearTimeout(timer); b.stop(); };
  };
  /* ซิมลองทำ: items [{ q, o:[ถูก,ลวง..], h คำใบ้, d(c,p) ภาพก่อนลอง p=0 ลองแล้ว p=0..1, say ผลที่ได้, ms }] */
  S.quiz = (id, title, items, end) => (box, L) => {
    const g = L.stage(box, title, true), b = CHALK.board(g.cv); let at = 0, st = 'ask', busy = false;
    const it = () => items[at];
    const load = i => { at = i; st = 'ask'; busy = false; b.draw(c => it().d(c,0)); S.ask(g, L, it().q, it().o, it().h, run); };
    const run = () => { busy = true; st = 'done'; g.acts.replaceChildren(); g.tell('ถูกแล้ว '+it().say); b.play(it().ms||1800, (c,p) => it().d(c,p), () => { busy = false; const last = at===items.length-1; if(last){ L.done(id,title); g.tell('ถูกแล้ว '+it().say+' '+end); } g.acts.replaceChildren(L.button(last?'เล่นใหม่':'ต่อไป ›','main',() => load(last?0:at+1))); }); };
    load(0); window.__sim = { get s(){ return { kind:'quiz', at, n:items.length, st, busy, ans:it().o[0] }; } };
    return () => b.stop();
  };
  /* ซิมแตะเลือกให้ครบ: rounds [{ q, bg(c,p) , spots:[{x,y,r,ok,d(c,x,y,on),why}], say }] แตะเลือก แล้วกดตรวจ */
  S.tap = (id, title, rounds, end) => (box, L) => {
    const g = L.stage(box, title, true), b = CHALK.board(g.cv); let r = 0, on, st = 'ask';
    const rd = () => rounds[r], paint = (c,p=0) => { rd().bg(c,p); rd().spots.forEach((s,i) => { s.d(c,s.x,s.y,on[i]); if(on[i]) c.ellipse(s.x,s.y,s.r,s.r,{ c:COL.Y, w:7 }); }); };
    const load = i => { r = i; on = rd().spots.map(() => false); st = 'ask'; b.draw(c => paint(c)); g.tell(rd().q, rd().how||'แตะเลือกบนกระดาน แล้วกดปุ่ม ตรวจคำตอบ'); g.acts.replaceChildren(L.button('ตรวจคำตอบ','main',check)); };
    const check = () => { const w = rd().spots.findIndex((s,i) => on[i]!==!!s.ok); if(w>=0){ g.tell(rd().spots[w].why); return; } st = 'done'; g.tell('ถูกแล้ว '+rd().say); g.acts.replaceChildren();
      b.play(1600, paint, () => { const last = r===rounds.length-1; if(last){ L.done(id,title); g.tell('ถูกแล้ว '+rd().say+' '+end); } g.acts.replaceChildren(L.button(last?'เล่นใหม่':'ต่อไป ›','main',() => load(last?0:r+1))); }); };
    g.cv.onpointerdown = e => { if(st!=='ask') return; const [x,y] = b.pos(e), i = rd().spots.findIndex(s => Math.hypot(s.x-x,s.y-y)<s.r+14); if(i<0) return; on[i] = !on[i]; b.draw(c => paint(c)); };
    load(0); window.__sim = { get s(){ return { kind:'tap', r, n:rounds.length, st, spots:rd().spots.map((s,i) => [s.x,s.y,!!s.ok,on[i]]) }; } };
    return () => b.stop();
  };
  /* คลื่นเสียงรอบจุด และรอยสั่น */
  S.wave = (c, x, y, r0, r1, n, p=1, col=COL.B) => { for(let i=0;i<n;i++){ const q = clamp(p*n-i); if(q>0) c.ellipse(x,y,(r0+(r1-r0)*i/Math.max(1,n-1)),(r0+(r1-r0)*i/Math.max(1,n-1)),{ c:col, w:5, p:q, f:0 }); } };
  S.shake = (c, x, y, s, p=1) => { if(p<=0) return; [[-1,180],[1,0]].forEach(([d,a]) => [1.15,1.45].forEach((k,i) => c.path(arc(x,y,s*k,s*k,a-28,a+28,8),{ c:COL.B, w:6, p:clamp(p*2-i) }))); };
  /* หินชอล์ก r = { s:'กลมมน'|'แบน'|'เหลี่ยม', t:'เรียบ'|'เป็นจุด'|'เป็นลาย'|'เป็นรู', c:สี } bare = ไม่วาดเนื้อหิน */
  S.rock = (r, bare) => (c, x, y, s, p=1) => { const o = { c:r.c||COL.W, w:s<45?4:7, p }, k = r.s==='แบน'?.42:.8;
    if(r.s==='เหลี่ยม') c.path([[-.8,.7],[-.95,-.1],[-.3,-.8],[.55,-.7],[.95,.05],[.65,.72],[-.8,.7]].map(([a,b]) => [x+a*s,y+b*s]),o); else c.ellipse(x,y,s*.95,s*k,o);
    if(!bare && p>=1) S.tex(c, r.t, x, y, s*.62, s*(r.s==='แบน'?.24:.46), r.c); };
  S.tex = (c, t, x, y, w, h, col=COL.W) => { const q = Math.max(3,w*.07);
    if(t==='เป็นจุด') [[-.8,-.1],[-.4,.7],[-.3,-.7],[.05,.05],[.4,-.75],[.45,.65],[.85,0]].forEach(([a,b]) => c.ellipse(x+a*w,y+b*h,q*.5,q*.5,{ c:COL.Y, w:q }));
    if(t==='เป็นลาย') [-.7,0,.7].forEach(b => c.path([...Array(9)].map((_,i) => [x+(i/4-1)*w*.9, y+b*h+Math.sin(i*1.5)*h*.13]),{ c:COL.B, w:Math.max(3,q*.8) }));
    if(t==='เป็นรู') [[-.7,.1,1],[-.15,-.55,1.3],[.05,.55,1],[.55,-.1,1.5]].forEach(([a,b,r]) => c.ellipse(x+a*w,y+b*h,q*1.5*r,q*1.1*r,{ c:COL.O, w:Math.max(3,q*.7) })); };
  /* หน้าบทเรียน: topics [{name,sum,steps:[[คำบอก,ฉาก(c,p),ms?]]}] */
  S.start = (o, topics) => addEventListener('DOMContentLoaded', () => LESSON.start(Object.assign({ subject:'วิทยาศาสตร์', topics:topics.map((t,i) => ({ no:String(i+1), name:t.name, sum:t.sum, steps:t.steps.map(s => ({ say:s[0], ms:s[2]||1800 })), draw:(c,P,s) => t.steps[s][1](c,P(s)) })) }, o)));
})(typeof window==='undefined' ? globalThis : window);
