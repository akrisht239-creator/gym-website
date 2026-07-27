/* ==========================================================================
   FITNESS KARKHANA GYM — SCRIPT.JS
   Vanilla JS only. Organized by feature. Each block is self-contained
   and safe to edit independently.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------ */
  /* 1. LOADING SCREEN                                                   */
  /* ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('is-hidden');
    }, 700); // matches loader bar animation timing
  });

  /* ------------------------------------------------------------------ */
  /* 2. STICKY NAVBAR ON SCROLL                                          */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function handleScrollUI() {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle('is-scrolled', scrolled);
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------ */
  /* 3. MOBILE NAV TOGGLE                                                */
  /* ------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------ */
  /* 4. ACTIVE NAV LINK ON SCROLL (scrollspy)                            */
  /* ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(sec => spyObserver.observe(sec));

  /* ------------------------------------------------------------------ */
  /* 5. SCROLL REVEAL ANIMATIONS                                         */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ------------------------------------------------------------------ */
  /* 6. ANIMATED COUNTER (hero stats)                                    */
  /* ------------------------------------------------------------------ */
  const counters = document.querySelectorAll('.stat__num');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1600; // ms
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(c => counterObserver.observe(c));

  /* ------------------------------------------------------------------ */
  /* 7. PARALLAX HERO BACKGROUND                                         */
  /* ------------------------------------------------------------------ */
  const heroBgImage = document.querySelector('.hero__bg-image');
  const heroSection = document.querySelector('.hero');

  window.addEventListener('scroll', () => {
    if (!heroSection) return;
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroBgImage.style.transform = `translateY(${scrollY * 0.35}px) scale(1.05)`;
    }
  }, { passive: true });

  /* ------------------------------------------------------------------ */
  /* 8. BMI CALCULATOR                                                   */
  /* ------------------------------------------------------------------ */
  const bmiCalcBtn = document.getElementById('bmiCalcBtn');
  const bmiHeight = document.getElementById('bmiHeight');
  const bmiWeight = document.getElementById('bmiWeight');
  const bmiValue = document.getElementById('bmiValue');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiGaugeFill = document.getElementById('bmiGaugeFill');

  function calculateBMI() {
    const heightCm = parseFloat(bmiHeight.value);
    const weightKg = parseFloat(bmiWeight.value);

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
      bmiValue.textContent = '--';
      bmiCategory.textContent = 'Please enter valid height & weight';
      bmiGaugeFill.style.width = '0%';
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const bmiRounded = bmi.toFixed(1);

    let category = '';
    let color = '';
    let gaugePercent = 0;

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#3b9dff';
      gaugePercent = (bmi / 40) * 100;
    } else if (bmi < 25) {
      category = 'Normal Weight';
      color = '#1fae5c';
      gaugePercent = (bmi / 40) * 100;
    } else if (bmi < 30) {
      category = 'Overweight';
      color = '#ffb547';
      gaugePercent = (bmi / 40) * 100;
    } else {
      category = 'Obese';
      color = '#ff4a1c';
      gaugePercent = (bmi / 40) * 100;
    }

    bmiValue.textContent = bmiRounded;
    bmiCategory.textContent = category;
    bmiGaugeFill.style.width = `${Math.min(gaugePercent, 100)}%`;
    bmiGaugeFill.style.background = color;
  }

  bmiCalcBtn.addEventListener('click', calculateBMI);
  // Also allow "Enter" key inside inputs to trigger calculation
  [bmiHeight, bmiWeight].forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') calculateBMI();
    });
  });

  /* ------------------------------------------------------------------ */
  /* 9. TESTIMONIALS SLIDER                                              */
  /* ------------------------------------------------------------------ */
  const testiTrack = document.getElementById('testiTrack');
  const testiSlides = document.querySelectorAll('.testi-slide');
  const testiDotsWrap = document.getElementById('testiDots');
  const testiPrev = document.getElementById('testiPrev');
  const testiNext = document.getElementById('testiNext');

  let testiIndex = 0;
  let testiAutoTimer = null;

  // Build dots dynamically
  testiSlides.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goToSlide(i));
    testiDotsWrap.appendChild(dot);
  });
  const testiDots = testiDotsWrap.querySelectorAll('span');

  function updateSlider() {
    testiTrack.style.transform = `translateX(-${testiIndex * 100}%)`;
    testiDots.forEach((dot, i) => dot.classList.toggle('is-active', i === testiIndex));
  }

  function goToSlide(i) {
    testiIndex = (i + testiSlides.length) % testiSlides.length;
    updateSlider();
    resetAutoplay();
  }

  testiPrev.addEventListener('click', () => goToSlide(testiIndex - 1));
  testiNext.addEventListener('click', () => goToSlide(testiIndex + 1));

  function startAutoplay() {
    testiAutoTimer = setInterval(() => goToSlide(testiIndex + 1), 5000);
  }
  function resetAutoplay() {
    clearInterval(testiAutoTimer);
    startAutoplay();
  }
  startAutoplay();

  /* ------------------------------------------------------------------ */
  /* 10. GALLERY LIGHTBOX                                                */
  /* ------------------------------------------------------------------ */
  const galleryItems = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const fullSrc = item.getAttribute('data-full');
      const altText = item.querySelector('img').getAttribute('alt');
      lightboxImg.setAttribute('src', fullSrc);
      lightboxImg.setAttribute('alt', altText);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ------------------------------------------------------------------ */
  /* 11. CONTACT FORM (front-end validation + placeholder submit)        */
  /* ------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const phone = document.getElementById('cfPhone').value.trim();
    const phonePattern = /^[6-9]\d{9}$/; // Indian 10-digit mobile pattern

    if (!phonePattern.test(phone)) {
      formNote.textContent = 'Please enter a valid 10-digit mobile number.';
      formNote.style.color = '#ff4a1c';
      return;
    }

    // NOTE: Replace this block with a real fetch() call to your backend
    // or a service like Formspree / EmailJS to actually send messages.
    formNote.textContent = 'Thanks! We will get back to you within 24 hours.';
    formNote.style.color = '#1fae5c';
    contactForm.reset();
  });

  /* ------------------------------------------------------------------ */
  /* 12. SMOOTH SCROLL FOR ANCHOR LINKS (fallback for older browsers)    */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 80; // account for sticky navbar height
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ------------------------------------------------------------------ */
  /* 13. FOOTER YEAR                                                     */
  /* ------------------------------------------------------------------ */
  document.getElementById('year').textContent = new Date().getFullYear();

});
