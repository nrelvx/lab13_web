// Прокручування стрічок карток за допомогою стрілок
document.querySelectorAll('.section__row').forEach(function (row) {
  var cards = row.querySelector('.cards');
  var prev = row.querySelector('.arrow--prev');
  var next = row.querySelector('.arrow--next');
  var step = 3 * 123;

  prev.addEventListener('click', function () { cards.scrollLeft -= step; });
  next.addEventListener('click', function () { cards.scrollLeft += step; });
});