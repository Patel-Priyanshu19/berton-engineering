/* ============================================================
   BERTON ENGINEERING — MAIN JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Navbar scroll effect ─────────────────────────────── */
  const navbar = document.getElementById('navbar-be');
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── Active nav link ──────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link-be').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Hamburger menu ───────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('.nav-link-be').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ── Scroll-triggered animations ─────────────────────── */
  const animEls = document.querySelectorAll('.fade-up, .fade-in');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  animEls.forEach(el => observer.observe(el));

  /* ── Image Slider ─────────────────────────────────────── */
  const sliderTrack = document.getElementById('sliderTrack');
  const sliderDots = document.querySelectorAll('.slider-dot');
  const btnPrev = document.getElementById('sliderPrev');
  const btnNext = document.getElementById('sliderNext');

  if (sliderTrack) {
    const slides = sliderTrack.querySelectorAll('.slide');
    let current = 0;
    let autoPlay;

    function goToSlide(index) {
      current = (index + slides.length) % slides.length;
      sliderTrack.style.transform = `translateX(-${current * 100}%)`;
      sliderDots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    function startAutoPlay() {
      autoPlay = setInterval(() => goToSlide(current + 1), 4500);
    }
    function stopAutoPlay() { clearInterval(autoPlay); }

    if (btnPrev) btnPrev.addEventListener('click', () => { stopAutoPlay(); goToSlide(current - 1); startAutoPlay(); });
    if (btnNext) btnNext.addEventListener('click', () => { stopAutoPlay(); goToSlide(current + 1); startAutoPlay(); });
    sliderDots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAutoPlay(); goToSlide(i); startAutoPlay(); });
    });

    /* Touch swipe support */
    let touchStartX = 0;
    sliderTrack.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; stopAutoPlay(); }, { passive: true });
    sliderTrack.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) goToSlide(diff > 0 ? current + 1 : current - 1);
      startAutoPlay();
    }, { passive: true });

    goToSlide(0);
    startAutoPlay();
  }

  /* ── Scroll to Top ────────────────────────────────────── */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Contact Form ─────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      showToast('✓', 'Message sent! We will contact you soon.');
      contactForm.reset();
    });
  }

  /* ── Counter animation ────────────────────────────────── */
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseInt(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
      }, 24);
    });
  }
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }

  /* ── Toast notification ───────────────────────────────── */
  function showToast(icon, message) {
    let toast = document.getElementById('toast-be');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-be';
      toast.className = 'toast-be';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="toast-icon">${icon}</span>${message}`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

});
