// Scroll to top button show/hide and action
const scrollBtn = document.querySelector('.scroll-top-btn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }

  // Reveal elements on scroll
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Appointment form submission with simple validation
const appointmentForms = document.querySelectorAll('.appointment-form');

appointmentForms.forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Simple validation example
    const name = form.querySelector('#name').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const date = form.querySelector('#date').value;
    const time = form.querySelector('#time').value;

    if (!name || !phone || !date || !time) {
      alert('لطفا همه فیلدهای ضروری را پر کنید.');
      return;
    }

    alert(`نوبت شما ثبت شد.\nنام: ${name}\nتاریخ: ${date}\nساعت: ${time}`);
    form.reset();
  });
});

// Navigation hover scale effect handled via CSS (no extra JS needed)

// Slider infinite scroll animation is done via CSS keyframes

