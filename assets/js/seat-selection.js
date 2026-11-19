/* ==========================================================================
   CINEVEX - INTERACTIVE AUDITORIUM SEAT MAP & DEMO PAYMENT FLOW
   ========================================================================== */
(function () {
  const ROWS = [
    { row: 'A', tier: 'regular', price: 14, count: 12, occupied: [3, 4, 8], unavailable: [1, 12] },
    { row: 'B', tier: 'regular', price: 14, count: 12, occupied: [5, 6, 7], unavailable: [] },
    { row: 'C', tier: 'premium', price: 19, count: 12, occupied: [2, 9, 10], unavailable: [] },
    { row: 'D', tier: 'premium', price: 19, count: 12, occupied: [4, 5, 6, 7], unavailable: [] },
    { row: 'E', tier: 'recliner', price: 26, count: 10, occupied: [4, 5], unavailable: [] },
    { row: 'F', tier: 'couple', price: 48, count: 6, occupied: [3], unavailable: [] }
  ];

  let selectedSeats = [];

  function initSeatSelection() {
    const grid = document.getElementById('seatMapGrid');
    if (!grid) return;

    const booking = window.CinevexBooking.getBooking();
    const movieEl = document.getElementById('summaryMovie');
    const theatreEl = document.getElementById('summaryTheatre');
    const dateTimeEl = document.getElementById('summaryDateTime');
    const formatEl = document.getElementById('summaryFormat');

    if (movieEl) movieEl.textContent = booking.movieTitle;
    if (theatreEl) theatreEl.textContent = booking.theatre;
    if (dateTimeEl) dateTimeEl.textContent = `${booking.date} • ${booking.time}`;
    if (formatEl) formatEl.textContent = booking.format;

    grid.innerHTML = '';
    ROWS.forEach((r) => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'seat-row';

      const labelStart = document.createElement('span');
      labelStart.className = 'seat-row-label';
      labelStart.textContent = r.row;
      rowDiv.appendChild(labelStart);

      for (let i = 1; i <= r.count; i++) {
        const seatId = `${r.row}${i}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `seat-btn tier-${r.tier}`;
        btn.textContent = r.tier === 'couple' ? `C${i}` : i;
        btn.dataset.seatId = seatId;
        btn.dataset.tier = r.tier;
        btn.dataset.price = r.price;

        if (r.unavailable.includes(i)) {
          btn.classList.add('unavailable');
          btn.disabled = true;
          btn.setAttribute('aria-label', `Seat ${seatId} unavailable`);
        } else if (r.occupied.includes(i)) {
          btn.classList.add('occupied');
          btn.disabled = true;
          btn.setAttribute('aria-label', `Seat ${seatId} occupied`);
        } else {
          btn.setAttribute('aria-label', `Select seat ${seatId} (${r.tier}, $${r.price})`);
          btn.addEventListener('click', () => toggleSeat(btn, seatId, r.tier, r.price));
        }

        rowDiv.appendChild(btn);
      }

      const labelEnd = document.createElement('span');
      labelEnd.className = 'seat-row-label';
      labelEnd.textContent = r.row;
      rowDiv.appendChild(labelEnd);

      grid.appendChild(rowDiv);
    });

    updateSummary();
    document.addEventListener('cinevex:cart-updated', updateSummary);

    const payForm = document.getElementById('demoPaymentForm');
    payForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedSeats.length) {
        window.CinevexUI?.toast('Please select at least one seat before completing your demo booking.');
        return;
      }

      const bookingNow = window.CinevexBooking.getBooking();
      const cart = window.CinevexBooking.getFoodCart();
      const foodTotal = cart.reduce((s, item) => s + item.price * item.qty, 0);
      const seatTotal = selectedSeats.reduce((s, sObj) => s + sObj.price, 0);
      const fees = +(seatTotal * 0.12).toFixed(2);
      const grandTotal = +(seatTotal + foodTotal + fees).toFixed(2);
      const ref = 'CNV-' + Math.floor(100000 + Math.random() * 900000);

      const record = {
        ref,
        movieTitle: bookingNow.movieTitle,
        theatre: bookingNow.theatre,
        date: bookingNow.date,
        time: bookingNow.time,
        format: bookingNow.format,
        seats: selectedSeats.map((s) => `${s.id} (${s.tier})`),
        foodItems: cart,
        seatTotal,
        foodTotal,
        fees,
        grandTotal,
        demoMode: true,
        createdAt: new Date().toLocaleString()
      };

      localStorage.setItem('cinevex_last_confirmation', JSON.stringify(record));
      window.CinevexBooking.addBookingRecord(record);
      window.CinevexBooking.clearFoodCart();
      window.location.href = 'booking-confirmation.html';
    });
  }

  function toggleSeat(btn, id, tier, price) {
    const idx = selectedSeats.findIndex((s) => s.id === id);
    if (idx > -1) {
      selectedSeats.splice(idx, 1);
      btn.classList.remove('selected');
    } else {
      if (selectedSeats.length >= 8) {
        window.CinevexUI?.toast('Maximum 8 seats per online reservation.');
        return;
      }
      selectedSeats.push({ id, tier, price });
      btn.classList.add('selected');
    }
    updateSummary();
  }

  function updateSummary() {
    const seatsEl = document.getElementById('summarySeats');
    const ticketPriceEl = document.getElementById('summaryTicketPrice');
    const foodPriceEl = document.getElementById('summaryFoodPrice');
    const feesEl = document.getElementById('summaryFees');
    const totalEl = document.getElementById('summaryTotal');
    const proceedBtn = document.getElementById('proceedPaymentBtn');

    if (!seatsEl) return;

    const cart = window.CinevexBooking.getFoodCart();
    const foodTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const seatTotal = selectedSeats.reduce((s, sObj) => s + sObj.price, 0);
    const fees = seatTotal > 0 ? +(seatTotal * 0.12).toFixed(2) : 0;
    const grand = +(seatTotal + foodTotal + fees).toFixed(2);

    seatsEl.textContent = selectedSeats.length
      ? selectedSeats.map((s) => s.id).join(', ')
      : 'None selected';
    if (ticketPriceEl) ticketPriceEl.textContent = `$${seatTotal.toFixed(2)}`;
    if (foodPriceEl) foodPriceEl.textContent = `$${foodTotal.toFixed(2)}`;
    if (feesEl) feesEl.textContent = `$${fees.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${grand.toFixed(2)}`;
    if (proceedBtn) proceedBtn.disabled = selectedSeats.length === 0;
  }

  document.addEventListener('DOMContentLoaded', initSeatSelection);
})();
