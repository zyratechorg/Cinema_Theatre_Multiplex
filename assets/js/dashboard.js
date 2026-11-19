/* ==========================================================================
   CINEVEX - MOVIEGOER DASHBOARD CONTROLLER
   ========================================================================== */
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('[data-dash-tab]');
    const tabSections = document.querySelectorAll('[data-dash-section]');
    const sidebar = document.querySelector('.dash-sidebar');
    const toggleBtn = document.querySelector('[data-dash-menu]');

    toggleBtn?.addEventListener('click', () => {
      sidebar?.classList.toggle('open');
    });

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-dash-tab');
        tabBtns.forEach((b) => b.classList.remove('active'));
        tabSections.forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        document.querySelector(`[data-dash-section="${target}"]`)?.classList.add('active');
        sidebar?.classList.remove('open');
      });
    });

    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-jump-tab');
        document.querySelector(`[data-dash-tab="${target}"]`)?.click();
      });
    });

    // Populate bookings from localStorage if available
    const historyBox = document.getElementById('dashBookingList');
    if (historyBox && window.CinevexBooking) {
      const records = window.CinevexBooking.getBookingsHistory();
      if (records.length) {
        historyBox.innerHTML = records.map((r) => `
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:16px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
            <div>
              <strong>${r.movieTitle}</strong> <span class="badge badge-red">${r.format}</span>
              <div class="text-muted" style="font-size:0.84rem;margin-top:4px;">${r.theatre} &bull; ${r.date} at ${r.time}</div>
              <div class="text-muted" style="font-size:0.82rem;">Seats: ${r.seats.join(', ')} &bull; Ref: ${r.ref}</div>
            </div>
            <div style="text-align:end;">
              <div style="font-weight:800;font-size:1.05rem;">$${Number(r.grandTotal).toFixed(2)}</div>
              <span class="badge badge-gold">Demo Pass</span>
            </div>
          </div>
        `).join('');
      }
    }

    document.getElementById('dashProfileForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.CinevexUI?.toast('Profile preferences saved to your local session.');
    });
  });
})();
