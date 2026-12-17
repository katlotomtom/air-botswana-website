document.addEventListener('DOMContentLoaded', () => {
  // Back to top button
  const jumpTopBtn = document.getElementById('jumpTopBtn');
  if (jumpTopBtn) {
    jumpTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Booking / Enquiry Modal controls
  const bookingModal = document.getElementById('bookingModal');
  const openModalBtns = document.querySelectorAll('[data-open-booking]');
  const closeModalBtn = document.getElementById('closeBookingModal');
  const modalForm = document.getElementById('modalBookingForm');
  const modalStatus = document.getElementById('modalBookingStatus');

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (bookingModal) {
        bookingModal.classList.add('open');
      }
    });
  });

  if (closeModalBtn && bookingModal) {
    closeModalBtn.addEventListener('click', () => {
      bookingModal.classList.remove('open');
    });
  }

  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        bookingModal.classList.remove('open');
      }
    });
  }

  if (modalForm && modalStatus) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const passenger = document.getElementById('modalName').value.trim();
      const route = document.getElementById('modalRoute').value;
      modalStatus.style.display = 'block';
      modalStatus.textContent = `Request received for ${passenger} on ${route}. Our Gaborone reservations desk will follow up shortly.`;
      modalForm.reset();
    });
  }

  // Home Flight Search Form
  const homeFlightForm = document.getElementById('homeFlightForm');
  const homeFlightResult = document.getElementById('homeFlightResult');
  if (homeFlightForm && homeFlightResult) {
    homeFlightForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const origin = document.getElementById('originSelect').value;
      const destination = document.getElementById('destinationSelect').value;
      const dateVal = document.getElementById('departureDate').value;

      homeFlightResult.style.display = 'block';
      if (origin === destination) {
        homeFlightResult.textContent = 'Please select different departure and destination airports.';
        return;
      }

      const domesticCodes = ['GBE', 'MUB', 'BBK', 'FRW'];
      const isDomestic = domesticCodes.includes(origin) && domesticCodes.includes(destination);
      const startingFare = isDomestic ? 'BWP 1,250' : 'BWP 2,650';
      homeFlightResult.textContent = `Flights found: ${origin} → ${destination} on ${dateVal}. Economy fares from ${startingFare} one-way.`;
    });
  }

  // Interactive Tabs ("Botswana Aviation at a Glance")
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      tabButtons.forEach((b) => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === targetId);
      });
    });
  });

  // Route & Package Category Filter (Home & Destinations)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const filterableItems = document.querySelectorAll('.filterable-item');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      filterButtons.forEach((b) => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      filterableItems.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        if (category === 'all' || itemCat === category) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Contact Page Form
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sender = document.getElementById('contactName').value.trim();
      const office = document.getElementById('contactOffice').value;
      contactStatus.style.display = 'block';
      contactStatus.textContent = `Thank you, ${sender}. Your message has been routed to the ${office} office.`;
      contactForm.reset();
    });
  }

  // Feedback Page Form
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackStatus = document.getElementById('feedbackStatus');
  if (feedbackForm && feedbackStatus) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const flightCode = document.getElementById('flightNumber').value.trim();
      const rating = document.getElementById('serviceRating').value;
      feedbackStatus.style.display = 'block';
      feedbackStatus.textContent = `Thank you! Your ${rating} rating for flight ${flightCode} has been recorded.`;
      feedbackForm.reset();
    });
  }
});