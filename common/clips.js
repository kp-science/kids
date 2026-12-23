/* ============================================================
   การ์ด "ดูคลิป" ในขั้นเข้าใจของบทเรียนเล่ม 2 (คลิปอยู่บน Vimeo)
   ใส่ไฟล์นี้ก่อน chN-sims.js · ไม่ต้องแก้ lesson.js : คอยดูว่าขั้นเข้าใจเปิดเรื่องไหน แล้วแทรกการ์ดใต้ชื่อเรื่อง
   ตัววิดีโอโหลดเมื่อแตะเท่านั้น พอคลิปจบจะปิดตัวเล่นกลับเป็นภาพปก เด็กจะได้ไม่เห็นคลิปแนะนำของคนอื่น
   ============================================================ */
(function(){
  /* เลขคลิป: [รหัส Vimeo, ชื่อ, วินาที] */
  const V = {
    1:[1257378940, "อยู่ตรงไหน บอกให้ชัด", 51],
    2:[1257379054, "อันดับที่เท่าไร", 49],
    3:[1257379025, "ทรงต่าง ๆ รอบตัวเรา", 52],
    4:[1257379031, "รูปนี้มีกี่ด้าน กี่มุม", 53],
    5:[1257378989, "ตัวต่อไปคือรูปอะไร", 60],
    6:[1257379056, "นับเลขถึงหนึ่งร้อย", 46],
    7:[1257379061, "เลขสี่ มีค่าเท่าไร", 48],
    8:[1257379071, "จำนวนไหนมากกว่า", 62],
    9:[1257379090, "จำนวนต่อไปคืออะไร", 63],
    10:[1257379093, "อันไหนยาวกว่า", 54],
    11:[1257379097, "วัดเป็นเซนติเมตร", 49],
    12:[1257379105, "ของยาว ๆ วัดเป็นเมตร", 53],
    13:[1257379144, "บวกแบบไม่ทด", 59],
    14:[1257379145, "บวกแบบมีทด", 47],
    15:[1257379146, "ตั้งบวก", 53],
    16:[1257379147, "ลบแบบไม่กระจาย", 52],
    17:[1257379204, "ลบแบบมีกระจาย", 49],
    18:[1257379213, "ตั้งลบ", 51],
    19:[1257379188, "ช่องว่างคือเลขอะไร", 63],
    20:[1257379216, "ใช้บวกหรือใช้ลบ", 53],
    21:[1257379240, "รวม เหลือ หายไป", 63],
    22:[1257379255, "มากกว่า น้อยกว่า อยู่เท่าไร", 68],
    23:[1257379261, "ของชิ้นนี้ทำจากอะไร", 57],
    24:[1257379266, "ลองกด ลองดึง ลองมอง", 52],
    25:[1257379276, "จัดกลุ่มแล้วเลือกใช้", 56],
    26:[1257379275, "เสียงเกิดจากการสั่น", 75],
    27:[1257379319, "เสียงไปทางไหนบ้าง", 50],
    28:[1257379331, "นักสำรวจหิน", 57],
    29:[1257379341, "บนฟ้ามีอะไรบ้าง", 51],
    30:[1257379306, "กลางวันดาวหายไปไหน", 53],
    31:[1257489619, "แต่งโจทย์จากภาพ", 58],
    32:[1257489618, "แต่งเรื่องจากตัวเลข", 55] };
  /* หน้า: { ลำดับเรื่อง (เริ่มที่ 1): [เลขคลิป] } */
  const MAP = {
    ch8:{1:[1],2:[2],3:[1,2]}, ch9:{1:[3],2:[3],3:[4],4:[4],7:[5],8:[5],9:[5]},
    ch10:{1:[6],2:[6],3:[6],4:[6],5:[7],6:[7],7:[8],8:[8],9:[9],10:[9],11:[9]},
    ch11:{1:[10],2:[10],3:[10],4:[11],5:[11],6:[12],7:[12],8:[12],9:[12]},
    ch12:{1:[13],2:[13],3:[14],4:[15],5:[15]}, ch13:{1:[16],2:[16],3:[17],4:[17],5:[18],6:[18],7:[19],8:[19],9:[19]},
    ch14:{1:[20],2:[20],3:[20],4:[20],5:[21],6:[22],7:[22],8:[21],9:[21],10:[31],11:[32]},
    u3c1:{1:[23],2:[23],3:[24],4:[24],5:[25],6:[25]}, u3c2:{1:[26],2:[26],3:[27],4:[27]}, u4c1:{1:[28],2:[28],3:[28]}, u4c2:{1:[29],2:[29],3:[30]}
  };
  /* เรื่องที่เอาคลิปของเรื่องก่อนมาให้ดูซ้ำ ติดป้าย "ทบทวน" */
  const AGAIN = { ch8:[3] };
  const key = (location.pathname.split('/').pop()||'').replace('.html','');
  const page = MAP[key], list = document.querySelector('#list'); if(!page || !list) return;
  const css = document.createElement('style');
  css.textContent = '.clip{background:#fff;border-radius:24px;padding:12px;margin:0 0 14px;box-shadow:0 6px 18px rgba(58,51,80,.08)}'+
    '.clip .scr{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;border-radius:16px;overflow:hidden;background:#FFFBF4;cursor:pointer}'+
    '.clip img,.clip iframe{position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:cover}'+
    '.clip .pl{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:#C0587A;box-shadow:0 6px 18px rgba(58,51,80,.3)}'+
    '.clip .pl::after{content:"";position:absolute;left:33px;top:24px;border:18px solid transparent;border-left:28px solid #fff;border-right:0}'+
    ".clip p{font:700 1.1rem/1.5 'Mali',sans-serif;margin:10px 6px 2px}.clip small{font-weight:400;color:#6E6785;margin-left:8px}"+
    '.clip em{font-style:normal;font-size:.9rem;background:#FFF5DC;color:#8A5A15;border-radius:999px;padding:3px 12px;margin-right:8px}'+
    '@media(min-width:700px){.clip{max-width:640px;margin-left:auto;margin-right:auto}}';
  document.head.append(css);
  const T = s => s<60 ? s+' วินาที' : Math.floor(s/60)+' นาที'+(s%60 ? ' '+s%60+' วินาที' : '');
  function card(n, again){
    const [id,name,sec] = V[n], box = document.createElement('div'); box.className = 'clip';
    const note = document.createElement('p');
    const cover = () => { const b = document.createElement('button'); b.type = 'button'; b.className = 'scr'; b.setAttribute('aria-label','ดูคลิป '+name);
      b.innerHTML = '<img alt="" src="../img/clips/'+String(n).padStart(2,'0')+'.webp"><span class="pl"></span>'; b.onclick = play; box.replaceChildren(b, note); note.innerHTML = (again ? '<em>ทบทวน</em>' : '')+'🎬 '+name+'<small>'+T(sec)+'</small>'; };
    function play(){
      if(!navigator.onLine){ note.textContent = 'ดูคลิปต้องต่ออินเทอร์เน็ตก่อนนะ'; return; }
      const s = document.createElement('div'), f = document.createElement('iframe'); s.className = 'scr';
      f.src = 'https://player.vimeo.com/video/'+id+'?autoplay=1&dnt=1&title=0&byline=0&portrait=0&playsinline=1'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = name;
      s.append(f); box.replaceChildren(s, note);
    }
    box.end = w => { const f = box.querySelector('iframe'); if(f && f.contentWindow===w){ if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); cover(); } };
    cover(); return box;
  }
  addEventListener('message', e => {
    if(e.origin!=='https://player.vimeo.com') return; let d = e.data; if(typeof d==='string'){ try{ d = JSON.parse(d); }catch(x){ return; } }
    if(d.event==='ready') ['ended','finish'].forEach(v => e.source.postMessage(JSON.stringify({ method:'addEventListener', value:v }), e.origin));
    else if(d.event==='ended' || d.event==='finish') document.querySelectorAll('.clip').forEach(c => c.end(e.source));
  });
  function put(){
    if(!document.querySelector('#tabs button:nth-child(2).on') || list.querySelector('.clip')) return;
    const nums = [...list.querySelectorAll('.nums button')], i = nums.findIndex(b => b.classList.contains('on')), at = list.querySelector('.tname'); if(i<0 || !at) return;
    at.parentElement.after(...(page[i+1]||[]).filter(n => V[n][0]).map(n => card(n, (AGAIN[key]||[]).includes(i+1))));
  }
  new MutationObserver(put).observe(list, { childList:true }); put();
})();
