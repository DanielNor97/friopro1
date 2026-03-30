/* ============================================================
FríoPro — Servicios de Refrigeración | script.js
============================================================ */

// ── Scroll: nav background ──────────────────────────────────
const nav = document.getElementById(‘nav’);
window.addEventListener(‘scroll’, () => {
nav.classList.toggle(‘scrolled’, window.scrollY > 40);
}, { passive: true });

// ── Mobile burger menu ──────────────────────────────────────
const burger     = document.getElementById(‘burger’);
const mobileMenu = document.getElementById(‘mobileMenu’);

burger.addEventListener(‘click’, () => {
const open = mobileMenu.classList.toggle(‘open’);
burger.classList.toggle(‘open’, open);
burger.setAttribute(‘aria-expanded’, open);
});

// Close mobile menu on link click
mobileMenu.querySelectorAll(‘a’).forEach(link => {
link.addEventListener(‘click’, () => {
mobileMenu.classList.remove(‘open’);
burger.classList.remove(‘open’);
});
});

// ── Smooth scroll for anchor links ─────────────────────────
document.querySelectorAll(‘a[href^=”#”]’).forEach(anchor => {
anchor.addEventListener(‘click’, e => {
const target = document.querySelector(anchor.getAttribute(‘href’));
if (!target) return;
e.preventDefault();
const offset = 80;
const top = target.getBoundingClientRect().top + window.scrollY - offset;
window.scrollTo({ top, behavior: ‘smooth’ });
});
});

// ── Intersection Observer: reveal on scroll ─────────────────
const revealTargets = [
‘.section-header’,
‘.service-card’,
‘.about__number-card’,
‘.about__content’,
‘.contact__info’,
‘.contact__form’,
‘.footer__brand’,
‘.footer__links’,
‘.footer__contact’,
];

revealTargets.forEach(selector => {
document.querySelectorAll(selector).forEach((el, i) => {
el.classList.add(‘reveal’);
// Stagger cards
const delay = el.dataset.delay || (i * 80);
el.style.transitionDelay = delay + ‘ms’;
});
});

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add(‘visible’);
observer.unobserve(entry.target);
}
});
}, { threshold: 0.1, rootMargin: ‘0px 0px -40px 0px’ });

document.querySelectorAll(’.reveal’).forEach(el => observer.observe(el));

// ── Contact form ────────────────────────────────────────────
const form       = document.getElementById(‘contactForm’);
const btnText    = document.getElementById(‘btnText’);
const submitBtn  = document.getElementById(‘submitBtn’);
const formSuccess = document.getElementById(‘formSuccess’);

function validateField(field) {
const val = field.value.trim();
if (!val) {
field.classList.add(‘error’);
return false;
}
field.classList.remove(‘error’);
return true;
}

// Live validation: remove error on input
form.querySelectorAll(‘input, textarea’).forEach(field => {
field.addEventListener(‘input’, () => {
if (field.value.trim()) field.classList.remove(‘error’);
});
});

form.addEventListener(‘submit’, e => {
e.preventDefault();

const nombre   = document.getElementById(‘nombre’);
const telefono = document.getElementById(‘telefono’);
const mensaje  = document.getElementById(‘mensaje’);

const valid = [nombre, telefono, mensaje].map(validateField).every(Boolean);
if (!valid) return;

// Simulate async submission
submitBtn.disabled = true;
btnText.textContent = ‘Enviando…’;

setTimeout(() => {
form.reset();
submitBtn.disabled = false;
btnText.textContent = ‘Enviar mensaje’;
formSuccess.classList.add(‘visible’);
setTimeout(() => formSuccess.classList.remove(‘visible’), 6000);
}, 1400);
});

// ── Active nav link highlight on scroll ────────────────────
const sections = document.querySelectorAll(‘section[id]’);
const navLinks = document.querySelectorAll(’.nav__links a’);

function highlightNav() {
const scrollY = window.scrollY + 120;
sections.forEach(section => {
const top    = section.offsetTop;
const height = section.offsetHeight;
const id     = section.getAttribute(‘id’);
const link   = document.querySelector(`.nav__links a[href="#${id}"]`);
if (!link) return;
if (scrollY >= top && scrollY < top + height) {
navLinks.forEach(l => l.style.color = ‘’);
link.style.color = ‘#ffffff’;
}
});
}
window.addEventListener(‘scroll’, highlightNav, { passive: true });
