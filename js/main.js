(function () {
  'use strict';

  // ===== Language Toggle =====
  const langToggle = document.getElementById('langToggle');
  const body = document.body;

  // Initialize language from localStorage, default Chinese
  const savedLang = localStorage.getItem('site-lang') || 'zh';
  setLanguage(savedLang);

  langToggle.addEventListener('click', function () {
    const next = body.classList.contains('lang-en') ? 'zh' : 'en';
    setLanguage(next);
    localStorage.setItem('site-lang', next);
  });

  function setLanguage(lang) {
    body.classList.remove('lang-zh', 'lang-en');
    body.classList.add('lang-' + lang);
    langToggle.textContent = lang === 'zh' ? 'EN' : '中';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  // ===== Mobile Menu =====
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('active');
      menuBtn.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('open');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('open');
      }
    });
  }

  // ===== Navbar Scroll Effect =====
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  });

  // ===== Active Nav Link on Scroll =====
  const sections = document.querySelectorAll('section[id], header[id]');
  const navItems = document.querySelectorAll('.nav-links a[data-nav]');

  function updateActiveNav() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-nav') === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ===== Scroll Reveal Animation =====
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe animate targets
  const animTargets = document.querySelectorAll(
    '.skill-card, .timeline-content, .lang-item, .interest-card, .contact-card, .about-content'
  );
  animTargets.forEach(function (el) {
    observer.observe(el);
  });

  // ===== Photo Upload Handler =====
  const photoPlaceholder = document.getElementById('photoPlaceholder');
  if (photoPlaceholder) {
    // Allow click to upload photo (replace placeholder)
    photoPlaceholder.addEventListener('click', function () {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';
      document.body.appendChild(input);

      input.addEventListener('change', function () {
        const file = input.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function (e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = '袁闻骏 Donovan Yuan';
            photoPlaceholder.innerHTML = '';
            photoPlaceholder.appendChild(img);
          };
          reader.readAsDataURL(file);
        }
        document.body.removeChild(input);
      });

      input.click();
    });

    // Show tooltip hint
    photoPlaceholder.title = '点击上传照片 / Click to upload photo';
    photoPlaceholder.style.cursor = 'pointer';
  }
})();
