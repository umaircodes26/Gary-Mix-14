const ASSET_ROOT = new URL('./', document.currentScript.src);
const SITE_ROOT = document.currentScript.hasAttribute('data-root-routes') ? new URL('../', ASSET_ROOT) : ASSET_ROOT;

const HEADER_FALLBACK = `
<div class="topline">
  <div class="wrap top-inner">
    <span><b>INDEPENDENT</b> AEROSPACE TESTING &amp; DEVELOPMENT</span>
    <div class="top-contact">
      <a href="tel:+447964848031"><i class="fa-solid fa-phone" aria-hidden="true"></i> +44 (0)7964 848031</a>
      <span class="dot">·</span>
      <span><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Abingdon, Oxfordshire</span>
    </div>
  </div>
</div>
<header class="site-header shared-header">
  <div class="wrap nav-wrap">
    <a class="brand" href="./" aria-label="Mix14 home"><img src="images/bkpam2302204_logo_2 1.svg" alt="Mix14"></a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
    <nav class="main-nav">
      <a href="./" data-nav="home">Home</a>
      <div class="testing-nav">
        <a href="testing/" data-nav="testing">Testing</a>
        <button class="testing-nav-toggle" type="button" aria-label="Testing submenu" aria-controls="testing-submenu" aria-expanded="false">
          <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>
        <div class="testing-submenu" id="testing-submenu" hidden>
          <a href="flammability-testing/">Flammability Testing</a>
          <a href="material-testing/">Material Testing</a>
        </div>
      </div>
      <a href="research-and-development/">R&amp;D</a>
      <a href="our-approach/">Our Approach</a>
      <a href="faqs/">FAQ’s</a>
      <a href="contact/">Contact</a>
      <a class="button button-red nav-cta" href="talk-to-an-engineer/">TALK TO AN ENGINEER <span><i class="fa-solid fa-arrow-right arrow-diag" aria-hidden="true"></i></span></a>
    </nav>
  </div>
</header>`;

const FOOTER_FALLBACK = `
<section class="contact-band" id="contact">
  <div class="wrap contact-inner">
    <div>
      <h2>Have a test or<br>materials question?</h2>
      <p>Talk directly with Mix14 about your requirement and the next best step.</p>
    </div>
    <div class="contact-actions">
      <a href="mailto:gary@mix14.co.uk" class="button button-dark">EMAIL THE TEAM <span><i class="fa-solid fa-arrow-right arrow-diag" aria-hidden="true"></i></span></a>
      <a href="tel:+447964848031" class="button button-outline-dark"><i class="fa-solid fa-phone" aria-hidden="true"></i> &nbsp;+44 (0)7964 848031</a>
    </div>
  </div>
</section>
<footer class="footer shared-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-about">
        <a href="./" class="brand brand-light"><img loading="lazy" decoding="async" src="images/bkpam2302204_logo_2 2.svg" alt="Mix14"></a>
        <p>Independent aerospace flammability and materials testing, supported by practical research and development.</p>
        <div class="socials">
          <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
          <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
        </div>
      </div>
      <div>
        <h3>Links</h3>
        <a href="./">Home</a>
        <a href="testing/">Testing</a>
        <a href="faqs/">FAQ’s</a>
        <a href="contact/">Contact</a>
        <a href="#">Policies</a>
      </div>
      <div>
        <h3>Explore</h3>
        <a href="flammability-testing/">Flammability Testing</a>
        <a href="material-testing/">Materials Testing</a>
        <a href="quality-accreditation/">Quality &amp; Accreditation</a>
        <a href="research-and-development/">Research &amp; development</a>
        <a href="our-approach/">Our approach</a>
      </div>
      <div class="footer-contact">
        <h3>Contact</h3>
        <p><i class="fa-solid fa-phone" aria-hidden="true"></i> <a href="tel:+447964848031">+44 (0)7964 848031</a></p>
        <p><i class="fa-solid fa-envelope" aria-hidden="true"></i> <a href="mailto:gary@mix14.co.uk">gary@mix14.co.uk</a></p>
        <p><i class="fa-solid fa-location-dot" aria-hidden="true"></i> <span>Unit 112, Culham No1 Site Station Road, Abingdon Oxfordshire OX14 3DA</span></p>
      </div>
    </div>
    <div class="copyright">Copyright © 2026. <b>Mix 14.</b> All Rights Reserved.</div>
  </div>
</footer>`;

function ensureStylesheet(href) {
  const baseHref = href.split('?')[0];
  const exists = [...document.querySelectorAll('link[rel="stylesheet"]')]
    .some((link) => ((link.getAttribute('href') || '').split('?')[0]).endsWith(baseHref));
  if (exists) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = new URL(href, ASSET_ROOT).href;
  document.head.appendChild(link);
}

async function loadComponent(url, fallbackHtml) {
  if (window.location.protocol !== 'file:') {
    try {
      const response = await fetch(new URL(url, ASSET_ROOT), { cache: 'no-cache' });
      if (response.ok) return await response.text();
    } catch (_) {
      // Fall back to embedded markup if fetch is unavailable.
    }
  }
  return fallbackHtml;
}

function parseComponent(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  template.content.querySelectorAll('[href], [src]').forEach((element) => {
    for (const attribute of ['href', 'src']) {
      const value = element.getAttribute(attribute);
      if (value && !value.startsWith('#')) {
        element.setAttribute(attribute, new URL(value, attribute === 'src' ? ASSET_ROOT : SITE_ROOT).href);
      }
    }
  });
  return template.content;
}

function getPageName() {
  return new URL('./', window.location.href).pathname.slice(SITE_ROOT.pathname.length).replace(/\/$/, '');
}

function configureHeaderLinks(container) {
  const page = getPageName();
  const testingPages = new Set([
    'testing',
    'flammability-testing',
    'vertical-burn',
    'horizontal-burn',
    'burn-45-degree',
    'wire-burn',
    'heat-release',
    'repaired-cargo-liners',
    'seat-cushion-oil-burner',
    'smoke-emissions',
    'material-testing',
  ]);
  const navLinks = [...container.querySelectorAll('.main-nav a:not(.button)')];

  navLinks.forEach((link) => link.classList.remove('active'));
  let targetNav = null;
  if (!page) {
    targetNav = container.querySelector('[data-nav="home"]');
  } else if (testingPages.has(page)) {
    targetNav = container.querySelector('[data-nav="testing"]');
  } else {
    const activePage = page === 'talk-to-an-engineer' ? 'contact' : page;
    const activePath = new URL(`${activePage}/`, SITE_ROOT).pathname;
    targetNav = navLinks.find((link) => link.pathname === activePath);
  }
  if (targetNav) targetNav.classList.add('active');
  const pagePath = new URL(page ? page + '/' : './', SITE_ROOT).pathname;
  navLinks.find((link) => link.closest('.testing-submenu') && link.pathname === pagePath)
    ?.setAttribute('aria-current', 'page');
}

function bindSiteLinks() {
  const isHome = !getPageName();
  const isLocalFile = window.location.protocol === 'file:';
  const homeUrl = new URL(isLocalFile ? 'index.html' : './', SITE_ROOT).href;

  document.querySelectorAll('a[href]').forEach((link) => {
    if (isLocalFile && link.protocol === 'file:' && link.pathname.startsWith(SITE_ROOT.pathname) && link.pathname.endsWith('/')) {
      link.pathname += 'index.html';
    }
    if (!isHome || link.href !== homeUrl) return;

    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      if (window.location.href !== link.href) history.pushState(null, '', link.href);
      window.scrollTo({ top: 0 });
    });
  });
}

function bindNavigation() {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (!menuButton || !navigation) return;

  const testingNav = navigation.querySelector('.testing-nav');
  const testingLink = testingNav.querySelector('[data-nav="testing"]');
  const submenuToggle = testingNav.querySelector('.testing-nav-toggle');
  const submenu = testingNav.querySelector('.testing-submenu');
  const desktopHover = window.matchMedia('(min-width: 981px) and (hover: hover)');
  const setSubmenuOpen = (isOpen) => {
    submenu.hidden = !isOpen;
    submenuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  submenuToggle.addEventListener('click', () => setSubmenuOpen(submenu.hidden));
  testingNav.addEventListener('pointerenter', (event) => {
    if (desktopHover.matches && event.pointerType !== 'touch') setSubmenuOpen(true);
  });
  testingNav.addEventListener('pointerleave', () => {
    if (desktopHover.matches && !testingNav.querySelector(':focus-visible')) setSubmenuOpen(false);
  });
  testingLink.addEventListener('focus', () => {
    if (desktopHover.matches && testingLink.matches(':focus-visible')) setSubmenuOpen(true);
  });
  testingNav.addEventListener('focusout', (event) => {
    if (desktopHover.matches && !testingNav.contains(event.relatedTarget) && !testingNav.matches(':hover')) {
      setSubmenuOpen(false);
    }
  });
  testingNav.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || submenu.hidden) return;
    event.preventDefault();
    (desktopHover.matches ? testingLink : submenuToggle).focus();
    setSubmenuOpen(false);
  });
  desktopHover.addEventListener('change', () => setSubmenuOpen(false));

  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) setSubmenuOpen(false);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      setSubmenuOpen(false);
    });
  });
}

function initLazySections() {
  const lazySections = document.querySelectorAll('main > section, .contact-band, footer');
  if (!lazySections.length) return;

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    lazySections.forEach((section, index) => {
      if (index === 0) {
        section.classList.add('is-visible');
        return;
      }
      section.classList.add('lazy-section');
      sectionObserver.observe(section);
    });
  } else {
    lazySections.forEach((section) => section.classList.add('is-visible'));
  }
}

async function initSharedLayout() {
  const { hostname, href, pathname, search, hash, protocol } = window.location;
  const usesRootRoutes = hostname === 'mix14.web-testlink.com' || hostname === 'umaircodes26.github.io';
  const preferredRoot = usesRootRoutes ? new URL('../', ASSET_ROOT) : SITE_ROOT;

  if (preferredRoot.href !== SITE_ROOT.href) {
    const page = new URL('./', href).pathname.slice(SITE_ROOT.pathname.length);
    window.location.replace(new URL(page + search + hash, preferredRoot));
    return;
  }

  if (protocol !== 'file:' && pathname.endsWith('/index.html')) {
    history.replaceState(history.state, '', './' + search + hash);
  }

  if (getPageName() === 'testing' && hash === '#test-list') {
    const page = protocol === 'file:' ? 'flammability-testing/index.html' : 'flammability-testing/';
    window.location.replace(new URL(page + search + hash, SITE_ROOT));
    return;
  }

  ensureStylesheet('components/header.css?v=15');
  ensureStylesheet('components/footer.css?v=16');

  let headerSlot = document.getElementById('site-header');
  if (!headerSlot && !document.querySelector('header.site-header')) {
    headerSlot = document.createElement('div');
    headerSlot.id = 'site-header';
    document.body.prepend(headerSlot);
  }

  let footerSlot = document.getElementById('site-footer');
  if (!footerSlot && !document.querySelector('footer.footer')) {
    footerSlot = document.createElement('div');
    footerSlot.id = 'site-footer';
    const main = document.querySelector('main');
    if (main) main.insertAdjacentElement('afterend', footerSlot);
    else document.body.appendChild(footerSlot);
  }

  const [headerHtml, footerHtml] = await Promise.all([
    headerSlot ? loadComponent('components/header.html?v=2', HEADER_FALLBACK) : Promise.resolve(null),
    footerSlot ? loadComponent('components/footer.html?v=1', FOOTER_FALLBACK) : Promise.resolve(null),
  ]);

  if (headerSlot && headerHtml) {
    const temp = parseComponent(headerHtml);
    configureHeaderLinks(temp);
    headerSlot.replaceWith(...temp.childNodes);
  }

  if (footerSlot && footerHtml) {
    const temp = parseComponent(footerHtml);
    // Pages with their own call-to-action band skip the shared one.
    if (document.querySelector('main .contact-band')) {
      temp.querySelector('.contact-band')?.remove();
    }
    footerSlot.replaceWith(...temp.childNodes);
  }

  bindNavigation();
  bindSiteLinks();
  initLazySections();
}

document.querySelectorAll('.accordion').forEach((accordion) => {
  const questions = accordion.querySelectorAll('button[aria-expanded]');
  questions.forEach((question) => {
    question.addEventListener('click', () => {
      const shouldOpen = question.getAttribute('aria-expanded') === 'false';
      questions.forEach((button) => {
        const isOpen = button === question && shouldOpen;
        button.setAttribute('aria-expanded', String(isOpen));
        button.closest('article').classList.toggle('open', isOpen);
        const icon = button.querySelector('span i');
        icon?.classList.toggle('fa-plus', !isOpen);
        icon?.classList.toggle('fa-minus', isOpen);
      });
    });
  });
});

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');
  const closeLightbox = () => {
    lightbox.classList.remove('visible');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.gallery-grid button').forEach((button) => {
    button.addEventListener('click', () => {
      lightboxImage.src = button.dataset.image;
      lightbox.classList.add('visible');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSharedLayout);
} else {
  initSharedLayout();
}
