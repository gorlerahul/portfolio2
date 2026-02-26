// ─── NAVBAR SCROLL ───────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
});

// ─── HAMBURGER MENU ──────────────────────────────────────────────
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── ACTIVE NAV LINK ────────────────────────────────────────────
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = navLinks.querySelector(`a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.querySelectorAll('a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ─── TYPED TEXT EFFECT ──────────────────────────────────────────
const phrases = [
  'ECE Engineer',
  'Cloud Developer',
  'AWS Enthusiast',
  'Embedded Systems',
  'Problem Solver',
  'Full-Stack Builder',
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = phrases[phraseIdx];
  if (deleting) {
    typedEl.textContent = current.slice(0, --charIdx);
  } else {
    typedEl.textContent = current.slice(0, ++charIdx);
  }

  let delay = deleting ? 60 : 100;

  if (!deleting && charIdx === current.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
setTimeout(type, 1200);

// ─── INTERSECTION OBSERVER — ANIMATE IN ─────────────────────────
const animateEls = document.querySelectorAll('.animate-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animateEls.forEach(el => observer.observe(el));

// ─── SKILL BARS ANIMATION ────────────────────────────────────────
const pillBars = document.querySelectorAll('.pill-bar');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

pillBars.forEach(bar => skillObserver.observe(bar));

// ─── SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── SCROLL INDICATOR FADE ──────────────────────────────────────
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    scrollIndicator.style.opacity = '0';
  } else {
    scrollIndicator.style.opacity = '1';
  }
}, { passive: true });

// ─── TILT EFFECT ON CARDS ────────────────────────────────────────
document.querySelectorAll('.project-card, .edu-card, .cert-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ─── PARTICLE SPARKLE ON HERO ───────────────────────────────────
const hero = document.querySelector('.hero');
function createParticle(x, y) {
  const p = document.createElement('div');
  p.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: hsl(${Math.random() * 60 + 230}, 80%, 70%);
    pointer-events: none;
    z-index: 9999;
    animation: particle .8s ease-out forwards;
    transform: translate(-50%,-50%);
  `;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 800);
}

// Add particle keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes particle {
    0%   { opacity: 1; transform: translate(-50%,-50%) scale(1); }
    100% { opacity: 0; transform: translate(${Math.random() > .5 ? '' : '-'}${20 + Math.random() * 30}px, -${20 + Math.random() * 40}px) scale(0); }
  }
`;
document.head.appendChild(style);

let particleThrottle = false;
hero.addEventListener('mousemove', (e) => {
  if (particleThrottle) return;
  particleThrottle = true;
  if (Math.random() > 0.6) createParticle(e.clientX, e.clientY);
  setTimeout(() => particleThrottle = false, 80);
});

// ─── COUNTER ANIMATION ──────────────────────────────────────────
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target % 1 === 0 ? target + suffix : target.toFixed(2) + suffix;
      clearInterval(timer);
    } else {
      el.textContent = (target % 1 === 0 ? Math.floor(current) : current.toFixed(2)) + suffix;
    }
  }, 20);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(n => {
        const raw = n.textContent.trim();
        if (raw === '8.83') animateCounter(n, 8.83);
        else if (raw === '5+') { n.textContent = '0+'; animateCounter(n, 5, '+'); }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);
