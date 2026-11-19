/* ==========================================================================
   CINEVEX - GLOBAL NAVBAR, MOBILE DRAWER, SEARCH MODAL & FOOTER
   ========================================================================== */
(function () {
  const NAV_ITEMS = [
    { label: 'Home', href: 'index.html' },
    { label: 'Home 2', href: 'home-2.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Services', href: 'services.html' },
    { label: 'Movies', href: 'products.html' },
    { label: 'Showtimes', href: 'showtimes.html' },
    { label: 'Coming Soon', href: 'coming-soon.html' },
    { label: 'Offers', href: 'offers.html' },
    { label: 'Contact', href: 'contact.html' },
    { label: 'Dashboard', href: 'dashboard.html' }
  ];

  function currentFile() {
    const p = window.location.pathname.split('/').pop();
    return p && p.length > 0 ? p : 'index.html';
  }

  function brandLogoSVG() {
    return `
      <span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;flex-shrink:0;" aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
          <defs>
            <linearGradient id="navBgRed" x1="12" y1="6" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F04452"/><stop offset="55%" stop-color="#D92332"/><stop offset="100%" stop-color="#7A0B16"/>
            </linearGradient>
            <linearGradient id="navRibRed" x1="6" y1="42" x2="58" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#A91525"/><stop offset="50%" stop-color="#F04452"/><stop offset="100%" stop-color="#A91525"/>
            </linearGradient>
          </defs>
          <circle cx="32" cy="30" r="24" fill="url(#navBgRed)"/>
          <g transform="rotate(-14 19 26)">
            <rect x="9" y="21" width="17" height="19" rx="2" fill="#18181F" stroke="#3A3A46" stroke-width="1.2"/>
            <path d="M9 17l17-3v4l-17 3z" fill="#18181F"/>
            <path d="M12 16.5l3-.5-1.5 3.5-3 .5zM18 15.5l3-.5-1.5 3.5-3 .5z" fill="#FFFFFF"/>
          </g>
          <g>
            <circle cx="45" cy="33" r="11" fill="#C4C4CE" stroke="#22222A" stroke-width="1.5"/>
            <circle cx="45" cy="33" r="3" fill="#22222A"/>
            <circle cx="45" cy="26" r="2.3" fill="#22222A"/><circle cx="45" cy="40" r="2.3" fill="#22222A"/>
            <circle cx="38.5" cy="33" r="2.3" fill="#22222A"/><circle cx="51.5" cy="33" r="2.3" fill="#22222A"/>
          </g>
          <g fill="#FFF1C9" stroke="#E5B95C" stroke-width="0.9">
            <circle cx="26" cy="21" r="4"/><circle cx="32" cy="18" r="4.5"/><circle cx="38" cy="21" r="4"/>
            <circle cx="29" cy="24" r="3.8"/><circle cx="35" cy="24" r="3.8"/><circle cx="23" cy="24" r="3.2"/><circle cx="41" cy="24" r="3"/>
          </g>
          <path d="M21 25h22l-3 24H24z" fill="#FFFFFF" stroke="#D92332" stroke-width="1"/>
          <path d="M23.5 25h4l-1.5 24h-3zM30.5 25h3l-.5 24h-2zM36.5 25h4l-2 24h-3z" fill="#D92332"/>
          <path d="M6 45c8 6 18 7 26 4s18-2 26 2l-2 6c-8-4-16-4-24-1s-18 2-26-5z" fill="url(#navRibRed)" stroke="#5E0710" stroke-width="1"/>
          <g fill="#FFFFFF" opacity="0.88">
            <rect x="11" y="47.5" width="2.2" height="1.6" rx="0.4"/><rect x="17" y="49.5" width="2.2" height="1.6" rx="0.4"/>
            <rect x="23" y="50" width="2.2" height="1.6" rx="0.4"/><rect x="39" y="48.5" width="2.2" height="1.6" rx="0.4"/>
            <rect x="45" y="49" width="2.2" height="1.6" rx="0.4"/><rect x="51" y="50.5" width="2.2" height="1.6" rx="0.4"/>
          </g>
        </svg>
      </span>
      <span class="brand-text">
        <span class="brand-name">CINEVEX</span>
        <span class="brand-sub">MULTIPLEX</span>
      </span>
    `;
  }

  function renderNavbar() {
    const file = currentFile();
    const linksHtml = NAV_ITEMS.map((item) => {
      const active = file === item.href ? 'active' : '';
      return `<a href="${item.href}" class="nav-link ${active}">${item.label}</a>`;
    }).join('');

    const mobileLinksHtml = NAV_ITEMS.map((item) => {
      const active = file === item.href ? 'active' : '';
      return `<a href="${item.href}" class="${active}"><span>${item.label}</span><span>&rsaquo;</span></a>`;
    }).join('');

    const navHtml = `
      <header class="site-navbar">
        <div class="container nav-inner">
          <a href="index.html" class="brand-logo" aria-label="Cinevex Multiplex Home">
            ${brandLogoSVG()}
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            ${linksHtml}
          </nav>

          <div class="nav-actions">
            <button type="button" class="icon-btn nav-desktop-only" data-theme-toggle aria-label="Toggle Theme"></button>
            <button type="button" class="icon-btn nav-desktop-only" data-rtl-toggle aria-label="Toggle RTL/LTR"></button>
            <a href="login.html" class="btn btn-primary btn-sm nav-desktop-only">Login</a>
            <button type="button" class="hamburger-btn" data-open-drawer aria-label="Open Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M3 6h18M3 12h18M3 18h18"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" data-drawer-backdrop></div>
      <aside class="mobile-drawer" data-mobile-drawer aria-label="Mobile Navigation">
        <div class="mobile-drawer-header">
          <a href="index.html" class="brand-logo">${brandLogoSVG()}</a>
          <button type="button" class="icon-btn" data-close-drawer aria-label="Close Menu">&times;</button>
        </div>
        <nav class="mobile-drawer-links">
          ${mobileLinksHtml}
        </nav>
        <div class="mobile-drawer-footer">
          <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:4px;">
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Toggle Theme"></button>
            <button type="button" class="icon-btn" data-rtl-toggle aria-label="Toggle RTL/LTR"></button>
          </div>
          <a href="login.html" class="btn btn-primary" style="width:100%;">Login</a>
        </div>
      </aside>
    `;

    document.body.insertAdjacentHTML('afterbegin', navHtml);
  }

  function renderFooter() {
    const footerHtml = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo" style="margin-bottom:14px;">
                ${brandLogoSVG()}
              </a>
              <p class="text-muted" style="font-size:0.9rem;max-width:300px;margin-bottom:16px;">
                International luxury multiplex experience featuring IMAX with Laser, Dolby Atmos acoustics, heated VIP recliners, and artisanal cinema dining.
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="contact.html" class="badge badge-neutral">Sample Flagship Venue</a>
                <a href="offers.html" class="badge badge-gold">Aurelia Rewards</a>
              </div>
              <div class="footer-socials" aria-label="Social Media">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="Instagram" title="Instagram">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="Facebook" title="Facebook">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="X" title="X">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="YouTube" title="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 class="footer-title">Quick Links</h4>
              <div class="footer-links">
                <a href="index.html">Home Discovery</a>
                <a href="home-2.html">Theatre Experience</a>
                <a href="about.html">About Cinevex</a>
                <a href="services.html">Multiplex Services</a>
                <a href="showtimes.html">Showtimes &amp; Booking</a>
                <a href="contact.html">Contact Us</a>
              </div>
            </div>

            <div>
              <h4 class="footer-title">Movies &amp; Dining</h4>
              <div class="footer-links">
                <a href="products.html">Now Showing Collection</a>
                <a href="coming-soon.html">Coming Soon Slate</a>
                <a href="food-beverages.html">Food &amp; Beverages</a>
                <a href="offers.html">Offers &amp; Membership</a>
                <a href="my-bookings.html">My Bookings</a>
                <a href="dashboard.html">Moviegoer Dashboard</a>
              </div>
            </div>

            <div>
              <h4 class="footer-title">Stay in the Spotlight</h4>
              <p class="text-muted" style="font-size:0.86rem;">
                Subscribe for advance ticket drops, IMAX premiere alerts, and member-only dining perks.
              </p>
              <form class="footer-newsletter" data-newsletter-form>
                <input type="email" class="form-control" placeholder="Enter your email" required aria-label="Email address">
                <button type="submit" class="btn btn-primary btn-sm">Join</button>
              </form>
              <p class="text-muted" style="font-size:0.78rem;margin-top:12px;">
                Sample Support: +1 (555) 019-2834 &bull; concierge@cinevex-sample.com
              </p>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Cinevex Multiplex. Sample demonstration brand &amp; interactive booking showcase.</span>
            <div style="display:flex;gap:16px;">
              <a href="offers.html">Terms &amp; Eligibility</a>
              <a href="contact.html">Support &amp; Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHtml);
  }

  function bindNavigationEvents() {
    const drawer = document.querySelector('[data-mobile-drawer]');
    const backdrop = document.querySelector('[data-drawer-backdrop]');
    const searchModal = document.querySelector('[data-search-modal]');

    function closeDrawer() {
      drawer?.classList.remove('open');
      backdrop?.classList.remove('open');
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-drawer]')) {
        drawer?.classList.add('open');
        backdrop?.classList.add('open');
      }
      if (e.target.closest('[data-close-drawer]') || e.target === backdrop) {
        closeDrawer();
      }
      if (e.target.closest('[data-open-search]')) {
        searchModal?.classList.add('open');
        setTimeout(() => document.getElementById('globalSearchInput')?.focus(), 80);
        renderSearchResults('');
      }
      if (e.target.closest('[data-close-search]') || e.target === searchModal) {
        searchModal?.classList.remove('open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        searchModal?.classList.remove('open');
      }
    });

    document.getElementById('globalSearchInput')?.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    document.querySelector('[data-newsletter-form]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      window.CinevexUI?.toast('Subscribed! You will receive advance premiere & offer alerts.');
    });
  }

  function renderSearchResults(query) {
    const box = document.getElementById('globalSearchResults');
    if (!box || !window.CINEVEX_DATA) return;
    const q = query.trim().toLowerCase();
    const matches = window.CINEVEX_DATA.movies.filter((m) =>
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      m.language.toLowerCase().includes(q) ||
      m.formats.join(' ').toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) {
      box.innerHTML = '<p class="text-muted">No matching movies found. Try "Sci-Fi", "Action", "IMAX", or "English".</p>';
      return;
    }

    box.innerHTML = matches.map((m) => `
      <a href="movie-details.html?movie=${m.id}" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
        <div>
          <strong>${m.title}</strong>
          <div class="text-muted" style="font-size:0.8rem;">${m.genre} &bull; ${m.language} &bull; ${m.duration}</div>
        </div>
        <span class="badge badge-red">${m.formats[0]}</span>
      </a>
    `).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const noChrome = document.body.getAttribute('data-no-chrome') === 'true';
    if (!noChrome) {
      renderNavbar();
      renderFooter();
      bindNavigationEvents();
      window.CinevexTheme?.applyTheme(window.CinevexTheme.getPreferredTheme());
      window.CinevexRTL?.applyDir(window.CinevexRTL.getPreferredDir());
    }
  });
})();
