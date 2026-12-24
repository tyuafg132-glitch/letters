/* Birthday party theme — measured hexes from the 2-luv preview.
   NOTE: the real section names for this theme were never available.
   The 10 names below are TEMPORARY placeholders, flagged for later. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.birthdayparty = {
  id: 'birthdayparty',
  label: 'Birthday party — كيك وبالونات',
  palette: { pink:'#D6335A', ink:'#3A2340', cream:'#FCEFE5' },
  scene: {
    n: 'حفلة عيد الميلاد',
    img: '',
    bgCss: 'background:radial-gradient(80% 60% at 50% 8%,#FFF7F0,#FCEFE5 58%,#F7DCCF)',
    h: 'حفلة<br>صغيرة',
    s: 'كيك وشمع وبالونات.\nدوس على أي علامة تفتح لحظة.',
    sl: 'صوت خفيف.',
    flames: [],
    spots: { msg:[50,22], love:[28,28], story:[72,28], photos:[18,44], moments:[82,44], time:[14,62], places:[86,62], dreams:[26,78], music:[74,78], details:[50,86] }
  },
  sections: ['msg','love','story','photos','moments','time','places','dreams','music','details'],
  css: `
  body[data-lt="birthdayparty"] .envwrap{display:none!important}
  body[data-lt="birthdayparty"] .gift{display:none!important}
  body[data-lt="birthdayparty"] .cbar{background:rgba(255,255,255,.88);border-color:rgba(214,51,90,.18);color:#3A2340}
  body[data-lt="birthdayparty"] .cb-pill{color:#3A2340!important}
  body[data-lt="birthdayparty"] .cb-pill .dots i{background:rgba(214,51,90,.28)}
  body[data-lt="birthdayparty"] .cb-pill .dots i.on{background:#D6335A}
  body[data-lt="birthdayparty"] .cb-back{background:#D6335A!important;color:#fff!important}
  body[data-lt="birthdayparty"] .cb-next{background:#3A2340!important;color:#fff!important}
  body[data-lt="birthdayparty"] .scene-pill{background:rgba(255,255,255,.82);color:#3A2340;border-color:rgba(214,51,90,.2)}
  body[data-lt="birthdayparty"] .rbtn{background:rgba(255,255,255,.82);border-color:rgba(214,51,90,.2);color:#D6335A}
  body[data-lt="birthdayparty"] .cine-veil{background:radial-gradient(70% 50% at 50% 22%,rgba(255,255,255,.28),rgba(252,239,229,.55) 62%,rgba(58,35,64,.22) 100%)}
  body[data-lt="birthdayparty"] .cine-bg{display:none}
  body[data-lt="birthdayparty"] .bgwrap{background:radial-gradient(80% 60% at 50% 10%,#FFF7F0,#FCEFE5 58%,#F7DCCF)}
  body[data-lt="birthdayparty"] .confetti{display:block}
  .confetti{display:none;position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}
  .confetti i{position:absolute;width:8px;height:12px;border-radius:2px;opacity:.9;animation:confFall linear infinite}
  @keyframes confFall{0%{transform:translateY(-12vh) rotate(0)}100%{transform:translateY(112vh) rotate(520deg)}}
  body[data-lt="birthdayparty"] .scene-cake{display:block!important}
  .scene-cake{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(46vw,190px);height:min(34vh,240px);z-index:3;pointer-events:none;animation:cakeFloat 6s ease-in-out infinite}
  .scene-cake i{position:absolute;left:50%;transform:translateX(-50%);border-radius:12px;display:block}
  .scene-cake .t3{width:100%;height:32%;bottom:0;background:linear-gradient(180deg,#FFB2BE,#F29292);box-shadow:0 18px 26px -16px rgba(58,35,64,.5)}
  .scene-cake .t2{width:76%;height:24%;bottom:31%;background:linear-gradient(180deg,#D2B4D3,#C3A2BD)}
  .scene-cake .t1{width:52%;height:18%;bottom:54%;background:linear-gradient(180deg,#FFE7D6,#F6A1A5)}
  .scene-cake .plate{width:114%;height:5%;bottom:-5%;background:#FAF8F8;border-radius:999px}
  .scene-cake .cd{width:4px;height:18px;background:#F6A1A5;bottom:74%;box-shadow:-24px 0 0 #F6A1A5,24px 0 0 #F6A1A5}
  .scene-cake .fl{width:9px;height:13px;border-radius:50% 50% 40% 40%;background:radial-gradient(circle at 50% 30%,#FFE9A8,#F5A623);bottom:86%;box-shadow:-24px 0 0 0 #F5A623,24px 0 0 0 #F5A623;animation:flick 1.1s ease-in-out infinite alternate}
  body[data-lt="birthdayparty"] .cover{background:radial-gradient(70% 46% at 50% 12%,#FFF6EE,#FCEFE5 58%,#F6DCCB)}
  body[data-lt="birthdayparty"] .cover .doors{opacity:0}
  body[data-lt="birthdayparty"] .cover{padding-bottom:22vh}
  body[data-lt="birthdayparty"] .cover .eyebrow,body[data-lt="birthdayparty"] .cover .reserved{color:#D1264F!important;opacity:1!important}
  body[data-lt="birthdayparty"] .cover .badge{background:rgba(255,255,255,.82);border-radius:999px;color:#3A2340;font-size:12px}
  body[data-lt="birthdayparty"] .cover .eyebrow{color:#D1264F;font-size:12px;font-weight:700;letter-spacing:2.4px}
  body[data-lt="birthdayparty"] .cover h1,body[data-lt="birthdayparty"] .cover .ttl{color:#3A2340}
  body[data-lt="birthdayparty"] .gold-btn{background:linear-gradient(135deg,#E8517A,#D6335A)!important;color:#fff!important;border:0!important}
  body[data-lt="birthdayparty"] .party-cake{display:block!important}
  .party-cake{position:absolute;left:50%;top:76%;transform:translate(-50%,-50%);width:min(42vw,150px);height:min(22vh,160px);pointer-events:none;animation:cakeFloat 5s ease-in-out infinite}
  .party-cake i{position:absolute;left:50%;transform:translateX(-50%);border-radius:10px;display:block}
  .party-cake .t3{width:100%;height:34%;bottom:0;background:linear-gradient(180deg,#FFB2BE,#F29292);box-shadow:0 14px 24px -14px rgba(58,35,64,.45)}
  .party-cake .t2{width:78%;height:26%;bottom:33%;background:linear-gradient(180deg,#D2B4D3,#C3A2BD)}
  .party-cake .t1{width:56%;height:20%;bottom:58%;background:linear-gradient(180deg,#FFE7D6,#F6A1A5)}
  .party-cake .plate{width:112%;height:6%;bottom:-6%;background:#FAF8F8;border-radius:999px}
  .party-cake .cd{width:4px;height:16px;background:#F6A1A5;bottom:78%;box-shadow:-26px 0 0 #F6A1A5,26px 0 0 #F6A1A5}
  .party-cake .fl{width:8px;height:12px;border-radius:50% 50% 40% 40%;background:radial-gradient(circle at 50% 30%,#FFE9A8,#F5A623);bottom:88%;box-shadow:-26px 0 0 0 #F5A623,26px 0 0 0 #F5A623;animation:flick 1.1s ease-in-out infinite alternate}
  @keyframes flick{from{opacity:.85;transform:translateX(-50%) scaleY(1)}to{opacity:1;transform:translateX(-50%) scaleY(1.15)}}
  @keyframes cakeFloat{0%,100%{transform:translate(-50%,-50%) translateY(0)}50%{transform:translate(-50%,-50%) translateY(-8px)}}
  body[data-lt="birthdayparty"] .cover .gold-btn{position:relative;z-index:3}
  `
};
