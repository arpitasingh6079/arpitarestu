/**
 * AURELIA FINE DINING & CULINARY CRAFT
 * Interactive scripts for navigation, reservation system, 
 * menu filtering, and custom media lightbox.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNavigation();
  initMenuFilters();
  initDateConstraints();
  initActiveNavObserver();
});

/* ================= 1. STICKY HEADER & SCROLL BEHAVIOR ================= */
function initStickyHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger once on load
}

/* ================= 2. MOBILE NAVIGATION ================= */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    toggleBtn.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', toggleMenu);

  // Close menu upon clicking any nav link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        toggleBtn.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
}

/* ================= 3. ACTIVE NAV LINK OBSERVER ================= */
function initActiveNavObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/* ================= 4. MENU CATEGORY FILTER ================= */
function initMenuFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active button state
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const targetCategory = btn.getAttribute('data-category');

      menuCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');

        if (targetCategory === 'all' || cardCategory === targetCategory) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ================= 5. DATE PICKER RESTRICTIONS ================= */
function initDateConstraints() {
  const dateInput = document.getElementById('res-date');
  if (!dateInput) return;

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
  
  // Set default to tomorrow
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tYyyy = tomorrow.getFullYear();
  const tMm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const tDd = String(tomorrow.getDate()).padStart(2, '0');
  dateInput.value = `${tYyyy}-${tMm}-${tDd}`;
}

/* ================= 6. EXPERIENCE SELECTION SHORTCUT ================= */
function selectExperience(type) {
  if (type === 'chef-table') {
    const radio = document.getElementById('radio-chef-table');
    if (radio) {
      radio.checked = true;
    }
  }
}

/* ================= 7. RESERVATION SUBMISSION & MODAL ================= */
function handleReservationSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('res-name').value.trim();
  const email = document.getElementById('res-email').value.trim();
  const phone = document.getElementById('res-phone').value.trim();
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const guests = document.getElementById('res-guests').value;
  const seatingRadio = document.querySelector('input[name="seating-area"]:checked');
  const seating = seatingRadio ? seatingRadio.value : 'Main Salon';
  const notes = document.getElementById('res-notes').value.trim();

  // Generate Reference ID
  const bookingRef = 'AUR-' + Math.floor(100000 + Math.random() * 900000);

  // Format date nicely
  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const summaryContainer = document.getElementById('reservation-summary-content');
  if (summaryContainer) {
    summaryContainer.innerHTML = `
      <div class="summary-row">
        <span class="summary-lbl">Booking Reference</span>
        <span class="summary-val">${bookingRef}</span>
      </div>
      <div class="summary-row">
        <span class="summary-lbl">Primary Guest</span>
        <span class="summary-val">${escapeHtml(name)}</span>
      </div>
      <div class="summary-row">
        <span class="summary-lbl">Date & Time</span>
        <span class="summary-val">${formattedDate} at ${time}</span>
      </div>
      <div class="summary-row">
        <span class="summary-lbl">Party Size</span>
        <span class="summary-val">${guests} Guest${guests > 1 ? 's' : ''}</span>
      </div>
      <div class="summary-row">
        <span class="summary-lbl">Atmosphere</span>
        <span class="summary-val">${escapeHtml(seating)}</span>
      </div>
      ${notes ? `
      <div class="summary-row">
        <span class="summary-lbl">Special Notes</span>
        <span class="summary-val">${escapeHtml(notes)}</span>
      </div>` : ''}
    `;
  }

  // Open confirmation modal
  const confirmModal = document.getElementById('confirmation-modal');
  if (confirmModal) {
    confirmModal.classList.add('active');
    confirmModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // Reset form
  document.getElementById('reservation-form').reset();
  initDateConstraints();
}

function closeReservationModal() {
  const confirmModal = document.getElementById('confirmation-modal');
  if (confirmModal) {
    confirmModal.classList.remove('active');
    confirmModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

/* ================= 8. LIGHTBOX MODAL ================= */
function openLightbox(imageSrc, caption) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');

  if (!modal || !img) return;

  img.src = imageSrc;
  img.alt = caption || 'Aurelia culinary gallery';
  if (cap) cap.textContent = caption || '';

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// ESC key listener to close active modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeReservationModal();
  }
});

/* ================= 9. NEWSLETTER SUBSCRIPTION & TOAST ================= */
function handleNewsletter(event) {
  event.preventDefault();
  const emailInput = document.getElementById('newsletter-email');
  if (!emailInput || !emailInput.value) return;

  showToast(`\u2726 Welcome to The Aurelia Gazette. A private confirmation has been dispatched.`);
  emailInput.value = '';
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 4500);
}

// Safe string escaping for HTML injection
function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
