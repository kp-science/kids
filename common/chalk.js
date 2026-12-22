/* ============================================================
   กระดานชอล์ก วาดสดในเบราว์เซอร์ ใช้ได้ทุกบทเรียน (ไม่มีเน็ตก็ใช้ได้)
   const b = CHALK.board(canvas, 1000, 600);   พิกัดในกระดาน ไม่ใช่พิกเซลจอ
   b.draw(c => { c.path([[x,y],...],{c,w,p}); c.text('40',x,y,{size,c,p}); c.stick(x,y); c.bundle(x,y); });
   b.play(ms, (c,p) => {...})   วาดเคลื่อนไหว p = 0..1 แล้วหยุด (ไม่วาดซ้ำตอนนิ่ง ไม่กินแบต)
   สี: W ขาว = เส้นหลัก · Y เหลือง = สำคัญ/คำตอบ · B ฟ้า · O ส้ม = กำลังดู · R แดงอ่อน = เชือก/จุดผิด
   ============================================================ */
(function(){
  const S = 1.5, FONT = "'Mali','Noto Sans Thai Looped',sans-serif";
  /* <html data-board="paper"> = กระดาษครีม หมึกสี และภาพวาดสีจาก common/pics.js · ไม่ใส่ = กระดานเขียวแบบเดิม */
  const PAPER = document.documentElement.dataset.board==='paper';
  const COL = PAPER ? { W:'#4A3A35', Y:'#BC7600', B:'#2B78B5', O:'#D95A1E', R:'#CF4455' } : { W:'#EEF2EA', Y:'#FFE58A', B:'#A9D8FF', O:'#FFB067', R:'#FF9C9C' };
  /* สีระบายคู่กับสีเส้น (บนกระดาษ) · รูปปิดทุกรูประบายจาง ๆ ให้เอง ใส่ f เพื่อระบายเต็ม หรือ f:0 เพื่อไม่ระบาย */
  const PAL = { [COL.W]:'#FFFDF6', [COL.Y]:'#F9DA7C', [COL.B]:'#A3D0EA', [COL.O]:'#F5B27A', [COL.R]:'#F0989C' };
  const tone = (col,k=1) => { const h = PAL[col]||col; return '#'+[1,3,5].map(i => { const v = parseInt(h.substr(i,2),16); return Math.round(k>1 ? v+(255-v)*(k-1) : v*k).toString(16).padStart(2,'0'); }).join(''); };
  /* แผ่นภาพรวม: โหลดเฉพาะแผ่นที่หน้านี้เรียกใช้ โหลดเสร็จแล้ววาดกระดานซ้ำ */
  const BASE = document.currentScript ? new URL('../img/pics/', document.currentScript.src).href : '../img/pics/', SHEET = {}, redraw = new Set();
  function find(n){ if(!PAPER || !window.PICS) return null;
    for(const k in PICS) if(PICS[k][n]){ let s = SHEET[k];
      if(!s){ s = SHEET[k] = { im:new Image(), ok:0 }; s.im.onload = () => { s.ok = 1; redraw.forEach(f => f()); }; s.im.onerror = () => { s.ok = -1; redraw.forEach(f => f()); }; s.im.src = BASE+k+'.webp'; }
      return s.ok<0 ? null : { m:PICS[k][n], s }; }
    return null; }
  const rs = n => { const x = Math.sin(n*127.1+3.7)*43758.5453; return x-Math.floor(x); };
  const clamp = v => Math.max(0, Math.min(1, v));
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cache = {};
  function mk(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  /* แผ่นพื้น เม็ดชอล์ก และชั้นเส้น ใช้ร่วมกันทุกกระดานที่ขนาดเท่ากัน ประหยัดหน่วยความจำไอแพด */
  function sheets(W, H){
    const k = W+'x'+H; if(cache[k]) return cache[k];
    const w = W*S, h = H*S, noise = mk(w,h), back = mk(w,h);
    let g = noise.getContext('2d'), im = g.createImageData(w,h), s = 11;
    for(let i=3;i<im.data.length;i+=4){ s = s*16807%2147483647; const r = s/2147483647; im.data[i] = PAPER ? (r<.2?70:r<.5?25:0) : r<.2?165:r<.5?75:10; }
    g.putImageData(im,0,0);
    g = back.getContext('2d'); g.fillStyle = PAPER?'#FDF6E8':'#2B4A3A'; g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){ const x = rs(i+50)*w, y = rs(i+90)*h, r = 90+170*rs(i+7);   /* รอยลบกระดาน (ไม่ใช้ filter เพราะ Safari ไม่มี) */
      const q = g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,'rgba(255,255,255,.045)'); q.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle = q; g.fillRect(x-r,y-r,2*r,2*r); }
    return cache[k] = { noise, back, lay: mk(w,h) };
  }
  function part(pts, p){
    if(p>=1) return pts;
    const seg = pts.slice(1).map((q,i) => Math.hypot(q[0]-pts[i][0], q[1]-pts[i][1]));
    let left = seg.reduce((a,b)=>a+b,0)*p; const out = [pts[0]];
    for(let i=0;i<seg.length;i++){
      if(left>=seg[i]){ out.push(pts[i+1]); left -= seg[i]; continue; }
      const u = seg[i] ? left/seg[i] : 0; out.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u, pts[i][1]+(pts[i+1][1]-pts[i][1])*u]); break;
    }
    return out;
  }
  function board(cv, W=1000, H=600){
    cv.width = W*S; cv.height = H*S; cv.style.aspectRatio = W+'/'+H;
    const main = cv.getContext('2d'), sh = sheets(W,H), g = sh.lay.getContext('2d');
    let raf = 0, last = null;
    const c = {
      W, H, COL,
      path(pts, o={}){
        const p = o.p==null ? 1 : clamp(o.p); if(p<=0 || pts.length<2) return;
        const q = part(pts, p), j = o.j==null ? 1.5 : o.j;
        const e = pts[pts.length-1], shut = pts.length>3 && Math.hypot(e[0]-pts[0][0],e[1]-pts[0][1])<1;
        if(PAPER && o.f!==0 && (o.f || shut)){ g.globalAlpha = p*(o.a==null?1:o.a)*(o.f?1:o.c&&o.c!==COL.W?.16:.05); g.fillStyle = o.f||o.c||COL.W; g.beginPath(); pts.forEach(([x,y]) => g.lineTo(x,y)); g.fill(); }
        g.strokeStyle = o.c||COL.W; g.lineWidth = o.w||6; g.lineCap = g.lineJoin = 'round'; g.globalAlpha = .8*(o.a==null?1:o.a);
        for(let k=0;k<2;k++){ g.beginPath();
          q.forEach(([x,y],i) => g.lineTo(x+(rs(i+k*97)-.5)*2*j, y+(rs(i*3+k*31+7)-.5)*2*j)); g.stroke(); }
        g.globalAlpha = 1;
      },
      /* ภาพสี: คืน false ถ้าไม่มีภาพนี้ (ผู้เรียกจะวาดเส้นแทน) · flip = กลับซ้ายขวา · ค่อย ๆ โผล่ตาม p */
      pic(n,x,y,s,o={}){ const q = find(n); if(!q) return false; const p = o.p==null?1:clamp(o.p); if(p<=0 || !q.s.ok) return true;
        const m = q.m, k = s/m[6]*(.82+.18*p); g.save(); g.globalAlpha = Math.min(1,p*1.6)*(o.a==null?1:o.a); g.translate(x,y); g.scale(o.flip?-k:k,k); g.drawImage(q.s.im,m[0],m[1],m[2],m[3],-m[4],-m[5],m[2],m[3]); g.restore(); return true; },
      /* ส่องขยายกลางภาพในวงกลมรัศมี r · k = กี่เท่าของขนาด s */
      peek(n,x,y,r,s,k){ g.save(); g.beginPath(); g.arc(x,y,r,0,7); g.clip(); const ok = c.pic(n,x,y,s*k); g.restore(); return ok; },
      line(x1,y1,x2,y2,o){ const n = Math.max(1, Math.round(Math.hypot(x2-x1,y2-y1)/60));
        c.path([...Array(n+1)].map((_,i) => [x1+(x2-x1)*i/n, y1+(y2-y1)*i/n]), o); },
      rect(x,y,w,h,o){ c.path([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]], o); },
      ellipse(x,y,rx,ry,o){ if(PAPER) o = Object.assign({ j:.5 }, o); c.path([...Array(37)].map((_,i) => { const a = -Math.PI/2+i*Math.PI/18; return [x+rx*Math.cos(a), y+ry*Math.sin(a)]; }), o); },
      hop(x1,x2,y,h,o={}){ const p = o.p==null?1:clamp(o.p);
        c.path([...Array(21)].map((_,i) => [x1+(x2-x1)*i/20, y-h*Math.sin(Math.PI*i/20)]), o);
        if(p>=1){ const d = x2>x1?1:-1; c.path([[x2-d*17,y-17],[x2,y],[x2+d*5,y-23]], Object.assign({},o,{j:.6})); } },
      arrow(x1,y1,x2,y2,o={}){ const p = o.p==null?1:clamp(o.p); c.line(x1,y1,x2,y2,o);
        if(p>=1){ const a = Math.atan2(y2-y1,x2-x1), q = r => [x2-20*Math.cos(a+r), y2-20*Math.sin(a+r)]; c.path([q(.5),[x2,y2],q(-.5)], Object.assign({},o,{j:.6})); } },
      text(t,x,y,o={}){
        const p = o.p==null?1:clamp(o.p); if(p<=0) return; const z = o.size||48;
        g.save(); g.font = '700 '+z+'px '+FONT; g.textAlign = o.align||'center'; g.fillStyle = o.c||COL.W; g.globalAlpha = o.a==null?1:o.a;
        if(p<1){ const w = g.measureText(t).width+z, x0 = g.textAlign==='left' ? x-z/2 : g.textAlign==='right' ? x-w+z/2 : x-w/2;
          g.beginPath(); g.rect(x0, y-z*1.8, w*p, z*2.8); g.clip(); }
        g.fillText(t,x,y); g.restore();
      },
      stick(x,y,o={}){ const h = (o.h||66)/2, r = o.r||0;
        if(PAPER){ const w = o.w||8, q = [-1,0,1].map(k => [x+Math.sin(r)*h*k, y+h*k]); c.path(q,{ c:w>6?COL.W:'#8A5F38', w:w+(w>6?3.4:1.7), p:o.p, j:.3 }); g.globalAlpha = 1; c.path(q,{ c:o.c===COL.W||!o.c?'#EBCB9C':o.c===COL.Y?'#F0BE5E':tone(o.c,.94), w:w-.4, p:o.p, j:.3 }); return; }
        c.path([-1,-.5,0,.5,1].map(k => [x+Math.sin(r)*h*k, y+h*k]), { c:o.c||COL.W, w:o.w||8, p:o.p }); },
      /* มัดสิบ: ไม้ 10 แท่งนับได้จริง x,y = กึ่งกลางมัด กว้างราว 11*gap */
      bundle(x,y,o={}){ const k = o.gap||12, h = o.h||84, p = o.p==null?1:clamp(o.p);
        for(let i=0;i<10;i++) c.stick(x+(i-4.5)*k, y, { h, c:o.c||COL.Y, w:k*.62, p:clamp(p*3-i*.2) });
        c.path([[x-5.6*k,y],[x,y+4],[x+5.6*k,y]], { c:COL.R, w:Math.max(5,k*.8), p:clamp(p*3-2) }); },
    };
    function paint(fn, p){
      g.setTransform(S,0,0,S,0,0); g.globalCompositeOperation = 'source-over'; g.clearRect(0,0,W,H); fn(c, p);
      g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = 'destination-out'; g.drawImage(sh.noise,0,0); g.globalCompositeOperation = 'source-over';
      main.drawImage(sh.back,0,0); main.drawImage(sh.lay,0,0);
    }
    const stop = () => { if(raf) cancelAnimationFrame(raf); raf = 0; };
    const api = {
      draw(fn){ stop(); last = () => paint(fn,1); last(); },
      play(ms, fn, done){ stop(); last = () => paint(fn,1);
        if(calm()){ last(); if(done) done(); return; }
        let t0 = 0; const step = t => { t0 = t0||t; const p = clamp((t-t0)/ms); paint(fn,p); if(p<1) raf = requestAnimationFrame(step); else { raf = 0; if(done) done(); } };
        paint(fn,0); raf = requestAnimationFrame(step); },
      stop,
      pos(e){ const r = cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*W, (e.clientY-r.top)/r.height*H]; },
    };
    redraw.forEach(f => { if(!f.cv.isConnected) redraw.delete(f); }); const again = () => { if(last && !raf) last(); }; again.cv = cv; redraw.add(again);
    /* ฟอนต์มาช้ากว่าหน้า: พอมาแล้ววาดภาพล่าสุดซ้ำ */
    if(document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 40px Mali','0123'), document.fonts.load('700 40px Mali','กขค๑๒')]).then(() => { if(last && !raf) last(); }).catch(()=>{});
    return api;
  }
  window.CHALK = { board, COL, rs, clamp, tone, PAPER };
})();
