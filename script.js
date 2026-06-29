const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function sendMessage(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const business = document.getElementById('business').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`BrightCore Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nBusiness / Project: ${business}\n\nMessage:\n${message}`);
  window.location.href = `mailto:admin@brightcoresolutions.com?subject=${subject}&body=${body}`;

  document.getElementById('form-note').textContent = 'Opening your email app...';
  return false;
}
