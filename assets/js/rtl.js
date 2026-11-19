/* ==========================================================================
   CINEVEX - RTL / LTR DIRECTION SWITCHER WITH LOCALSTORAGE
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'cinevex_dir';

  function getPreferredDir() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'rtl' ? 'rtl' : 'ltr';
  }

  function applyDir(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem(STORAGE_KEY, dir);
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      btn.setAttribute('title', dir === 'rtl' ? 'Switch to Left-to-Right (LTR)' : 'Switch to Right-to-Left (RTL)');
      btn.setAttribute('aria-label', dir === 'rtl' ? 'Switch to Left-to-Right' : 'Switch to Right-to-Left');
      btn.innerHTML = `
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M17 3l4 4-4 4"/>
          <path d="M3 7h18"/>
          <path d="M7 21l-4-4 4-4"/>
          <path d="M21 17H3"/>
        </svg>
      `;
    });
  }

  function toggleDir() {
    const current = document.documentElement.getAttribute('dir') || 'ltr';
    applyDir(current === 'rtl' ? 'ltr' : 'rtl');
  }

  applyDir(getPreferredDir());

  document.addEventListener('DOMContentLoaded', () => {
    applyDir(getPreferredDir());
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rtl-toggle]');
      if (btn) toggleDir();
    });
  });

  window.CinevexRTL = { applyDir, toggleDir, getPreferredDir };
})();
