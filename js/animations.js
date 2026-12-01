/* ==========================================================================
   Scroll Reveals, Typing Effect, Counters, Rings, Tilt, Magnetic & Confetti
   ========================================================================== */

(function () {
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollReveals() {
    const targets = document.querySelectorAll('.reveal, .reveal-clip');
    if (!targets.length) return;

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    function animateValue(el) {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced()) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 900;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) {
          requestAnimationFrame(frame);
        }
      }
      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateValue);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  function initProgressRings() {
    const rings = document.querySelectorAll('[data-ring-percent]');
    if (!rings.length) return;
    const circumference = 2 * Math.PI * 45;

    function fillRing(el) {
      const pct = Number(el.getAttribute('data-ring-percent')) || 0;
      const circle = el.querySelector('.progress-ring__fill');
      if (!circle) return;
      const offset = circumference * (1 - pct / 100);
      circle.style.strokeDashoffset = String(offset);
    }

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      rings.forEach(fillRing);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillRing(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    rings.forEach((el) => observer.observe(el));
  }

  function initTypingEffect() {
    const el = document.getElementById('typing-roles');
    if (!el || !window.PortfolioData) return;

    const roles = window.PortfolioData.profile.roles || [];
    if (!roles.length) return;

    if (prefersReduced()) {
      el.textContent = roles.join(' | ');
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const word = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          setTimeout(tick, 1700);
          return;
        }
        setTimeout(tick, 58);
      } else {
        charIndex -= 1;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      }
    }

    tick();
  }

  function initMagneticButtons() {
    if (prefersReduced() || !window.matchMedia('(pointer: fine)').matches) return;
    const buttons = document.querySelectorAll('.magnetic');
    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initHeroParallax() {
    const portrait = document.getElementById('hero-portrait-parallax');
    if (!portrait || prefersReduced() || !window.matchMedia('(pointer: fine)').matches) return;

    window.addEventListener(
      'mousemove',
      (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14;
        const y = (e.clientY / window.innerHeight - 0.5) * 14;
        portrait.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      },
      { passive: true }
    );
  }

  function initTimelineDraw() {
    const timeline = document.querySelector('.timeline');
    const bar = document.getElementById('timeline-progress');
    if (!timeline || !bar) return;

    if (prefersReduced()) {
      bar.style.transform = 'scaleY(1)';
      return;
    }

    let ticking = false;
    function update() {
      const rect = timeline.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = rect.height + viewH * 0.4;
      const passed = viewH * 0.72 - rect.top;
      const ratio = Math.min(1, Math.max(0.08, passed / Math.max(1, total)));
      bar.style.transform = `scaleY(${ratio})`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function initCardTilt() {
    if (prefersReduced() || !window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 8;
        const ry = (px - 0.5) * 8;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function triggerConfettiOnce(targetEl) {
    if (!targetEl || prefersReduced()) return;
    let fired = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !fired) {
            fired = true;
            launchConfetti();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(targetEl);
  }

  function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#6366f1', '#22d3ee', '#f59e0b', '#10b981', '#e8ecf8'];
    const particles = Array.from({ length: 48 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * -8 - 2,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rot: Math.random() * Math.PI
    }));

    let frameId;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.alpha -= 0.014;
        p.rot += 0.08;
        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      if (alive) {
        frameId = requestAnimationFrame(step);
      } else {
        cancelAnimationFrame(frameId);
        canvas.remove();
      }
    }
    requestAnimationFrame(step);
  }

  window.PortfolioAnim = {
    initAll() {
      initScrollReveals();
      initCounters();
      initProgressRings();
      initTypingEffect();
      initMagneticButtons();
      initHeroParallax();
      initTimelineDraw();
      initCardTilt();
    },
    initCardTilt,
    initScrollReveals,
    triggerConfettiOnce
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.PortfolioAnim.initAll();
  });
})();
