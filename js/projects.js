/* ==========================================================================
   Projects Gallery: Category Filter (FLIP), Search, Quick-View Modal & Detail
   ========================================================================== */

(function () {
  function fmt(text) {
    return window.PortfolioUI ? window.PortfolioUI.formatDisplayText(text) : text;
  }

  function esc(text) {
    return window.PortfolioUI ? window.PortfolioUI.escapeHtml(text) : text;
  }

  function initProjectsPage() {
    const grid = document.getElementById('projects-grid');
    const filterBar = document.getElementById('project-filters');
    const searchInput = document.getElementById('project-search');
    if (!grid || !filterBar) return;

    const projects = window.PortfolioData.projects;
    const categories = ['All', ...new Set(projects.map((p) => p.category))];
    let activeCategory = 'All';
    let query = '';

    // Render all project cards once so FLIP can reorder smoothly
    grid.innerHTML = projects
      .map(
        (p, idx) => `
        <article class="card card--interactive project-card tilt-card reveal" data-id="${esc(p.id)}" data-category="${esc(p.category)}" style="--delay:${idx * 80}ms">
          <div class="project-card__sheen" aria-hidden="true"></div>
          <div class="project-card__media">
            <img class="project-card__img" src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" />
          </div>
          <div class="project-card__body">
            <div class="flex items-center justify-between gap-2">
              <span class="chip chip--secondary">${esc(p.category)}</span>
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">${esc(p.year)}</span>
            </div>
            <h2 style="font-size:1.3rem">${fmt(p.title)}</h2>
            <p>${fmt(p.summary)}</p>
            <div class="flex flex-wrap gap-2 mt-2">
              ${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}
            </div>
            <div class="project-card__actions">
              <button type="button" class="btn btn--outline btn--sm quick-view-btn" data-project-id="${esc(p.id)}">Quick View</button>
              <a class="btn btn--primary btn--sm" href="project-detail.html?id=${encodeURIComponent(p.id)}">Details</a>
            </div>
          </div>
        </article>`
      )
      .join('');

    filterBar.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="tab-btn ${cat === 'All' ? 'is-active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>`
      )
      .join('');

    const emptyMsg = document.getElementById('projects-empty');

    function applyFilterWithFlip() {
      const cards = Array.from(grid.querySelectorAll('.project-card'));
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // FLIP: First
      const firstRects = new Map();
      cards.forEach((card) => {
        if (card.style.display !== 'none') {
          firstRects.set(card, card.getBoundingClientRect());
        }
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const p = projects.find((item) => item.id === card.dataset.id);
        const matchesCat = activeCategory === 'All' || p.category === activeCategory;
        const haystack = `${p.title} ${p.summary} ${p.tech.join(' ')} ${p.category}`.toLowerCase();
        const matchesQuery = !query || haystack.includes(query);
        const show = matchesCat && matchesQuery;
        card.style.display = show ? 'flex' : 'none';
        if (show) visibleCount += 1;
      });

      if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (reduced) return;

      // FLIP: Last -> Invert -> Play
      cards.forEach((card) => {
        if (card.style.display === 'none') return;
        const first = firstRects.get(card);
        const last = card.getBoundingClientRect();
        if (first) {
          const dx = first.left - last.left;
          const dy = first.top - last.top;
          if (dx || dy) {
            card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
            card.style.transition = 'none';
            requestAnimationFrame(() => {
              card.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
              card.style.transform = '';
            });
          }
        } else {
          card.animate(
            [
              { opacity: 0, transform: 'scale(0.92)' },
              { opacity: 1, transform: 'scale(1)' }
            ],
            { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        }
      });
    }

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      filterBar.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilterWithFlip();
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applyFilterWithFlip();
      });
    }

    // Quick-View Modal
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('project-modal-body');
    const modalClose = document.getElementById('project-modal-close');
    let lastTrigger = null;

    function openModal(id, trigger) {
      const p = projects.find((item) => item.id === id);
      if (!p || !modal || !modalBody) return;
      lastTrigger = trigger;
      modalBody.innerHTML = `
        <img src="${esc(p.image)}" alt="${esc(p.title)} preview" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;border:1px solid var(--border);" />
        <div class="flex items-center justify-between flex-wrap gap-2 mt-6">
          <span class="chip chip--secondary">${esc(p.category)}</span>
          <span class="mono" style="color:var(--text-muted)">${esc(p.year)}</span>
        </div>
        <h2 class="mt-4">${fmt(p.title)}</h2>
        <p class="mt-4">${fmt(p.description)}</p>
        <div class="flex flex-wrap gap-2 mt-4">
          ${p.tech.map((t) => `<span class="chip chip--primary">${esc(t)}</span>`).join('')}
        </div>
        <div class="flex flex-wrap gap-3 mt-6">
          <a class="btn btn--primary" href="project-detail.html?id=${encodeURIComponent(p.id)}">Open Full Case Study</a>
          ${p.repo ? `<a class="btn btn--outline" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub Repo</a>` : ''}
          ${p.live ? `<a class="btn btn--ghost" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ''}
        </div>
      `;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (lastTrigger) lastTrigger.focus();
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.quick-view-btn');
      if (!btn) return;
      openModal(btn.dataset.projectId, btn);
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal__backdrop')) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
      });
    }

    if (window.PortfolioAnim) {
      window.PortfolioAnim.initCardTilt();
      window.PortfolioAnim.initScrollReveals();
    }
  }

  function initProjectDetailPage() {
    const container = document.getElementById('project-detail-root');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const projects = window.PortfolioData.projects;
    const project = projects.find((p) => p.id === id) || projects[0];

    document.title = `${project.title.replace('[REPLACE ME] ', '')} — ${window.PortfolioData.profile.name}`;

    container.innerHTML = `
      <div class="reveal is-visible">
        <a class="btn btn--ghost btn--sm" href="projects.html">&larr; Back to Projects</a>
        <div class="flex items-center flex-wrap gap-3 mt-6">
          <span class="chip chip--secondary">${esc(project.category)}</span>
          <span class="chip chip--accent">${esc(project.year)}</span>
        </div>
        <h1 class="mt-4">${fmt(project.title)}</h1>
        <p class="mt-4" style="font-size:1.15rem;max-width:68ch">${fmt(project.description)}</p>

        <div class="flex flex-wrap gap-3 mt-6">
          ${project.repo ? `<a class="btn btn--primary" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">View Source Code</a>` : ''}
          ${project.live ? `<a class="btn btn--outline" href="${esc(project.live)}" target="_blank" rel="noopener noreferrer">Live Preview</a>` : ''}
        </div>
      </div>

      <figure class="project-detail-hero mt-8 reveal">
        <img src="${esc(project.image)}" alt="${esc(project.title)} showcase" style="width:100%;max-height:520px;object-fit:cover;" />
      </figure>

      <div class="grid-auto-2 mt-8">
        <article class="card reveal">
          <h3>The Problem</h3>
          <p class="mt-3">${fmt(project.problem)}</p>
        </article>
        <article class="card reveal" style="--delay:90ms">
          <h3>The Solution</h3>
          <p class="mt-3">${fmt(project.solution)}</p>
        </article>
      </div>

      <div class="grid-auto-2 mt-6">
        <article class="card reveal">
          <h3>Key Highlights</h3>
          <ul class="exp-bullets">
            ${project.highlights.map((h) => `<li>${fmt(h)}</li>`).join('')}
          </ul>
        </article>
        <article class="card reveal" style="--delay:90ms">
          <h3>Technology Stack</h3>
          <div class="flex flex-wrap gap-2 mt-4">
            ${project.tech.map((t) => `<span class="chip chip--primary">${esc(t)}</span>`).join('')}
          </div>
        </article>
      </div>
    `;

    if (window.PortfolioAnim) {
      window.PortfolioAnim.initScrollReveals();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initProjectsPage();
    initProjectDetailPage();
  });
})();
