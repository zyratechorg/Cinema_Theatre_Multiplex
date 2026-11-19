/* ==========================================================================
   CINEVEX - BOOKING STATE & FOOD CONCESSIONS CART
   ========================================================================== */
(function () {
  const BOOKING_KEY = 'cinevex_booking';
  const CART_KEY = 'cinevex_food_cart';
  const BOOKINGS_LIST_KEY = 'cinevex_bookings_history';

  function getBooking() {
    const def = {
      movieId: 'bullet-horizon',
      movieTitle: 'Bullet Horizon',
      theatre: 'Cinevex Grand Atrium Flagship',
      date: '2026-11-20',
      time: '07:15 PM',
      format: 'IMAX',
      seats: [],
      seatTotal: 0
    };
    try {
      return { ...def, ...JSON.parse(localStorage.getItem(BOOKING_KEY) || '{}') };
    } catch {
      return def;
    }
  }

  function saveBooking(patch) {
    const updated = { ...getBooking(), ...patch };
    localStorage.setItem(BOOKING_KEY, JSON.stringify(updated));
    return updated;
  }

  function getFoodCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function addFoodItem(name, price) {
    const cart = getFoodCart();
    const existing = cart.find((i) => i.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price: Number(price), qty: 1 });
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    window.CinevexUI?.toast(`Added "${name}" ($${Number(price).toFixed(2)}) to your cinema order.`);
    document.dispatchEvent(new CustomEvent('cinevex:cart-updated'));
  }

  function clearFoodCart() {
    localStorage.setItem(CART_KEY, '[]');
    document.dispatchEvent(new CustomEvent('cinevex:cart-updated'));
  }

  function getBookingsHistory() {
    try {
      return JSON.parse(localStorage.getItem(BOOKINGS_LIST_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function addBookingRecord(record) {
    const list = getBookingsHistory();
    list.unshift(record);
    localStorage.setItem(BOOKINGS_LIST_KEY, JSON.stringify(list));
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-food]');
    if (addBtn) {
      const name = addBtn.getAttribute('data-add-food');
      const price = addBtn.getAttribute('data-food-price') || '12.00';
      addFoodItem(name, price);
    }

    const bookMovieBtn = e.target.closest('[data-book-movie]');
    if (bookMovieBtn) {
      const id = bookMovieBtn.getAttribute('data-book-movie');
      const title = bookMovieBtn.getAttribute('data-book-title') || 'Bullet Horizon';
      saveBooking({ movieId: id, movieTitle: title });
    }
  });

  window.CinevexBooking = {
    getBooking,
    saveBooking,
    getFoodCart,
    addFoodItem,
    clearFoodCart,
    getBookingsHistory,
    addBookingRecord
  };
})();
