(() => {
  const navigation = document.querySelector('.elementor-widget-nav-menu');
  const menuToggle = navigation?.querySelector('.elementor-menu-toggle');
  const mobile = navigation?.querySelector('nav.elementor-nav-menu--dropdown');
  const mobileWidth = matchMedia('(max-width: 1024px)');

  function setMobileMenu(open) {
    if (!mobile || !menuToggle) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.classList.toggle('elementor-active', open);
    mobile.setAttribute('aria-hidden', String(!open));
    mobile.querySelectorAll('a').forEach((link) => {
      if (open) link.removeAttribute('tabindex');
      else link.tabIndex = -1;
    });
  }

  if (menuToggle && mobile) {
    menuToggle.addEventListener('click', () => setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
    menuToggle.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      menuToggle.click();
    });
    mobile.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMobileMenu(false);
    });
    mobileWidth.addEventListener('change', () => setMobileMenu(false));
  }

  for (const [index, item] of [...(navigation?.querySelectorAll('.menu-item-60') ?? [])].entries()) {
    const programs = item.querySelector(':scope > a');
    const submenu = item.querySelector(':scope > ul');
    if (!programs || !submenu) continue;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'demo-program-menu-toggle';
    button.setAttribute('aria-label', 'Toggle Programs submenu');
    submenu.id = 'demo-programs-' + (index + 1);
    button.setAttribute('aria-controls', submenu.id);
    button.textContent = '▾';
    programs.after(button);

    function setSubmenu(open) {
      button.setAttribute('aria-expanded', String(open));
      item.classList.toggle('demo-programs-open', open);
    }

    setSubmenu(false);
    button.addEventListener('click', () => setSubmenu(button.getAttribute('aria-expanded') !== 'true'));
    item.addEventListener('pointerenter', () => { if (!mobileWidth.matches) setSubmenu(true); });
    item.addEventListener('pointerleave', () => { if (!mobileWidth.matches && !item.contains(document.activeElement)) setSubmenu(false); });
    item.addEventListener('focusout', (event) => { if (!item.contains(event.relatedTarget)) setSubmenu(false); });
    item.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setSubmenu(false);
      button.focus();
    });
  }

  mobile?.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    setMobileMenu(false);
    menuToggle.focus();
  });

  for (const form of document.querySelectorAll('form[data-demo-form]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const message = form.querySelector('[data-demo-status], [data-element_type="e-form-success-message"]');
      form.reset();
      if (message?.matches('[data-demo-status]')) message.textContent = 'Demo complete. No inquiry was sent.';
      else if (message) {
        form.classList.remove('form-state-default', 'form-state-error');
        form.classList.add('form-state-success');
        message.focus();
      }
    });
  }

  const backToTop = document.getElementById('premiere-back-to-top');
  if (backToTop) {
    const update = () => { backToTop.hidden = scrollY < 300; };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
})();
