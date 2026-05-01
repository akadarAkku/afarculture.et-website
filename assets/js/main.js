/* Afar Culture global helpers */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (window.AOS && typeof AOS.init === 'function') {
      AOS.init({ duration: 900, once: true, offset: 80 });
    }

    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
      window.addEventListener('scroll', function () {
        backToTop.classList.toggle('show', window.scrollY > 300);
      }, { passive: true });

      backToTop.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const nav = document.querySelector('.navbar');
    if (nav) {
      window.addEventListener('scroll', function () {
        nav.classList.toggle('scrolled', window.scrollY > 20);
      }, { passive: true });
    }

    document.querySelectorAll('img:not([loading])').forEach(function (img) {
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
    });
  });
})();
