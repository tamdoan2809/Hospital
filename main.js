// MedCare Plus – Main JS

// Navbar scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.spec-card, .doc-card, .testi-card, .service-card, .doctor-full-card, .why-item, .qa-card, .appt-step').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Filter buttons (services page)
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// Form submit feedback
const forms = document.querySelectorAll('form');
forms.forEach(form => {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.form-submit, button[type=submit]');
    if (btn) {
      btn.textContent = '✓ Đã gửi thành công!';
      btn.style.background = '#00838f';
      setTimeout(() => {
        btn.textContent = btn.dataset.orig || 'Đặt Lịch Ngay';
        btn.style.background = '';
      }, 3000);
    }
  });
});
document.querySelectorAll('.form-submit').forEach(b => { b.dataset.orig = b.textContent; });
