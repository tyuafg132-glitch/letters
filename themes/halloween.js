/* Halloween theme — dark, purple moonlight, warm pumpkin glow. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.halloween = {
  id: 'halloween',
  label: 'Halloween — ليل وظل',
  palette: { gold: '#ffb347', ink: '#f0e6d2', paper: '#151016', wine: '#7a2d8a' },
  scene: {
    n: 'ليل الهالوين',
    img: 'm/room-door.webp',
    h: 'الليل<br>حكايتنا',
    s: 'قمر، قرع، وظل طويل.\nدوس على أي علامة تفتح لحظة.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  },
  sections: ['msg','love','story','photos','time','places','dreams','music'],
  css: `
  body[data-lt="halloween"] .cover{--door:url('m/room-door.webp')}
  body[data-lt="halloween"] .cover h1,body[data-lt="halloween"] .cover .ttl{color:#F3D9B0}

  body[data-lt="halloween"] .envwrap{display:none!important}
  body[data-lt="halloween"] .gift{display:none!important}
  body[data-lt="halloween"] .cbar{display:none!important}
  .lt-halloween{background:#0d0806;perspective:1200px;gap:0}
  .lc-door{position:absolute;inset:0;transform-style:preserve-3d}
  .lc-left,.lc-right{position:absolute;top:0;bottom:0;width:50%;background-image:url('m/room-door.webp');background-size:200% 100%;transition:transform .9s cubic-bezier(.4,.05,.2,1);box-shadow:inset 0 0 60px rgba(0,0,0,.55)}
  .lc-left{left:0;background-position:left center;transform-origin:left center}
  .lc-right{right:0;background-position:right center;transform-origin:right center}
  .lc-tag{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);background:#FFF8EC;color:#4A2C2A;font:600 12px/1 Inter,sans-serif;padding:14px 18px;border-radius:4px;box-shadow:0 10px 24px rgba(0,0,0,.5);transition:opacity .3s}
  .lt-cover .lc-hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#E9C9A8;z-index:2}
  .lt-cover.op .lc-left{transform:rotateY(-75deg)}
  .lt-cover.op .lc-right{transform:rotateY(75deg)}
  .lt-cover.op .lc-tag{opacity:0}

  body[data-lt="halloween"] .bgwrap{background:
     radial-gradient(38% 26% at 76% 14%,rgba(255,200,140,.28),transparent 72%),
     radial-gradient(55% 45% at 20% 80%,rgba(122,45,138,.32),transparent 74%),
     linear-gradient(170deg,#120c16,#1b1020 55%,#0a0609)}
  body[data-lt="halloween"] .cine-veil{background:linear-gradient(180deg,rgba(10,6,9,.55),rgba(10,6,9,.88))}
  body[data-lt="halloween"] .entry h1,body[data-lt="halloween"] .sheet h3{color:#f6ead2}
  body[data-lt="halloween"] .entry p,body[data-lt="halloween"] .sheet .lead{color:#b9a88f}
  body[data-lt="halloween"] .hot .dot{background:rgba(24,16,26,.9);border:1px solid rgba(255,179,71,.5);color:#ffb347}
  body[data-lt="halloween"] .hot .lbl{background:#1b1020;color:#f6ead2;border:1px solid rgba(255,179,71,.32)}
  body[data-lt="halloween"] .sheet .panel{background:#151016;color:#f0e6d2;box-shadow:0 -28px 60px rgba(0,0,0,.7)}
  body[data-lt="halloween"] .paper,body[data-lt="halloween"] .onecard{background:rgba(255,255,255,.05);border:1px solid rgba(255,179,71,.20);color:#f0e6d2}
  body[data-lt="halloween"] .sheet .body{color:#e9dcc6}
  body[data-lt="halloween"] .sheet .gallery figure{background:#f7efe0;box-shadow:0 16px 30px -18px rgba(0,0,0,.9)}
  body[data-lt="halloween"] .gold-solid,body[data-lt="halloween"] .musicbtn{background:linear-gradient(135deg,#ffb347,#e07b1f);color:#231409}
  body[data-lt="halloween"] .sheet-foot .next{background:#7a2d8a}
  body[data-lt="halloween"] .cbar{background:linear-gradient(180deg,rgba(10,6,9,0),rgba(10,6,9,.88));color:#f0e6d2}
  body[data-lt="halloween"] .env .back,body[data-lt="halloween"] .env .front{background:linear-gradient(200deg,#3a2a1e,#241a12)}
  body[data-lt="halloween"] .env .seal{background:radial-gradient(circle at 34% 28%,#a8451f,#7a2d8a 62%,#3d1240)}
  body[data-lt="halloween"] .claw{background:rgba(255,255,255,.05);border-color:rgba(255,179,71,.2)}
  body[data-lt="halloween"] .clawcap{color:#f0e6d2}
  `
};
