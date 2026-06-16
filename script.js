/* ========================================
   Shivam Agrawal Portfolio — script.js
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== MOBILE NAV TOGGLE ===== */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when any link is clicked
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });


  /* ===== SCROLL REVEAL ===== */
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07 });

  reveals.forEach(el => revealObserver.observe(el));


  /* ===== ACTIVE NAV HIGHLIGHT ON SCROLL ===== */
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAs.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));


  /* ===== SMOOTH HIRE ME BUTTON ===== */
  const hireMeBtn = document.querySelector('.nav-cta');
  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }


  /* ===== STAT COUNTER ANIMATION ===== */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        let current  = 0;
        const step   = Math.ceil(target / 40);

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 30);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));


  /* ===== SKILL TILE STAGGER ON SCROLL ===== */
  const skillTiles = document.querySelectorAll('.skill-tile');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 40);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  skillTiles.forEach(tile => {
    tile.style.opacity   = '0';
    tile.style.transform = 'translateY(16px)';
    tile.style.transition = 'opacity 0.4s ease, transform 0.4s ease, border-color 0.2s';
    skillObserver.observe(tile);
  });


  /* ===== PROJECT CARD STAGGER ===== */
  const projCards = document.querySelectorAll('.proj-card');

  const projObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        projObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  projCards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.2s';
    projObserver.observe(card);
  });

});
