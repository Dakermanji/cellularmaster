// Mark the current section in the shared navigation.
const currentPath = window.location.pathname.replace(/index\.html$/, '');

document.querySelectorAll('[data-nav]').forEach((link) => {
  const linkPath = new URL(link.href).pathname;
  const isCurrent = currentPath === linkPath;
  const isChildPage = link.dataset.nav !== 'home' && currentPath.startsWith(linkPath);

  if (isCurrent || isChildPage) {
    link.setAttribute('aria-current', 'page');
  }
});

document.querySelectorAll('[data-current-year]').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

// Keep each before/after image aligned with its range control.
document.querySelectorAll('[data-comparison]').forEach((comparison) => {
  const slider = comparison.querySelector('input[type="range"]');
  const update = () => comparison.style.setProperty('--position', `${slider.value}%`);
  slider.addEventListener('input', update);
  update();
});

// Move the customer review carousel one card at a time.
document.querySelectorAll('[data-reviews-carousel]').forEach((carousel) => {
  const section = carousel.closest('.home-reviews');
  const previous = section.querySelector('[data-review-prev]');
  const next = section.querySelector('[data-review-next]');
  const updateControls = () => {
    previous.disabled = carousel.scrollLeft <= 1;
    next.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1;
  };
  const move = (direction) => {
    const card = carousel.querySelector('.review-card');
    const gap = parseFloat(getComputedStyle(carousel).gap) || 0;
    carousel.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  carousel.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
});
