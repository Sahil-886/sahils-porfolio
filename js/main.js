/* SM Builds site JS.
   Every feature checks its elements exist, so this one file runs on all pages. */

const WHATSAPP_NUMBER = "917262854580"; // change here if your number changes

/* ---------- Mobile nav ---------- */
const burger = document.querySelector('.nav-burger');
if (burger) {
  burger.addEventListener('click', () => {
    const open = document.querySelector('.nav-links').classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
}

/* ---------- Scroll reveal (with auto-stagger for grids) ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: .1 });

// Auto-apply stagger classes to grid children
document.querySelectorAll('.work-grid, .svc-grid, .process-grid, .capabilities-grid').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((el, i) => {
    el.classList.add('stagger-' + Math.min(i + 1, 6));
  });
});

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- Enquiry pop-up (services page) ---------- */
const modal = document.getElementById('enquiry-modal');
if (modal) {
  // The button that was pressed already answers the first question
  document.querySelectorAll('[data-package]').forEach(btn => btn.addEventListener('click', () => {
    const answer = modal.querySelector(`[value="${btn.dataset.package}"]`);
    answer.checked = true;
    modal.classList.add('open');
    answer.focus();
  }));
  const closeModal = () => modal.classList.remove('open');
  modal.querySelector('.close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ---------- Project filtering (projects page) ---------- */
const filterBar = document.querySelector('.filter-bar');
if (filterBar) {
  const pills = filterBar.querySelectorAll('.filter-pill');
  const grid = document.getElementById('projects-grid');
  const cards = grid ? grid.querySelectorAll('.card[data-category]') : [];

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      // Update active pill
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      // Filter cards by category
      cards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);

        card.classList.toggle('filter-hidden', !show);
      });
    });
  });
}

/* ---------- Back to top button ---------- */
const bttBtn = document.getElementById('back-to-top');
if (bttBtn) {
  const showAfter = 400; // pixels scrolled before showing
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        bttBtn.classList.toggle('visible', window.scrollY > showAfter);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Enquiry form: writes the answers, then opens WhatsApp ---------- */
const enquiryForm = document.getElementById('enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', e => {
    e.preventDefault();
    const need = enquiryForm.querySelector('[name=need]:checked').value;
    const val = id => document.getElementById(id).value.trim();
    const text = `Hi SM Builds!\nI want: ${need}\nMy business: ${val('f-business')}\nMy number: ${val('f-phone')}`;
    // Same tab: in-app browsers such as Instagram's often block new windows
    location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  });
}
