/* ============================================
   Ruben's Auto Repair — JavaScript
   Handles: scroll reveals, sticky nav,
   hamburger menu, smooth scrolling, form UX,
   counter animation
   ============================================ */

(function () {
  'use strict';

  // --- DOM Elements ---
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');
  const revealElements = document.querySelectorAll('.reveal');

  // --- Sticky Navigation on Scroll ---
  let ticking = false;

  function handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  });

  // --- Mobile Hamburger Menu ---
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // --- Scroll Reveal with Intersection Observer ---
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1,
  };

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Calculate stagger delay based on position among siblings
        const parent = entry.target.parentElement;
        const siblings = Array.from(parent.querySelectorAll(':scope > .reveal'));
        const index = siblings.indexOf(entry.target);

        if (index >= 0) {
          entry.target.style.transitionDelay = (index * 80) + 'ms';
        }

        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });

  // --- Counter Animation for Stats ---
  const counterNumbers = document.querySelectorAll('.counter-number');

  function animateCounter(el) {
    const text = el.textContent.trim();
    const hasPlus = text.includes('+');
    const hasK = text.includes('K');
    const numericStr = text.replace(/[^0-9.]/g, '');
    const targetNum = parseFloat(numericStr);

    if (isNaN(targetNum)) return;

    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      let current = eased * targetNum;

      if (hasK) {
        el.textContent = current.toFixed(current < targetNum ? 0 : 0) + 'K' + (hasPlus ? '+' : '');
      } else if (Number.isInteger(targetNum)) {
        el.textContent = Math.round(current) + (hasPlus ? '+' : '');
      } else {
        el.textContent = current.toFixed(1) + (hasPlus ? '+' : '');
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = text; // Reset to original formatted text
      }
    }

    requestAnimationFrame(update);
  }

  // Observe counters for animation trigger
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterNumbers.forEach(function (el) {
    counterObserver.observe(el);
  });

  // --- Contact Form Handling ---
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      // Show sending state
      submitBtn.textContent = 'Submitting... ⚡';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      // Simulate form submission
      setTimeout(function () {
        submitBtn.textContent = 'Appointment Requested! ✅';
        submitBtn.style.opacity = '1';
        submitBtn.style.background = '#2E7D32';
        submitBtn.style.borderColor = '#2E7D32';

        contactForm.reset();

        setTimeout(function () {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
        }, 3000);
      }, 1500);
    });
  }

  // --- Active Navigation Link Highlighting ---
  const sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    const scrollY = window.scrollY + 150;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + sectionId) {
            link.style.color = '#FF6B2B';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', function () {
    window.requestAnimationFrame(highlightNav);
  });

  // --- Service Cards Tilt Effect ---
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-6px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // --- Initialize ---
  handleScroll();
  highlightNav();

})();
