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
  css: `
  body[data-lt="classic"] .cine-bg{display:none}
  body[data-lt="classic"] .bgwrap{background:
     radial-gradient(60% 40% at 82% 12%,rgba(214,120,120,.18),transparent 70%),
     radial-gradient(50% 40% at 12% 78%,rgba(214,120,120,.14),transparent 72%),
     linear-gradient(170deg,#fdf6e7,#f4e7cf 60%,#eadcc0)}
  body[data-lt="classic"] .cine-veil{background:linear-gradient(180deg,rgba(255,250,240,.55),rgba(255,250,240,.86))}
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
