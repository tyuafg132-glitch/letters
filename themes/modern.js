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
  entry: 'modern',
  /* Modern has no room scene: a long scrolling document plus a 9-dot rail. */
  docOnly: true,
  css: `
  /* ---- Modern entry: white envelope, pink heart, vertical 9-dot rail ---- */
  body[data-lt="modern"] .clwrap{background:linear-gradient(180deg,#FFFDFB,#FCEFF1 60%,#F7E3E7)}
  body[data-lt="modern"] .cl-eyebrow{color:#C4617A}
  body[data-lt="modern"] .cl-name{color:#2B2230;font-style:normal;font-weight:600}
  body[data-lt="modern"] .cl-with{color:#C4617A;font-family:Inter,system-ui,sans-serif;font-size:15px;direction:ltr;unicode-bidi:isolate}
  body[data-lt="modern"] .cl-env{width:min(86vw,335px);aspect-ratio:335/252;margin:30px 0 24px}
  body[data-lt="modern"] .cl-env .cl-back{background:#FFFFFF;border:1px solid #F0DDE2;border-radius:10px}
  body[data-lt="modern"] .cl-env .cl-front{background:linear-gradient(200deg,#FFFFFF,#FBEDF0);clip-path:polygon(0 0,50% 46%,100% 0,100% 100%,0 100%);border:1px solid #F0DDE2;border-radius:10px}
  body[data-lt="modern"] .cl-env .cl-flap{background:linear-gradient(180deg,#FFFFFF,#F7E4E8)}
  body[data-lt="modern"] .cl-env .cl-seal{background:radial-gradient(circle at 34% 28%,#FF8FA6,#E8536F 62%,#C93B58);color:#fff;font-size:20px;box-shadow:0 6px 10px rgba(201,59,88,.28)}
  body[data-lt="modern"] .cl-open{background:#E8536F;color:#fff;width:auto;padding:0 26px;height:46px;border-radius:999px}
  body[data-lt="modern"] .cbar{display:none!important}
  .md-rail{position:absolute;right:14px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:9px;z-index:3}
  .md-rail i{width:6px;height:6px;border-radius:50%;background:rgba(201,59,88,.28)}
  .md-rail i:first-child{height:14px;border-radius:99px;background:#E8536F}
  body[data-lt="modern"] .bgwrap,body[data-lt="modern"] .hots,body[data-lt="modern"] .cine-veil{display:none!important}
  body[data-lt="modern"] .md-doc{display:block!important;position:absolute;inset:0;z-index:4;overflow-y:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(180deg,#FFFDFB,#FDF3F5 70%,#F8E7EB);padding:78px 34px 60px 52px;scroll-behavior:smooth}
  .md-sec{margin:0 0 42px}
  .md-sec h2{font:600 12px/1.4 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#C4617A;margin:0 0 10px}
  .md-sec p{margin:0;font:400 16px/1.75 Inter,system-ui,sans-serif;color:#2B2230;white-space:pre-wrap}
  .md-foot{font-family:"Great Vibes",cursive;font-size:22px;color:#C4617A;text-align:center;margin:12px 0 40px;direction:ltr;unicode-bidi:isolate}
  body[data-lt="modern"] .md-rail{display:flex;position:fixed;left:16px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px;z-index:6}
  body[data-lt="modern"] .md-rail i{width:6px;height:6px;border-radius:50%;background:rgba(196,97,122,.3)}
  body[data-lt="modern"] .md-rail i:first-child{height:16px;border-radius:99px;background:#E8536F}
  body[data-lt="modern"] .cine-top .scene-pill,body[data-lt="modern"] .scene-pill{background:rgba(255,255,255,.92);color:#2B2230;border-color:#F0DDE2}
  body[data-lt="modern"] .rbtn{background:rgba(255,255,255,.92);border-color:#F0DDE2;color:#C4617A}

  body[data-lt="modern"] .cine-veil{background:linear-gradient(180deg,rgba(10,8,6,.62) 0%,rgba(10,8,6,.72) 45%,rgba(10,8,6,.90) 100%)}
  body[data-lt="modern"] .cine-bg{filter:saturate(.92) contrast(1.02) brightness(1.02)}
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
