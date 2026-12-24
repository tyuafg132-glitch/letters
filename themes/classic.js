/* Classic theme — cream paper, serif, roses. No scene photo: the page itself is the paper. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.classic = {
  id: 'classic',
  label: 'Classic — ورق كريمي وورد',
  palette: { gold: '#b8892f', ink: '#3b2a1c', paper: '#fffaf0', wine: '#8e2433' },
  scene: {
    n: 'الرسالة',
    img: 'm/scene-reception.jpg',
    h: 'ورقة<br>وقلب',
    s: 'ورق كريمي، ورد، وحبر أسود.\nدوس على أي علامة تفتح لحظة.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  },
  sections: ['msg','love','story','photos','time','places','dreams','music'],
  entry: 'classic',
  css: `
  /* ---- Classic entry: paper envelope on a rose table (measured 390x844) ---- */
  body[data-lt="classic"] .entry{display:none!important}
  .clwrap{position:absolute;inset:0;z-index:11;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(70% 50% at 50% 18%,#FBF3E6,#F4ECE0 62%,#EADFCC);padding:0 24px;transition:opacity .5s ease}
  .clwrap.gone{opacity:0;pointer-events:none}
  .cl-eyebrow{font:600 11px/1.4 Inter,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#8E2433;margin-bottom:14px}
  .cl-name{font-family:"Cormorant Garamond","EB Garamond",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(40px,7.2vmin,76px);line-height:1.02;color:#3B2A23;text-align:center;margin:0}
  .cl-with{font-family:"Great Vibes",cursive;font-size:20px;color:#8E2433;margin:10px 0 0;direction:ltr;unicode-bidi:isolate}
  .cl-env{position:relative;width:min(80vw,312px);aspect-ratio:1.56;margin:26px 0 22px;perspective:1300px;filter:drop-shadow(0 22px 26px rgba(59,31,20,.2)) drop-shadow(0 3px 5px rgba(59,31,20,.15));transition:transform .72s ease}
  .cl-env .cl-back{position:absolute;inset:0;border-radius:8px;background:#FBF6EC;border:1px solid rgba(191,165,141,.4)}
  .cl-env .cl-paper{position:absolute;left:8%;right:8%;top:12%;height:76%;border-radius:4px;background:#FFFCF5;box-shadow:0 -6px 18px -12px rgba(59,31,20,.5);transform:translateY(0);transition:transform .72s cubic-bezier(.2,.8,.2,1)}
  .cl-env .cl-front{position:absolute;inset:0;border-radius:8px;background:linear-gradient(200deg,#FDF7EC,#F3E7D4);clip-path:polygon(0 0,50% 46%,100% 0,100% 100%,0 100%);z-index:3;border:1px solid rgba(191,165,141,.35)}
  .cl-env .cl-flap{position:absolute;left:0;right:0;top:0;height:57%;background:linear-gradient(180deg,#F7EBD8,#EBD9BF);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0;transform:rotateX(0deg);transition:transform .6s cubic-bezier(.2,.7,.2,1) .25s;z-index:4}
  .cl-env .cl-seal{position:absolute;left:50%;top:57%;width:clamp(56px,22%,92px);aspect-ratio:1/1;transform:translate(-50%,-50%);border:0;border-radius:50%;background:radial-gradient(circle at 34% 28%,#C9606F,#8E2433 62%,#6d1622);box-shadow:0 5px 6px rgba(59,31,20,.25);color:#F6D9C4;display:grid;place-items:center;font-size:18px;z-index:5;animation:sealBreathe 3.2s ease-in-out infinite;cursor:pointer;transition:transform .43s ease,opacity .43s ease}
  @keyframes sealBreathe{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.025)}}
  .cl-env.opening .cl-seal{animation:none;transform:translate(-50%,-50%) scale(.69);opacity:0}
  .cl-env.opening .cl-flap{transform:rotateX(180deg)}
  .cl-env.opening{transform:translateY(16px)}
  .cl-env.opening .cl-paper{transform:translateY(-93px)}
  .cl-open{width:160px;height:48px;border-radius:999px;border:0;background:#8E2433;color:#FFF9F4;font:600 14px/1 Inter,system-ui,sans-serif}
  body[data-lt="classic"] .cine-top .scene-pill,body[data-lt="classic"] .scene-pill{background:rgba(251,246,236,.9);color:#3B2A23;border-color:rgba(191,165,141,.4)}
  body[data-lt="classic"] .rbtn{background:rgba(251,246,236,.9);border-color:rgba(191,165,141,.4);color:#8E2433}
  body[data-lt="classic"]:not(.opened) .cbar{display:none}
  body[data-lt="classic"] .cbar{background:rgba(251,246,238,.95);border-color:rgba(191,165,141,.35);color:#33241D}
  body[data-lt="classic"] .cb-pill{color:#33241D!important}
  body[data-lt="classic"] .cb-pill .cnt{color:#7a6a52}
  body[data-lt="classic"] .cb-pill .dots i{background:rgba(220,188,128,.55)}
  body[data-lt="classic"] .cb-pill .dots i.on{background:#8E2433}
  body[data-lt="classic"] .cb-back{color:#8E2433!important}
  body[data-lt="classic"] .cb-next{background:#8E2433!important;color:#FFF9F4!important}

  body[data-lt="classic"] .cine-bg{display:none}
  body[data-lt="classic"] .bgwrap{background:
     radial-gradient(60% 40% at 82% 12%,rgba(214,120,120,.18),transparent 70%),
     radial-gradient(50% 40% at 12% 78%,rgba(214,120,120,.14),transparent 72%),
     linear-gradient(170deg,#fdf6e7,#f4e7cf 60%,#eadcc0)}
  body[data-lt="classic"] .cine-veil{background:linear-gradient(180deg,rgba(28,20,14,.10) 0%,rgba(28,20,14,.18) 45%,rgba(28,20,14,.55) 100%)}
  body[data-lt="classic"] .cine-bg{filter:saturate(1.02) brightness(1.02)}
  body[data-lt="classic"] .cine.opening .bgwrap{filter:none!important;transform:none!important}
  body[data-lt="classic"] .cine .bgwrap{filter:none!important;transform:none!important}
  body[data-lt="classic"] #hots,body[data-lt="classic"] .hots{filter:none!important;opacity:1!important}
  body[data-lt="classic"] .entry h1,body[data-lt="classic"] .sheet h3{color:#3b2a1c}
  body[data-lt="classic"] .entry p,body[data-lt="classic"] .sheet .lead{color:#7a6a52}
  body[data-lt="classic"] .hot .dot{background:rgba(255,250,240,.92);border:1px solid rgba(184,137,47,.55);color:#8a6a2f}
  body[data-lt="classic"] .hot .lbl{background:#fffaf0;color:#3b2a1c;border:1px solid rgba(184,137,47,.35)}
  body[data-lt="classic"] .sheet .panel{background:#fffaf0;border-radius:18px 18px 0 0;box-shadow:0 -24px 50px rgba(90,70,35,.22)}
  body[data-lt="classic"] .paper{background:#fffdf7;border:1px solid rgba(184,137,47,.28);border-radius:8px;box-shadow:0 10px 26px -20px rgba(90,70,35,.6)}
  body[data-lt="classic"] .onecard{border-radius:10px;border-color:rgba(184,137,47,.28);background:#fffdf7}
  body[data-lt="classic"] .sheet .gallery figure{background:#fffdf7;box-shadow:0 12px 26px -18px rgba(90,70,35,.7)}
  body[data-lt="classic"] .gold-solid,body[data-lt="classic"] .musicbtn{background:linear-gradient(135deg,#e6cf9a,#c8a24a);color:#3b2a1c}
  body[data-lt="classic"] .sheet-foot .next{background:#8e2433}
  body[data-lt="classic"] .cbar{background:linear-gradient(180deg,rgba(255,250,240,0),rgba(255,250,240,.9));color:#3b2a1c}
  body[data-lt="classic"] .env .back,body[data-lt="classic"] .env .front{background:linear-gradient(200deg,#fdf3df,#ecdcc0)}
  `
};
