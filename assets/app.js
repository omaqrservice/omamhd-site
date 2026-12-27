// OMA MHD : barre du haut, vidéos des projets, défilement et apparitions.
(function () {
  var nav = document.querySelector('[data-nav]');
  var fab = document.querySelector('.fab');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8); if (fab) fab.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.9); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Une seule vidéo à la fois ; un appui lance ou met en pause.
  var phones = Array.prototype.slice.call(document.querySelectorAll('[data-play]'));
  phones.forEach(function (btn) {
    var v = btn.querySelector('video');
    btn.addEventListener('click', function () {
      if (v.paused) {
        phones.forEach(function (o) {
          var ov = o.querySelector('video');
          if (ov !== v && !ov.paused) { ov.pause(); o.classList.remove('is-playing'); }
        });
        v.play();
        btn.classList.add('is-playing');
      } else {
        v.pause();
        btn.classList.remove('is-playing');
      }
    });
    v.addEventListener('ended', function () { btn.classList.remove('is-playing'); });
  });

  // Flèches du carrousel.
  var reel = document.querySelector('[data-reel]');
  function step(dir) {
    if (!reel) return;
    var card = reel.querySelector('.card');
    var w = card ? card.getBoundingClientRect().width + 24 : 300;
    reel.scrollBy({ left: dir * w, behavior: 'smooth' });
  }
  var prev = document.querySelector('[data-reel-prev]');
  var next = document.querySelector('[data-reel-next]');
  if (prev) prev.addEventListener('click', function () { step(-1); });
  if (next) next.addEventListener('click', function () { step(1); });


  // Film du haut : bouton son.
  var film = document.querySelector('[data-film]'), snd = document.querySelector('[data-sound]');
  if (film && snd) snd.addEventListener('click', function () {
    film.muted = !film.muted; if (!film.muted) { film.currentTime = 0; film.play(); }
    snd.setAttribute('aria-pressed', String(!film.muted));
    snd.querySelector('[data-sound-label]').textContent = film.muted ? 'Activer le son' : 'Couper le son';
  });
  // Les petites vidéos du geste se lancent quand on les voit.
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { v.play().catch(function(){}); } else { v.pause(); } }); }, { threshold: .35 });
    document.querySelectorAll('[data-auto]').forEach(function (v) { vio.observe(v); });
  }
  // Apparitions douces.
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.display, .title').forEach(function (t) { t.classList.add('reveal-t'); });
  var items = document.querySelectorAll('.display, .title, .geste figure, .geste__quote, .sec-head, .card, .svc__item, .aicha__text, .aicha__flyer, .week, .chips, .about__photo, .about__text, .contact__in');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { if (!el.classList.contains('reveal-t')) el.classList.add('reveal'); io.observe(el); });
})();
