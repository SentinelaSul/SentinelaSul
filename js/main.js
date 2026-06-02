/* ============================================================
   SentinelaSul — JavaScript principal
   FIAP / Global Solution 2026
   JavaScript puro, sem frameworks.
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // 1. THEME SWITCHER (Web Development: 3 themes)
  // ============================================================

  const themeButtons = document.querySelectorAll('.theme-btn');
  const STORAGE_THEME = 'sentinelasul-theme';

  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    themeButtons.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.themeSet === theme);
    });
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) { /* private mode */ }
  }

  // Carrega tema salvo (se houver)
  try {
    const savedTheme = localStorage.getItem(STORAGE_THEME);
    if (savedTheme && ['telemetria', 'reentrada', 'aurora'].includes(savedTheme)) {
      applyTheme(savedTheme);
    } else {
      applyTheme('telemetria');
    }
  } catch (e) {
    applyTheme('telemetria');
  }

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeSet);
    });
  });

  // ============================================================
  // 2. MOBILE NAV TOGGLE
  // ============================================================

  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Fecha menu ao clicar em link
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ============================================================
  // 3. SCROLL SPY — destaca seção atual no menu
  // ============================================================

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let current = '';
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === '#' + current);
    });
  }

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(() => {
      updateActiveNav();
      scrollTimeout = null;
    }, 100);
  }, { passive: true });

  updateActiveNav();

    // ============================================================
  // 4. SMOOTH SCROLL (com offset para header sticky)
  // ============================================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });
})();