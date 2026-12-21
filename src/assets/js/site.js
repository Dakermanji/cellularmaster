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
