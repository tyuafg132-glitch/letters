/* Modern theme — the letter's own photo as a dark, blurred backdrop with glass cards on top. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.modern = {
  id: 'modern',
  label: 'Modern — صورة وكروت',
  palette: { gold: '#e8c88f', ink: '#f6efe3', paper: '#12100e', wine: '#b3273c' },
  scene: {
    n: 'رسالتك',
    img: 'm/scene-reception.jpg',
    h: 'كل حاجة هنا<br>عنيك',
    s: 'الصورة دي هي الحكاية، والباقي كروت فوقها.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  },
  css: `
  body[data-lt="modern"] .cine-veil{background:linear-gradient(180deg,rgba(10,8,6,.62) 0%,rgba(10,8,6,.72) 45%,rgba(10,8,6,.90) 100%)}
  body[data-lt="modern"] .cine-bg{filter:saturate(.82) contrast(1.02) blur(1.5px);transform:scale(1.06)}
  body[data-lt="modern"] .sheet .panel{background:#12100e;color:#f6efe3;box-shadow:0 -30px 60px rgba(0,0,0,.65)}
  body[data-lt="modern"] .sheet h3{color:#f8f1e4}
  body[data-lt="modern"] .sheet .lead{color:#a89a86}
  body[data-lt="modern"] .sheet .body{color:#efe6d7}
  body[data-lt="modern"] .paper,body[data-lt="modern"] .onecard{background:rgba(255,255,255,.065);border:1px solid rgba(255,255,255,.13);color:#f4ece0;backdrop-filter:blur(10px);box-shadow:0 18px 40px -26px rgba(0,0,0,.9)}
  body[data-lt="modern"] .onecard .art{background:rgba(255,255,255,.05)}
  body[data-lt="modern"] .onecard .txt{color:#f4ece0}
  body[data-lt="modern"] .sheet .gallery figure{background:#fdfaf3;padding:8px 8px 26px;box-shadow:0 16px 34px -18px rgba(0,0,0,.85);position:relative}
  body[data-lt="modern"] .sheet .gallery figure::before{content:'';position:absolute;left:50%;top:-9px;width:58px;height:18px;margin-left:-29px;background:rgba(242,215,159,.55);transform:rotate(-3deg);box-shadow:0 2px 6px rgba(0,0,0,.25)}
  body[data-lt="modern"] .sheet .gallery figure:nth-child(even)::before{transform:rotate(4deg)}
  body[data-lt="modern"] .sheet-foot .back{background:transparent;color:#e8dcc8;border:1px solid rgba(255,255,255,.22)!important}
  body[data-lt="modern"] .sheet .card{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);color:#f4ece0}
  body[data-lt="modern"] .claw{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12)}
  body[data-lt="modern"] .clawcap{color:#f4ece0}
  body[data-lt="modern"] .cbar{background:linear-gradient(180deg,rgba(10,8,6,0),rgba(10,8,6,.85))}
  `
};
