// script.js — mobile nav, reveal on scroll, simple form validation
document.addEventListener('DOMContentLoaded', () => {
  // Year in footer(s)
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #year-2, #year-3, #year-4').forEach(el => { if(el) el.textContent = year; });

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if(navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', mainNav.classList.contains('open'));
    });

    // Close nav when link clicked (mobile)
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      if (mainNav.classList.contains('open')) mainNav.classList.remove('open');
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

  // Contact form validation
  const form = document.getElementById('contactForm');
  if(form) {
    form.addEventListener('submit', (evt) => {
      evt.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const status = document.getElementById('formStatus');

      // Basic checks
      if (name.length < 2) return showStatus('Please enter your name (min 2 characters)', true);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showStatus('Please enter a valid email address', true);
      if (message.length < 10) return showStatus('Message should be at least 10 characters', true);

      // Simulate sending
      showStatus('Sending…', false);
      setTimeout(() => {
        form.reset();
        showStatus('Message sent! Thanks — we will reply shortly.', false);
      }, 900);
    });
  }

  function showStatus(text, isError) {
    const status = document.getElementById('formStatus');
    if (!status) return;
    status.textContent = text;
    status.style.color = isError ? '#dc2626' : '#059669';
  }
});
