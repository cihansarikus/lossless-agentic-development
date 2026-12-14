/*
 * Reading helpers for the article page. No dependencies; nothing is sent to any server.
 * 1. Part navigation: marks the current stop (is-current), passed stops (is-done) and the current
 *    section (aria-current) in the left rail; only the current stop keeps its sections open.
 * 2. Figures: every diagram becomes a <figure> with a "Figure N · alt text" caption; clicking opens the full-size file.
 * 3. Dark mode: when the page is dark (OS setting or the theme switch), diagrams use their -dark.svg variants.
 * 4. Where you left off: the last heading read is kept only in this browser (localStorage); on return a link appears at the top.
 * 5. Theme switch (System · Light · Dark) in the site header (next to the byline if the page has no header). The choice
 *    is kept only in this browser; System follows the OS.
 *    The inline script in the layout's <head> applies a stored choice before the first paint.
 * 6. Table of contents: open on wider screens, closed on phones so the text starts sooner (one tap opens it).
 * 7. Site header (sticky, in the layout): the current section joins the title once the reader is past the opening;
 *    below 1180px, where the left rail is hidden, a menu button opens the rail as a full-screen panel.
 * 8. Language switch keeps the place: both languages have the same headings in the same order, so the link carries the
 *    number of the section being read (#lad-N) and the other page turns it into its own heading address.
 * 9. The address follows the reader: while scrolling, the current section's heading goes into the URL (replacing the
 *    entry, so Back is not filled with sections). A reload, a copied link or the language switch keeps the place.
 * Without this script the page still works: the rail is a full link list, figures are numbered by a CSS counter
 * and the theme follows the OS (the switch is not shown).
 */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var article = doc.querySelector('.article');
  if (!article) return;
  root.classList.add('js');

  var isTurkish = (root.getAttribute('lang') || '').indexOf('tr') === 0;
  var text = isTurkish
    ? { resumeLabel: 'Kaldığın yer:', dismiss: 'Kapat', openFull: 'Tam boy açmak için tıklayın', figure: 'Şekil ',
        theme: 'Tema', system: 'Sistem teması', light: 'Açık tema', dark: 'Koyu tema',
        menu: 'Kısımlar ve bölümler' }
    : { resumeLabel: 'Where you left off:', dismiss: 'Dismiss', openFull: 'Click to open full size', figure: 'Figure ',
        theme: 'Theme', system: 'System theme', light: 'Light theme', dark: 'Dark theme',
        menu: 'Parts and sections' };
  var STORAGE_KEY = 'article:last-heading:' + (isTurkish ? 'tr' : 'en');
  var THEME_KEY = 'article:theme'; // also read by the inline script in the layout's <head>
  var ACTIVE_OFFSET = 120; // px from the top of the viewport at which a heading counts as "current"

  // 6. Table of contents
  var contents = article.querySelector('details.contents');
  if (contents && window.matchMedia && window.matchMedia('(max-width: 759px)').matches) contents.open = false;

  // 2. Figures
  var figures = [];
  [].forEach.call(article.querySelectorAll('img[src*=".svg"]'), function (img, index) {
    var container = img.parentNode;
    if (container.tagName === 'A') container = container.parentNode;
    var figure = doc.createElement('figure');
    figure.className = 'figure';
    var link = doc.createElement('a');
    link.href = img.getAttribute('src');
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = text.openFull;
    var caption = doc.createElement('figcaption');
    var number = doc.createElement('span');
    number.className = 'figure__number';
    number.textContent = text.figure + (index + 1);
    caption.appendChild(number);
    caption.appendChild(doc.createTextNode(img.getAttribute('alt') || ''));
    container.parentNode.insertBefore(figure, container);
    link.appendChild(img);
    figure.appendChild(link);
    figure.appendChild(caption);
    if (container.tagName === 'P' && !container.textContent.trim() && !container.querySelector('img')) container.remove();
    img.dataset.lightSrc = img.getAttribute('src');
    figures.push({ img: img, link: link });
  });

  // 3. Dark-mode diagrams
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() {
    var chosen = root.getAttribute('data-theme');
    return chosen ? chosen === 'dark' : !!(darkQuery && darkQuery.matches);
  }
  function applyColorScheme() {
    var dark = isDark();
    figures.forEach(function (item) {
      var lightSrc = item.img.dataset.lightSrc;
      var src = dark ? lightSrc.replace(/\.svg$/, '-dark.svg') : lightSrc;
      if (item.img.getAttribute('src') !== src) item.img.setAttribute('src', src);
      item.link.href = src;
    });
  }
  applyColorScheme();
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener('change', applyColorScheme);

  // 5. Theme switch, placed at the end of the byline (the paragraph right after the H1)
  var ICONS = {
    system: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="8.5" rx="1.5"/><path d="M5.5 13.75h5M8 11.25v2.5"/></svg>',
    light: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06"/></svg>',
    dark: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1z"/></svg>'
  };
  var themeButtons = [];
  function setTheme(theme) {
    if (theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', theme);
    // every choice is stored, "system" too: with nothing stored the page opens light (data-theme on <html>)
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage unavailable: the choice lasts for this page view only */ }
    themeButtons.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.theme === theme)); });
    applyColorScheme();
  }
  var byline = article.querySelector('h1 + p');
  if (byline) {
    var bylineText = doc.createElement('span');
    while (byline.firstChild) bylineText.appendChild(byline.firstChild);
    byline.appendChild(bylineText);
    byline.classList.add('byline');
    var group = doc.createElement('span');
    group.className = 'theme-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', text.theme);
    var current = root.getAttribute('data-theme') || 'system';
    ['system', 'light', 'dark'].forEach(function (theme) {
      var button = doc.createElement('button');
      button.type = 'button';
      button.dataset.theme = theme;
      button.title = text[theme];
      button.setAttribute('aria-label', text[theme]);
      button.setAttribute('aria-pressed', String(theme === current));
      button.innerHTML = ICONS[theme];
      button.addEventListener('click', function () { setTheme(theme); });
      themeButtons.push(button);
      group.appendChild(button);
    });
    (doc.querySelector('.site-header__theme') || byline).appendChild(group);
  }

  // 1. Part navigation
  var nav = doc.querySelector('.part-nav');
  var headings = [].filter.call(article.querySelectorAll('h2[id], h3[id]'), function (el) { return !el.closest('.about-box'); });
  var navLinks = {};
  var stops = [];
  var stopOfHeading = [];
  if (nav) {
    [].forEach.call(nav.querySelectorAll('a[href^="#"]'), function (link) {
      navLinks[decodeURIComponent(link.getAttribute('href').slice(1))] = link;
    });
    stops = [].slice.call(nav.querySelectorAll('.part-nav__item'));
    var lastStop = stops[0] || null;
    headings.forEach(function (heading) {
      if (heading.tagName === 'H2' && navLinks[heading.id]) lastStop = navLinks[heading.id].closest('.part-nav__item') || lastStop;
      stopOfHeading.push(lastStop);
    });
  }

  var currentIndex = -2;
  function setCurrent(index) {
    if (index === currentIndex || !nav) return;
    currentIndex = index;
    var stop = index >= 0 ? stopOfHeading[index] : stops[0];
    var stopIndex = stops.indexOf(stop);
    stops.forEach(function (item, i) {
      item.classList.toggle('is-done', i < stopIndex);
      item.classList.toggle('is-current', i === stopIndex);
    });
    [].forEach.call(nav.querySelectorAll('[aria-current]'), function (el) { el.removeAttribute('aria-current'); });
    var link = index >= 0 ? navLinks[headings[index].id] : null;
    if (link) link.setAttribute('aria-current', 'location');
    var target = link || (stop && stop.querySelector('.part-nav__link'));
    if (target) {
      var targetRect = target.getBoundingClientRect();
      var navRect = nav.getBoundingClientRect();
      if (targetRect.top < navRect.top + 8 || targetRect.bottom > navRect.bottom - 8) {
        nav.scrollTop += targetRect.top - navRect.top - nav.clientHeight / 3;
      }
    }
  }
  function findCurrentIndex() {
    var found = -1;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top <= ACTIVE_OFFSET) found = i; else break;
    }
    return found;
  }

  // 4. Where you left off
  function headingText(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function saveProgress(index) {
    if (index < 3 || window.scrollY < 600) return; // do not record the introduction
    try { localStorage.setItem(STORAGE_KEY, headings[index].id); } catch (e) { /* storage unavailable */ }
  }
  function showResumeBanner() {
    if (location.hash) return;
    var id = null;
    try { id = localStorage.getItem(STORAGE_KEY); } catch (e) { return; }
    if (!id) return;
    var target = doc.getElementById(id);
    if (!target || headings.indexOf(target) < 3) return;
    var banner = doc.createElement('p');
    banner.className = 'resume-banner';
    var label = doc.createElement('span');
    label.textContent = text.resumeLabel;
    var link = doc.createElement('a');
    link.href = '#' + id;
    link.textContent = headingText(target);
    var dismiss = doc.createElement('button');
    dismiss.type = 'button';
    dismiss.textContent = text.dismiss;
    dismiss.addEventListener('click', function () { banner.remove(); });
    link.addEventListener('click', function () { banner.remove(); });
    banner.appendChild(label);
    banner.appendChild(link);
    banner.appendChild(dismiss);
    var slot = article.querySelector('.resume-slot');
    if (slot) slot.appendChild(banner);
  }

  // 7. Site header
  var header = doc.querySelector('.site-header');
  var headerLabel = header ? header.querySelector('.site-header__section') : null;
  var menuButton = null, menuOpen = false, headerIndex = -2;
  var narrow = window.matchMedia ? window.matchMedia('(max-width: 1179px)') : null;
  var MENU_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path class="site-header__open" d="M2 4h12M2 8h12M2 12h12"/><path class="site-header__close" d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
  function headingLabel(heading) {
    var number = heading.querySelector('.section-heading__number, .part-heading__number');
    var title = heading.querySelector('.section-heading__title, .part-heading__title');
    var fragment = doc.createDocumentFragment();
    if (number && title) {
      var numberSpan = doc.createElement('span');
      numberSpan.className = 'site-header__number';
      numberSpan.textContent = number.textContent.trim();
      fragment.appendChild(numberSpan);
      fragment.appendChild(doc.createTextNode(' ' + title.textContent.trim()));
    } else {
      fragment.appendChild(doc.createTextNode(headingText(heading)));
    }
    return fragment;
  }
  function updateHeader(index) {
    if (!headerLabel || index === headerIndex) return;
    headerIndex = index;
    headerLabel.textContent = '';
    if (index >= 0) headerLabel.appendChild(headingLabel(headings[index]));
    header.classList.toggle('has-section', index >= 0);
  }
  function setMenu(open, returnFocus) {
    if (open === menuOpen) return;
    menuOpen = open;
    nav.classList.toggle('is-open', open);
    root.classList.toggle('reading-menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    if (open) {
      var current = nav.querySelector('[aria-current]') || nav.querySelector('.is-current .part-nav__link') || nav.querySelector('a');
      if (current) {
        nav.scrollTop = Math.max(0, current.offsetTop - nav.clientHeight / 3);
        current.focus({ preventScroll: true });
      }
    } else if (returnFocus) {
      menuButton.focus();
    }
  }
  if (header && nav && narrow) {
    nav.id = nav.id || 'part-nav';
    menuButton = doc.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'site-header__menu';
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-controls', nav.id);
    menuButton.setAttribute('aria-label', text.menu);
    menuButton.innerHTML = MENU_ICON;
    var inner = header.querySelector('.site-header__inner');
    inner.insertBefore(menuButton, inner.firstChild);
    menuButton.addEventListener('click', function () { setMenu(!menuOpen, false); });
    // on narrow screens the section name is part of the menu's tap area
    headerLabel.addEventListener('click', function () { if (narrow.matches) setMenu(!menuOpen, false); });
    // a link in the open panel takes the reader there and closes the panel
    nav.addEventListener('click', function (event) { if (menuOpen && event.target.closest('a')) setMenu(false, false); });
    doc.addEventListener('keydown', function (event) { if (menuOpen && event.key === 'Escape') setMenu(false, true); });
    var onWidthChange = function () { if (!narrow.matches) setMenu(false, false); };
    if (narrow.addEventListener) narrow.addEventListener('change', onWidthChange);
  }

  // 8. Language switch keeps the place
  var placeMatch = /^#lad-(\d+)$/.exec(location.hash);
  if (placeMatch && headings[+placeMatch[1]]) {
    var place = headings[+placeMatch[1]];
    history.replaceState(null, '', '#' + place.id);
    place.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  var langLink = doc.querySelector('.site-header__lang');
  if (langLink) {
    var otherPath = new URL(langLink.href, location.href).pathname;
    // every link to the other language (header and byline) gets the section being read at the moment it is clicked
    doc.addEventListener('click', function (event) {
      var link = event.target.closest('a[href]');
      if (!link) return;
      var url = new URL(link.href, location.href);
      if (url.pathname !== otherPath || (url.hash && !/^#lad-\d+$/.test(url.hash))) return;
      var index = findCurrentIndex();
      url.hash = index >= 0 ? 'lad-' + index : '';
      link.href = url.href;
    });
  }

  // 9. The address follows the reader. Only after a real scroll: on load the browser may still be on its way to the
  //    address it was given, and that address must not be overwritten.
  var readerScrolled = false, trackedIndex = -2;
  function trackPlace(index) {
    if (!readerScrolled || index === trackedIndex || !window.history || !history.replaceState) return;
    trackedIndex = index;
    var hash = index >= 0 ? '#' + headings[index].id : '';
    if (decodeURIComponent(location.hash) === decodeURIComponent(hash)) return;
    history.replaceState(history.state, '', hash || location.pathname + location.search);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var index = findCurrentIndex();
      setCurrent(index);
      if (index >= 0) saveProgress(index);
      updateHeader(index);
      trackPlace(index);
    });
  }
  window.addEventListener('scroll', function () { readerScrolled = true; }, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', onScroll);
  showResumeBanner();
  onScroll();
})();
