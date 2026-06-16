/* ==========================================================================
   navigation.js
   Handles: sticky navbar state, mobile hamburger menu, smooth scroll,
   active-link highlighting, scroll-reveal animation, back-to-top button,
   and contact form validation.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Element references ---------- */
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.querySelector('.back-to-top');
  const yearSpan = document.getElementById('current-year');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---------- Sticky navbar background on scroll ---------- */
  const handleScrollState = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    if (backToTop) {
      if (window.scrollY > 480) {
        backToTop.classList.add('is-visible');
      } else {
        backToTop.classList.remove('is-visible');
      }
    }
  };

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  /* ---------- Mobile hamburger menu ---------- */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    /* Close mobile menu after a link is tapped */
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Active link highlight while scrolling ---------- */
  if (sections.length && navLinks.length) {
    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', matches);
        if (matches) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Scroll-reveal animation ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Back-to-top button ---------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form validation ---------- */
  const form = document.getElementById('contact-form');

  if (form) {
    const fields = {
      name: form.querySelector('#name'),
      email: form.querySelector('#email'),
      message: form.querySelector('#message'),
    };

    const status = form.querySelector('.form-status');

    const showError = (field, message) => {
      const group = field.closest('.form-group');
      const errorEl = group.querySelector('.form-error');
      group.classList.add('has-error');
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
    };

    const clearError = (field) => {
      const group = field.closest('.form-group');
      const errorEl = group.querySelector('.form-error');
      group.classList.remove('has-error');
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
    };

    const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    const validateField = (field) => {
      const value = field.value.trim();

      if (field === fields.name) {
        if (value.length < 2) {
          showError(field, 'Please enter your full name (at least 2 characters).');
          return false;
        }
      }

      if (field === fields.email) {
        if (!isValidEmail(value)) {
          showError(field, 'Please enter a valid email address.');
          return false;
        }
      }

      if (field === fields.message) {
        if (value.length < 10) {
          showError(field, 'Your message should be at least 10 characters.');
          return false;
        }
      }

      clearError(field);
      return true;
    };

    Object.values(fields).forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const validations = Object.values(fields).map((field) => validateField(field));
      const allValid = validations.every(Boolean);

      if (!allValid) {
        status.textContent = '';
        status.classList.remove('is-visible', 'success');
        return;
      }

      /* No backend is connected yet, so we confirm locally and reset the form. */
      status.textContent = `Thanks, ${fields.name.value.trim()}! Your message has been noted. I'll get back to you at ${fields.email.value.trim()} soon.`;
      status.classList.add('is-visible', 'success');
      form.reset();
    });
  }
});
