/* ============================================================
   กระดานชอล์ก วาดสดในเบราว์เซอร์ ใช้ได้ทุกบทเรียน (ไม่มีเน็ตก็ใช้ได้)
   const b = CHALK.board(canvas, 1000, 600);   พิกัดในกระดาน ไม่ใช่พิกเซลจอ
   b.draw(c => { c.path([[x,y],...],{c,w,p}); c.text('40',x,y,{size,c,p}); c.stick(x,y); c.bundle(x,y); });
   b.play(ms, (c,p) => {...})   วาดเคลื่อนไหว p = 0..1 แล้วหยุด (ไม่วาดซ้ำตอนนิ่ง ไม่กินแบต)
   สี: W ขาว = เส้นหลัก · Y เหลือง = สำคัญ/คำตอบ · B ฟ้า · O ส้ม = กำลังดู · R แดงอ่อน = เชือก/จุดผิด
   ============================================================ */
(function(){
  const S = 1.5, FONT = "'Mali','Noto Sans Thai Looped',sans-serif";
  const COL = { W:'#EEF2EA', Y:'#FFE58A', B:'#A9D8FF', O:'#FFB067', R:'#FF9C9C' };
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
    for(let i=3;i<im.data.length;i+=4){ s = s*16807%2147483647; const r = s/2147483647; im.data[i] = r<.2?165:r<.5?75:10; }
    g.putImageData(im,0,0);
    g = back.getContext('2d'); g.fillStyle = '#2B4A3A'; g.fillRect(0,0,w,h);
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
        g.strokeStyle = o.c||COL.W; g.lineWidth = o.w||6; g.lineCap = g.lineJoin = 'round'; g.globalAlpha = .8*(o.a==null?1:o.a);
        for(let k=0;k<2;k++){ g.beginPath();
          q.forEach(([x,y],i) => g.lineTo(x+(rs(i+k*97)-.5)*2*j, y+(rs(i*3+k*31+7)-.5)*2*j)); g.stroke(); }
        g.globalAlpha = 1;
      },
      line(x1,y1,x2,y2,o){ const n = Math.max(1, Math.round(Math.hypot(x2-x1,y2-y1)/60));
        c.path([...Array(n+1)].map((_,i) => [x1+(x2-x1)*i/n, y1+(y2-y1)*i/n]), o); },
      rect(x,y,w,h,o){ c.path([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]], o); },
      ellipse(x,y,rx,ry,o){ c.path([...Array(37)].map((_,i) => { const a = -Math.PI/2+i*Math.PI/18; return [x+rx*Math.cos(a), y+ry*Math.sin(a)]; }), o); },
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
      stick(x,y,o={}){ const h = (o.h||66)/2, r = o.r||0; c.path([-1,-.5,0,.5,1].map(k => [x+Math.sin(r)*h*k, y+h*k]), { c:o.c||COL.W, w:o.w||8, p:o.p }); },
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
    /* ฟอนต์มาช้ากว่าหน้า: พอมาแล้ววาดภาพล่าสุดซ้ำ */
    if(document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 40px Mali','0123'), document.fonts.load('700 40px Mali','กขค๑๒')]).then(() => { if(last && !raf) last(); }).catch(()=>{});
    return api;
  }
  window.CHALK = { board, COL, rs, clamp };
})();
