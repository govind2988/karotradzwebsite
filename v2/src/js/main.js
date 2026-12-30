/* KaroTradz website interactions */
(() => {
  'use strict';

  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile menu */
  function initMenu() {
    const button = document.querySelector('[data-menu-button]');
    const nav = document.getElementById('site-nav');
    if (!button || !nav) return;
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    button.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); button.focus(); }
    });
  }

  /* Fixed bottom button: shown only while the page's own button and the form it links to are off screen */
  function initActionBar() {
    const bar = document.querySelector('.action-bar');
    if (!bar || !('IntersectionObserver' in window)) return;
    const watched = [document.querySelector('main .btn-primary'), document.querySelector(bar.querySelector('a').getAttribute('href'))].filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible[entry.isIntersecting ? 'add' : 'delete'](entry.target));
      bar.classList.toggle('is-hidden', visible.size > 0);
    });
    watched.forEach((element) => observer.observe(element));
  }

  const press = (group, active) => $$('button', group).forEach((b) => b.setAttribute('aria-pressed', String(b === active)));

  /* "I want to import / I manufacture" switch */
  function initRoleSwitch() {
    const group = document.querySelector('[data-role-switch]');
    if (!group) return;
    const label = document.querySelector('[data-company-label]');
    const field = document.querySelector('[data-role-field]');
    group.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      press(group, button);
      const isImporter = button.dataset.role === 'import';
      label.textContent = isImporter ? 'COMPANY NAME *' : 'FACTORY / COMPANY NAME *';
      field.value = button.dataset.role;
    });
  }

  /* Landed cost example */
  const COSTS = {
    uae: {
      lines: [['Product, FOB Mundra', '$9,000'], ['Sea freight + insurance', '$950'], ['UAE duty (CEPA)', '$0'], ['Port, clearance, delivery', '$480']],
      total: '$10,430', unit: '$0.052', deal: 'India–UAE CEPA',
    },
    uk: {
      lines: [['Product, FOB Mundra', '$9,000'], ['Sea freight + insurance', '$1,850'], ['UK duty (CETA)', '$0'], ['Port, broker, haulage', '$720']],
      total: '$11,570', unit: '$0.058', deal: 'India–UK CETA',
    },
  };
  function initCalculator() {
    const group = document.querySelector('[data-destination-switch]');
    if (!group) return;
    const rows = $$('[data-cost-line]');
    group.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      press(group, button);
      const cost = COSTS[button.dataset.destination];
      rows.forEach((row, i) => { [row.children[0].textContent, row.children[1].textContent] = cost.lines[i]; });
      ['total', 'unit', 'deal'].forEach((key) => { document.querySelector(`[data-cost-${key}]`).textContent = cost[key]; });
    });
  }

  /* Forms */
  const errorText = (input) => {
    if (input.validity.valueMissing) return 'Please fill in this field.';
    if (input.type === 'email') return 'Please enter a full email address, such as name@company.com.';
    if (input.type === 'tel') return 'Please enter a phone number using digits only.';
    return 'Please check this field.';
  };
  function showError(input) {
    const valid = input.validity.valid;
    const id = `${input.id}-error`;
    let message = document.getElementById(id);
    if (valid) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      if (message) message.remove();
      return true;
    }
    if (!message) {
      message = document.createElement('p');
      message.id = id;
      message.className = 'field-error';
      input.closest('.field').append(message);
    }
    message.textContent = errorText(input);
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', id);
    return false;
  }
  function initForms() {
    $$('form[data-form]').forEach((form) => {
      const status = form.querySelector('.form-status');
      const submit = form.querySelector('[type="submit"]');
      const inputs = $$('input, select, textarea', form).filter((input) => input.type !== 'hidden');
      form.noValidate = true;
      inputs.forEach((input) => input.addEventListener('input', () => { if (input.hasAttribute('aria-invalid')) showError(input); }));
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        status.textContent = '';
        const invalid = inputs.filter((input) => !showError(input));
        if (invalid.length) { invalid[0].focus(); return; }
        const endpoint = form.dataset.endpoint;
        if (!endpoint) {
          status.textContent = 'Your details were not sent: this form is not connected to an inbox yet.';
          return;
        }
        submit.disabled = true;
        try {
          const response = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
          if (!response.ok) throw new Error(String(response.status));
          form.reset();
          status.textContent = 'Thank you. Your details have been sent.';
        } catch (error) {
          status.textContent = 'Your details were not sent. Please try again.';
        } finally {
          submit.disabled = false;
        }
      });
    });
  }

  /* Links such as index.html?country=uk#samples choose the matching form options */
  function prefillForm() {
    const options = {
      country: { uae: 'United Arab Emirates', uk: 'United Kingdom', us: 'United States', de: 'Germany' },
      category: { eco: 'Eco-friendly packaging', auto: 'Auto & engineering parts', textiles: 'Textiles', building: 'Building materials' },
    };
    const query = new URLSearchParams(window.location.search);
    Object.keys(options).forEach((name) => {
      const value = options[name][query.get(name)];
      const select = document.querySelector(`#samples select[name="${name}"]`);
      if (value && select) select.value = value;
    });
  }

  /* Owl Carousel */
  function initCarousels() {
    const $ = window.jQuery;
    if (!$ || !$.fn.owlCarousel) return;
    const arrow = (d) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    $$('.carousel').forEach((element) => {
      const controls = element.nextElementSibling;
      const name = element.getAttribute('aria-label');
      const nav = document.createElement('div');
      const dots = document.createElement('div');
      nav.className = 'owl-nav';
      dots.className = 'owl-dots';
      controls.append(dots, nav);
      const last = element.classList.contains('carousel-4') ? 4 : 3;
      const update = () => {
        $$('.owl-item', element).forEach((item) => { item.inert = !item.classList.contains('active'); });
        $$('button', dots).forEach((dot, i) => {
          dot.setAttribute('aria-label', `${name}: slide group ${i + 1}`);
          dot.setAttribute('aria-current', String(dot.classList.contains('active')));
        });
        $$('button', nav).forEach((button, i) => {
          button.removeAttribute('role');
          button.setAttribute('aria-label', `${name}: ${i ? 'next' : 'previous'}`);
          button.setAttribute('aria-disabled', String(button.classList.contains('disabled')));
        });
      };
      $(element)
        .on('initialized.owl.carousel refreshed.owl.carousel translated.owl.carousel changed.owl.carousel', () => window.requestAnimationFrame(update))
        .owlCarousel({
          nav: true, dots: true, loop: false, rewind: false, slideBy: 'page',
          smartSpeed: reduceMotion ? 0 : 350,
          navContainer: nav, dotsContainer: dots,
          navText: [arrow('m15 18-6-6 6-6'), arrow('m9 18 6-6-6-6')],
          responsive: { 0: { items: 1, margin: 16, stagePadding: 0, autoWidth: false }, 640: { items: 2, margin: 24 }, 1024: { items: last, margin: 24 } },
          responsiveBaseElement: window,
        });
    });
  }

  /* WOW.js with Animate.css. WOW drops its class when the animation ends, so .is-revealed keeps the section visible. Skipped when the visitor prefers reduced motion */
  function initReveal() {
    if (reduceMotion || !window.WOW) return;
    document.documentElement.classList.add('js-reveal');
    new window.WOW({ boxClass: 'wow', animateClass: 'animated', offset: 40, mobile: true, live: false, callback: (box) => box.classList.add('is-revealed') }).init();
  }

  initMenu();
  initActionBar();
  initRoleSwitch();
  initCalculator();
  initForms();
  prefillForm();
  initCarousels();
  initReveal();
})();
