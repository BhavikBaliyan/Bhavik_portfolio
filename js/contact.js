/* ==========================================================================
   Contact Page: Validation, Shake on Error, SVG Checkmark, Mailto / Formspree
   ========================================================================== */

(function () {
  // Optional: set your Formspree endpoint URL here, e.g. 'https://formspree.io/f/your_id'
  const FORMSPREE_ENDPOINT = '';

  function initContactPage() {
    const form = document.getElementById('contact-form');
    const emailDisplay = document.getElementById('contact-email-display');
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const locationDisplay = document.getElementById('contact-location-display');
    const socialsBox = document.getElementById('contact-socials');
    const data = window.PortfolioData;

    if (emailDisplay) {
      emailDisplay.innerHTML = window.PortfolioUI.formatDisplayText(data.profile.email);
    }
    if (locationDisplay) {
      locationDisplay.textContent = data.profile.location;
    }
    if (socialsBox && data.profile.socials) {
      const labels = { github: 'GitHub', linkedin: 'LinkedIn', twitter: 'X / Twitter', leetcode: 'LeetCode' };
      socialsBox.innerHTML = Object.entries(data.profile.socials)
        .filter(([, url]) => Boolean(url))
        .map(
          ([key, url]) =>
            `<a class="btn btn--ghost btn--sm social-bounce" href="${window.PortfolioUI.escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${labels[key] || key}</a>`
        )
        .join('');
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const cleanEmail = data.profile.email.replace('[REPLACE ME] ', '').trim();
        window.PortfolioUI.copyToClipboard(cleanEmail, `Copied: ${cleanEmail}`);
      });
    }

    if (!form) return;

    const submitBtn = document.getElementById('contact-submit-btn');
    const statusBox = document.getElementById('contact-status');

    function validateField(input) {
      const wrapper = input.closest('.form-field');
      const errEl = wrapper ? wrapper.querySelector('.form-field__error') : null;
      const val = input.value.trim();
      let msg = '';

      if (!val) {
        msg = 'This field is required.';
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        msg = 'Please enter a valid email address.';
      } else if (input.name === 'message' && val.length < 10) {
        msg = 'Please write at least 10 characters.';
      }

      if (wrapper) {
        wrapper.classList.toggle('has-error', Boolean(msg));
        if (msg) {
          wrapper.classList.remove('is-shaking');
          void wrapper.offsetWidth;
          wrapper.classList.add('is-shaking');
        }
      }
      if (errEl) errEl.textContent = msg;
      return !msg;
    }

    form.querySelectorAll('.form-field__input, .form-field__textarea').forEach((el) => {
      el.addEventListener('blur', () => validateField(el));
      el.addEventListener('input', () => {
        if (el.closest('.form-field')?.classList.contains('has-error')) {
          validateField(el);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honeypot check
      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') return;

      const inputs = Array.from(form.querySelectorAll('.form-field__input, .form-field__textarea'));
      const allValid = inputs.map(validateField).every(Boolean);
      if (!allValid) {
        window.PortfolioUI.showToast('Please fix the highlighted fields.');
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        if (FORMSPREE_ENDPOINT) {
          const res = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, subject, message })
          });
          if (!res.ok) throw new Error('Network response was not ok');
        } else {
          // Mailto fallback when no Formspree endpoint is configured
          const targetEmail = data.profile.email.replace('[REPLACE ME] ', '').trim();
          const mailto = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
          window.location.href = mailto;
        }

        if (submitBtn) {
          submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
              <path class="checkmark-draw" d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Message Prepared</span>
          `;
        }
        if (statusBox) {
          statusBox.innerHTML = `<span style="color:var(--success)">Thank you, ${window.PortfolioUI.escapeHtml(name)}! Your message is ready.</span>`;
        }
        window.PortfolioUI.showToast('Message ready!');
        form.reset();
      } catch (err) {
        if (statusBox) {
          statusBox.innerHTML = '<span style="color:var(--danger)">Could not send message. Please email directly.</span>';
        }
      } finally {
        if (submitBtn) {
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }, 2400);
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initContactPage);
})();
