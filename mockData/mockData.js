
lucide.createIcons();

/* ---------------- DATA-start ---------------- */
const courses = [
  { cat: 'Design', catColor: '#1F8A70', title: 'UI/UX Design Fundamentals', instructor: 'Maya Chen', avatar: 'https://i.pravatar.cc/64?img=32', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', rating: 4.9, reviews: '2.3k', students: '2,340', duration: '6h 40m', level: 'Beginner', price: 49, oldPrice: 89, link: 'course-details.html' },
  { cat: 'Development', catColor: '#14213D', title: 'Advanced React & TypeScript', instructor: 'Daniel Osei', avatar: 'https://i.pravatar.cc/64?img=13', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80', rating: 4.8, reviews: '1.8k', students: '1,802', duration: '12h 10m', level: 'Advanced', price: 59, oldPrice: 99, link: 'course-details.html' },
  { cat: 'Data Science', catColor: '#E85D4C', title: 'Data Analysis with Python', instructor: 'Priya Nair', avatar: 'https://i.pravatar.cc/64?img=45', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', rating: 4.7, reviews: '3.1k', students: '3,120', duration: '9h 20m', level: 'Intermediate', price: 45, oldPrice: 79, link: 'course-details.html' },
  { cat: 'Marketing', catColor: '#F2A93B', title: 'Digital Marketing Mastery', instructor: 'Lucas Ferreira', avatar: 'https://i.pravatar.cc/64?img=53', img: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80', rating: 4.6, reviews: '1.2k', students: '1,204', duration: '7h 05m', level: 'Beginner', price: 39, oldPrice: 69, link: 'course-details.html' },
  { cat: 'Business', catColor: '#1F8A70', title: 'Product Management 101', instructor: 'Sarah Whitfield', avatar: 'https://i.pravatar.cc/64?img=48', img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80', rating: 4.9, reviews: '980', students: '980', duration: '5h 50m', level: 'Beginner', price: 55, oldPrice: 95, link: 'course-details.html' },
  { cat: 'Design', catColor: '#1F8A70', title: '3D Motion Graphics', instructor: 'Kenji Watanabe', avatar: 'https://i.pravatar.cc/64?img=15', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80', rating: 4.8, reviews: '760', students: '760', duration: '10h 30m', level: 'Advanced', price: 65, oldPrice: 109, link: 'course-details.html' },
];

const categorie = [
  { icon: 'palette', name: 'Design', count: 320 },
  { icon: 'code-2', name: 'Development', count: 540 },
  { icon: 'bar-chart-3', name: 'Data Science', count: 210 },
  { icon: 'megaphone', name: 'Marketing', count: 180 },
  { icon: 'briefcase', name: 'Business', count: 260 },
  { icon: 'camera', name: 'Photography', count: 95 },
  { icon: 'music', name: 'Music', count: 70 },
  { icon: 'sprout', name: 'Personal Growth', count: 140 },
];

const instructors = [
  { name: 'Maya Chen', role: 'Senior Product Designer @ Orbit', courses: 8, rating: 4.9, img: 'https://i.pravatar.cc/200?img=32' },
  { name: 'Daniel Osei', role: 'Staff Engineer, Fintech', courses: 5, rating: 4.8, img: 'https://i.pravatar.cc/200?img=13' },
  { name: 'Priya Nair', role: 'Lead Data Scientist', courses: 6, rating: 4.9, img: 'https://i.pravatar.cc/200?img=45' },
  { name: 'Sarah Whitfield', role: 'VP Product, Halcyon', courses: 4, rating: 4.7, img: 'https://i.pravatar.cc/200?img=48' },
];

const testimonials = [
  { name: 'Aisha Rahman', role: 'Junior Designer, Vertex Labs', img: 'https://i.pravatar.cc/100?img=25', rating: 5, quote: "I went from tutorials that never stuck to a portfolio piece I actually used to get hired. The feedback loop made the difference." },
  { name: 'Tom Bakker', role: 'Frontend Developer', img: 'https://i.pravatar.cc/100?img=51', rating: 5, quote: "The React course felt like pairing with a senior engineer, not watching slides. I shipped a real project by week three." },
  { name: 'Grace Owusu', role: 'Marketing Lead', img: 'https://i.pravatar.cc/100?img=44', rating: 4, quote: "Practical, current, and taught by someone still doing the job. That's rare and it shows in how the lessons are structured." },
  { name: 'Marco Rossi', role: 'Data Analyst', img: 'https://i.pravatar.cc/100?img=60', rating: 5, quote: "Cohort discussions were the surprise win — got unstuck on a real dataset problem within a day instead of a week." },
  { name: 'Priya Deshmukh', role: 'Product Manager', img: 'https://i.pravatar.cc/100?img=36', rating: 5, quote: "Certificate is genuinely tied to work I produced, so I could point to it in interviews instead of just a badge." },
];

const faqs = [
  { q: 'Do I get lifetime access to a course after enrolling?', a: 'Yes. Once you enroll, the course — including future updates to it — is yours to revisit at any pace, with offline downloads available in the app.' },
  { q: 'Are the certificates recognized by employers?', a: 'Certificates are tied to a real project you complete and submit for review, and are shareable directly to LinkedIn. Many hiring partners recognize Pathwise certificates specifically because of that project requirement.' },
  { q: 'Can I get a refund if a course isn\'t right for me?', a: 'Yes — every course has a 14-day no-questions-asked refund window from the date of purchase, whether you\'ve started it or not.' },
  { q: 'How much time should I set aside each week?', a: 'Most learners spend 3–6 hours a week and finish a course in 3–5 weeks, but since access is lifetime, there\'s no deadline pressure either way.' },
  { q: 'Do you offer team or business plans?', a: 'Yes, Pathwise for Teams gives your organization shared progress dashboards, license pooling, and a dedicated account contact — reach out from the contact section for pricing.' },
  { q: 'What if I need help from an instructor directly?', a: 'Every course includes access to live Q&A sessions and a cohort discussion thread where instructors and mentors respond directly.' },
];
const allCourses = [
  { id: 1, cat: 'Design', catColor: '#1F8A70', level: 'Beginner', title: 'UI/UX Design Fundamentals', instructor: 'Maya Chen', avatar: 'https://i.pravatar.cc/64?img=32', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', rating: 4.9, reviews: 2300, students: 2340, duration: '6h 40m', price: 49, oldPrice: 89 },
  { id: 2, cat: 'Development', catColor: '#14213D', level: 'Advanced', title: 'Advanced React & TypeScript', instructor: 'Daniel Osei', avatar: 'https://i.pravatar.cc/64?img=13', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80', rating: 4.8, reviews: 1800, students: 1802, duration: '12h 10m', price: 59, oldPrice: 99 },
  { id: 3, cat: 'Data Science', catColor: '#E85D4C', level: 'Intermediate', title: 'Data Analysis with Python', instructor: 'Priya Nair', avatar: 'https://i.pravatar.cc/64?img=45', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', rating: 4.7, reviews: 3100, students: 3120, duration: '9h 20m', price: 45, oldPrice: 79 },
  { id: 4, cat: 'Marketing', catColor: '#F2A93B', level: 'Beginner', title: 'Digital Marketing Mastery', instructor: 'Lucas Ferreira', avatar: 'https://i.pravatar.cc/64?img=53', img: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80', rating: 4.6, reviews: 1200, students: 1204, duration: '7h 05m', price: 39, oldPrice: 69 },
  { id: 5, cat: 'Business', catColor: '#1F8A70', level: 'Beginner', title: 'Product Management 101', instructor: 'Sarah Whitfield', avatar: 'https://i.pravatar.cc/64?img=48', img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80', rating: 4.9, reviews: 980, students: 980, duration: '5h 50m', price: 55, oldPrice: 95 },
  { id: 6, cat: 'Design', catColor: '#1F8A70', level: 'Advanced', title: '3D Motion Graphics', instructor: 'Kenji Watanabe', avatar: 'https://i.pravatar.cc/64?img=15', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80', rating: 4.8, reviews: 760, students: 760, duration: '10h 30m', price: 65, oldPrice: 109 },
  { id: 7, cat: 'Development', catColor: '#14213D', level: 'Beginner', title: 'JavaScript for Beginners', instructor: 'Daniel Osei', avatar: 'https://i.pravatar.cc/64?img=13', img: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&q=80', rating: 4.5, reviews: 4200, students: 4200, duration: '8h 15m', price: 0, oldPrice: null },
  { id: 8, cat: 'Data Science', catColor: '#E85D4C', level: 'Beginner', title: 'SQL & Database Design', instructor: 'Priya Nair', avatar: 'https://i.pravatar.cc/64?img=45', img: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&q=80', rating: 4.6, reviews: 1560, students: 1560, duration: '6h 00m', price: 35, oldPrice: 59 },
  { id: 9, cat: 'Design', catColor: '#1F8A70', level: 'Intermediate', title: 'Brand Identity Design', instructor: 'Maya Chen', avatar: 'https://i.pravatar.cc/64?img=32', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80', rating: 4.7, reviews: 890, students: 890, duration: '7h 45m', price: 49, oldPrice: 85 },
  { id: 10, cat: 'Personal Growth', catColor: '#D98F1E', level: 'Beginner', title: 'Public Speaking Mastery', instructor: 'Sarah Whitfield', avatar: 'https://i.pravatar.cc/64?img=48', img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80', rating: 4.8, reviews: 670, students: 670, duration: '4h 30m', price: 29, oldPrice: 49 },
  { id: 11, cat: 'Photography', catColor: '#6B7280', level: 'Beginner', title: 'Photography Basics', instructor: 'Kenji Watanabe', avatar: 'https://i.pravatar.cc/64?img=15', img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80', rating: 4.5, reviews: 1100, students: 1100, duration: '5h 20m', price: 39, oldPrice: 65 },
  { id: 12, cat: 'Marketing', catColor: '#F2A93B', level: 'Advanced', title: 'Growth Hacking for Startups', instructor: 'Lucas Ferreira', avatar: 'https://i.pravatar.cc/64?img=53', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80', rating: 4.7, reviews: 540, students: 540, duration: '9h 00m', price: 59, oldPrice: 99 },
];

const categories = ['Design', 'Development', 'Data Science', 'Marketing', 'Business', 'Personal Growth', 'Photography'];
const levels = ['Beginner', 'Intermediate', 'Advanced'];
/* ---------------- DATA-End ---------------- */

/* ---------------- RENDER: COURSES-Start ---------------- */
const courseGrid = document.getElementById('course-grid');
courseGrid.innerHTML = courses.map(c => `
  <div class="lift bg-white rounded-2xl border border-ink/5 shadow-card overflow-hidden group">
    <div class="img-zoom relative h-44">
      <img src="${c.img}" alt="${c.title}" class="w-full h-full object-cover">
      <span class="ribbon absolute top-3 left-0 text-white text-[11px] font-mono-tag font-semibold px-3 py-1 rounded-r-full" style="background:${c.catColor}; color:${c.catColor}">
        <span style="color:white">${c.cat.toUpperCase()}</span>
      </span>
    </div>
    <div class="p-5">
      <h3 class="font-display font-semibold text-base leading-snug mb-3 group-hover:text-teal transition-colors">${c.title}</h3>
      <div class="flex items-center gap-2 mb-3">
        <img src="${c.avatar}" class="w-6 h-6 rounded-full object-cover" alt="${c.instructor}">
        <span class="text-xs text-ink/60">${c.instructor}</span>
      </div>
      <div class="flex items-center gap-1 mb-4">
        <i data-lucide="star" class="w-3.5 h-3.5 text-amber fill-amber"></i>
        <span class="text-xs font-semibold">${c.rating}</span>
        <span class="text-xs text-ink/45">(${c.reviews})</span>
        <span class="text-ink/20 mx-1.5">·</span>
        <i data-lucide="users" class="w-3.5 h-3.5 text-ink/40"></i>
        <span class="text-xs text-ink/45">${c.students}</span>
      </div>
      <div class="flex items-center gap-2 mb-4 flex-wrap">
        <span class="font-mono-tag text-[11px] px-2.5 py-1 rounded-full bg-paper2 text-ink/60 flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i>${c.duration}</span>
        <span class="font-mono-tag text-[11px] px-2.5 py-1 rounded-full bg-paper2 text-ink/60">${c.level}</span>
      </div>
      <div class="flex items-center justify-between pt-4 border-t border-ink/5">
        <div class="flex items-baseline gap-2">
          <span class="font-display font-bold text-lg">$${c.price}</span>
          <span class="text-xs text-ink/35 line-through">$${c.oldPrice}</span>
        </div>
        <a href="${c.link}" class="px-4 py-2 rounded-full bg-ink text-paper text-xs font-semibold hover:bg-amber hover:text-ink transition-colors">Enroll now </a>
      </div>
    </div>
  </div>
`).join('');
/* ---------------- RENDER: COURSES-End ---------------- */

/* ---------------- RENDER: CATEGORIES-Start ---------------- */
const categoryGrid = document.getElementById('category-grid');
categoryGrid.innerHTML = categorie.map(c => `
  <a href="#courses" class="lift group bg-white/10 border border-paper/10 rounded-2xl p-5 hover:bg-paper hover:text-ink transition-colors">
    <span class="w-11 h-11 rounded-xl bg-amber/20 text-amber group-hover:bg-amber group-hover:text-ink flex items-center justify-center mb-4 transition-colors">
      <i data-lucide="${c.icon}" class="w-5 h-5"></i>
    </span>
    <h3 class="font-display font-semibold text-base mb-1">${c.name}</h3>
    <p class="text-xs font-mono-tag opacity-60">${c.count} courses</p>
  </a>
`).join('');
/* ---------------- RENDER: CATEGORIES-End ---------------- */

/* ---------------- RENDER: INSTRUCTORS-Start ---------------- */
const instructorGrid = document.getElementById('instructor-grid');
instructorGrid.innerHTML = instructors.map(i => `
  <div class="lift bg-white rounded-2xl border border-ink/5 shadow-card p-6 text-center">
    <img src="${i.img}" alt="${i.name}" class="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-4 ring-paper2">
    <h3 class="font-display font-semibold text-base">${i.name}</h3>
    <p class="text-xs text-ink/55 mt-1 mb-3">${i.role}</p>
    <div class="flex items-center justify-center gap-3 text-xs text-ink/60">
      <span class="flex items-center gap-1"><i data-lucide="book-open" class="w-3.5 h-3.5"></i> ${i.courses} courses</span>
      <span class="flex items-center gap-1"><i data-lucide="star" class="w-3.5 h-3.5 text-amber fill-amber"></i> ${i.rating}</span>
    </div>
  </div>
`).join('');
/* ---------------- RENDER: INSTRUCTORS-End ---------------- */

/* ---------------- RENDER: TESTIMONIALS (slider)-Start ---------------- */
const track = document.getElementById('testimonial-track');
track.innerHTML = testimonials.map(t => `
  <div class="testimonial-slide shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-paper/5 border border-paper/10 rounded-2xl p-6">
    <div class="flex gap-0.5 mb-4">
      ${Array.from({ length: 5 }).map((_, idx) => `<i data-lucide="star" class="w-4 h-4 ${idx < t.rating ? 'text-amber fill-amber' : 'text-paper/20'}"></i>`).join('')}
    </div>
    <p class="text-sm leading-relaxed text-paper/85 mb-6">"${t.quote}"</p>
    <div class="flex items-center gap-3">
      <img src="${t.img}" class="w-10 h-10 rounded-full object-cover" alt="${t.name}">
      <div>
        <p class="text-sm font-semibold">${t.name}</p>
        <p class="text-xs text-paper/50">${t.role}</p>
      </div>
    </div>
  </div>
`).join('');

/* slider logic */
let slideIndex = 0;
function slidesPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}
function maxIndex() { return Math.max(0, testimonials.length - slidesPerView()); }
const dotsWrap = document.getElementById('t-dots');
function renderDots() {
  dotsWrap.innerHTML = '';
  for (let i = 0; i <= maxIndex(); i++) {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Go to testimonial group ' + (i + 1));
    d.className = 'w-2 h-2 rounded-full transition-colors ' + (i === slideIndex ? 'bg-amber' : 'bg-paper/25');
    d.onclick = () => { slideIndex = i; updateSlider(); };
    dotsWrap.appendChild(d);
  }
}
function updateSlider() {
  slideIndex = Math.min(Math.max(slideIndex, 0), maxIndex());
  const slideEl = document.querySelector('.testimonial-slide');
  const gap = 24;
  const width = slideEl.getBoundingClientRect().width + gap;
  track.style.transform = `translateX(-${slideIndex * width}px)`;
  renderDots();
}
document.getElementById('t-prev').addEventListener('click', () => { slideIndex = slideIndex <= 0 ? maxIndex() : slideIndex - 1; updateSlider(); });
document.getElementById('t-next').addEventListener('click', () => { slideIndex = slideIndex >= maxIndex() ? 0 : slideIndex + 1; updateSlider(); });
window.addEventListener('resize', updateSlider);
/* ---------------- RENDER: TESTIMONIALS (slider)-End ---------------- */

/* ---------------- RENDER: FAQ-start ---------------- */
const faqList = document.getElementById('faq-list');
faqList.innerHTML = faqs.map((f, idx) => `
  <div class="bg-white rounded-2xl border border-ink/5 shadow-card overflow-hidden">
    <button class="faq-btn w-full flex items-center justify-between gap-4 text-left px-5 py-4" aria-expanded="false" aria-controls="faq-panel-${idx}">
      <span class="font-display font-semibold text-sm sm:text-base">${f.q}</span>
      <i data-lucide="chevron-down" class="chev w-5 h-5 shrink-0 text-teal"></i>
    </button>
    <div class="faq-panel" id="faq-panel-${idx}">
      <div><p class="px-5 pb-4 text-sm text-ink/65 leading-relaxed">${f.a}</p></div>
    </div>
  </div>
`).join('');

faqList.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    // close others (accordion behavior)
    faqList.querySelectorAll('.faq-btn').forEach(b => { b.setAttribute('aria-expanded', 'false'); });
    faqList.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('open'));
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');
    }
  });
});

/* ---------------- RENDER: FAQ-End ---------------- */

/* icons for dynamically injected markup */
lucide.createIcons();
updateSlider();



/* ---------------- NEWSLETTER fake-submit-start ---------------- */
const newsletterForm = document.getElementById('newsletter-form');
const newsletterMsg = document.getElementById('newsletter-msg');
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  newsletterMsg.classList.remove('hidden');
  newsletterForm.reset();
});
/* ---------------- NEWSLETTER fake-submit-end ---------------- */

/* ---------------- login-page-data-Start ---------------- */
const toggleBtn = document.getElementById('toggle-password');
const toggleIconWrap = document.getElementById('toggle-password-icon');
const passwordInput = document.getElementById('password');
toggleBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  toggleBtn.setAttribute('aria-pressed', String(isHidden));
  toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
  toggleIconWrap.setAttribute('data-lucide', isHidden ? 'eye-off' : 'eye');
  lucide.createIcons();
});

const loginForm = document.getElementById('login-form');
const loginMsg = document.getElementById('login-msg');
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!loginForm.checkValidity()) { loginForm.reportValidity(); return; }
  loginMsg.classList.remove('hidden');
});
/* ---------------- login-page-data-end ---------------- */

/* ---------------- SignUp-page-data-start ---------------- */
/* show/hide password for both fields */
document.querySelectorAll('.toggle-password').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.getAttribute('data-target'));
    const icon = btn.querySelector('.toggle-password-icon');
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.setAttribute('aria-pressed', String(isHidden));
    btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    icon.setAttribute('data-lucide', isHidden ? 'eye-off' : 'eye');
    lucide.createIcons();
  });
});

/* password strength meter */
const pwd = document.getElementById('signup-password');
const strengthFill = document.getElementById('strength-fill');
const strengthLabel = document.getElementById('strength-label');
pwd.addEventListener('input', () => {
  const v = pwd.value;
  let score = 0;
  if (v.length >= 8) score++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
  if (/[0-9]/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v)) score++;
  const levels = [
    { w: '0%', color: '#EEE9DC', label: 'Use 8+ characters with a number and a symbol.' },
    { w: '25%', color: '#E85D4C', label: 'Weak password.' },
    { w: '55%', color: '#F2A93B', label: 'Getting better — add a symbol.' },
    { w: '80%', color: '#1F8A70', label: 'Good password.' },
    { w: '100%', color: '#166B57', label: 'Strong password.' },
  ];
  const l = levels[v.length === 0 ? 0 : score];
  strengthFill.style.width = l.w;
  strengthFill.style.backgroundColor = l.color;
  strengthLabel.textContent = l.label;
});

/* confirm password match */
const confirmInput = document.getElementById('confirm-password');
const matchMsg = document.getElementById('match-msg');
function checkMatch() {
  if (confirmInput.value && confirmInput.value !== pwd.value) {
    matchMsg.classList.remove('hidden');
    confirmInput.classList.add('field-error');
  } else {
    matchMsg.classList.add('hidden');
    confirmInput.classList.remove('field-error');
  }
}
confirmInput.addEventListener('input', checkMatch);
pwd.addEventListener('input', checkMatch);

/* submit */
const signupForm = document.getElementById('signup-form');
const signupMsg = document.getElementById('signup-msg');
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  checkMatch();
  if (!signupForm.checkValidity() || confirmInput.value !== pwd.value) {
    signupForm.reportValidity();
    return;
  }
  signupMsg.classList.remove('hidden');
});
/* ---------------- SignUp-page-data-end ---------------- */

/* ---------------- Dashboard-page-data-end ---------------- */
const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const openBtn = document.getElementById('sidebar-open');
    const closeBtn = document.getElementById('sidebar-close');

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
    openBtn?.addEventListener('click', openSidebar);
    closeBtn?.addEventListener('click', closeSidebar);
    overlay?.addEventListener('click', closeSidebar);
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) closeSidebar(); });

    function wireDropdown(btnId, panelId) {
      const btn = document.getElementById(btnId);
      const panel = document.getElementById(panelId);
      if (!btn || !panel) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = panel.classList.contains('open');
        document.querySelectorAll('.dropdown-panel.open').forEach(p => p.classList.remove('open'));
        if (!isOpen) panel.classList.add('open');
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    }
    wireDropdown('notif-btn', 'notif-panel');
    wireDropdown('profile-btn', 'profile-panel');
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown-panel.open').forEach(p => p.classList.remove('open'));
    });

    window.addEventListener('DOMContentLoaded', () => {
      requestAnimationFrame(() => {
        document.querySelectorAll('.progress-fill[data-progress]').forEach(el => {
          el.style.width = el.dataset.progress + '%';
        });
        document.querySelectorAll('.ring-fill[data-progress]').forEach(el => {
          const circumference = 264;
          const pct = parseFloat(el.dataset.progress);
          el.style.strokeDashoffset = circumference - (circumference * pct / 100);
        });
      });
    });
/* ---------------- Dashboard-page-data-end ---------------- */