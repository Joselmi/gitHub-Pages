document.addEventListener('DOMContentLoaded', function () {
  var slides = document.querySelectorAll('.game-section.slide');
  if (slides.length < 2) return;

  var nav = document.querySelector('.slide-nav');
  if (!nav) return;

  var prevBtn = document.getElementById('slide-prev');
  var nextBtn = document.getElementById('slide-next');
  var counter = nav.querySelector('.slide-counter');
  var dots = nav.querySelectorAll('.slide-dot');
  var current = 0;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = idx;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    counter.textContent = (current + 1) + ' / ' + slides.length;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
  }

  prevBtn.addEventListener('click', function () { if (current > 0) goTo(current - 1); });
  nextBtn.addEventListener('click', function () { if (current < slides.length - 1) goTo(current + 1); });
  dots.forEach(function (dot, i) { dot.addEventListener('click', function () { goTo(i); }); });

  goTo(0);
});
