// Portable navigation: the landing page, the reader and the packs folder all
// sit next to this file, so the links only need this folder.
(function () {
  const canon = (p) => decodeURI(p).replace(/index\.html$/, '').replace(/\/+$/, '');
  const here = canon(location.pathname);
  const base = new URL('.', location.href);

  const items = [
    { label: 'Kezdőlap', url: new URL('./', base) },
    { label: 'Olvasó', url: new URL('reader.html', base) },
    { label: 'Csomagok', url: new URL('packs/', base) },
  ];

  const nav = document.createElement('nav');
  nav.id = 'fft-nav';
  nav.setAttribute('aria-label', 'Fő navigáció');

  const brand = document.createElement('span');
  brand.className = 'brand';
  brand.textContent = 'Freefall Tournament';
  nav.appendChild(brand);

  for (const item of items) {
    const a = document.createElement('a');
    a.href = item.url.href;
    a.textContent = item.label;
    if (here === canon(item.url.pathname)) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  }

  const spacer = document.createElement('span');
  spacer.className = 'spacer';
  nav.appendChild(spacer);

  const note = document.createElement('span');
  note.className = 'note';
  note.textContent = 'Hordozható csomagnézegető';
  nav.appendChild(note);

  document.body.insertBefore(nav, document.body.firstChild);
})();
