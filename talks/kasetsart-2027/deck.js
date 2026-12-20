(function () {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const position = document.getElementById('position');
  let current = 0;

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach(function (slide, i) {
      slide.hidden = i !== current;
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    document.body.classList.toggle('is-cover', current === 0);
    document.documentElement.style.setProperty('--progress', ((current + 1) / slides.length * 100) + '%');
    position.textContent = 'Slide ' + (current + 1) + ' of ' + slides.length + ' · Use ← / → keys';
    document.title = slides[current].querySelector('h1, h2').textContent + ' | Kasetsart workshop';
  }

  function readHash() {
    const id = window.location.hash.slice(1);
    const index = slides.findIndex(function (slide) { return slide.id === id; });
    showSlide(index < 0 ? 0 : index);
  }

  function goTo(index) {
    if (index >= 0 && index < slides.length) {
      window.location.hash = slides[index].id;
    }
  }

  previous.addEventListener('click', function () { goTo(current - 1); });
  next.addEventListener('click', function () { goTo(current + 1); });
  window.addEventListener('hashchange', readHash);
  document.addEventListener('keydown', function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) ||
        event.target.isContentEditable) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(current - 1);
    }
  });
  readHash();
}());
