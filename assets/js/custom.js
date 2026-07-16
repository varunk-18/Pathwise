/* --------- HEADER: sticky shadow + mobile menu-start ------------- */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
});

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('menu-icon-open');
const iconClose = document.getElementById('menu-icon-close');
menuToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  iconOpen.classList.toggle('hidden', isOpen);
  iconClose.classList.toggle('hidden', !isOpen);
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  iconOpen.classList.remove('hidden'); iconClose.classList.add('hidden');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
/* ------------ HEADER: sticky shadow + mobile menu-end ------------ */

/* ==============Student-Dashboard-JS-Start============== */

(function () {
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebar-overlay');
  var openBtn = document.getElementById('sidebar-open');
  var closeBtn = document.getElementById('sidebar-close');

  if (!sidebar || !overlay) return; // guard: only run on pages that have a dashboard sidebar

  function openSidebar() {
    sidebar.classList.remove('closed');
    overlay.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
    document.body.classList.add('sidebar-open');
  }
  function closeSidebar() {
    sidebar.classList.add('closed');
    overlay.classList.add('opacity-0', 'invisible', 'pointer-events-none');
    document.body.classList.remove('sidebar-open');
  }
  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);
  window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeSidebar(); });

  // generic dropdown toggler (notifications / profile menu)
  function wireDropdown(btnId, panelId) {
    var btn = document.getElementById(btnId);
    var panel = document.getElementById(panelId);
    if (!btn || !panel) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = panel.classList.contains('open');
      document.querySelectorAll('.dropdown-panel.open').forEach(function (p) { p.classList.remove('open'); });
      if (!isOpen) panel.classList.add('open');
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  }
  wireDropdown('notif-btn', 'notif-panel');
  wireDropdown('profile-btn', 'profile-panel');
  document.addEventListener('click', function () {
    document.querySelectorAll('.dropdown-panel.open').forEach(function (p) { p.classList.remove('open'); });
  });

  // animate progress bars + ring + week bars on load
  requestAnimationFrame(function () {
    document.querySelectorAll('.progress-fill[data-progress]').forEach(function (el) {
      el.style.width = el.dataset.progress + '%';
    });
    document.querySelectorAll('.ring-fill[data-progress]').forEach(function (el) {
      var circumference = 264;
      var pct = parseFloat(el.dataset.progress);
      el.style.strokeDashoffset = circumference - (circumference * pct / 100);
    });
  });
})();
/* ==============Student-Dashboard-JS-End============== */