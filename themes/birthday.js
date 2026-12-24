/* Birthday theme — pink, confetti, cake candles. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.birthday = {
  id: 'birthday',
  label: 'Birthday — بينك وشمع',
  palette: { gold: '#ffcf6b', ink: '#4a1330', paper: '#fff5f8', wine: '#d81b60' },
  scene: {
    n: 'عيد الميلاد',
    img: 'm/scene-reception.jpg',
    h: 'كل سنة<br>وانتي هنا',
    s: 'بالونات، شمع، وكونفيتي.\nدوس على أي حاجة تفتح لحظة.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  },
  css: `
  body[data-lt="birthday"] .cine-bg{display:none}
  body[data-lt="birthday"] .bgwrap{background:
     radial-gradient(45% 32% at 78% 16%,rgba(255,214,102,.34),transparent 70%),
     radial-gradient(50% 40% at 18% 76%,rgba(216,27,96,.20),transparent 72%),
     linear-gradient(165deg,#ffe9f1,#ffd3e2 55%,#f9bcd3)}
  body[data-lt="birthday"] .cine-veil{background:linear-gradient(180deg,rgba(255,240,246,.42),rgba(255,214,230,.80))}
  body[data-lt="birthday"] .entry h1,body[data-lt="birthday"] .sheet h3{color:#4a1330}
  body[data-lt="birthday"] .entry p,body[data-lt="birthday"] .sheet .lead{color:#96506f}
  body[data-lt="birthday"] .hot .dot{background:#fff;border:1px solid rgba(216,27,96,.45);color:#d81b60}
  body[data-lt="birthday"] .hot .lbl{background:#fff;color:#4a1330;border:1px solid rgba(216,27,96,.28)}
  body[data-lt="birthday"] .sheet .panel{background:#fff5f8;border-radius:26px 26px 0 0}
  body[data-lt="birthday"] .paper{background:#fff;border:1px solid rgba(216,27,96,.20);border-radius:18px;color:#4a1330}
  body[data-lt="birthday"] .onecard{border-radius:20px;border-color:rgba(216,27,96,.2);background:#fff}
  body[data-lt="birthday"] .sheet .gallery figure{background:#fff;box-shadow:0 12px 26px -18px rgba(150,40,90,.5)}
  body[data-lt="birthday"] .gold-solid,body[data-lt="birthday"] .musicbtn{background:linear-gradient(135deg,#ffd06b,#f7a83c);color:#4a1330}
  body[data-lt="birthday"] .sheet-foot .next{background:#d81b60}
  body[data-lt="birthday"] .cbar{background:linear-gradient(180deg,rgba(255,245,248,0),rgba(255,235,243,.92));color:#4a1330}
  body[data-lt="birthday"] .env .back,body[data-lt="birthday"] .env .front{background:linear-gradient(200deg,#ffe3ee,#f9c6da)}
  body[data-lt="birthday"] .env .seal{background:radial-gradient(circle at 34% 28%,#ef4c86,#c2185b 58%,#8c0f3f)}
  `
};
