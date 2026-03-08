
const toggle = document.querySelector('.toggle');
const nav = document.querySelector('.nav-links');

if (toggle) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}