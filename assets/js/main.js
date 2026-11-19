/* ==========================================================================
   CINEVEX - SHARED DATA, SCROLL REVEALS, 3D TILT, MODALS & TOASTS
   ========================================================================== */
(function () {
  window.CINEVEX_DATA = {
    movies: [
      {
        id: 'bullet-horizon',
        title: 'Bullet Horizon',
        genre: 'Action / Sci-Fi',
        language: 'English',
        duration: '2h 18m',
        rating: '8.7 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['IMAX', 'Dolby Atmos', '2D'],
        poster: 'images/image-86.png',
        director: 'Marcus Vance',
        cast: 'Liam Mercer, Elena Rostova, Kenji Sato',
        synopsis: 'A rogue courier races across a neon-lit megacity on an armored superbike to deliver a quantum key before orbital defense satellites lock down the skyline.'
      },
      {
        id: 'singularity',
        title: 'Singularity',
        genre: 'Sci-Fi / Drama',
        language: 'English',
        duration: '2h 24m',
        rating: '9.1 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['IMAX', '4K Laser', '2D'],
        poster: 'images/image-87.png',
        director: 'Aria Solis',
        cast: 'Clara Chen, Julian Vance, Omar Haddad',
        synopsis: 'When the first sentient neural core awakens beneath the Mojave desert, its architect must decide whether humanity is ready to share consciousness with its creation.'
      },
      {
        id: 'secret-in-their-eyes',
        title: 'Secret in Their Eyes',
        genre: 'Mystery / Thriller',
        language: 'English',
        duration: '1h 58m',
        rating: '8.4 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['Dolby Atmos', '2D'],
        poster: 'images/image-88.png',
        director: 'David K. Mercer',
        cast: 'Nora Sterling, Viktor Novak, Maya Lin',
        synopsis: 'A retired investigator reopens a cold case after discovering a hidden photograph inside a restored cinema archive, pulling two former partners into a web of betrayal.'
      },
      {
        id: '2067',
        title: '2067',
        genre: 'Sci-Fi / Adventure',
        language: 'English',
        duration: '2h 06m',
        rating: '8.2 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['IMAX', '3D', '2D'],
        poster: 'images/image-89.png',
        director: 'Seth Larney',
        cast: 'Kodi Smit-McPhee, Ryan Kwanten, Deborah Mailman',
        synopsis: 'In a future where synthetic oxygen is failing, a lone tunnel worker is catapulted 400 years forward to uncover the truth behind a message sent from tomorrow.'
      },
      {
        id: 'raging-fire',
        title: 'Raging Fire',
        genre: 'Action / Crime',
        language: 'Cantonese / English',
        duration: '2h 08m',
        rating: '8.9 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['Dolby Atmos', '4K Laser', '2D'],
        poster: 'images/image-90.png',
        director: 'Benny Chan',
        cast: 'Donnie Yen, Nicholas Tse, Qin Lan',
        synopsis: 'An upright tactical commander faces his fiercest rival yet—a brilliant former protégé returning from the shadows with a merciless vengeance.'
      },
      {
        id: 'rubikon',
        title: 'Rubikon',
        genre: 'Sci-Fi / Survival',
        language: 'English',
        duration: '1h 52m',
        rating: '8.3 (Sample)',
        releaseDate: 'Now Showing',
        status: 'Now Showing',
        formats: ['IMAX', 'Dolby Atmos', '2D'],
        poster: 'images/image-98.png',
        director: 'Magdalena Lauritsch',
        cast: 'Julia Franz Richter, George Blagden, Mark Ivanir',
        synopsis: 'Aboard an orbital research station, three astronauts witness a catastrophic toxic cloud engulf Earth and must choose between returning home or protecting their life-saving algae.'
      },
      {
        id: 'on-the-hunt',
        title: 'On the Hunt',
        genre: 'Action / Thriller',
        language: 'English',
        duration: '2h 12m',
        rating: '8.8 (Sample)',
        releaseDate: 'Featured Spotlight',
        status: 'Now Showing',
        formats: ['IMAX', 'Dolby Atmos', '2D'],
        poster: 'images/image-99.png',
        director: 'Christian Alvart',
        cast: 'Til Schweiger, Cam Gigandet, Stefanie Martini',
        synopsis: 'No warnings. No mercy. After a high-stakes convoy ambush leaves zero witnesses, a relentless operative teams up with a sharp-eyed federal agent to dismantle a syndicate before dawn.'
      }
    ],
    theatres: [
      { id: 'cinevex-grand', name: 'Cinevex Grand Atrium Flagship', location: 'Downtown Entertainment District (Sample)', screens: 'IMAX Laser • Dolby Atmos • VIP Recliners' },
      { id: 'cinevex-west', name: 'Cinevex Westquay Luxe', location: 'Harbourfront Boulevard (Sample)', screens: '4K RGB Laser • ScreenX • Couple Loungers' },
      { id: 'cinevex-north', name: 'Cinevex Ultra Screens', location: 'Northgate Cultural Quarter (Sample)', screens: 'RealD 3D • Dolby Vision • Private Suites' }
    ],
    showtimes: ['10:30 AM', '01:45 PM', '04:30 PM', '07:15 PM', '10:00 PM']
  };

  /* Toast Notification */
  function ensureToastContainer() {
    let c = document.querySelector('.toast-container');
    if (!c) {
      c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
    return c;
  }

  function toast(message) {
    const container = ensureToastContainer();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  window.CinevexUI = { toast };

  /* Scroll Reveal Observer */
  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  /* Subtle 3D Tilt on Poster Cards */
  function initTiltCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* Interactive Notify Me & Trailer Buttons */
  function initGlobalInteractions() {
    document.addEventListener('click', (e) => {
      const notifyBtn = e.target.closest('[data-notify-title]');
      if (notifyBtn) {
        const title = notifyBtn.getAttribute('data-notify-title');
        const list = JSON.parse(localStorage.getItem('cinevex_notify') || '[]');
        if (!list.includes(title)) {
          list.push(title);
          localStorage.setItem('cinevex_notify', JSON.stringify(list));
        }
        notifyBtn.textContent = 'Alert Set ✓';
        notifyBtn.classList.remove('btn-outline');
        notifyBtn.classList.add('btn-primary');
        toast(`Release alert activated for "${title}".`);
      }

      const trailerBtn = e.target.closest('[data-trailer-title]');
      if (trailerBtn) {
        const title = trailerBtn.getAttribute('data-trailer-title');
        openTrailerModal(title);
      }

      if (e.target.closest('[data-close-trailer]') || e.target.matches('[data-trailer-modal]')) {
        document.querySelector('[data-trailer-modal]')?.classList.remove('open');
      }
    });
  }

  function openTrailerModal(title) {
    let modal = document.querySelector('[data-trailer-modal]');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-backdrop';
      modal.setAttribute('data-trailer-modal', '');
      modal.innerHTML = `
        <div class="modal-panel" role="dialog" aria-modal="true" aria-label="Trailer Preview">
          <button type="button" class="modal-close" data-close-trailer aria-label="Close Trailer">&times;</button>
          <span class="section-eyebrow">Official Theatrical Preview</span>
          <h3 id="trailerModalTitle" style="margin-bottom:14px;"></h3>
          <div style="aspect-ratio:16/9;border-radius:12px;background:radial-gradient(circle at center, rgba(217,35,50,0.28), #0c0c10 75%);border:1px solid var(--border-strong);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;gap:14px;">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--red-primary);display:grid;place-items:center;color:#fff;box-shadow:var(--shadow-glow);">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>
            </div>
            <strong style="font-size:1.1rem;color:#fff;">4K Laser &amp; Dolby Atmos Theatrical Reel</strong>
            <p style="font-size:0.88rem;color:#c8c8d2;max-width:420px;">
              Sample preview player ready. Experience this title in full IMAX Laser &amp; 360&deg; Dolby Atmos inside our flagship auditoriums.
            </p>
            <a href="showtimes.html" class="btn btn-primary btn-sm">Reserve Seats for This Film</a>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
    const titleEl = modal.querySelector('#trailerModalTitle');
    if (titleEl) titleEl.textContent = `${title} — Theatrical Preview`;
    modal.classList.add('open');
  }

  function initBackToTop() {
    if (document.querySelector('.back-to-top-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top-btn';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('title', 'Back to top');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveals();
    initTiltCards();
    initGlobalInteractions();
    initBackToTop();
  });
})();
