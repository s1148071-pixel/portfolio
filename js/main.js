(function () {
  'use strict';

  var body = document.body;
  var navbar = document.querySelector('.navbar');

  // ============================================================
  //  Theme Toggle (Dark / Light Mode)
  // ============================================================
  var themeToggle = document.getElementById('themeToggle');

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  }

  var savedTheme = localStorage.getItem('site-theme') || 'light';
  // Check for OS preference if no saved preference
  if (!localStorage.getItem('site-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    savedTheme = 'dark';
  }
  setTheme(savedTheme);

  // Enable smooth transitions AFTER initial theme is set (avoids flash on load)
  requestAnimationFrame(function () {
    body.classList.add('theme-ready');
  });

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('site-theme', next);
  });

  // ============================================================
  //  Language Toggle (Chinese / English)
  // ============================================================
  var langToggle = document.getElementById('langToggle');

  function setLanguage(lang) {
    body.classList.remove('lang-zh', 'lang-en');
    body.classList.add('lang-' + lang);
    langToggle.textContent = lang === 'zh' ? 'EN' : '中';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  var savedLang = localStorage.getItem('site-lang') || 'zh';
  setLanguage(savedLang);

  langToggle.addEventListener('click', function () {
    var next = body.classList.contains('lang-en') ? 'zh' : 'en';
    setLanguage(next);
    localStorage.setItem('site-lang', next);
  });

  // ============================================================
  //  Navbar Show/Hide on Scroll
  // ============================================================
  var lastScrollY = window.pageYOffset;
  var scrollTicking = false;

  function updateNavbarVisibility() {
    var scrollY = window.pageYOffset;

    // Only hide when scrolled past hero (past ~400px) and scrolling down
    if (scrollY > 400 && scrollY > lastScrollY + 6) {
      navbar.classList.add('hidden');
    } else if (scrollY < lastScrollY - 6 || scrollY <= 64) {
      navbar.classList.remove('hidden');
    }

    // Scrolled shadow
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
    scrollTicking = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      requestAnimationFrame(updateNavbarVisibility);
      scrollTicking = true;
    }
  }, { passive: true });

  // ============================================================
  //  Active Nav Link on Scroll
  // ============================================================
  var sections = document.querySelectorAll('section[id], header[id]');
  var navItems = document.querySelectorAll('.nav-links a[data-nav]');

  function updateActiveNav() {
    var current = '';
    sections.forEach(function (section) {
      var top = section.offsetTop - 120;
      if (window.pageYOffset >= top) {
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

  // ============================================================
  //  Mobile Menu
  // ============================================================
  var menuBtn = document.querySelector('.mobile-menu-btn');
  var navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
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

    // Close menu on outside click (use pointerdown for better mobile response)
    document.addEventListener('pointerdown', function (e) {
      if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('open');
      }
    });
  }

  // ============================================================
  //  Contact Form (Formspree)
  // ============================================================
  var contactForm = document.getElementById('contactForm');
  var formSubmit = document.getElementById('formSubmit');
  var toast = document.getElementById('toast');

  function showToast(message, type) {
    toast.textContent = message;
    toast.className = 'toast ' + (type || '');
    // Force reflow to restart transition
    void toast.offsetWidth;
    toast.classList.add('show');

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function () {
      toast.classList.remove('show');
    }, 4000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Set loading state
      formSubmit.classList.add('loading');
      formSubmit.disabled = true;

      var formData = new FormData(contactForm);

      fetch(contactForm.getAttribute('action'), {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })
        .then(function (response) {
          if (response.ok) {
            showToast('Message sent successfully! / 消息发送成功！', 'success');
            contactForm.reset();
          } else {
            throw new Error('Form submission failed');
          }
        })
        .catch(function () {
          showToast('Failed to send. Please try email directly. / 发送失败，请直接邮箱联系。', 'error');
        })
        .finally(function () {
          formSubmit.classList.remove('loading');
          formSubmit.disabled = false;
        });
    });
  }

  // ============================================================
  //  Scroll Reveal Animation
  // ============================================================
  var observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px',
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  var animTargets = document.querySelectorAll(
    '.skill-card, .timeline-content, .lang-item, .interest-card, .contact-card, .about-content, .contact-form'
  );
  animTargets.forEach(function (el) {
    observer.observe(el);
  });

  // ============================================================
  //  Photo Upload Handler
  // ============================================================
  var photoPlaceholder = document.getElementById('photoPlaceholder');
  if (photoPlaceholder) {
    photoPlaceholder.title = '点击上传照片 / Click to upload photo';
    photoPlaceholder.style.cursor = 'pointer';

    photoPlaceholder.addEventListener('click', function () {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.style.display = 'none';
      document.body.appendChild(input);

      input.addEventListener('change', function () {
        var file = input.files[0];
        if (file) {
          var reader = new FileReader();
          reader.onload = function (e) {
            var img = document.createElement('img');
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
  }
})();
