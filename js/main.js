/* ==========================================================================
   Shared Layout, Navigation, Theme Toggle, Page Transitions & Utilities
   ========================================================================== */

(function () {
  const PRIMARY_NAV = [
    { label: 'Home', href: 'index.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Education', href: 'education.html' },
    { label: 'Experience', href: 'experience.html' },
    { label: 'Projects', href: 'projects.html' },
    { label: 'Contact', href: 'contact.html' }
  ];

  const MORE_NAV = [
    { label: 'Skills & Tools', href: 'skills.html' },
    { label: 'Achievements', href: 'achievements.html' },
    { label: 'Certifications', href: 'certifications.html' },
    { label: 'Resume', href: 'resume.html' },
    { label: 'Testimonials', href: 'testimonials.html' },
    { label: 'Learning Journal', href: 'blog.html' }
  ];

  function getCurrentPage() {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    return file.toLowerCase();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDisplayText(text) {
    const safe = escapeHtml(text);
    return safe.replace(/\[REPLACE ME\]/g, '<span class="replace-tag">[REPLACE ME]</span>');
  }

  function getInitialTheme() {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
      toggleBtn.innerHTML = theme === 'dark' ? sunIcon() : moonIcon();
    }
  }

  function sunIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  }

  function moonIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function injectChrome() {
    const data = window.PortfolioData;
    const current = getCurrentPage();
    const isMoreActive = MORE_NAV.some((item) => item.href === current);
    const isProjectActive = current === 'project-detail.html';

    // Top Scroll Progress + Cursor Glow + Transition Overlay + Skip Link
    const chromeTop = document.createElement('div');
    chromeTop.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to content</a>
      <div class="scroll-progress" aria-hidden="true"><div class="scroll-progress__bar" id="scroll-progress-bar"></div></div>
      <div class="cursor-glow" id="cursor-glow" aria-hidden="true"></div>
      <div class="page-transition" id="page-transition" aria-hidden="true"></div>
    `;
    document.body.prepend(chromeTop);

    // Header / Navbar
    const header = document.getElementById('site-header');
    if (header) {
      const primaryLinksHtml = PRIMARY_NAV.map((item) => {
        const active =
          current === item.href || (isProjectActive && item.href === 'projects.html')
            ? 'is-active'
            : '';
        return `<a class="navbar__link ${active}" href="${item.href}">${item.label}</a>`;
      }).join('');

      const moreItemsHtml = MORE_NAV.map((item) => {
        const active = current === item.href ? 'is-active' : '';
        return `<a class="nav-dropdown__item ${active}" href="${item.href}" role="menuitem"><span>${item.label}</span></a>`;
      }).join('');

      header.className = 'site-header';
      header.innerHTML = `
        <div class="container navbar">
          <a class="navbar__brand" href="index.html" aria-label="${escapeHtml(data.profile.name)} Home">
            <span class="navbar__logo" aria-hidden="true">B</span>
            <span>${escapeHtml(data.profile.name)}</span>
          </a>

          <nav class="navbar__nav" aria-label="Primary Navigation">
            ${primaryLinksHtml}
            <div class="nav-dropdown" id="nav-more-dropdown">
              <button type="button" class="nav-dropdown__trigger ${isMoreActive ? 'is-active' : ''}" id="nav-more-btn" aria-expanded="false" aria-haspopup="true">
                <span>More</span>
                <svg class="nav-dropdown__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="nav-dropdown__menu" role="menu">
                ${moreItemsHtml}
              </div>
            </div>
          </nav>

          <div class="navbar__actions">
            <button type="button" class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button>
            <a class="btn btn--primary btn--sm" href="resume.html">Resume</a>
            <button type="button" class="icon-btn navbar__hamburger" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      `;
    }

    // Mobile Drawer
    const allNav = [...PRIMARY_NAV, ...MORE_NAV];
    const drawer = document.createElement('div');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <div class="mobile-drawer__backdrop" id="mobile-drawer-backdrop"></div>
      <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div class="mobile-drawer__header">
          <span class="navbar__brand">
            <span class="navbar__logo" aria-hidden="true">B</span>
            <span>${escapeHtml(data.profile.name)}</span>
          </span>
          <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close navigation menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <nav class="mobile-drawer__links" aria-label="Mobile Navigation Links">
          ${allNav
            .map(
              (item) =>
                `<a class="mobile-drawer__link ${current === item.href ? 'is-active' : ''}" href="${item.href}">${item.label}</a>`
            )
            .join('')}
        </nav>
      </div>
    `;
    document.body.appendChild(drawer);

    // Footer + Back to top + Toast
    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = `
        <div class="container">
          <div class="footer__grid">
            <div>
              <a class="navbar__brand" href="index.html">
                <span class="navbar__logo" aria-hidden="true">B</span>
                <span>${escapeHtml(data.profile.name)}</span>
              </a>
              <p class="mt-4">${escapeHtml(data.profile.role)} at ${escapeHtml(data.profile.university)}. ${escapeHtml(data.profile.tagline)}</p>
              <div class="footer__socials">
                <a class="icon-btn social-bounce" href="${escapeHtml(data.profile.socials.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                </a>
                <a class="icon-btn social-bounce" href="${escapeHtml(data.profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a class="icon-btn social-bounce" href="contact.html" aria-label="Contact page">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h2 class="footer__heading">Core Pages</h2>
              <div class="footer__links">
                ${PRIMARY_NAV.map((item) => `<a class="footer__link" href="${item.href}">${item.label}</a>`).join('')}
              </div>
            </div>
            <div>
              <h2 class="footer__heading">Explore More</h2>
              <div class="footer__links">
                ${MORE_NAV.map((item) => `<a class="footer__link" href="${item.href}">${item.label}</a>`).join('')}
              </div>
            </div>
          </div>
          <div class="footer__bottom">
            <span>&copy; ${new Date().getFullYear()} ${escapeHtml(data.profile.name)} &middot; ${escapeHtml(data.profile.location)}</span>
            <span class="mono">Built with semantic HTML5, CSS3 &amp; Vanilla ES6+</span>
          </div>
        </div>
      `;
    }

    const extras = document.createElement('div');
    extras.innerHTML = `
      <button type="button" class="back-to-top no-print" id="back-to-top" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="18 15 12 9 6 15"/></svg>
      </button>
      <div class="toast" id="app-toast" role="status" aria-live="polite"></div>
    `;
    document.body.appendChild(extras);
  }

  function bindNavInteractions() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    // Dropdown
    const dropdown = document.getElementById('nav-more-dropdown');
    const moreBtn = document.getElementById('nav-more-btn');
    if (dropdown && moreBtn) {
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = dropdown.classList.toggle('is-open');
        moreBtn.setAttribute('aria-expanded', String(open));
      });

      document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove('is-open');
          moreBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
          dropdown.classList.remove('is-open');
          moreBtn.setAttribute('aria-expanded', 'false');
          moreBtn.focus();
        }
      });
    }

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
      if (!open && openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });

    // Scroll progress, sticky header shadow & back-to-top
    const progressBar = document.getElementById('scroll-progress-bar');
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');
    let ticking = false;

    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
      if (header) header.classList.toggle('is-scrolled', scrollTop > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 320);
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Desktop cursor glow
    const glow = document.getElementById('cursor-glow');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (glow && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener(
        'mousemove',
        (e) => {
          glow.classList.add('is-active');
          glow.style.transform = `translate3d(${e.clientX - 170}px, ${e.clientY - 170}px, 0)`;
        },
        { passive: true }
      );
      document.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
    }

    // Smooth page transition on internal links
    const transitionEl = document.getElementById('page-transition');
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('http') ||
        link.hasAttribute('download') ||
        link.target === '_blank' ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      ) {
        return;
      }

      if (transitionEl && !reducedMotion) {
        e.preventDefault();
        transitionEl.classList.add('is-entering');
        window.setTimeout(() => {
          window.location.href = href;
        }, 210);
      }
    });

    window.addEventListener('pageshow', () => {
      if (transitionEl) transitionEl.classList.remove('is-entering');
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg || 'Copied to clipboard!'))
        .catch(() => showToast('Copy failed — please copy manually.'));
    } else {
      showToast(text);
    }
  }

  window.PortfolioUI = {
    escapeHtml,
    formatDisplayText,
    showToast,
    copyToClipboard,
    getCurrentPage
  };

  // Apply theme immediately to avoid flash
  applyTheme(getInitialTheme());

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    applyTheme(getInitialTheme());
    bindNavInteractions();
  });
})();
