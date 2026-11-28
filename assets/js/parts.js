// Injects header, nav and footer so they live in one place.
(function () {
  const lang = (document.documentElement.lang || 'ne').startsWith('en') ? 'en' : 'ne';
  const t = window.PK_I18N[lang];
  const path = location.pathname;
  const other = lang === 'ne' ? 'en' : 'ne';

  // Counterpart URL for the switcher: same path, swapped language segment.
  const swap = (() => {
    if (/^\/(ne|en)\//.test(path)) return path.replace(/^\/(ne|en)\//, `/${other}/`);
    const q = location.search;
    return `/${other}/` + q;
  })();

  const head = document.getElementById('site-header');
  if (head) {
    head.innerHTML = `
    <a class="skip" href="#main">मुख्य सामग्रीमा जानुहोस्</a>
    <div class="topbar"><div class="wrap">
      <div><span class="live"><span class="dot"></span>${t.live}</span>
        <span class="sep">|</span> ${t.place} <span class="sep">|</span> ${t.date}</div>
      <div class="right">
        <div class="langsw" role="group" aria-label="भाषा / Language">
          <a href="${lang === 'ne' ? path : swap}" class="${lang === 'ne' ? 'on' : ''}" hreflang="ne" lang="ne">नेपाली</a>
          <a href="${lang === 'en' ? path : swap}" class="${lang === 'en' ? 'on' : ''}" hreflang="en" lang="en">English</a>
        </div>
        <span class="sep">|</span>
        <a href="https://www.facebook.com/" rel="me noopener" target="_blank">Facebook</a>
        <span class="sep">·</span>
        <a href="https://www.tiktok.com/" rel="me noopener" target="_blank">TikTok</a>
      </div>
    </div></div>

    <div class="masthead"><div class="wrap">
      <a class="brand" href="/${lang}/">
        <img src="/assets/img/logo.svg" alt="${t.brand} लोगो" width="76" height="76">
        <span><h1>${t.brand}</h1><span class="tag">${t.tag}</span><br><span class="scope">${t.scope}</span></span>
      </a>
      <form class="search" action="/search.html" method="get" role="search">
        <input type="search" name="q" placeholder="${t.search}" aria-label="${t.search}">
        <button class="btn ghost" type="submit" style="padding:6px 10px">${t.go}</button>
      </form>
      <a class="btn" href="#newsletter">${t.sub}</a>
    </div></div>

    <div class="ticker"><div class="lbl"><span class="dot"></span>${t.breaking}</div>
      <div class="track"><div id="ticker-items"></div></div></div>

    <nav class="mainnav" aria-label="${t.home}"><div class="wrap"><ul>
      <li><a href="/${lang}/" ${path === `/${lang}/` ? 'aria-current="page"' : ''}>${t.home}</a></li>
      ${t.nav.map(([label, href]) =>
        `<li><a href="${href}" ${path === href ? 'aria-current="page"' : ''}>${label}</a></li>`).join('')}
    </ul></div></nav>`;

    // remember the choice when the switcher is used
    head.querySelectorAll('.langsw a').forEach(a => a.addEventListener('click', () => {
      try { localStorage.setItem('pk_lang', a.getAttribute('hreflang')); } catch (e) {}
    }));
  }

  const foot = document.getElementById('site-footer');
  if (foot) {
    foot.innerHTML = `
    <footer class="site-foot"><div class="wrap">
      <div class="cols">
        <div>
          <h4>${t.brand}</h4>
          <p>${t.footAbout}</p>
          <div class="soc">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook">f</a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok">T</a>
            <a href="#" aria-label="YouTube">Y</a>
          </div>
        </div>
        <div><h4>${t.footEd}</h4><ul>${t.edLinks.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
        <div><h4>${t.footCon}</h4><ul>${t.conLinks.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
        <div><h4>साइट / Site</h4><ul>
          <li><a href="/${lang}/">${t.home}</a></li>
          <li><a href="/search.html">${t.search}</a></li>
          <li><a href="/sitemap.xml">Sitemap</a></li>
          <li><a href="/llms.txt">llms.txt</a></li>
        </ul></div>
      </div>
      <div class="fine"><span>${t.copy}</span><span>${t.credit}</span></div>
    </div></footer>`;
  }
})();