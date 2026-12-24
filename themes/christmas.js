/* Christmas theme module — scene, palette, copy. Registers into window.LT_THEMES. */
window.LT_THEMES = window.LT_THEMES || {};
window.LT_THEMES.christmas = {
  id: 'christmas',
  label: 'Christmas — أوضة دهبي',
  palette: { gold: '#d9b47c', goldDeep: '#b8892f', ink: '#2b1d16', paper: '#fdf7ea', wine: '#8e2433' },
  scene: {
    n: 'أوضة الاستقبال',
    img: 'm/room-christmas.webp',
    h: 'كل حاجة هنا<br>مستنياك',
    s: 'الأوضة مولّعة شمع، وعلى المكتب ثمان حاجات.\nكل حاجة فيهم بتفتح لحظة من حكايتنا.',
    sl: 'صوت خفيف: شمع بيقدح وموسيقى هادية.',
    flames: [[29, 53], [71, 52], [34, 42]],
    spots: { msg: [46, 55], photos: [33, 57], story: [51, 37], time: [68, 43], dreams: [53, 62], music: [65, 57], love: [12, 64], places: [5, 40] }
  }
};
