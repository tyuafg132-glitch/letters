/* Birthday theme — pink, confetti, cake candles. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.birthday = {
  id: 'birthday',
  label: 'Birthday — بينك وشمع',
  palette: { gold: '#ffcf6b', ink: '#4a1330', paper: '#fff5f8', wine: '#d81b60' },
  scene: {
    n: 'عيد الميلاد',
    img: 'm/scene-reception.webp',
    h: 'كل سنة<br>وانتي هنا',
    s: 'بالونات، شمع، وكونفيتي.\nدوس على أي حاجة تفتح لحظة.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], moments: [24, 33], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  },
  sections: ['msg','love','story','photos','moments','time','places','dreams','music'],
  entry: 'gift',
  css: `
  body[data-lt="birthday"] .cover{background:radial-gradient(70% 46% at 50% 14%,#FFF6EE,#FCEFE5 60%,#F6DCCB)}
  body[data-lt="birthday"] .cover .doors{opacity:.18;filter:saturate(.4) brightness(1.5)}
  body[data-lt="birthday"] .cover h1,body[data-lt="birthday"] .cover .ttl{color:#3A2340}
  body[data-lt="birthday"] .gold-btn{background:linear-gradient(135deg,#E8517A,#D6335A)!important;color:#fff!important}

  body[data-lt="birthday"] .envwrap{display:none!important}
  body[data-lt="birthday"] .gift{display:none!important}
  body[data-lt="birthday"] .cbar{display:none!important}
  .lt-cover{position:absolute;inset:0;z-index:11;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transition:opacity .45s ease;cursor:pointer}
  .lt-cover.done{opacity:0;pointer-events:none}
  .lt-birthday{background:radial-gradient(70% 46% at 50% 12%,#FFF6EE,#FCEFE5 58%,#F6DCCB)}
  .lc-eyebrow{font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:2.4px;color:#D1264F;text-transform:uppercase}
  .lc-name{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(34px,7vmin,60px);line-height:1.06;color:#3A2340;margin:10px 0 0;text-align:center}
  .lc-box{position:relative;width:min(86vw,335px);aspect-ratio:335/268;margin:34px 0 18px;transition:transform .36s cubic-bezier(.2,.8,.2,1)}
  .lc-body{position:absolute;left:0;right:0;bottom:0;height:62%;border-radius:10px;background:linear-gradient(180deg,#FFB2BE,#F29292);box-shadow:0 18px 28px -14px rgba(58,35,64,.45)}
  .lc-lid{position:absolute;left:-6%;right:-6%;top:24%;height:24%;border-radius:8px;background:linear-gradient(180deg,#FFC3CC,#F6A1A5);box-shadow:0 8px 14px -8px rgba(58,35,64,.4);transition:transform .36s ease}
  .lc-ribv{position:absolute;left:50%;top:24%;bottom:0;width:16%;transform:translateX(-50%);background:linear-gradient(180deg,#F6A1A5,#D6335A)}
  .lc-ribh{position:absolute;left:0;right:0;top:34%;height:14%;background:#D6335A;opacity:.9}
  .lc-bow{position:absolute;left:50%;top:6%;transform:translateX(-50%);font-size:26px}
  .lc-hint{font:600 13px/1 Inter,system-ui,sans-serif;color:#8a6b78}
  .lt-cover.op .lc-lid{transform:translateY(-70px) rotate(-6deg)}
  .lt-cover.op .lc-box{transform:scale(.94)}
  .lt-cover.op .lc-ribh,.lt-cover.op .lc-ribv,.lt-cover.op .lc-bow{opacity:0;transition:opacity .2s}

  body[data-lt="birthday"] .bgwrap{background:
     radial-gradient(45% 32% at 78% 16%,rgba(255,214,102,.34),transparent 70%),
     radial-gradient(50% 40% at 18% 76%,rgba(216,27,96,.20),transparent 72%),
     linear-gradient(165deg,#ffe9f1,#ffd3e2 55%,#f9bcd3)}
  body[data-lt="birthday"] .cine-veil{background:linear-gradient(180deg,rgba(214,51,90,.05) 0%,rgba(214,51,90,.12) 50%,rgba(58,35,64,.45) 100%)}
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
