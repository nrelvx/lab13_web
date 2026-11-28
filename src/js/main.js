// Підсвічування вибраного пункту меню
document.querySelectorAll('.menu a').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.style.color = '';
    });
    link.style.color = '#e8504a';
  });
});