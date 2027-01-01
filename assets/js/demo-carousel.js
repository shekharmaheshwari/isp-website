// "The whole demo at a glance" carousel: arrows, dots, keyboard, swipe (native scroll-snap).
(function () {
  document.querySelectorAll('[data-demo-carousel]').forEach(function (root) {
    var track = root.querySelector('.dc-track');
    var slides = Array.prototype.slice.call(track.children);
    var prev = root.querySelector('.dc-prev');
    var next = root.querySelector('.dc-next');
    var dots = root.querySelector('.dc-dots');
    var count = root.querySelector('.dc-count');
    var current = 0;

    slides.forEach(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dc-dot';
      b.setAttribute('aria-label', 'Go to step ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });

    var settle;

    function go(i) {
      current = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[current].offsetLeft - track.offsetLeft, behavior: 'smooth' });
      render();
    }

    // After a swipe or scroll stops, take the slide nearest the left edge as current.
    function sync() {
      var best = 0, dist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(s.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (d < dist) { dist = d; best = i; }
      });
      current = best;
      render();
    }

    function render() {
      if (count) count.textContent = '(' + (current + 1) + ' of ' + slides.length + ' steps)';
      prev.disabled = current === 0;
      next.disabled = current === slides.length - 1;
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
      slides.forEach(function (s, i) { s.setAttribute('aria-hidden', i === current ? 'false' : 'true'); });
    }

    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    track.addEventListener('scroll', function () { clearTimeout(settle); settle = setTimeout(sync, 150); }, { passive: true });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    });
    window.addEventListener('resize', function () { go(current); });
    render();
  });
})();
