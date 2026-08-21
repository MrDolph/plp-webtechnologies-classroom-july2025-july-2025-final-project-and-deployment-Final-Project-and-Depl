// script.js — mobile nav, reveal on scroll, contact form (Netlify Forms)
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer(s)
  const year = new Date().getFullYear();
  document.querySelectorAll('.year').forEach(el => { el.textContent = year; });

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', mainNav.classList.contains('open'));
    });

    // Close nav when link clicked (mobile)
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Reveal elements on scroll (simple)
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.transform = 'translateY(0)';
        e.target.style.opacity = '1';
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  // Contact form: validate, then submit to Netlify Forms via AJAX
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (evt) => {
      evt.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (name.length < 2) return showStatus('Please enter your name (min 2 characters)', true);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showStatus('Please enter a valid email address', true);
      if (message.length < 10) return showStatus('Message should be at least 10 characters', true);

      showStatus('Sending…', false);

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(() => {
          form.reset();
          showStatus('Message sent! Thanks — we will reply shortly.', false);
        })
        .catch(() => showStatus('Something went wrong sending that. Please email us directly.', true));
    });
  }

  function showStatus(text, isError) {
    const status = document.getElementById('formStatus');
    if (!status) return;
    status.textContent = text;
    status.style.color = isError ? '#dc2626' : '#059669';
  }

  // Hero image crossfade (home page only)
  const heroImages = document.querySelectorAll('.hero-image img');
  if (heroImages.length > 1) {
    let currentHero = 0;
    setInterval(() => {
      heroImages[currentHero].classList.remove('active');
      heroImages[currentHero].classList.add('inactive');

      currentHero = (currentHero + 1) % heroImages.length;

      heroImages[currentHero].classList.remove('inactive');
      heroImages[currentHero].classList.add('active');
    }, 5000);
  }

  // Accordion logic
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const openItem = document.querySelector('.accordion-item.active');
      if (openItem && openItem !== item) {
        openItem.classList.remove('active');
      }
      item.classList.toggle('active');
    });
  });
});
