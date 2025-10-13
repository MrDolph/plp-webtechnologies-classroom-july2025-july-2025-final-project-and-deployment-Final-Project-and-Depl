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
      navToggle.classList.toggle('active');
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
  // Dynamic Team Gallery (loads all images in /images with team- prefix)
  const teamGallery = document.getElementById('teamGallery');
  if (teamGallery) {
    // List of image filenames (update these with your actual image names)
    const teamImages = [
      '1.webp',
      '2.webp',
      '3.avif',
      '4.avif',
      '5.avif',
    ];

    teamImages.forEach((imgName) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img src="images/${imgName}" alt="${imgName.split('.')[0]}" loading="lazy">
        <h3>${imgName.split('.')[0].replace(/[-_]/g, ' ')}</h3>
        <p>Team Member</p>
      `;
      teamGallery.appendChild(card);
    });
  }

  // Hero image animation switcher
  const heroImages = document.querySelectorAll('.hero-image img');
  let currentHero = 0;

  function changeHeroImage() {
    heroImages[currentHero].classList.remove('active');
    heroImages[currentHero].classList.add('inactive');

    currentHero = (currentHero + 1) % heroImages.length;

    heroImages[currentHero].classList.remove('inactive');
    heroImages[currentHero].classList.add('active');
  }

  setInterval(changeHeroImage, 5000); // Change every 5 seconds

  // Scroll-triggered reveal effect
  const revealHero = document.querySelector('.hero-image');
  window.addEventListener('scroll', () => {
    const heroPos = revealHero.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (heroPos < windowHeight - 100) {
      revealHero.classList.add('reveal-hero', 'visible');
    }
  });

  // Accordion Logic
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');

    header.addEventListener('click', () => {
      const openItem = document.querySelector('.accordion-item.active');

      // Close any open accordion
      if (openItem && openItem !== item) {
        openItem.classList.remove('active');
      }

      // Toggle current item
      item.classList.toggle('active');
    });
  });

});
