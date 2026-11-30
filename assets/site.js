document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));
const form = document.querySelector('#contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Website inquiry — ' + data.get('service'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
    '\nPhone: ' + (data.get('phone') || 'Not provided') +
    '\nService: ' + data.get('service') + '\n\nMessage:\n' + data.get('message')
  );
  // Replace this address with your verified business inbox before launch.
  window.location.href = 'mailto:ronancyberhelp@gmail.com?subject=' + subject + '&body=' + body;
  document.querySelector('#form-note').textContent = 'Your email app should open with the inquiry prepared. If it does not, contact us using the business details listed on this page.';
});