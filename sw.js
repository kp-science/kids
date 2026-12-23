/* ============================================================
   ตัวช่วยให้เว็บ "ห้องเรียนที่บ้าน" เล่นได้ตอนไม่มีอินเทอร์เน็ต
   ไฟล์นี้สร้างอัตโนมัติ — ห้ามแก้ด้วยมือ ให้รัน  node tools/gen-sw.js  แทน
   วิธีทำงาน: เปิดเว็บครั้งแรกตอนมีเน็ต → เก็บทุกไฟล์ไว้ในเครื่อง → ครั้งต่อไปเปิดจากในเครื่อง
   พออัปเดตเว็บ เลขรุ่นจะเปลี่ยน ตัวนี้จะโหลดชุดใหม่มาเก็บแล้วลบชุดเก่าทิ้ง
   ============================================================ */
const VERSION = '2026-12-23-52484cc1';
const CACHE = 'kids-' + VERSION;
const ASSETS = [
  "./",
  "apple-touch-icon.png",
  "art/paint.html",
  "brain/craft.html",
  "brain/games.html",
  "brain/rhythm.html",
  "brain/treasure-game.js",
  "brain/treasure-levels.js",
  "brain/treasure-models.js",
  "brain/treasure.html",
  "chinese/pinyin-drill.html",
  "common/book-q.js",
  "common/book-sci.js",
  "common/chalk.js",
  "common/clips.js",
  "common/lesson.css",
  "common/lesson.js",
  "common/pics-q.js",
  "common/pics.js",
  "common/progress.js",
  "common/thai-spell.js",
  "english/p1-review.html",
  "english/word-quest.html",
  "favicon.png",
  "img/cards/art_paint_html.webp",
  "img/cards/brain_craft_html.webp",
  "img/cards/brain_games_html_balance.webp",
  "img/cards/brain_games_html_detective.webp",
  "img/cards/brain_games_html_dog.webp",
  "img/cards/brain_games_html_hanoi.webp",
  "img/cards/brain_games_html_memory.webp",
  "img/cards/brain_games_html_odd.webp",
  "img/cards/brain_games_html_pattern.webp",
  "img/cards/brain_games_html_pyramid.webp",
  "img/cards/brain_games_html_simon.webp",
  "img/cards/brain_games_html_slide.webp",
  "img/cards/brain_games_html_sudoku.webp",
  "img/cards/brain_games_html_traffic.webp",
  "img/cards/brain_rhythm_html.webp",
  "img/cards/brain_rhythm_html_eng.webp",
  "img/cards/brain_rhythm_html_times.webp",
  "img/cards/brain_treasure_html.webp",
  "img/cards/chinese_pinyin-drill_html.webp",
  "img/cards/english_p1-review_html.webp",
  "img/cards/english_word-quest_html.webp",
  "img/cards/lab_rainbow-candy_html.webp",
  "img/cards/math_ch10_html_drill.webp",
  "img/cards/math_ch10_html_know.webp",
  "img/cards/math_ch10_html_pass.webp",
  "img/cards/math_ch10_html_try.webp",
  "img/cards/math_exam-prep_html_l1.webp",
  "img/cards/math_exam-prep_html_l2.webp",
  "img/cards/math_exam-prep_html_l3.webp",
  "img/cards/math_exam-prep_html_l4.webp",
  "img/cards/math_exam-prep_html_l5.webp",
  "img/cards/math_p1-review_html.webp",
  "img/cards/math_p1-term1-exam_html.webp",
  "img/cards/science_exam-prep_html_l1.webp",
  "img/cards/science_exam-prep_html_l2.webp",
  "img/cards/science_exam-prep_html_l3.webp",
  "img/cards/science_exam-prep_html_l4.webp",
  "img/cards/science_exam-prep_html_l5.webp",
  "img/cards/science_p1-review_html.webp",
  "img/cards/science_plants-animals-test_html.webp",
  "img/cards/science_unit1-body_html_c1.webp",
  "img/cards/science_unit1-body_html_c2.webp",
  "img/cards/science_unit1-body_html_sum.webp",
  "img/cards/social_cee-quest_html.webp",
  "img/cards/social_citizen-econ-env_html_cv.webp",
  "img/cards/social_citizen-econ-env_html_ec.webp",
  "img/cards/social_citizen-econ-env_html_en.webp",
  "img/cards/social_citizen-econ-env_html_sum.webp",
  "img/cards/social_exam-prep_html_l1.webp",
  "img/cards/social_exam-prep_html_l2.webp",
  "img/cards/social_exam-prep_html_l3.webp",
  "img/cards/social_exam-prep_html_l4.webp",
  "img/cards/social_unit1-buddhism_html.webp",
  "img/cards/social_unit1-quest_html.webp",
  "img/cards/stem_bridge_html.webp",
  "img/cards/stem_circuit_html.webp",
  "img/cards/stem_code_html.webp",
  "img/cards/stem_sink-float_html.webp",
  "img/cards/story_gather-guild_html_lion.webp",
  "img/cards/story_gather-guild_html_pig.webp",
  "img/cards/story_gather-guild_html_rabbit.webp",
  "img/cards/thai_p1-review_html.webp",
  "img/cards/thai_reading-reflect_html.webp",
  "img/clips/01.webp",
  "img/clips/02.webp",
  "img/clips/03.webp",
  "img/clips/04.webp",
  "img/clips/05.webp",
  "img/clips/06.webp",
  "img/clips/07.webp",
  "img/clips/08.webp",
  "img/clips/09.webp",
  "img/clips/10.webp",
  "img/clips/11.webp",
  "img/clips/12.webp",
  "img/clips/13.webp",
  "img/clips/14.webp",
  "img/clips/15.webp",
  "img/clips/16.webp",
  "img/clips/17.webp",
  "img/clips/18.webp",
  "img/clips/19.webp",
  "img/clips/20.webp",
  "img/clips/21.webp",
  "img/clips/22.webp",
  "img/clips/23.webp",
  "img/clips/24.webp",
  "img/clips/25.webp",
  "img/clips/26.webp",
  "img/clips/27.webp",
  "img/clips/28.webp",
  "img/clips/29.webp",
  "img/clips/30.webp",
  "img/clips/31.webp",
  "img/clips/32.webp",
  "img/clips/gg-duo.webp",
  "img/clips/gg-lion.webp",
  "img/clips/gg-pig.webp",
  "img/clips/gg-rabbit.webp",
  "img/kid-full.webp",
  "img/kid.webp",
  "img/pics/draw.webp",
  "img/pics/mini.webp",
  "img/pics/rocks.webp",
  "img/pics/stones.webp",
  "img/sci/bird.webp",
  "img/sci/buffalo.webp",
  "img/sci/croc.webp",
  "img/sci/dog.webp",
  "img/sci/elephant.webp",
  "img/sci/goldfish.webp",
  "img/sci/hermit.webp",
  "img/sci/rabbit.webp",
  "img/sci/snake.webp",
  "img/sci/tortoise.webp",
  "index.html",
  "lab/rainbow-candy.html",
  "math/ch10-gen.js",
  "math/ch10-sims.js",
  "math/ch10.html",
  "math/ch11-gen.js",
  "math/ch11-sims.js",
  "math/ch11.css",
  "math/ch11.html",
  "math/ch12-gen.js",
  "math/ch12-sims.js",
  "math/ch12.html",
  "math/ch13-gen.js",
  "math/ch13-sims.js",
  "math/ch13.css",
  "math/ch13.html",
  "math/ch14-gen.js",
  "math/ch14-sims.js",
  "math/ch14.css",
  "math/ch14.html",
  "math/ch8-gen.js",
  "math/ch8-sims.js",
  "math/ch8.css",
  "math/ch8.html",
  "math/ch9-gen.js",
  "math/ch9-shapes.js",
  "math/ch9-sims.js",
  "math/ch9.css",
  "math/ch9.html",
  "math/column.css",
  "math/exam-prep-gen.js",
  "math/exam-prep.html",
  "math/kit.css",
  "math/kit.js",
  "math/p1-review.html",
  "math/p1-term1-exam.html",
  "math/p1-term1-gen.js",
  "parent.html",
  "science/exam-prep.html",
  "science/p1-review.html",
  "science/plants-animals-test.html",
  "science/sci-kit.js",
  "science/sci.css",
  "science/u3c1-gen.js",
  "science/u3c1-sims.js",
  "science/u3c1.html",
  "science/u3c2-gen.js",
  "science/u3c2-sims.js",
  "science/u3c2.html",
  "science/u4c1-gen.js",
  "science/u4c1-sims.js",
  "science/u4c1.html",
  "science/u4c2-gen.js",
  "science/u4c2-sims.js",
  "science/u4c2.html",
  "science/unit1-body.html",
  "social/cee-quest.html",
  "social/citizen-econ-env.html",
  "social/exam-prep.html",
  "social/unit1-buddhism.html",
  "social/unit1-quest.html",
  "stem/bridge.html",
  "stem/circuit.html",
  "stem/code.html",
  "stem/sink-float.html",
  "stem/stem.css",
  "stem/stem3d.js",
  "stickers.html",
  "story/gather-guild.html",
  "thai/p1-review.html",
  "thai/reading-island.js",
  "thai/reading-reflect.html",
  "vendor/blockly/blockly_compressed.js",
  "vendor/blockly/blocks_compressed.js",
  "vendor/blockly/javascript_compressed.js",
  "vendor/blockly/msg-th.js",
  "vendor/fonts/andika-400-latin-ext.woff2",
  "vendor/fonts/andika-400-latin.woff2",
  "vendor/fonts/andika-700-latin-ext.woff2",
  "vendor/fonts/andika-700-latin.woff2",
  "vendor/fonts/fonts.css",
  "vendor/fonts/mali-500-latin-ext.woff2",
  "vendor/fonts/mali-500-latin.woff2",
  "vendor/fonts/mali-500-thai.woff2",
  "vendor/fonts/mali-600-latin-ext.woff2",
  "vendor/fonts/mali-600-latin.woff2",
  "vendor/fonts/mali-600-thai.woff2",
  "vendor/fonts/mali-700-latin-ext.woff2",
  "vendor/fonts/mali-700-latin.woff2",
  "vendor/fonts/mali-700-thai.woff2",
  "vendor/fonts/notosansthailooped-400-latin-ext.woff2",
  "vendor/fonts/notosansthailooped-400-latin.woff2",
  "vendor/fonts/notosansthailooped-400-thai.woff2",
  "vendor/fonts/notosansthailooped-600-latin-ext.woff2",
  "vendor/fonts/notosansthailooped-600-latin.woff2",
  "vendor/fonts/notosansthailooped-600-thai.woff2",
  "vendor/fonts/notosansthailooped-700-latin-ext.woff2",
  "vendor/fonts/notosansthailooped-700-latin.woff2",
  "vendor/fonts/notosansthailooped-700-thai.woff2",
  "vendor/fonts/sarabun-400-latin-ext.woff2",
  "vendor/fonts/sarabun-400-latin.woff2",
  "vendor/fonts/sarabun-400-thai.woff2",
  "vendor/fonts/sarabun-600-latin-ext.woff2",
  "vendor/fonts/sarabun-600-latin.woff2",
  "vendor/fonts/sarabun-600-thai.woff2",
  "vendor/fonts/sarabun-700-latin-ext.woff2",
  "vendor/fonts/sarabun-700-latin.woff2",
  "vendor/fonts/sarabun-700-thai.woff2",
  "vendor/three/addons/controls/OrbitControls.js",
  "vendor/three/addons/geometries/RoundedBoxGeometry.js",
  "vendor/three/three.module.js"
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* ทีละชุดเล็ก ๆ กันเน็ตช้าแล้วล้มทั้งยวง และไฟล์ไหนโหลดไม่ได้ก็ข้ามไป ไม่ให้พังทั้งหมด */
    for (let i = 0; i < ASSETS.length; i += 10) {
      await Promise.all(ASSETS.slice(i, i + 10).map(u =>
        cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('kids-')) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;            /* ของนอกเว็บ ปล่อยผ่าน */

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) {
      /* มีในเครื่องแล้ว ใช้เลย (เร็ว + ไม่ต้องใช้เน็ต) แล้วค่อยแอบเช็กของใหม่เงียบ ๆ
         ยกเว้น vendor/ (three.js, Blockly, ฟอนต์) ไฟล์ใหญ่และเปลี่ยนเฉพาะตอนอัปรุ่น
         ซึ่งตอนนั้นเลขรุ่นจะเปลี่ยนและโหลดใหม่ทั้งชุดอยู่แล้ว */
      if (!url.pathname.includes('/vendor/'))
        e.waitUntil(fetch(req).then(r => { if (r && r.ok) cache.put(req, r.clone()); }).catch(() => {}));
      return hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      /* เน็ตหลุดและไม่เคยเก็บไว้ — ถ้าเป็นการเปิดหน้าเว็บ ให้ย้อนไปหน้าแรกที่เก็บไว้ */
      if (req.mode === 'navigate') return (await cache.match('./')) || (await cache.match('index.html')) || Response.error();
      throw err;
    }
  })());
});

self.addEventListener('message', e => {
  if (e.data !== 'version') return;
  const reply = { version: VERSION };
  if (e.ports && e.ports[0]) e.ports[0].postMessage(reply);
  else if (e.source) e.source.postMessage(reply);
});
