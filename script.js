/* ============================================================
   CAMERA ANGLES PRODUCTION — Portfolio JS
   ============================================================ */

/* ── Loader ─────────────────────────────────────────────────── */
document.body.style.overflow = 'hidden';

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    initReveal();
    initTilt();
    initMagneticBtns();
  }, 2000);
});

/* ── Custom Cursor ──────────────────────────────────────────── */
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
})();

/* ── Bokeh Dots ─────────────────────────────────────────────── */
(function createBokeh() {
  const container = document.getElementById('heroBokeh');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const d = document.createElement('div');
    const size = 40 + Math.random() * 120;
    d.className = 'bokeh-dot';
    d.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:-${size}px;
      animation-duration:${8 + Math.random() * 12}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(d);
  }
})();

/* ── Navbar Scroll ──────────────────────────────────────────── */
const navbar      = document.getElementById('navbar');
const floatingCta = document.getElementById('floatingCta');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 80);
  floatingCta.classList.toggle('visible', y > 500);
  if (heroContent && y < window.innerHeight) {
    heroContent.style.transform = `translateY(${y * 0.22}px)`;
    heroContent.style.opacity   = 1 - (y / (window.innerHeight * 0.72));
  }
});

/* ── Mobile Menu ────────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Hero Slider ────────────────────────────────────────────── */
const slides  = document.querySelectorAll('.hero-slide');
const dotBtns = document.querySelectorAll('.dot-btn');
let current = 0, slideTimer;

function goToSlide(idx) {
  slides[current].classList.remove('active');
  dotBtns[current].classList.remove('active');
  current = idx;
  slides[current].classList.add('active');
  dotBtns[current].classList.add('active');
}

function nextSlide() { goToSlide((current + 1) % slides.length); }
slideTimer = setInterval(nextSlide, 5500);

dotBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    clearInterval(slideTimer);
    goToSlide(i);
    slideTimer = setInterval(nextSlide, 5500);
  });
});

/* ── Parallax Hero ──────────────────────────────────────────── */
const heroContent = document.querySelector('.hero-content');

/* ── Scroll Reveal ──────────────────────────────────────────── */
function initReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-card, .reveal-scale'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ── 3D Tilt on Portfolio Grid ─────────────────────────────── */
function initTilt() {
  document.querySelectorAll('.grid-item').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rotY =  ((x - cx) / cx) * 6;
      const rotX = -((y - cy) / cy) * 6;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform .5s ease';
      card.style.transform  = 'perspective(600px) rotateX(0) rotateY(0) scale(1)';
      setTimeout(() => card.style.transition = '', 500);
    });
  });
}

/* ── Magnetic Buttons ───────────────────────────────────────── */
function initMagneticBtns() {
  document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width  / 2);
      const y = e.clientY - (rect.top  + rect.height / 2);
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ── Package Tabs ───────────────────────────────────────────── */
const pkgTabs   = document.querySelectorAll('.pkg-tab');
const pkgPanels = document.querySelectorAll('.pkg-panel');

pkgTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    pkgTabs.forEach(t => t.classList.remove('active'));
    pkgPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.pkg-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    // re-trigger reveal for newly visible cards
    document.querySelectorAll('.pkg-panel.active .reveal-card').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
      el.classList.remove('revealed');
      setTimeout(() => el.classList.add('revealed'), 30);
    });
  });
});

/* ── Touch flip on package cards ───────────────────────────── */
document.querySelectorAll('.pkg-card').forEach(card => {
  card.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      card.classList.toggle('flipped');
    }
  });
});

/* ── Portfolio Filter ───────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const gridItems  = document.querySelectorAll('.grid-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    gridItems.forEach((item, i) => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.style.transition = `opacity .4s ${i * 0.04}s, transform .4s ${i * 0.04}s`;
      if (show) {
        item.classList.remove('hidden');
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = '';
        }, 20);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(.93)';
        setTimeout(() => item.classList.add('hidden'), 440);
      }
    });
  });
});

/* ── Reel Modal ─────────────────────────────────────────────── */
const reelPlay   = document.getElementById('reelPlay');
const reelFrame  = document.querySelector('.reel-frame');
const videoModal = document.getElementById('videoModal');
const modalClose = document.getElementById('modalClose');

function openModal()  { videoModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { videoModal.classList.remove('open'); document.body.style.overflow = ''; }

reelPlay.addEventListener('click', openModal);
reelFrame.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
videoModal.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── Testimonials Slider ────────────────────────────────────── */
const track  = document.getElementById('testimonialsTrack');
const tDots  = document.querySelectorAll('.t-dot');
const tPrev  = document.getElementById('tPrev');
const tNext  = document.getElementById('tNext');
let tCurrent = 0;
const tTotal = document.querySelectorAll('.testimonial-card').length;

function goToTestimonial(idx) {
  tCurrent = (idx + tTotal) % tTotal;
  track.style.transform = `translateX(-${tCurrent * 100}%)`;
  tDots.forEach((d, i) => d.classList.toggle('active', i === tCurrent));
}

tPrev.addEventListener('click', () => goToTestimonial(tCurrent - 1));
tNext.addEventListener('click', () => goToTestimonial(tCurrent + 1));
tDots.forEach((dot, i) => dot.addEventListener('click', () => goToTestimonial(i)));

let tAutoplay = setInterval(() => goToTestimonial(tCurrent + 1), 6000);
track.addEventListener('mouseenter', () => clearInterval(tAutoplay));
track.addEventListener('mouseleave', () => {
  tAutoplay = setInterval(() => goToTestimonial(tCurrent + 1), 6000);
});

/* touch / swipe on testimonials */
let tStartX = 0;
track.addEventListener('touchstart', e => { tStartX = e.touches[0].clientX; });
track.addEventListener('touchend', e => {
  const diff = tStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) goToTestimonial(tCurrent + (diff > 0 ? 1 : -1));
});

/* ── Contact Form ───────────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type=submit]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send My Enquiry';
    btn.disabled = false;
    formSuccess.classList.add('visible');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1600);
});

/* ── Smooth Anchor Scrolling ────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 20;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Number Counter Animation ───────────────────────────────── */
function animateCounter(el, target, suffix = '') {
  const start = Date.now(), duration = 2000;
  const isFloat = target.toString().includes('.');
  const num = parseFloat(target);
  (function tick() {
    const p = Math.min((Date.now() - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val  = num * ease;
    el.textContent = (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  })();
}

const statNums = document.querySelectorAll('.stat-n');
const counted  = new Set();
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !counted.has(e.target)) {
      counted.add(e.target);
      const t = e.target.textContent;
      if (t === '142')   animateCounter(e.target, 142);
      if (t === '14.4K') animateCounter(e.target, 14.4, 'K');
      if (t === '7+')    animateCounter(e.target, 7, '+');
      if (t === '500+')  animateCounter(e.target, 500, '+');
    }
  });
}, { threshold: 0.5 });
statNums.forEach(n => counterObs.observe(n));

/* ── Typewriter on Hero Title ───────────────────────────────── */
/* runs after load animation so it feels intentional */
setTimeout(() => {
  const tagSpans = document.querySelectorAll('.hero-tags span:not(.dot)');
  tagSpans.forEach((sp, i) => {
    sp.style.opacity = '0';
    sp.style.transition = `opacity .5s ${i * 0.25}s`;
    setTimeout(() => sp.style.opacity = '', 800 + i * 250);
  });
}, 2200);

/* ── Subtle scroll-driven colour shift on navbar logo ──────── */
window.addEventListener('scroll', () => {
  const progress = Math.min(window.scrollY / 300, 1);
  const logoCA   = document.querySelector('.logo-ca');
  if (logoCA) logoCA.style.opacity = 0.7 + progress * 0.3;
});

/* ── Image lazy-load fade in ────────────────────────────────── */
const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
const imgObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.style.opacity = '0';
      img.style.transition = 'opacity .6s ease';
      img.addEventListener('load', () => { img.style.opacity = '1'; }, { once: true });
      if (img.complete) img.style.opacity = '1';
      imgObs.unobserve(img);
    }
  });
}, { threshold: 0.1 });
lazyImgs.forEach(img => imgObs.observe(img));

/* ── Service cards stagger reveal ───────────────────────────── */
const serviceCards = document.querySelectorAll('.service-card');
const svcObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.service-card');
      cards.forEach((c, i) => {
        c.style.transitionDelay = `${i * 0.1}s`;
        c.classList.add('revealed');
      });
      svcObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const svcGrid = document.querySelector('.services-grid');
if (svcGrid) svcObs.observe(svcGrid);
