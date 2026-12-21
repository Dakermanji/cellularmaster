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

// Keep each before/after image aligned with its range control.
document.querySelectorAll('[data-comparison]').forEach((comparison) => {
  const slider = comparison.querySelector('input[type="range"]');
  const update = () => comparison.style.setProperty('--position', `${slider.value}%`);
  slider.addEventListener('input', update);
  update();
});
