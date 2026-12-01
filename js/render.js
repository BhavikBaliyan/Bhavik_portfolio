/* ==========================================================================
   Page Content Renderers (Reads window.PortfolioData into DOM containers)
   ========================================================================== */

(function () {
  function fmt(text) {
    return window.PortfolioUI ? window.PortfolioUI.formatDisplayText(text) : text;
  }

  function esc(text) {
    return window.PortfolioUI ? window.PortfolioUI.escapeHtml(text) : text;
  }

  function iconSvg(name) {
    const icons = {
      cpu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/></svg>',
      rocket: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
      trophy: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
      award: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
    };
    return icons[name] || icons.award;
  }

  function renderHome() {
    const data = window.PortfolioData;
    const statsEl = document.getElementById('home-stats');
    if (statsEl) {
      statsEl.innerHTML = data.stats
        .map(
          (s, idx) => `
          <article class="card card--interactive stat-card reveal" style="--delay:${idx * 90}ms">
            <div class="stat-card__value" data-count="${s.value}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</div>
            <p class="stat-card__label">${esc(s.label)}</p>
          </article>`
        )
        .join('');
    }

    const projectsEl = document.getElementById('home-featured-projects');
    if (projectsEl) {
      const featured = data.projects.filter((p) => p.featured).slice(0, 3);
      projectsEl.innerHTML = featured
        .map(
          (p, idx) => `
          <article class="card card--interactive project-card tilt-card reveal" style="--delay:${idx * 100}ms">
            <div class="project-card__sheen" aria-hidden="true"></div>
            <div class="project-card__media">
              <img class="project-card__img" src="${esc(p.image)}" alt="${esc(p.title)} preview" loading="lazy" />
            </div>
            <div class="project-card__body">
              <div class="flex items-center justify-between gap-2">
                <span class="chip chip--secondary">${esc(p.category)}</span>
                <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">${esc(p.year)}</span>
              </div>
              <h3>${fmt(p.title)}</h3>
              <p>${fmt(p.summary)}</p>
              <div class="flex flex-wrap gap-2 mt-2">
                ${p.tech.slice(0, 4).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}
              </div>
              <div class="project-card__actions">
                <a class="btn btn--primary btn--sm" href="project-detail.html?id=${encodeURIComponent(p.id)}">Case Study</a>
                <a class="btn btn--outline btn--sm" href="projects.html">All Projects</a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    const skillsEl = document.getElementById('home-skills-preview');
    if (skillsEl) {
      skillsEl.innerHTML = data.techStackBadges
        .map(
          (b, idx) => `
          <div class="tech-pill reveal" style="--delay:${idx * 45}ms">
            <span class="tech-pill__icon" aria-hidden="true">&#9670;</span>
            <span>${esc(b.name)}</span>
            <span class="chip chip--primary">${esc(b.tag)}</span>
          </div>`
        )
        .join('');
    }
  }

  function renderAbout() {
    const data = window.PortfolioData;
    const bioEl = document.getElementById('about-bio-lines');
    if (bioEl) {
      bioEl.innerHTML = data.profile.bio
        .map(
          (line, idx) =>
            `<p class="reveal mt-4" style="--delay:${idx * 110}ms">${esc(line)}</p>`
        )
        .join('');
    }

    const ringsEl = document.getElementById('about-rings');
    if (ringsEl) {
      ringsEl.innerHTML = `
        <svg width="0" height="0" aria-hidden="true" style="position:absolute">
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#6366f1"/>
              <stop offset="100%" stop-color="#22d3ee"/>
            </linearGradient>
          </defs>
        </svg>
      ` + data.strengths
        .map(
          (item, idx) => `
          <article class="card ring-card reveal" style="--delay:${idx * 90}ms">
            <div class="progress-ring" data-ring-percent="${item.percent}">
              <svg viewBox="0 0 112 112" aria-hidden="true">
                <circle class="progress-ring__track" cx="56" cy="56" r="45"/>
                <circle class="progress-ring__fill" cx="56" cy="56" r="45"/>
              </svg>
              <span class="progress-ring__value" data-count="${item.percent}" data-suffix="%">0%</span>
            </div>
            <h3 style="font-size:1.05rem">${esc(item.label)}</h3>
          </article>`
        )
        .join('');
    }

    const factsEl = document.getElementById('about-fun-facts');
    if (factsEl) {
      factsEl.innerHTML = data.funFacts
        .map(
          (fact, idx) => `
          <div class="flip-card reveal" style="--delay:${idx * 90}ms" tabindex="0" role="button" aria-label="Flip card: ${esc(fact.frontTitle)}">
            <div class="flip-card__inner">
              <div class="flip-card__face">
                <span class="chip chip--secondary">${esc(fact.frontTag)}</span>
                <div>
                  <h3>${esc(fact.frontTitle)}</h3>
                  <p class="mt-2 mono" style="font-size:0.78rem">${esc(fact.frontHint)}</p>
                </div>
              </div>
              <div class="flip-card__face flip-card__face--back">
                <span class="chip chip--primary">Behind the Build</span>
                <p style="color:var(--text)">${esc(fact.backText)}</p>
              </div>
            </div>
          </div>`
        )
        .join('');

      factsEl.querySelectorAll('.flip-card').forEach((card) => {
        card.addEventListener('click', () => card.classList.toggle('is-flipped'));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('is-flipped');
          }
        });
      });
    }

    const galleryEl = document.getElementById('about-gallery');
    if (galleryEl) {
      galleryEl.innerHTML = data.profile.gallery
        .map(
          (img, idx) => `
          <figure class="photo-strip__item reveal" style="--delay:${idx * 70}ms">
            <img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy" />
          </figure>`
        )
        .join('');
    }
  }

  function renderEducation() {
    const listEl = document.getElementById('education-timeline');
    if (!listEl) return;

    listEl.innerHTML = window.PortfolioData.education
      .map((edu, idx) => {
        const sideClass = idx % 2 === 0 ? 'timeline__card--left reveal--left' : 'timeline__card--right reveal--right';
        return `
          <div class="timeline__item">
            <article class="card card--interactive reveal ${sideClass}" style="--delay:${idx * 90}ms">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="chip chip--primary">${fmt(edu.years)}</span>
                <span class="chip chip--accent">${fmt(edu.grade)}</span>
              </div>
              <h2 class="mt-4" style="font-size:1.3rem">${fmt(edu.degree)}</h2>
              <p class="mt-2" style="color:var(--text);font-weight:500">${fmt(edu.institution)}</p>
              <p class="mono" style="font-size:0.8rem">${fmt(edu.location)}</p>
              <ul class="exp-bullets">
                ${edu.highlights.map((h) => `<li>${fmt(h)}</li>`).join('')}
              </ul>
              <div class="grade-bar">
                <div class="grade-bar__meta">
                  <span>Academic Score</span>
                  <span>${edu.percent}%</span>
                </div>
                <div class="grade-bar__track">
                  <div class="grade-bar__fill" style="--fill:${Math.min(1, edu.percent / 100)}"></div>
                </div>
              </div>
            </article>
            <div class="timeline__node" aria-hidden="true">
              <span class="timeline-node__pulse"></span>
            </div>
          </div>`;
      })
      .join('');
  }

  function renderExperience() {
    const tabsEl = document.getElementById('exp-tabs');
    const panelEl = document.getElementById('exp-panel');
    if (!tabsEl || !panelEl) return;

    const items = window.PortfolioData.experience;

    function selectItem(idx) {
      tabsEl.querySelectorAll('.exp-tab').forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      const exp = items[idx];
      panelEl.innerHTML = `
        <div class="exp-panel__content">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span class="chip chip--secondary">${fmt(exp.dates)}</span>
            <span class="mono" style="font-size:0.85rem;color:var(--text-muted)">${fmt(exp.location)}</span>
          </div>
          <h2 class="mt-4" style="font-size:1.55rem">${fmt(exp.role)}</h2>
          <p class="mt-1" style="color:var(--secondary);font-weight:600">${fmt(exp.company)}</p>
          <p class="mt-4">${fmt(exp.summary)}</p>
          <ul class="exp-bullets">
            ${exp.achievements
              .map((a, i) => `<li class="reveal is-visible" style="--delay:${i * 80}ms">${fmt(a)}</li>`)
              .join('')}
          </ul>
          <div class="flex flex-wrap gap-2 mt-6">
            ${exp.tech
              .map((t, i) => `<span class="chip chip--primary chip-pop" style="--delay:${i * 55}ms">${esc(t)}</span>`)
              .join('')}
          </div>
        </div>
      `;
    }

    tabsEl.innerHTML = items
      .map(
        (exp, idx) => `
        <button type="button" class="exp-tab ${idx === 0 ? 'is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-exp-index="${idx}">
          <span style="font-weight:700;color:var(--text)">${fmt(exp.company)}</span>
          <span style="font-size:0.82rem;color:var(--text-muted)">${fmt(exp.dates)}</span>
        </button>`
      )
      .join('');

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.exp-tab');
      if (!btn) return;
      selectItem(Number(btn.dataset.expIndex));
    });

    selectItem(0);
  }

  function renderAchievements() {
    const gridEl = document.getElementById('achievements-grid');
    if (!gridEl) return;

    gridEl.innerHTML = window.PortfolioData.achievements
      .map(
        (ach, idx) => `
        <article class="card card--interactive shine-card reveal reveal--bounce" style="--delay:${idx * 90}ms">
          <div class="achievement-card__icon" aria-hidden="true">${iconSvg(ach.icon)}</div>
          <div class="flex items-center justify-between gap-2">
            <span class="chip chip--accent">${esc(ach.year)}</span>
            <span class="mono" style="color:var(--secondary);font-weight:700" data-count="${ach.metric}" data-suffix="+">0+</span>
          </div>
          <h2 class="mt-4" style="font-size:1.25rem">${fmt(ach.title)}</h2>
          <p class="mt-2">${fmt(ach.description)}</p>
          <p class="mt-4 mono" style="font-size:0.78rem;color:var(--text-muted)">${esc(ach.metricLabel)}</p>
        </article>`
      )
      .join('');

    if (window.PortfolioAnim) {
      window.PortfolioAnim.triggerConfettiOnce(gridEl);
    }
  }

  function renderCertifications() {
    const viewport = document.getElementById('cert-carousel-viewport');
    const filterBar = document.getElementById('cert-issuer-filters');
    if (!viewport) return;

    const certs = window.PortfolioData.certifications;
    const issuers = ['All', ...new Set(certs.map((c) => c.issuer))];
    let activeIssuer = 'All';

    function drawCards() {
      const filtered =
        activeIssuer === 'All' ? certs : certs.filter((c) => c.issuer === activeIssuer);

      viewport.innerHTML = filtered
        .map(
          (c, idx) => `
          <div class="flip-card cert-card" data-cert-idx="${idx}" tabindex="0" role="button" aria-label="Flip credential card for ${esc(c.name)}">
            <div class="flip-card__inner">
              <div class="flip-card__face">
                <img class="cert-card__img" src="${esc(c.image)}" alt="${esc(c.name)} preview" loading="lazy" />
                <div>
                  <span class="chip chip--secondary">${esc(c.issuer)}</span>
                  <h3 class="mt-2" style="font-size:1.05rem">${fmt(c.name)}</h3>
                  <p class="mono mt-2" style="font-size:0.75rem">${fmt(c.date)} &middot; Click to flip</p>
                </div>
              </div>
              <div class="flip-card__face flip-card__face--back">
                <div>
                  <span class="chip chip--accent">Credential Details</span>
                  <h3 class="mt-4" style="font-size:1.05rem">${fmt(c.name)}</h3>
                  <p class="mono mt-2" style="font-size:0.8rem">ID: ${fmt(c.credentialId)}</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button type="button" class="btn btn--outline btn--sm cert-lightbox-btn" data-img="${esc(c.image)}" data-title="${esc(c.name)}">View Image</button>
                  <a class="btn btn--primary btn--sm" href="${esc(c.link)}" target="_blank" rel="noopener noreferrer">Verify</a>
                </div>
              </div>
            </div>
          </div>`
        )
        .join('');

      viewport.querySelectorAll('.flip-card').forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('a, button')) return;
          card.classList.toggle('is-flipped');
        });
      });

      viewport.querySelectorAll('.cert-lightbox-btn').forEach((btn) => {
        btn.addEventListener('click', () => openCertModal(btn.dataset.img, btn.dataset.title));
      });
    }

    if (filterBar) {
      filterBar.innerHTML = issuers
        .map(
          (iss) =>
            `<button type="button" class="tab-btn ${iss === 'All' ? 'is-active' : ''}" data-issuer="${esc(iss)}">${esc(iss)}</button>`
        )
        .join('');

      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;
        activeIssuer = btn.dataset.issuer;
        filterBar.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        drawCards();
      });
    }

    // Arrow controls & drag-to-scroll
    const prevBtn = document.getElementById('cert-prev');
    const nextBtn = document.getElementById('cert-next');
    if (prevBtn) prevBtn.addEventListener('click', () => viewport.scrollBy({ left: -340, behavior: 'smooth' }));
    if (nextBtn) nextBtn.addEventListener('click', () => viewport.scrollBy({ left: 340, behavior: 'smooth' }));

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    viewport.addEventListener('mousedown', (e) => {
      isDown = true;
      viewport.classList.add('is-dragging');
      startX = e.pageX - viewport.offsetLeft;
      scrollLeft = viewport.scrollLeft;
    });
    window.addEventListener('mouseup', () => {
      isDown = false;
      viewport.classList.remove('is-dragging');
    });
    viewport.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - viewport.offsetLeft;
      viewport.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });

    // Lightbox modal
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalClose = document.getElementById('cert-modal-close');

    function openCertModal(src, title) {
      if (!modal || !modalImg) return;
      modalImg.src = src;
      modalImg.alt = title;
      if (modalTitle) modalTitle.textContent = title;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeCertModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    if (modalClose) modalClose.addEventListener('click', closeCertModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal__backdrop')) closeCertModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeCertModal();
      });
    }

    drawCards();
  }

  function renderSkills() {
    const tabsEl = document.getElementById('skills-tabs');
    const barsEl = document.getElementById('skills-bars');
    const cloudEl = document.getElementById('skills-tech-cloud');
    const data = window.PortfolioData;

    if (cloudEl) {
      cloudEl.innerHTML = data.techStackBadges
        .map(
          (b, i) => `
          <div class="tech-pill reveal" style="--delay:${i * 40}ms">
            <span class="tech-pill__icon" aria-hidden="true">&#10022;</span>
            <span>${esc(b.name)}</span>
            <span class="chip chip--primary">${esc(b.tag)}</span>
          </div>`
        )
        .join('');
    }

    if (!tabsEl || !barsEl) return;

    function showCategory(index) {
      tabsEl.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('is-active', i === index));
      const cat = data.skills[index];
      barsEl.innerHTML = cat.items
        .map(
          (item) => `
          <div class="skill-bar is-visible">
            <div class="skill-bar__header">
              <strong>${esc(item.name)}</strong>
              <span class="mono" style="color:var(--secondary)">${item.level}%</span>
            </div>
            <div class="skill-bar__track">
              <div class="skill-bar__fill" style="--level:${item.level / 100}"></div>
            </div>
          </div>`
        )
        .join('');
    }

    tabsEl.innerHTML = data.skills
      .map(
        (cat, idx) =>
          `<button type="button" class="tab-btn ${idx === 0 ? 'is-active' : ''}" data-skill-idx="${idx}">${esc(cat.category)}</button>`
      )
      .join('');

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      showCategory(Number(btn.dataset.skillIdx));
    });

    showCategory(0);
  }

  function renderResume() {
    const dlBtn = document.getElementById('resume-download-btn');
    const printBtn = document.getElementById('resume-print-btn');
    const summaryEl = document.getElementById('resume-summary');
    const data = window.PortfolioData;

    if (summaryEl) {
      summaryEl.innerHTML = `
        <h2 style="font-size:1.35rem">${esc(data.profile.name)} — ${esc(data.profile.role)}</h2>
        <p class="mt-2">${esc(data.profile.university)} &middot; ${esc(data.profile.location)}</p>
        <p class="mt-4">${esc(data.profile.careerGoal)}</p>
        <div class="flex flex-wrap gap-2 mt-4">
          ${data.techStackBadges.slice(0, 8).map((t) => `<span class="chip">${esc(t.name)}</span>`).join('')}
        </div>
      `;
    }

    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        dlBtn.classList.add('is-downloading');
        if (window.PortfolioUI) {
          window.PortfolioUI.showToast('Downloading resume.pdf...');
        }
        setTimeout(() => dlBtn.classList.remove('is-downloading'), 1100);
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  function renderTestimonials() {
    const stage = document.getElementById('testimonial-stage');
    const dots = document.getElementById('testimonial-dots');
    const slider = document.getElementById('testimonial-slider');
    if (!stage || !dots) return;

    const list = window.PortfolioData.testimonials;
    let index = 0;
    let timer = null;

    function show(idx) {
      index = (idx + list.length) % list.length;
      const t = list[index];
      stage.innerHTML = `
        <blockquote class="quote-slide">
          <p class="quote-slide__text">&ldquo;${fmt(t.quote)}&rdquo;</p>
          <footer class="mt-6">
            <strong style="display:block;font-family:var(--font-heading)">${fmt(t.name)}</strong>
            <span class="mono" style="font-size:0.85rem;color:var(--secondary)">${fmt(t.role)}</span>
          </footer>
        </blockquote>
      `;
      dots.querySelectorAll('.quote-dot').forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    dots.innerHTML = list
      .map((_, i) => `<button type="button" class="quote-dot ${i === 0 ? 'is-active' : ''}" aria-label="Show testimonial ${i + 1}" data-quote-idx="${i}"></button>`)
      .join('');

    dots.addEventListener('click', (e) => {
      const btn = e.target.closest('.quote-dot');
      if (!btn) return;
      show(Number(btn.dataset.quoteIdx));
    });

    const prev = document.getElementById('quote-prev');
    const next = document.getElementById('quote-next');
    if (prev) prev.addEventListener('click', () => show(index - 1));
    if (next) next.addEventListener('click', () => show(index + 1));

    function startAuto() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAuto();
      timer = setInterval(() => show(index + 1), 5000);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
    }

    if (slider) {
      slider.addEventListener('mouseenter', stopAuto);
      slider.addEventListener('mouseleave', startAuto);
    }

    show(0);
    startAuto();
  }

  function renderBlog() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    grid.innerHTML = window.PortfolioData.blogPosts
      .map(
        (post, idx) => `
        <article class="card card--interactive reveal" style="--delay:${idx * 100}ms">
          <div class="flex items-center justify-between gap-2">
            <span class="chip chip--secondary">${esc(post.tag)}</span>
            <span class="chip chip--accent">${esc(post.readTime)}</span>
          </div>
          <h2 class="mt-4" style="font-size:1.25rem">${esc(post.title)}</h2>
          <p class="mt-3">${esc(post.excerpt)}</p>
          <div class="mt-6 flex items-center justify-between">
            <span class="mono" style="font-size:0.8rem;color:var(--text-muted)">${esc(post.date)}</span>
            <a class="btn btn--outline btn--sm" href="projects.html">Related Builds</a>
          </div>
        </article>`
      )
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHome();
    renderAbout();
    renderEducation();
    renderExperience();
    renderAchievements();
    renderCertifications();
    renderSkills();
    renderResume();
    renderTestimonials();
    renderBlog();

    if (window.PortfolioAnim) {
      window.PortfolioAnim.initAll();
    }
  });
})();
