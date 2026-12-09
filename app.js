const main = document.querySelector('#content');
const nav = document.querySelector('#nav-links');
const langButton = document.querySelector('#language');
const menuButton = document.querySelector('#menu-toggle');
const whatsappUrl = 'https://wa.me/966571025860?text=' + encodeURIComponent('هلا فارس، شفت موقعك وأبغى أتكلم معك');
let content;
let language = localStorage.getItem('fares-language') || (navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en');

const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const link = (label, href, cls = '') => `<a class="${cls}" href="${href}">${label}</a>`;

function render() {
  const t = content[language];
  const isArabic = language === 'ar';
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.title = isArabic ? 'فارس دويدري — مطوّر ذكاء اصطناعي' : 'Fares Dweidri — AI Developer';
  document.querySelector('meta[name="description"]').content = isArabic ? 'فارس دويدري — مطوّر ذكاء اصطناعي يبني أدوات وأتمتة مصممة لك.' : 'Fares Dweidri — AI developer building tools and automation made for you.';
  langButton.textContent = isArabic ? 'EN' : 'عربي';
  document.querySelector('.brand').setAttribute('aria-label', isArabic ? 'فارس' : 'Fares');
  document.querySelector('.top-actions [data-whatsapp]').textContent = isArabic ? 'واتساب' : 'WhatsApp';
  document.querySelector('#footer').textContent = t.footer;
  nav.innerHTML = t.nav.map((label, i) => `<li><a href="#${['about', 'services', 'work', 'contact'][i]}">${esc(label)}</a></li>`).join('');
  const [first, second] = t.heroTitle;
  main.innerHTML = `
    <section class="hero wrap" id="home">
      <div class="hero-copy reveal"><p class="availability"><i></i>${isArabic ? 'متاح لمشاريع جديدة' : 'Available for new projects'}</p><h1>${esc(first)} <span>${esc(second)}</span></h1><p class="lead">${esc(t.heroLead)}</p><div class="hero-actions">${link(`${esc(t.whatsapp)} <span aria-hidden="true">↗</span>`, whatsappUrl, 'button')} ${link(esc(t.workLink), '#work', 'text-link')}</div><p class="hero-meta">${esc(t.heroMeta)}</p></div>
      <figure class="portrait reveal"><img src="portrait-cutout.webp" alt="${isArabic ? 'صورة فارس دويدري الشخصية' : 'Portrait of Fares Dweidri'}" width="750" height="1000" fetchpriority="high" decoding="async"><div class="portrait-grid" aria-hidden="true"></div><figcaption class="role-tag"><i></i>AI Developer</figcaption><span class="portrait-caption" aria-hidden="true">FARES DWEIDRI / 2026</span></figure>
    </section>
    <div class="marquee" aria-label="${esc(t.skills.join(', '))}"><div class="marquee-track">${[...t.skills, ...t.skills].map((s) => `<span>${esc(s)}<b>·</b></span>`).join('')}</div></div>
    <section class="section wrap about" id="about"><h2 class="reveal">${esc(t.aboutTitle)}</h2><div class="about-copy reveal"><p>${highlight(esc(t.aboutBody), isArabic ? ['منحة جزئية', 'من الصفر'] : ['partial scholarship', 'from zero'])}</p><p class="about-end">${esc(t.aboutEnd)}</p></div></section>
    <section class="section wrap" id="services"><div class="section-heading reveal"><p class="eyebrow">${isArabic ? 'وش أقدر أبني لك' : 'WHAT I CAN BUILD'}</p><h2>${esc(t.servicesTitle)}</h2></div><div class="service-grid">${t.services.map((service, i) => `<article class="service-card reveal"><span class="service-number">0${i + 1}</span><span class="service-icon" aria-hidden="true">${['⌘', '✳', '⌁'][i]}</span><h3>${esc(service[0])}</h3><p>${esc(service[1])}</p></article>`).join('')}</div><p class="manifesto reveal"><span>$</span> ${esc(t.manifesto)}<i>_</i></p></section>
    <section class="section wrap" id="work"><div class="section-heading reveal"><p class="eyebrow">${isArabic ? 'من مشاريعي' : 'SELECTED PROJECTS'}</p><h2>${esc(t.workTitle)}</h2></div><div class="project-grid">${t.projects.map((p) => `<article class="project-card reveal"><div class="terminal" dir="ltr"><div class="terminal-bar"><span></span><span></span><span></span><small>${esc(p[0])}</small></div><pre><code><b>${esc(p[3])}</b>\n<span>${esc(p[4])}</span>\n<span>${esc(p[5])}</span></code></pre></div><div class="project-copy"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p><span class="tags">${esc(p[2])}</span></div></article>`).join('')}</div></section>
    <section class="why"><div class="why-inner wrap reveal"><p class="eyebrow">${isArabic ? 'طريقة شغلي' : 'HOW I WORK'}</p><h2>${esc(t.whyTitle)}</h2><p>${esc(t.whyBody)}</p><p>${esc(t.whyEnd)}</p></div></section>
    <section class="section wrap numbers" aria-label="${isArabic ? 'إنجازاتي بالأرقام' : 'By the numbers'}"><div class="number-grid">${t.numbers.map((n) => `<div class="number-item reveal"><strong>${esc(n[0])}</strong><span>${esc(n[1])}</span></div>`).join('')}</div></section>
    <section class="beyond wrap reveal"><div class="hobby-icons" aria-hidden="true"><span>⌕</span><span>✦</span><span>◉</span></div><p>${esc(t.beyond)}</p></section>
    <section class="contact wrap" id="contact"><p class="eyebrow reveal">${isArabic ? 'خلنا نبني شيء' : 'LET’S MAKE SOMETHING'}</p><h2 class="reveal">${esc(t.contactTitle)}</h2><p class="contact-lead reveal">${esc(t.contactBody)}</p>${link(`${esc(t.whatsLabel)} <span aria-hidden="true">↗</span>`, whatsappUrl, 'button contact-button reveal')}<p class="phone reveal" dir="ltr">+966 57 102 5860</p></section>`;
  observeReveals();
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}

function highlight(text, phrases) {
  for (const phrase of phrases) text = text.replace(phrase, `<mark>${phrase}</mark>`);
  return text;
}

function observeReveals() {
  const items = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        current.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

langButton.addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  localStorage.setItem('fares-language', language);
  document.body.classList.add('is-switching');
  window.setTimeout(() => {
    render();
    document.body.classList.remove('is-switching');
  }, 160);
});
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('is-open', !expanded);
});
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});
window.addEventListener('scroll', () => {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector('#progress').style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
}, { passive: true });

fetch('./content.json').then((response) => {
  if (!response.ok) throw new Error('Could not load content.json');
  return response.json();
}).then((data) => {
  content = data;
  render();
}).catch((error) => {
  main.innerHTML = '<p class="load-error">Unable to load site content. Please run this page through a local web server.</p>';
  console.error(error);
});
