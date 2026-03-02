/* ══════════════════════════════════════════
   script.js — Raffi Gumilang Ahmad Portfolio
   Vanilla JS | No frameworks
══════════════════════════════════════════ */

/* ──────────────────────────────────────────
   1. NAVBAR: scroll-aware background
─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load


/* ──────────────────────────────────────────
   2. SMOOTH SCROLL
─────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();

    const navH = navbar.offsetHeight;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;

    window.scrollTo({ top, behavior: 'smooth' });

    // close mobile menu if open
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});


/* ──────────────────────────────────────────
   3. SCROLL SPY — active nav highlight
─────────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  {
    rootMargin: `-${navbar.offsetHeight + 10}px 0px -60% 0px`,
    threshold: 0
  }
);

sections.forEach(sec => spyObserver.observe(sec));


/* ──────────────────────────────────────────
   4. FADE-IN ON SCROLL (IntersectionObserver)
─────────────────────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target); // animate once
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

fadeEls.forEach(el => fadeObserver.observe(el));


/* ──────────────────────────────────────────
   5. HAMBURGER MENU
─────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});


/* ──────────────────────────────────────────
   6. BACK-TO-TOP BUTTON
─────────────────────────────────────────── */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ──────────────────────────────────────────
   7. TYPING ANIMATION (hero subtitle)
─────────────────────────────────────────── */
const typedEl = document.getElementById('typed-text');

const phrases = [
  'System Analyst',
  'QA Analyst',
  'Business Logic Specialist',
  'SQL Validation Engineer',
  'WMS Specialist'
];

let pIdx    = 0;   // phrase index
let cIdx    = 0;   // character index
let deleting = false;
let pauseTick = 0;

function typeLoop() {
  const current = phrases[pIdx];

  if (!deleting) {
    // typing forward
    typedEl.textContent = current.slice(0, cIdx + 1);
    cIdx++;

    if (cIdx === current.length) {
      // hold at full phrase
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 80);
  } else {
    // deleting
    typedEl.textContent = current.slice(0, cIdx - 1);
    cIdx--;

    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 40);
  }
}

// start after a brief delay so hero is visible first
setTimeout(typeLoop, 900);


/* ──────────────────────────────────────────
   8. CONTACT FORM VALIDATION
─────────────────────────────────────────── */
function submitForm() {
  const name    = document.getElementById('name');
  const email   = document.getElementById('email');
  const message = document.getElementById('message');

  const nameErr  = document.getElementById('nameErr');
  const emailErr = document.getElementById('emailErr');
  const msgErr   = document.getElementById('msgErr');
  const success  = document.getElementById('formSuccess');

  // clear previous errors
  [nameErr, emailErr, msgErr].forEach(el => el.textContent = '');
  success.classList.remove('show');

  let valid = true;

  if (!name.value.trim()) {
    nameErr.textContent = 'Please enter your full name.';
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    emailErr.textContent = 'Please enter your email address.';
    valid = false;
  } else if (!emailRegex.test(email.value.trim())) {
    emailErr.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (!message.value.trim() || message.value.trim().length < 10) {
    msgErr.textContent = 'Message must be at least 10 characters.';
    valid = false;
  }

  if (valid) {
    // In a real deployment, send to a backend / EmailJS / Formspree here
    name.value    = '';
    email.value   = '';
    message.value = '';
    success.classList.add('show');

    // auto-hide after 5s
    setTimeout(() => success.classList.remove('show'), 5000);
  }
}