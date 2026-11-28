(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // ticker content lives in one place per language
  const ticks = {
    ne: ['पनौती नगरपालिकाले सार्वजनिक सुनुवाइको मिति तोक्यो','काभ्रेमा आज रातिदेखि चिसो बढ्ने, तीन जिल्लामा सतर्कता','हिमाली क्षेत्रमा हिमपात, पदमार्ग अवरुद्ध','पनौती–धुलिखेल सडक: ठेक्का प्रक्रिया अन्तिम चरणमा'],
    en: ['Panauti municipality sets a date for its public hearing','Cold to intensify across Kavre from tonight, alert in three districts','Snowfall blocks trekking routes in the high mountains','Panauti–Dhulikhel road tender enters final stage']
  };
  const lang = (document.documentElement.lang || 'ne').startsWith('en') ? 'en' : 'ne';
  const tick = $('#ticker-items');
  if (tick) tick.innerHTML = ticks[lang].map(x => `<span>${x}</span><span style="color:#C1121F">•</span>`).join('');

  // reading progress on articles
  const prog = $('.progress');
  if (prog) {
    addEventListener('scroll', () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      prog.style.width = (p * 100) + '%';
    }, { passive: true });
  }

  // share buttons
  $$('[data-share]').forEach(b => b.addEventListener('click', async () => {
    const type = b.dataset.share;
    const url = encodeURIComponent(location.href);
    const title = encodeURIComponent(document.title);
    if (type === 'copy') {
      try { await navigator.clipboard.writeText(location.href); b.textContent = lang === 'ne' ? 'लिङ्क कपी भयो' : 'Link copied'; }
      catch (e) { prompt('URL', location.href); }
      return;
    }
    const map = {
      fb: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      wa: `https://wa.me/?text=${title}%20${url}`,
      tw: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      mail: `mailto:?subject=${title}&body=${url}`
    };
    if (map[type]) window.open(map[type], '_blank', 'noopener,width=680,height=560');
  }));

  // newsletter (swap for your provider endpoint)
  $$('form[data-newsletter]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const btn = f.querySelector('button');
    const old = btn.textContent;
    btn.textContent = lang === 'ne' ? 'भयो ✓' : 'Done ✓';
    f.reset();
    setTimeout(() => (btn.textContent = old), 2500);
  }));

  // image fallback so a dead CDN never leaves a blank box
  $$('img[data-fallback]').forEach(img => img.addEventListener('error', () => {
    img.style.background = '#d9dee7';
    img.removeAttribute('src');
  }, { once: true }));

  // search page reads ?q=
  const qEl = $('#q'), qOut = $('#q-out');
  if (qEl && qOut) {
    const q = new URLSearchParams(location.search).get('q') || '';
    qEl.value = q;
    qOut.textContent = q;
  }
})();