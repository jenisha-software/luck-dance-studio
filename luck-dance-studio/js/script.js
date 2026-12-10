const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const joinForm = document.querySelector('#joinForm');
if (joinForm) {
  joinForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!joinForm.reportValidity()) return;
    const formData = new FormData(joinForm);
    const student = formData.get('studentName');
    const message = document.querySelector('#formMessage');
    message.textContent = `Thank you, ${student}! Your details have been captured in this demo. Please connect the form to the academy's email or backend before publishing.`;
    message.style.display = 'block';
    joinForm.reset();
  });
}

const year = document.querySelector('#currentYear');
if (year) year.textContent = new Date().getFullYear();
