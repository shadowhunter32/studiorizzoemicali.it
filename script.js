const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

// Keep the monogram visible if no custom logo image is available.
document.querySelectorAll('.brand-photo img, .hero-logo img').forEach((image) => {
  image.addEventListener('error', () => {
    image.hidden = true;
  });
  if (image.complete && image.naturalWidth === 0) image.hidden = true;
});

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Apri il menu');
    menuToggle.textContent = '☰';
  });
});
