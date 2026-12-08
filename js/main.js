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

/* ---------- WhatsApp enquiry modal (services page) ---------- */
const modal = document.getElementById('enquiry-modal');
if (modal) {
  const packageField = document.getElementById('enq-package');
  const openBtns = document.querySelectorAll('[data-package]');
  const closeBtn = modal.querySelector('.close');

  openBtns.forEach(btn => {
    const openModal = () => {
      packageField.value = btn.dataset.package;
      modal.classList.add('open');
      document.getElementById('enq-name').focus();
    };
    btn.addEventListener('click', openModal);
    btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); } });
  });
  function closeModal(){ modal.classList.remove('open'); }
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('enq-send').addEventListener('click', () => {
    const name = document.getElementById('enq-name').value.trim();
    const business = document.getElementById('enq-business').value.trim();
    const pkg = packageField.value;
    const msg = document.getElementById('enq-message').value.trim();
    if (!name) { document.getElementById('enq-name').focus(); return; }
    let text = `Hi SM Builds! I'm ${name}`;
    if (business) text += ` from ${business}`;
    text += `. I'm interested in: *${pkg}*.`;
    if (msg) text += `\n\n${msg}`;
    // Same tab: in-app browsers such as Instagram's often block new windows
    location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  });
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

/* ---------- Contact form: writes the message, then opens WhatsApp ---------- */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = id => document.getElementById(id).value.trim();
    const business = val('f-business');
    const text = `Hi SM Builds! I'm ${val('f-name')}${business ? ` from ${business}` : ''}.\nI need: ${val('f-need')}\n\n${val('f-msg')}`;
    location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  });
}
