const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const sourceRoot = path.join(projectRoot, 'src');
const outputRoot = path.join(projectRoot, 'dist');
const headTemplate = fs.readFileSync(path.join(sourceRoot, 'partials', 'head.html'), 'utf8');
const navbarTemplate = fs.readFileSync(path.join(sourceRoot, 'partials', 'navbar.html'), 'utf8');
const footerTemplate = fs.readFileSync(path.join(sourceRoot, 'partials', 'footer.html'), 'utf8');
const pages = ['home', 'services', 'blog', 'contact'];

const copy = {
  fr: {
    navigationLabel: 'Navigation principale',
    brandHomeLabel: 'Accueil Cellular Master',
    openMenuLabel: 'Ouvrir le menu de navigation',
    closeMenuLabel: 'Fermer le menu de navigation',
    menuTitle: 'Menu',
    languageLabel: 'Langue',
    homeLabel: 'Accueil',
    servicesLabel: 'Services',
    blogLabel: 'Blogue',
    contactLabel: 'Contact',
    socialLabel: 'Suivez-nous',
    rightsLabel: 'Tous droits réservés.',
    builtByLabel: 'Site réalisé par',
    titles: {
      home: 'Accueil', services: 'Services', blog: 'Blogue', contact: 'Contact'
    },
    descriptions: {
      home: 'Réparation de téléphones, tablettes et ordinateurs à Laval.',
      services: 'Découvrez les services de réparation de Cellular Master à Laval.',
      blog: 'Conseils et actualités de Cellular Master.',
      contact: 'Contactez Cellular Master à Laval.'
    }
  },
  en: {
    navigationLabel: 'Main navigation',
    brandHomeLabel: 'Cellular Master home',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    menuTitle: 'Menu',
    languageLabel: 'Language',
    homeLabel: 'Home',
    servicesLabel: 'Services',
    blogLabel: 'Blog',
    contactLabel: 'Contact',
    socialLabel: 'Follow us',
    rightsLabel: 'All rights reserved.',
    builtByLabel: 'Built by',
    titles: {
      home: 'Home', services: 'Services', blog: 'Blog', contact: 'Contact'
    },
    descriptions: {
      home: 'Phone, tablet and computer repair in Laval.',
      services: 'Explore Cellular Master repair services in Laval.',
      blog: 'Advice and news from Cellular Master.',
      contact: 'Contact Cellular Master in Laval.'
    }
  }
};

function render(template, values) {
  return template.replace(/{{([a-zA-Z]+)}}/g, (_, key) => {
    if (!(key in values)) throw new Error(`Missing template value: ${key}`);
    return values[key];
  });
}

for (const language of ['fr', 'en']) {
  for (const page of pages) {
    const routeParts = [language === 'en' ? 'en' : '', page === 'home' ? '' : page].filter(Boolean);
    const basePath = '../'.repeat(routeParts.length) || './';
    const localizedUrl = (targetLanguage, targetPage = page) => {
      const prefix = targetLanguage === 'en' ? 'en/' : '';
      const segment = targetPage === 'home' ? '' : `${targetPage}/`;
      return `${basePath}${prefix}${segment}`;
    };
    const frUrl = localizedUrl('fr');
    const enUrl = localizedUrl('en');
    const languageSwitcher = `<div class="site-language-switch" role="group" aria-label="${copy[language].languageLabel}">
      ${language === 'fr' ? '<span lang="fr" aria-current="page">FR</span>' : `<a href="${frUrl}" lang="fr" hreflang="fr" aria-label="Français">FR</a>`}
      <span class="language-divider" aria-hidden="true">/</span>
      ${language === 'en' ? '<span lang="en" aria-current="page">EN</span>' : `<a href="${enUrl}" lang="en" hreflang="en" aria-label="English">EN</a>`}
    </div>`;
    const values = {
      ...copy[language],
      basePath,
      title: copy[language].titles[page],
      description: copy[language].descriptions[page],
      copyrightYear: String(new Date().getFullYear()),
      homeUrl: localizedUrl(language, 'home'),
      servicesUrl: localizedUrl(language, 'services'),
      blogUrl: localizedUrl(language, 'blog'),
      contactUrl: localizedUrl(language, 'contact'),
      languageSwitcher
    };
    const pageContent = render(fs.readFileSync(path.join(sourceRoot, 'pages', language, `${page}.html`), 'utf8'), values);
    const html = `<!doctype html>\n<html lang="${language}" data-bs-theme="light">\n${render(headTemplate, values)}\n<body>\n${render(navbarTemplate, values)}\n${pageContent}\n${render(footerTemplate, values)}\n</body>\n</html>\n`;
    const outputDir = path.join(outputRoot, ...routeParts);
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'index.html'), html);
  }
}

fs.cpSync(path.join(sourceRoot, 'assets'), path.join(outputRoot, 'assets'), { recursive: true });
console.log(`Built ${pages.length * 2} pages in ${outputRoot}`);
