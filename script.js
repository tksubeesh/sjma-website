// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero slider
const hero = document.querySelector('.hero');
const slides = [...hero.querySelectorAll('.slide')];
const dots = [...hero.querySelectorAll('.dots button')];
let current = 0;
let timer;

function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === current));
  dots.forEach((d, n) => {
    d.classList.toggle('active', n === current);
    d.setAttribute('aria-selected', n === current);
  });
}
function start() {
  if (reduceMotion) return;
  stop();
  timer = setInterval(() => show(current + 1), 6000);
}
function stop() { clearInterval(timer); }

hero.querySelector('.prev').addEventListener('click', () => { show(current - 1); start(); });
hero.querySelector('.next').addEventListener('click', () => { show(current + 1); start(); });
dots.forEach((d, n) => d.addEventListener('click', () => { show(n); start(); }));
hero.addEventListener('mouseenter', stop);
hero.addEventListener('mouseleave', start);
hero.addEventListener('focusin', stop);
start();

// Reveal on scroll
const revealTargets = document.querySelectorAll('.section .container > *');
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Contact form
// To receive messages, set the form's action to a form service endpoint
// (e.g. Formspree: https://formspree.io/f/XXXX) — see README.md.
const form = document.getElementById('contact-form');
const status = form.querySelector('.form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const action = form.getAttribute('action');
  if (!action || action === '#') {
    status.textContent = 'Thank you! (Demo mode — connect a form service to receive messages.)';
    form.reset();
    return;
  }
  status.textContent = 'Sending…';
  try {
    const res = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    status.textContent = 'Thank you! We will get back to you soon.';
    form.reset();
  } catch {
    status.textContent = 'Sorry, something went wrong. Please email us instead.';
  }
});
