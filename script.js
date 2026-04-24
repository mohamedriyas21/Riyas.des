/* =============================================
   MOHAMED RIYAS — DESIGNER PORTFOLIO
   script.js
   ============================================= */

/* ════════════════════════
   1. CUSTOM CURSOR
════════════════════════ */
const cursorRing = document.getElementById('cursor');
const cursorDot  = document.getElementById('cursorDot');
const mouseGlow  = document.getElementById('mouseGlow');

let mx = 0, my = 0;
let rx = 0, ry = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;

  // Dot follows instantly
  cursorDot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;

  // Glow follows loosely via CSS transition
  mouseGlow.style.transform = `translate(${mx - 250}px, ${my - 250}px)`;
});

// Ring lags behind
function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

// Enlarge on hover
document.querySelectorAll('a, button, .proj-card, .skill-group, .exp-body, .cert-pill, .badge').forEach((el) => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
});


/* ════════════════════════
   2. NAV SCROLL SHRINK
════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


/* ════════════════════════
   3. HAMBURGER MENU
════════════════════════ */
const burger    = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.mn-link').forEach((link) => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});


/* ════════════════════════
   4. SMOOTH SCROLL
════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ════════════════════════
   5. SCROLL REVEAL
════════════════════════ */
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        setTimeout(() => entry.target.classList.add('visible'), i * 90);
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));


/* ════════════════════════
   6. ACTIVE NAV HIGHLIGHT
════════════════════════ */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-list a');

const secObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((a) => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--coral)' : '';
        });
      }
    });
  },
  { threshold: 0.45 }
);
sections.forEach((s) => secObs.observe(s));


/* ════════════════════════
   7. HERO PARALLAX TEXT
════════════════════════ */
const bgText = document.querySelector('.hero-bg-text');
if (bgText) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    bgText.style.transform = `translateY(calc(-50% + ${scrolled * 0.15}px))`;
  }, { passive: true });
}


/* ════════════════════════
   8. PROJECT CARD TILT
════════════════════════ */
document.querySelectorAll('.proj-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left - rect.width / 2;
    const y      = e.clientY - rect.top  - rect.height / 2;
    const tiltX  = (y / rect.height) * 6;
    const tiltY  = -(x / rect.width) * 6;
    card.style.transform = `translateY(-6px) perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});


/* ════════════════════════
   9. FLOATING ELEMENT MOUSE PARALLAX
════════════════════════ */
const floats = document.querySelectorAll('.hero-float');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  floats.forEach((f, i) => {
    const depth = (i + 1) * 8;
    f.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
  });
});


/* ════════════════════════
   10. ABOUT BADGE COUNTER
════════════════════════ */
function animateNum(el) {
  const target   = parseInt(el.textContent.replace('+', ''), 10);
  const hasPLus  = el.textContent.includes('+');
  const duration = 1200;
  const start    = performance.now();

  (function update(now) {
    const t = Math.min((now - start) / duration, 1);
    const v = Math.floor(t * t * (3 - 2 * t) * target); // smooth-step
    el.textContent = v + (hasPLus && v >= target ? '+' : hasPLus && v < target ? '' : '');
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = target + (hasPLus ? '+' : '');
  })(start);
}

const counterObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.badge-num').forEach(animateNum);
        counterObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const aboutBadges = document.querySelector('.about-badges');
if (aboutBadges) counterObs.observe(aboutBadges);


/* ════════════════════════
   11. MARQUEE PAUSE ON HOVER
════════════════════════ */
const track = document.querySelector('.marquee-track');
if (track) {
  track.addEventListener('mouseenter', () => { track.style.animationPlayState = 'paused'; });
  track.addEventListener('mouseleave', () => { track.style.animationPlayState = 'running'; });
}
