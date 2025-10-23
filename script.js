(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Cookie banner + modal
  const COOKIE_KEY = 'px.cookies';
  const $banner = document.querySelector('.cookie-banner');
  const $btnAccept = document.getElementById('cookie-accept');
  const $btnSettings = document.getElementById('cookie-settings');
  const $btnManageTop = document.getElementById('btn-manage-cookies');
  const $modal = document.getElementById('cookie-modal');
  const $modalClose = document.getElementById('cookie-close');
  const $modalConfirm = document.getElementById('cookie-confirm');
  const $ckAnalytics = document.getElementById('ck-analytics');
  const $ckAds = document.getElementById('ck-ads');

  const getPrefs = () => {
    try { return JSON.parse(localStorage.getItem(COOKIE_KEY) || 'null'); } catch { return null; }
  };
  const setPrefs = (prefs) => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
  };
  const showBannerIfNeeded = () => {
    const prefs = getPrefs();
    if (!prefs && $banner) { $banner.style.display = 'block'; }
  };
  const openModal = () => { if ($modal) $modal.hidden = false; };
  const closeModal = () => { if ($modal) $modal.hidden = true; };

  // Bind cookie events
  if ($btnAccept) {
    $btnAccept.addEventListener('click', () => {
      setPrefs({ essential: true, analytics: true, ads: true });
      if ($banner) $banner.style.display = 'none';
    });
  }
  if ($btnSettings) $btnSettings.addEventListener('click', openModal);
  if ($btnManageTop) $btnManageTop.addEventListener('click', openModal);
  if ($modalClose) $modalClose.addEventListener('click', closeModal);
  if ($modalConfirm) {
    $modalConfirm.addEventListener('click', () => {
      setPrefs({ essential: true, analytics: !!$ckAnalytics?.checked, ads: !!$ckAds?.checked });
      closeModal();
      if ($banner) $banner.style.display = 'none';
    });
  }
  // Load saved prefs into modal
  const saved = getPrefs();
  if (saved) {
    if ($ckAnalytics) $ckAnalytics.checked = !!saved.analytics;
    if ($ckAds) $ckAds.checked = !!saved.ads;
  }
  showBannerIfNeeded();

  // Language toggle (FR/EN)
  const translations = {
    fr: {
      skip: 'Aller au contenu',
      manageCookies: 'Gérer les cookies',
      menu: 'Menu', nutrition: 'Nutrition', community: 'Communauté', locator: 'Localisateur', careers: 'Carrières',
      orderNow: 'Commander',
      try: 'ESSAIE NOTRE', calc: 'CALCULATRICE', nutri: 'NUTRITIONNELLE',
      heroSubtitle: 'Commandes rapides et délicieuses. Repas équilibrés, haute protéine.',
      exploreMenu: 'Explore notre menu',
      learnMore: 'En savoir plus', getOffers: 'Obtiens des offres exclusives', applyNow: 'Postuler', discoverNetwork: 'Découvre notre réseau', seizeOpportunity: "Saisis l'opportunité",
      findRestaurant: 'TROUVE UN RESTO PRÈS DE CHEZ TOI',
      about: 'À propos de nous', loyalty: 'Programme loyauté', giftcard: 'Carte-cadeau', franchise: 'Devenir franchisé',
      jobsResto: 'Emploi en restaurant', newsletter: 'Infolettre', jobsHq: 'Emploi au siège social',
      support: 'Support', faq: 'Foire aux questions', customerService: 'Service client', privacy: 'Politique de confidentialité', cookiePolicy: 'Politique d’utilisation des cookies', terms: "Conditions d’utilisation",
      cookieMsg: 'Nous utilisons des cookies pour offrir la meilleure expérience sur notre site.',
      cookieSettings: 'Paramètres des cookies', acceptAll: 'Tout accepter', confirm: 'Confirmer',
      essential: 'Cookies essentiels', essentialDesc: 'Toujours activés. Indispensables au bon fonctionnement du site.', alwaysOn: 'Toujours activés',
      analytics: 'Cookies d’analyse', analyticsDesc: 'Nous aident à comprendre l’utilisation du site.',
      ads: 'Cookies publicitaires', adsDesc: 'Permettent des publicités plus pertinentes.'
    },
    en: {
      skip: 'Skip to content',
      manageCookies: 'Manage cookies',
      menu: 'Menu', nutrition: 'Nutrition', community: 'Community', locator: 'Locator', careers: 'Careers',
      orderNow: 'Order Now',
      try: 'TRY OUR', calc: 'NUTRITION', nutri: 'CALCULATOR',
      heroSubtitle: 'Fast, delicious orders. Balanced, high-protein meals.',
      exploreMenu: 'Explore our menu',
      learnMore: 'Learn more', getOffers: 'Get exclusive offers', applyNow: 'Apply now', discoverNetwork: 'Discover our network', seizeOpportunity: 'Seize the opportunity',
      findRestaurant: 'FIND A RESTAURANT NEAR YOU',
      about: 'About us', loyalty: 'Loyalty program', giftcard: 'Gift card', franchise: 'Become a franchisee',
      jobsResto: 'Restaurant jobs', newsletter: 'Newsletter', jobsHq: 'Head office jobs',
      support: 'Support', faq: 'FAQ', customerService: 'Customer service', privacy: 'Privacy Policy', cookiePolicy: 'Cookie Policy', terms: 'Terms of Use',
      cookieMsg: 'We use cookies to offer the best experience on our site.',
      cookieSettings: 'Cookie settings', acceptAll: 'Accept all', confirm: 'Confirm',
      essential: 'Essential cookies', essentialDesc: 'Always on. Required for the site to work.', alwaysOn: 'Always on',
      analytics: 'Analytics cookies', analyticsDesc: 'Help us understand site usage.',
      ads: 'Advertising cookies', adsDesc: 'Enable more relevant ads.'
    }
  };

  const setLang = (lang) => {
    const dict = translations[lang] || translations.fr;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang').forEach((btn) => btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang));
    document.documentElement.lang = lang;
    localStorage.setItem('px.lang', lang);
  };

  document.querySelectorAll('.lang').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang') || 'fr'));
  });

  // init language
  setLang(localStorage.getItem('px.lang') || 'fr');

  // Reveal animations (optional)
  if (prefersReduced) return;
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = el.style.transitionDelay || `${idx * 50}ms`;
    observer.observe(el);
  });
})();


