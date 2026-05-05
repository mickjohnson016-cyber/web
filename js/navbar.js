/* ============================================
   SAGIE VENTURES — FLOATING PILL NAVBAR JS
   ============================================ */
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-nav-menu');

    if (!navbar) return;

    // --- Scroll Detection ---
    let lastScrollY = 0;
    const scrollThreshold = 80;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY > scrollThreshold) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run on load

    // --- Mobile Menu Toggle ---
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('open');
      });

      // Close mobile menu when clicking a link
      mobileMenu.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          menuToggle.classList.remove('active');
          mobileMenu.classList.remove('open');
        });
      });

      // Close mobile menu when clicking outside
      document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
          menuToggle.classList.remove('active');
          mobileMenu.classList.remove('open');
        }
      });
    }
  });
})();
