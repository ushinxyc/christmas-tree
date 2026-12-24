/* 给侯冰钰的圣诞祝愿：卡片里的文字每 6.5 秒柔和轮换一次。 */
(function () {
  'use strict';

  var wishes = [
    '圣诞快乐！\n愿你平安喜乐，万事胜意，所求皆如愿。',
    '愿你眼里常有星光，心里常怀热爱，\n所行皆是坦途。',
    '愿所有的努力都有回响，\n所有的期待都如期而至。',
    '愿你在每一个平凡的日子里，\n都能遇见细碎的光。',
    '愿你被世界温柔以待，\n也永远有底气做自己。',
    '愿今夜的星光落在你身旁，\n往后岁岁年年，都有好事发生。'
  ];

  var textEl = document.getElementById('wish-text');
  var dotsEl = document.getElementById('wish-dots');
  if (!textEl || !dotsEl) return;

  var index = 0;
  var dots = wishes.map(function (_, i) {
    var dot = document.createElement('span');
    dot.className = 'wish-dot' + (i === 0 ? ' is-active' : '');
    dotsEl.appendChild(dot);
    return dot;
  });

  function show(next) {
    index = (next + wishes.length) % wishes.length;
    textEl.classList.add('is-switching');
    window.setTimeout(function () {
      textEl.textContent = wishes[index];
      textEl.classList.remove('is-switching');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
    }, 380);
  }

  window.setInterval(function () {
    if (!document.hidden) show(index + 1);
  }, 6500);
})();
