(function () {
  // Respect prefers-reduced-motion at the JS level too
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      // data-delay lets sibling groups cascade without staggering everything
      var delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
      el.style.transitionDelay = delay + 'ms';
      el.classList.add('visible');
      observer.unobserve(el); // animate once, never reverse
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -48px 0px' // trigger when element is already in view
  });

  document.querySelectorAll('[data-animate]').forEach(function (el) {
    observer.observe(el);
  });
}());
