/* Shared UI behaviour — navigation, menu, reveal. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var doc = document;
  var header = doc.querySelector('[data-header]');
  var nav = doc.getElementById('site-nav');
  var toggle = doc.querySelector('[data-menu-toggle]');

  /* Mark the current page in the navigation. */
  var here = '';
  try { here = decodeURIComponent(window.location.pathname.split('/').pop() || 'index.html'); } catch (e) { here = 'index.html'; }
  if (!here) here = 'index.html';
  Array.prototype.forEach.call(doc.querySelectorAll('.site-nav a[data-nav]'), function (a) {
    if (a.getAttribute('href') === here) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });

  /* Header hairline when scrolled. */
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 10); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile navigation. */
  function setMenu(open, moveFocus) {
    if (!header || !toggle || !nav) return;
    header.classList.toggle('is-menu-open', open);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    doc.body.classList.toggle('is-menu-open', open);
    if (open && moveFocus) {
      var first = nav.querySelector('a');
      if (first) window.requestAnimationFrame(function () { first.focus(); });
    }
    if (!open && moveFocus) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      setMenu(open, open);
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { setMenu(false, false); });
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false, true);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && nav.classList.contains('is-open')) setMenu(false, false);
    });
  }

  /* Gentle reveal on scroll. Content stays visible without JS or with reduced motion. */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!revealEls.length) return;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
  revealEls.forEach(function (el) { observer.observe(el); });
})();
