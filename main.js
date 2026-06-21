document.addEventListener('DOMContentLoaded', () => {
  /* Progress Bar */
  const prog = document.getElementById('prog');
  if (prog) {
    window.addEventListener('scroll', () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        prog.style.width = (window.scrollY / scrollHeight * 100) + '%';
      }
    }, { passive: true });
  }

  /* Hamburger and Navigation Overlay */
  const hamburger = document.getElementById('hamburger');
  const overlay   = document.getElementById('nav-overlay');
  let menuOpen = false;

  if (hamburger && overlay) {
    hamburger.addEventListener('click', () => {
      menuOpen = !menuOpen;
      hamburger.classList.toggle('open', menuOpen);
      overlay.classList.toggle('open', menuOpen);
      hamburger.setAttribute('aria-expanded', menuOpen);
      overlay.setAttribute('aria-hidden', !menuOpen);
      document.body.style.overflow = menuOpen ? 'hidden' : '';
    });

    overlay.querySelectorAll('a.nav-link').forEach(l => {
      l.addEventListener('click', () => {
        menuOpen = false;
        hamburger.classList.remove('open');
        overlay.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menuOpen) {
        hamburger.click();
      }
    });
  }

  /* Scroll-in visibility animations using IntersectionObserver */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        // Subtle staggered transition
        setTimeout(() => e.target.classList.add('visible'), i * 65);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.03, rootMargin: '0px 0px -50px 0px' });

  // Observe papers/projects, margin notes, interests, entries, and sidenotes
  document.querySelectorAll('.paper, .margin-note, .margin-interests, .entry, .sidenote').forEach(el => obs.observe(el));
});
