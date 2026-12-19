(function () {
  'use strict';

  var DATA = null;
  var STATE = {
    lang: 'tr',
    theme: 'light',
    catIndex: 0,
    catTimer: null,
    marathon: false,
    activeDubId: null,
    activeSubKey: 'off',
    lightboxItems: [],
    lightboxIdx: 0,
    filmFilter: 'all',
    filmQuery: '',
    workFilter: 'all',
    dubQuery: '',
    crewQuery: ''
  };

  // ---------- i18n Dictionary ----------
  var I18N = {
    tr: {
      classicBtn: '2006',
      classicTitle: 'Orijinal 2006 Babun.org tasarımına geç',
      langSwitch: 'ENGLISH',
      themeDark: 'KARANLIK',
      themeLight: 'AYDINLIK',
      faqShort: 'S.S.S.',
      menu: '☰ MENÜ',
      nav: [
        { key: 'home', label: 'ANASAYFA', href: '#/' },
        { key: 'about', label: 'BABUN FİLM', href: '#/about' },
        { key: 'films', label: 'KISA FİLMLER', href: '#/films' },
        { key: 'dubs', label: 'SESLENDİRMELER', href: '#/dubs' },
        { key: 'works', label: 'İŞLER', href: '#/works' },
        { key: 'crew', label: 'EKİP', href: '#/crew' }
      ],
      editorial: 'EDİTORYAL',
      news: 'HABERLER',
      shortFilm: 'KISA FİLM',
      works: 'İŞLER',
      latestDub: 'SON SESLENDİRME',
      follow: 'TAKİP EDİN',
      faq: 'S.S.S.',
      watch: '▶ İzle',
      watchBig: '▶ Sinema Modu',
      projectPage: 'Proje Sayfası →',
      allDubs: 'Tüm Seslendirmeler →',
      allFilms: 'Tüm Kısa Filmler →',
      allWorks: 'Tüm İşler →',
      downloadWebm: 'WebM İndir',
      statFilms: 'Kısa Film',
      statDubs: 'HD Seslendirme',
      statWorks: 'İş / Klip',
      statCrew: 'Ekip Üyesi',
      followText: "Babun'da neler olup bitiyor öğrenmek istiyor musunuz?",
      followLink: 'Twitter (@babunfilm)',
      faqTeaser: 'Çeşitli soruların cevaplarını burada bulabilirsiniz.',
      faqBtn: 'S.S.S. Sayfası →',
      footerCopy: "Bu sitede yer alan tüm içerik <strong>Babun Film</strong>'e aittir, kaynak göstermeksizin kullanılamaz.",
      footerColophon: '2006–2010 Arşiv Tributesi · ',
      footerClassicLink: 'Orijinal 2006 Sürümü',
      // Section headings
      filmsTitle: 'Kısa Filmler',
      filmsSub: 'Babun Film kolektifinin 2002–2010 yılları arasında ürettiği kısa filmler, kamera arkası belgeselleri ve arşiv kayıtları.',
      worksTitle: 'İşler & Müzik Klipleri',
      worksSub: 'Müzik klipleri, post-prodüksiyon çalışmaları, tanıtım filmleri ve compositing showreel arşivi.',
      dubsTitle: 'Seslendirmeler',
      dubsSub: 'Babun Film\'in kült komedi seslendirmeleri — 1080p Blu-ray görüntüleriyle yeniden kurgulanıp 3 dilli altyazıyla restore edildi.',
      crewTitle: 'Ekip',
      crewSub: 'Proje bazlı çalışan Babun Film kolektifinin tüm üyeleri ve katkıda bulundukları yapımlar.',
      aboutTitle: 'Babun Film Hakkında',
      faqTitle: 'Sıkça Sorulan Sorular',
      contactTitle: 'İletişim',
      // Filters & controls
      filterAll: 'Tümü',
      filterPlayable: 'İzlenebilir',
      filterWip: 'Yapım / Arşivde Video Yok',
      searchPlaceholder: 'Ara…',
      searchDubsPlaceholder: 'Seslendirme, film veya oyuncu ara…',
      searchCrewPlaceholder: 'Ekip üyesi ara…',
      marathonStart: '▶ Babun Maratonu (16/16)',
      remasterBadge: '1080p Remaster',
      subsBadge: '3 Altyazı',
      playableBadge: 'Video Var',
      wipBadge: 'Yapım Aşaması',
      noVideoBadge: 'Arşivde Video Yok',
      // Detail labels
      details: 'DETAYLAR',
      genre: 'Tür',
      length: 'Uzunluk',
      director: 'Yönetmen',
      aboutFilm: 'HAKKINDA',
      credits: 'FİLMİN KÜNYESİ',
      photos: 'SET FOTOĞRAFLARI',
      drawings: 'KONSEPT ÇİZİMLER',
      music: 'MÜZİK',
      extras: 'VİDEOLAR & EKSTRALAR',
      castLabel: 'Seslendirenler',
      editorLabel: 'Montaj',
      sourceFilmLabel: 'Film',
      subtitlesLabel: 'Altyazı:',
      subOff: 'Kapalı',
      prevDub: '‹ Önceki',
      nextDub: 'Sonraki ›',
      marathonOn: 'Maraton: Açık',
      marathonOff: 'Maraton: Kapalı',
      backToList: '← Listeye Dön',
      pdfBreakdown: 'Compositing Breakdown PDF',
      extSite: 'Arşiv Web Sitesi',
      extVideoBtn: '▶ Vimeo\'da İzle',
      extVideoBadge: 'Harici Video (Vimeo)',
      noResults: 'Eşleşen kayıt bulunamadı.',
      // Crew profile
      shortFilmCredits: 'Kısa Filmler',
      workCredits: 'İşler & Klipler',
      dubCredits: 'Seslendirmeler',
      emailLabel: 'E-posta',
      // Archive notices
      aboutRestoreNote: 'Bu v2 arayüzü, Babun Film\'in 2006–2010 Wayback Machine arşivini ve Blu-ray kaynaklardan restore edilen 16 seslendirmeyi modern ekranlarda keyifle izlemek için hazırlandı. Orijinal 2006 tasarımı her zaman üst menüdeki "2006" düğmesinden ulaşılabilir durumda.',
      faqModernNote: 'Not (Modern Sürüm): Aşağıdaki sorular orijinal 2006 sitesinden aynen korunmuştur. Günümüzde tüm videolar doğrudan tarayıcıda HTML5 WebM olarak, hiçbir ek codec (DivX/QuickTime) kurmadan izlenebilir.',
      contactArchiveNotice: 'Bu site 2006–2010 Babun Film dönemine ait statik bir arşiv tributesidir. Orijinal yorum ve ekip katılım formları sunucu tarafı olmadan yalnızca tarihsel kayıt olarak klasik sürümde saklanmaktadır.',
      contactClassicComment: 'Arşivlenmiş Yorum Formu (2006)',
      contactClassicJoin: 'Arşivlenmiş Katılım Formu (2006)',
      // Homepage spotlight texts
      patinaHomeDesc: 'Hakimiyet\'ten bu yana prodüksiyonunu ekip olarak tamamladığımız ilk iş olan Patina, Kısa Filmler bölümümüzde yayına girdi. Film aynı zamanda HD olarak yayınladığımız ilk video olma özelliğini taşıyor.',
      cicekHomeDesc: 'Kurnaz grubunun çıkış şarkısına çekilen ve post prodüksiyonunu yaptığımız "Çiçek", İşler bölümüne eklendi.',
      filmDubHomeDesc: 'Yaklaşık 2 seneden sonraki ilk seslendirmemiz, Twilight: New Moon üzerine yaptığımız "Film" — şimdi 1080p remaster ve 3 dilli altyazıyla.'
    },
    en: {
      classicBtn: '2006',
      classicTitle: 'Switch to the original 2006 Babun.org archive',
      langSwitch: 'TÜRKÇE',
      themeDark: 'DARK',
      themeLight: 'LIGHT',
      faqShort: 'F.A.Q.',
      menu: '☰ MENU',
      nav: [
        { key: 'home', label: 'HOME', href: '#/' },
        { key: 'about', label: 'BABUN FILM', href: '#/about' },
        { key: 'films', label: 'SHORT FILMS', href: '#/films' },
        { key: 'dubs', label: 'DUBS', href: '#/dubs' },
        { key: 'works', label: 'WORKS', href: '#/works' },
        { key: 'crew', label: 'CREW', href: '#/crew' }
      ],
      editorial: 'EDITORIAL',
      news: 'NEWS',
      shortFilm: 'SHORT FILM',
      works: 'WORKS',
      latestDub: 'LATEST DUB',
      follow: 'FOLLOW US',
      faq: 'F.A.Q.',
      watch: '▶ Watch',
      watchBig: '▶ Theater Mode',
      projectPage: 'Project Page →',
      allDubs: 'All Dubs →',
      allFilms: 'All Short Films →',
      allWorks: 'All Works →',
      downloadWebm: 'Download WebM',
      statFilms: 'Short Films',
      statDubs: 'HD Dubs',
      statWorks: 'Works & Clips',
      statCrew: 'Crew Members',
      followText: 'Want to keep up with what happened at Babun Film?',
      followLink: 'Twitter (@babunfilm)',
      faqTeaser: 'Find answers to frequently asked questions here.',
      faqBtn: 'Open F.A.Q. →',
      footerCopy: 'All of the contents in this web site are copyrighted by <strong>Babun Film</strong>, and cannot be used without permission.',
      footerColophon: '2006–2010 Archival Tribute · ',
      footerClassicLink: 'Original 2006 Edition',
      filmsTitle: 'Short Films',
      filmsSub: 'Independent short films, making-of documentaries, and archival entries created by the Babun Film collective (2002–2010).',
      worksTitle: 'Works & Music Videos',
      worksSub: 'Music videos, VFX/post-production commissions, promos, and compositing showreels.',
      dubsTitle: 'Comedy Dubs (Seslendirmeler)',
      dubsSub: 'Babun Film\'s cult Turkish satirical redubs — rebuilt from 1080p Blu-ray masters with original audio and 3-track subtitles (Turkish, English Adapted, English Original).',
      crewTitle: 'Crew',
      crewSub: 'The project-based Babun Film collective — explore all 29 archived member profiles and cross-linked filmographies.',
      aboutTitle: 'About Babun Film',
      faqTitle: 'Frequently Asked Questions',
      contactTitle: 'Contact',
      filterAll: 'All',
      filterPlayable: 'Watchable',
      filterWip: 'In Production / Unarchived',
      searchPlaceholder: 'Search…',
      searchDubsPlaceholder: 'Search dubs, movies, or voice cast…',
      searchCrewPlaceholder: 'Search crew member…',
      marathonStart: '▶ Babun Marathon (16/16)',
      remasterBadge: '1080p Remaster',
      subsBadge: '3 Subtitles',
      playableBadge: 'Playable',
      wipBadge: 'In Production',
      noVideoBadge: 'No Archived Video',
      details: 'DETAILS',
      genre: 'Genre',
      length: 'Runtime',
      director: 'Director',
      aboutFilm: 'ABOUT',
      credits: 'CAST & CREW',
      photos: 'SET PHOTOGRAPHY',
      drawings: 'CONCEPT ART',
      music: 'MUSIC',
      extras: 'VIDEOS & EXTRAS',
      castLabel: 'Voice Cast',
      editorLabel: 'Editing',
      sourceFilmLabel: 'Source Film',
      subtitlesLabel: 'Subtitles:',
      subOff: 'Off',
      prevDub: '‹ Prev',
      nextDub: 'Next ›',
      marathonOn: 'Marathon: On',
      marathonOff: 'Marathon: Off',
      backToList: '← Back to list',
      pdfBreakdown: 'Compositing Breakdown PDF',
      extSite: 'Archived Website',
      extVideoBtn: '▶ Watch on Vimeo',
      extVideoBadge: 'External Video (Vimeo)',
      noResults: 'No matching entries found.',
      shortFilmCredits: 'Short Films',
      workCredits: 'Works & Music Videos',
      dubCredits: 'Comedy Dubs',
      emailLabel: 'Email',
      aboutRestoreNote: 'This v2 edition pairs the preserved 2006–2010 Babun.org Wayback archive with 1080p Blu-ray remasters of all 16 cult dubs and English subtitles. You can switch back to the untouched 2006 design anytime via "2006" above.',
      faqModernNote: 'Modern Playback Note: The questions below are preserved verbatim from the 2006 archive. Today all archived videos stream natively in HTML5 WebM right in your browser—no DivX or QuickTime plugins needed.',
      contactArchiveNotice: 'This site is a static archival tribute preserving Babun Film\'s 2006–2010 era. The original comment and crew-application forms are kept as historical snapshots in the 2006 Classic edition.',
      contactClassicComment: 'Archived Comment Form (2006)',
      contactClassicJoin: 'Archived Application Form (2006)',
      patinaHomeDesc: 'Patina, the first video produced as a group in Babun Film since Domination (Hakimiyet), is available in our Short Films section—and was our first HD release.',
      cicekHomeDesc: 'Music video "Çiçek" for Kurnaz, featuring post-production by Babun Film, available in Works.',
      filmDubHomeDesc: 'Our first comedy dub after a two-year break, built over Twilight: New Moon — now restored in 1080p with Turkish and English subtitles.'
    }
  };

  function t(key) {
    return (I18N[STATE.lang] && I18N[STATE.lang][key]) || I18N.tr[key] || key;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normName(name) {
    return String(name || '')
      .toLocaleLowerCase('tr-TR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ı/g, 'i')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  var ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8Z"/></svg>';

  // ---------- Theme & Language ----------
  function syncThemeButton() {
    var icon = document.getElementById('theme-icon');
    var btn = document.getElementById('theme-toggle');
    var nextLabel = STATE.theme === 'dark' ? t('themeLight') : t('themeDark');
    if (icon) icon.innerHTML = STATE.theme === 'dark' ? ICON_SUN : ICON_MOON;
    if (btn) {
      btn.title = nextLabel;
      btn.setAttribute('aria-label', nextLabel);
    }
  }

  function applyTheme(theme) {
    STATE.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', STATE.theme);
    try { localStorage.setItem('babun-v2-theme', STATE.theme); } catch (e) {}
    syncThemeButton();
  }

  function applyLang(lang) {
    STATE.lang = lang === 'en' ? 'en' : 'tr';
    document.documentElement.lang = STATE.lang;
    try { localStorage.setItem('babun-v2-lang', STATE.lang); } catch (e) {}
    renderChrome();
    renderRoute();
  }

  function initPrefs() {
    var qs = new URLSearchParams(window.location.search);
    var savedTheme = null;
    var savedLang = null;
    try {
      savedTheme = localStorage.getItem('babun-v2-theme');
      savedLang = localStorage.getItem('babun-v2-lang');
    } catch (e) {}
    STATE.theme = savedTheme === 'dark' ? 'dark' : 'light';
    if (qs.get('lang') === 'en' || qs.get('lang') === 'tr') {
      STATE.lang = qs.get('lang');
    } else if (savedLang === 'en' || savedLang === 'tr') {
      STATE.lang = savedLang;
    }
    applyTheme(STATE.theme);
  }

  // ---------- Routing ----------
  function parseRoute() {
    var raw = (window.location.hash || '#/').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    return {
      page: parts[0] || 'home',
      param: parts[1] || null
    };
  }

  function classicUrlForRoute(route) {
    var isEn = STATE.lang === 'en';
    switch (route.page) {
      case 'home': return isEn ? '../default_en.html' : '../index.html';
      case 'about': return isEn ? '../babunfilm_en.html' : '../babunfilm.html';
      case 'films': return '../kisafilmler.html';
      case 'film':
        if (route.param && /^\d+$/.test(route.param)) {
          if (isEn && (route.param === '8' || route.param === '9')) return '../projesayfasi_en-' + route.param + '.html';
          return '../projesayfasi-' + route.param + '.html';
        }
        return '../kisafilmler.html';
      case 'dubs': return '../seslendirmeler.html';
      case 'works': return isEn ? '../isler_en.html' : '../isler.html';
      case 'work':
        if (route.param && /^\d+$/.test(route.param)) {
          if (isEn && route.param === '8') return '../issayfasi_en-8.html';
          return '../issayfasi-' + route.param + '.html';
        }
        return isEn ? '../isler_en.html' : '../isler.html';
      case 'crew':
        if (route.param && /^\d+$/.test(route.param)) return '../ekip-' + route.param + '.html';
        return isEn ? '../ekip_en.html' : '../ekip.html';
      default: return isEn ? '../default_en.html' : '../index.html';
    }
  }

  function activeNavKey(page) {
    if (page === 'film') return 'films';
    if (page === 'work') return 'works';
    return page;
  }

  function renderChrome() {
    var route = parseRoute();
    var active = activeNavKey(route.page);

    var classicLink = document.getElementById('classic-link');
    if (classicLink) {
      classicLink.textContent = t('classicBtn');
      classicLink.title = t('classicTitle');
      classicLink.href = classicUrlForRoute(route);
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = t('langSwitch');

    syncThemeButton();

    var navToggle = document.getElementById('nav-toggle');
    if (navToggle) navToggle.textContent = t('menu');

    var navLinks = document.getElementById('main-nav-links');
    if (navLinks) {
      navLinks.innerHTML = t('nav').map(function (item) {
        return '<a class="nav-link' + (active === item.key ? ' is-active' : '') + '" href="' + item.href + '">' + esc(item.label) + '</a>';
      }).join('');
    }

    var footerCopy = document.getElementById('footer-copy');
    if (footerCopy) {
      footerCopy.innerHTML =
        t('footerCopy') +
        '<div style="margin-top:5px;font-size:11.5px;opacity:0.9">' +
        t('footerColophon') +
        '<a href="' + classicUrlForRoute(route) + '">' + esc(t('footerClassicLink')) + '</a>' +
        '</div>';
    }
  }

  // ---------- Crew Name Linking Helper ----------
  function findCrewByName(rawPerson) {
    if (!DATA || !DATA.crew) return null;
    var clean = rawPerson.split(/\s*-\s*/)[0].trim();
    var target = normName(clean);
    if (!target) return null;
    for (var i = 0; i < DATA.crew.length; i++) {
      var c = DATA.crew[i];
      var n1 = normName(c.name);
      var n2 = normName(c.name.replace(/^[A-ZÇĞİÖŞÜ]\.\s*/, ''));
      if (target === n1 || (n2 && target === n2)) return c;
    }
    return null;
  }

  function renderPersonLine(line) {
    var parts = line.split(/\s*-\s*/);
    var personName = parts[0].trim();
    var rest = parts.slice(1).join(' - ').trim();
    var member = findCrewByName(personName);
    var nameHtml = member
      ? '<a href="#/crew/' + esc(member.id) + '">' + esc(personName) + '</a>'
      : esc(personName);
    return rest ? (nameHtml + ' <span style="opacity:0.78;font-style:italic">— ' + esc(rest) + '</span>') : nameHtml;
  }

  // ---------- Views ----------
  function stopCatTimer() {
    if (STATE.catTimer) {
      clearInterval(STATE.catTimer);
      STATE.catTimer = null;
    }
  }

  function renderHome() {
    var ed = DATA.editorial[STATE.lang] || DATA.editorial.tr;
    var newsList = DATA.news[STATE.lang] || DATA.news.tr;
    var patina = DATA.shortFilms.find(function (f) { return f.id === '12'; });
    var cicek = DATA.works.find(function (w) { return w.id === '8'; });
    var filmDub = DATA.dubs.find(function (d) { return d.id === 'film'; });

    var html = '' +
      '<div class="home-hero-grid">' +
        // Left: Reimagined catselect showcase
        '<section class="catselect-v2" id="v2-catselect" aria-label="Vitrin">' +
          '<div class="catselect-v2-bar">' +
            '<button type="button" class="catselect-v2-btn" id="cat-prev" aria-label="Önceki">‹</button>' +
            '<div class="catselect-v2-heading"><span class="catselect-v2-title" id="cat-title"></span></div>' +
            '<button type="button" class="catselect-v2-btn" id="cat-next" aria-label="Sonraki">›</button>' +
          '</div>' +
          '<div class="catselect-v2-stage">' +
            '<a id="cat-img-link" href="#/film/8">' +
              '<img class="catselect-v2-img" id="cat-img" src="" alt="">' +
            '</a>' +
            '<div class="catselect-v2-overlay">' +
              '<span class="catselect-v2-sub" id="cat-sub"></span>' +
              '<div class="catselect-v2-actions" id="cat-actions"></div>' +
            '</div>' +
          '</div>' +
          '<div class="catselect-v2-tabs" id="cat-tabs"></div>' +
        '</section>' +

        // Right: Editorial Manifesto (matched height with showcase)
        '<section class="editorial-card">' +
          '<div class="ribbon-bar"><h1 class="ribbon-title">' + esc(t('editorial')) + '</h1><span class="ribbon-meta">2002–2010</span></div>' +
          '<div class="editorial-prose">' +
            ed.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
          '</div>' +
        '</section>' +
      '</div>' +

      // Full-width Archive Summary Strip below both hero items
      '<section class="home-stats-row" aria-label="Arşiv Özeti">' +
        '<a class="stat-chip" href="#/films"><span class="stat-num">' + DATA.shortFilms.length + '</span><span class="stat-label">' + esc(t('statFilms')) + '</span></a>' +
        '<a class="stat-chip" href="#/dubs"><span class="stat-num">' + DATA.dubs.length + '</span><span class="stat-label">' + esc(t('statDubs')) + '</span></a>' +
        '<a class="stat-chip" href="#/works"><span class="stat-num">' + DATA.works.length + '</span><span class="stat-label">' + esc(t('statWorks')) + '</span></a>' +
        '<a class="stat-chip" href="#/crew"><span class="stat-num">' + DATA.crew.length + '</span><span class="stat-label">' + esc(t('statCrew')) + '</span></a>' +
      '</section>' +

      '<div class="home-lower-grid">' +
        // Left: HABERLER Archive Feed
        '<section>' +
          '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(t('news')) + '</h2><span class="ribbon-meta">2009–2010</span></div>' +
          '<div class="news-list">' +
            newsList.map(function (n) {
              return '<article class="news-item">' +
                '<div class="news-item-header">' +
                  '<h3 class="news-title">' + esc(n.title) + '</h3>' +
                  '<span class="news-date">' + esc(n.date) + '</span>' +
                '</div>' +
                '<p class="news-body">' + esc(n.body) + '</p>' +
              '</article>';
            }).join('') +
          '</div>' +
        '</section>' +

        // Right: Balanced Spotlights (Kısa Film, İşler, Son Seslendirme, Takip Edin + S.S.S.)
        '<section class="spotlight-stack">' +
          // 1. Kısa Film: Patina
          (patina ? (
            '<article class="spotlight-card">' +
              '<div class="ribbon-bar" style="border-radius:0"><h2 class="ribbon-title">' + esc(t('shortFilm')) + '</h2><a class="ribbon-meta" href="#/films">' + esc(t('allFilms')) + '</a></div>' +
              '<div class="spotlight-body">' +
                '<a class="spotlight-thumb-wrap" href="#/film/12">' +
                  '<img class="spotlight-thumb" src="' + esc(patina.poster || patina.heroImg) + '" alt="Patina">' +
                  (patina.length ? '<span class="duration-pill">' + esc(patina.length) + '</span>' : '') +
                  '<span class="play-badge-overlay">▶</span>' +
                '</a>' +
                '<div class="spotlight-info">' +
                  '<h3>Patina</h3>' +
                  '<p>' + esc(t('patinaHomeDesc')) + '</p>' +
                  '<div class="spotlight-actions">' +
                    '<button type="button" class="btn btn-play btn-sm" data-play-video="' + esc(patina.videos[0].src) + '" data-play-title="PATINA">' + esc(t('watch')) + '</button>' +
                    '<a class="btn btn-ghost btn-sm" href="#/film/12">' + esc(t('projectPage')) + '</a>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</article>'
          ) : '') +

          // 2. İşler: Kurnaz - Çiçek
          (cicek ? (
            '<article class="spotlight-card">' +
              '<div class="ribbon-bar" style="border-radius:0"><h2 class="ribbon-title">' + esc(t('works')) + '</h2><a class="ribbon-meta" href="#/works">' + esc(t('allWorks')) + '</a></div>' +
              '<div class="spotlight-body">' +
                '<a class="spotlight-thumb-wrap" href="#/work/8">' +
                  '<img class="spotlight-thumb" src="' + esc(cicek.poster || cicek.heroImg) + '" alt="Kurnaz - Çiçek">' +
                  (cicek.length ? '<span class="duration-pill">' + esc(cicek.length) + '</span>' : '') +
                  '<span class="play-badge-overlay">▶</span>' +
                '</a>' +
                '<div class="spotlight-info">' +
                  '<h3>Kurnaz — Çiçek</h3>' +
                  '<p>' + esc(t('cicekHomeDesc')) + '</p>' +
                  '<div class="spotlight-actions">' +
                    '<button type="button" class="btn btn-play btn-sm" data-play-video="' + esc(cicek.videos[0].src) + '" data-play-title="KURNAZ — Çiçek">' + esc(t('watch')) + '</button>' +
                    '<a class="btn btn-ghost btn-sm" href="#/work/8">' + esc(t('projectPage')) + '</a>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</article>'
          ) : '') +

          // 3. Son Seslendirme: Film (Twilight: New Moon)
          (filmDub ? (
            '<article class="spotlight-card">' +
              '<div class="ribbon-bar" style="border-radius:0"><h2 class="ribbon-title">' + esc(t('latestDub')) + '</h2><a class="ribbon-meta" href="#/dubs">' + esc(t('allDubs')) + '</a></div>' +
              '<div class="spotlight-body">' +
                '<a class="spotlight-thumb-wrap" href="#/dubs/film">' +
                  '<img class="spotlight-thumb" src="' + esc(filmDub.poster) + '" alt="Film">' +
                  (filmDub.duration ? '<span class="duration-pill">' + esc(filmDub.duration) + '</span>' : '') +
                  '<span class="play-badge-overlay">▶</span>' +
                '</a>' +
                '<div class="spotlight-info">' +
                  '<h3>Film <span class="badge badge-hd">' + esc(t('remasterBadge')) + '</span></h3>' +
                  '<p>' + esc(t('filmDubHomeDesc')) + '</p>' +
                  '<div class="spotlight-actions">' +
                    '<button type="button" class="btn btn-play btn-sm" data-play-dub="film">' + esc(t('watch')) + '</button>' +
                    '<a class="btn btn-ghost btn-sm" href="#/dubs">' + esc(t('allDubs')) + '</a>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</article>'
          ) : '') +
        '</section>' +
      '</div>';

    document.getElementById('app').innerHTML = html;
    initCatSelect();
  }

  function initCatSelect() {
    stopCatTimer();
    var slides = DATA.showcase || [];
    if (!slides.length) return;
    var tabsEl = document.getElementById('cat-tabs');
    if (!tabsEl) return;

    tabsEl.innerHTML = slides.map(function (s, i) {
      return '<button type="button" class="catselect-v2-tab" data-cat-idx="' + i + '" title="' + esc(s.title) + '" aria-label="' + esc(s.title) + '"></button>';
    }).join('');

    function show(n) {
      STATE.catIndex = (n + slides.length) % slides.length;
      var s = slides[STATE.catIndex];
      var routeHref = s.kind === 'film' ? '#/film/' + s.id : '#/work/' + s.id;
      document.getElementById('cat-title').textContent = s.title;
      document.getElementById('cat-img-link').href = routeHref;
      var imgEl = document.getElementById('cat-img');
      imgEl.src = s.hdImg || s.img;
      imgEl.alt = s.title;
      document.getElementById('cat-sub').textContent = STATE.lang === 'en' ? s.subtitleEn : s.subtitleTr;

      var actionsHtml = '';
      if (s.hasVideo && s.primaryVideo) {
        actionsHtml += '<button type="button" class="btn btn-play btn-sm" data-play-video="' + esc(s.primaryVideo) + '" data-play-title="' + esc(s.title) + '">' + esc(t('watch')) + '</button>';
      }
      actionsHtml += '<a class="btn btn-ghost btn-sm" style="background:rgba(20,24,17,0.78);color:#fff;border-color:rgba(255,255,255,0.35)" href="' + routeHref + '">' + esc(t('projectPage')) + '</a>';
      document.getElementById('cat-actions').innerHTML = actionsHtml;

      Array.prototype.forEach.call(tabsEl.children, function (btn, idx) {
        btn.classList.toggle('is-active', idx === STATE.catIndex);
      });
    }

    function resetTimer() {
      stopCatTimer();
      STATE.catTimer = setInterval(function () {
        if (document.getElementById('v2-catselect')) show(STATE.catIndex + 1);
        else stopCatTimer();
      }, 5000);
    }

    document.getElementById('cat-prev').onclick = function () { show(STATE.catIndex - 1); resetTimer(); };
    document.getElementById('cat-next').onclick = function () { show(STATE.catIndex + 1); resetTimer(); };
    tabsEl.onclick = function (e) {
      var btn = e.target.closest('[data-cat-idx]');
      if (!btn) return;
      show(Number(btn.getAttribute('data-cat-idx')));
      resetTimer();
    };
    show(STATE.catIndex);
    resetTimer();
  }

  // ---------- Short Films Listing ----------
  function renderFilms() {
    var isPlayableItem = function (x) { return (x.videos && x.videos.length > 0) || !!x.externalVideoUrl; };
    var list = DATA.shortFilms.filter(function (f) {
      if (STATE.filmFilter === 'playable' && !isPlayableItem(f)) return false;
      if (STATE.filmFilter === 'wip' && isPlayableItem(f)) return false;
      if (STATE.filmQuery) {
        var q = normName(STATE.filmQuery);
        var hay = normName(f.title + ' ' + f.genre + ' ' + f.director + ' ' + f.synopsisTr);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    var html = '' +
      '<div class="section-intro">' +
        '<div><h1>' + esc(t('filmsTitle')) + '</h1><p>' + esc(t('filmsSub')) + '</p></div>' +
      '</div>' +
      '<div class="filter-bar">' +
        '<button type="button" class="filter-pill' + (STATE.filmFilter === 'all' ? ' is-active' : '') + '" data-film-filter="all">' + esc(t('filterAll')) + ' (' + DATA.shortFilms.length + ')</button>' +
        '<button type="button" class="filter-pill' + (STATE.filmFilter === 'playable' ? ' is-active' : '') + '" data-film-filter="playable">' + esc(t('filterPlayable')) + ' (' + DATA.shortFilms.filter(isPlayableItem).length + ')</button>' +
        '<button type="button" class="filter-pill' + (STATE.filmFilter === 'wip' ? ' is-active' : '') + '" data-film-filter="wip">' + esc(t('filterWip')) + '</button>' +
        '<input type="search" class="search-input" id="film-search" value="' + esc(STATE.filmQuery) + '" placeholder="' + esc(t('searchPlaceholder')) + '">' +
      '</div>' +
      (list.length ? '<div class="media-grid">' + list.map(renderProjectCard).join('') + '</div>' : '<div class="archive-notice">' + esc(t('noResults')) + '</div>');

    document.getElementById('app').innerHTML = html;

    document.querySelectorAll('[data-film-filter]').forEach(function (btn) {
      btn.onclick = function () {
        STATE.filmFilter = btn.getAttribute('data-film-filter');
        renderFilms();
      };
    });
    var search = document.getElementById('film-search');
    if (search) {
      search.oninput = function () {
        STATE.filmQuery = search.value;
        renderFilms();
        var s2 = document.getElementById('film-search');
        if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
      };
    }
  }

  function renderProjectCard(item) {
    var detailHref = item.wip ? null : (item.type === 'work' ? '#/work/' + item.id : '#/film/' + item.id);
    var hasVideo = item.videos && item.videos.length > 0;
    var hasExtVideo = !hasVideo && !!item.externalVideoUrl;
    var syn = (STATE.lang === 'en' && item.synopsisEn) ? item.synopsisEn : item.synopsisTr;
    var snippet = syn.length > 155 ? syn.slice(0, 152).trim() + '…' : syn;

    var posterHtml = '';
    if (item.wip || !item.poster) {
      var slateTag = item.wip ? t('wipBadge') : (hasExtVideo ? t('extVideoBadge') : (item.genre || t('noVideoBadge')));
      posterHtml = '<div class="wip-slate">' +
        '<span class="wip-slate-tag">' + esc(slateTag) + '</span>' +
        '<span class="wip-slate-name">' + esc(item.title) + '</span>' +
      '</div>';
    } else {
      posterHtml = '<img src="' + esc(item.poster) + '" alt="' + esc(item.title) + '" loading="lazy">' +
        (item.length ? '<span class="duration-pill">' + esc(item.length) + '</span>' : '') +
        ((hasVideo || hasExtVideo) ? '<span class="play-badge-overlay">▶</span>' : '');
    }

    var posterWrap = detailHref
      ? '<a class="media-card-poster" href="' + detailHref + '">' + posterHtml + '</a>'
      : '<div class="media-card-poster">' + posterHtml + '</div>';

    var statusBadgeHtml = hasVideo
      ? '<span class="badge badge-hd">' + esc(t('playableBadge')) + (item.videos.length > 1 ? ' ×' + item.videos.length : '') + '</span>'
      : (hasExtVideo
        ? '<span class="badge badge-olive">' + esc(t('extVideoBadge')) + '</span>'
        : (item.wip ? '<span class="badge badge-red">' + esc(t('wipBadge')) + '</span>' : '<span class="badge">' + esc(t('noVideoBadge')) + '</span>'));

    var actionBtnHtml = hasVideo
      ? '<button type="button" class="btn btn-play btn-sm" data-play-video="' + esc(item.videos[0].src) + '" data-play-title="' + esc(item.title) + '">' + esc(t('watch')) + '</button>'
      : (hasExtVideo
        ? '<a class="btn btn-play btn-sm" href="' + esc(item.externalVideoUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t('extVideoBtn')) + ' ↗</a>'
        : '<span></span>');

    return '<article class="media-card">' +
      '<div class="media-card-ribbon ' + (item.type === 'work' ? 'media-card-ribbon--blue' : 'media-card-ribbon--gold') + '">' +
        '<h2 class="media-card-title">' + esc(item.title) + '</h2>' +
        (item.photos && item.photos.length ? '<span class="ribbon-meta">📷 ' + item.photos.length + '</span>' : '') +
      '</div>' +
      posterWrap +
      '<div class="media-card-body">' +
        '<div class="media-meta-row">' +
          (item.genre ? '<span class="badge badge-olive">' + esc(item.genre) + '</span>' : '') +
          statusBadgeHtml +
        '</div>' +
        (item.director ? '<div style="font-size:12.5px;color:var(--text-muted)"><strong>' + esc(t('director')) + ':</strong> ' + esc(item.director) + '</div>' : '') +
        (snippet ? '<p class="media-desc">' + esc(snippet) + '</p>' : '') +
        '<div class="media-card-footer">' +
          actionBtnHtml +
          (detailHref ? '<a class="btn btn-ghost btn-sm" href="' + detailHref + '">' + esc(t('projectPage')) + '</a>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  // ---------- Works Listing ----------
  function renderWorks() {
    var list = DATA.works.filter(function (w) {
      if (STATE.workFilter === 'playable' && !w.videos.length) return false;
      return true;
    });

    var html = '' +
      '<div class="section-intro">' +
        '<div><h1>' + esc(t('worksTitle')) + '</h1><p>' + esc(t('worksSub')) + '</p></div>' +
      '</div>' +
      '<div class="filter-bar">' +
        '<button type="button" class="filter-pill' + (STATE.workFilter === 'all' ? ' is-active' : '') + '" data-work-filter="all">' + esc(t('filterAll')) + ' (' + DATA.works.length + ')</button>' +
        '<button type="button" class="filter-pill' + (STATE.workFilter === 'playable' ? ' is-active' : '') + '" data-work-filter="playable">' + esc(t('filterPlayable')) + ' (' + DATA.works.filter(function (x) { return x.videos.length; }).length + ')</button>' +
      '</div>' +
      '<div class="media-grid">' + list.map(renderProjectCard).join('') + '</div>';

    document.getElementById('app').innerHTML = html;
    document.querySelectorAll('[data-work-filter]').forEach(function (btn) {
      btn.onclick = function () {
        STATE.workFilter = btn.getAttribute('data-work-filter');
        renderWorks();
      };
    });
  }

  // ---------- Short Film / Work Detail View ----------
  function renderDetail(type, id) {
    var list = type === 'work' ? DATA.works : DATA.shortFilms;
    var item = list.find(function (x) { return x.id === id; });
    if (!item) {
      document.getElementById('app').innerHTML = '<div class="archive-notice">' + esc(t('noResults')) + '</div>';
      return;
    }

    var backHref = type === 'work' ? '#/works' : '#/films';
    var backLabel = type === 'work' ? t('worksTitle') : t('filmsTitle');
    var syn = (STATE.lang === 'en' && item.synopsisEn) ? item.synopsisEn : item.synopsisTr;
    var synHtml = syn.split(/\n+/).map(function (p) {
      // Turn alicanserbest_compreel_breakdown.pdf into clickable link if mentioned
      var safe = esc(p).replace(
        /https?:\/\/(?:www\.)?babun\.org\/alicanserbest_compreel_breakdown\.pdf/gi,
        '<a href="../alicanserbest_compreel_breakdown.pdf" target="_blank" rel="noopener">alicanserbest_compreel_breakdown.pdf ↗</a>'
      );
      return '<p>' + safe + '</p>';
    }).join('');

    var videoStageHtml = '';
    if (item.videos && item.videos.length) {
      var first = item.videos[0];
      videoStageHtml = '' +
        '<div class="detail-stage-wrap">' +
          '<video class="detail-video" id="detail-video" controls playsinline preload="metadata" poster="' + esc(first.poster || item.heroImg || '') + '">' +
            '<source src="' + esc(first.src) + '" type="video/webm">' +
          '</video>' +
          '<div class="detail-video-bar">' +
            '<div class="video-switcher">' +
              item.videos.map(function (v, idx) {
                return '<button type="button" class="filter-pill' + (idx === 0 ? ' is-active' : '') + '" data-switch-vid="' + idx + '">' + esc(v.title) + (v.duration ? ' (' + esc(v.duration) + ')' : '') + '</button>';
              }).join('') +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button type="button" class="btn btn-play btn-sm" id="detail-theater-btn" data-play-video="' + esc(first.src) + '" data-play-title="' + esc(first.title) + '">' + esc(t('watchBig')) + '</button>' +
              '<a class="btn btn-ghost btn-sm" id="detail-dl-btn" href="' + esc(first.src) + '" download>' + esc(t('downloadWebm')) + '</a>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var allGallery = (item.photos || []).concat(item.drawings || []);

    var detailAccentRibbon = type === 'work' ? 'ribbon-bar--blue' : 'ribbon-bar--gold';

    var html = '' +
      '<div class="breadcrumb"><a href="' + backHref + '">' + esc(t('backToList')) + '</a><span>/</span><span>' + esc(backLabel) + '</span><span>/</span><strong>' + esc(item.title) + '</strong></div>' +
      videoStageHtml +
      '<div class="detail-layout">' +
        // Left sidebar: Poster + Metadata + Links
        '<aside>' +
          (item.heroImg ? '<div class="detail-poster-card"><div class="ribbon-bar ' + detailAccentRibbon + '" style="margin:0;border-radius:0"><span class="ribbon-title">' + esc(item.title) + '</span></div><img src="' + esc(item.heroImg) + '" alt="' + esc(item.title) + '"></div>' : '') +
          '<div class="editorial-card" style="padding:14px 16px">' +
            '<div class="ribbon-bar ' + detailAccentRibbon + '"><h2 class="ribbon-title">' + esc(t('details')) + '</h2></div>' +
            '<table class="meta-table">' +
              (item.genre ? '<tr><th>' + esc(t('genre')) + '</th><td>' + esc(item.genre) + '</td></tr>' : '') +
              (item.length ? '<tr><th>' + esc(t('length')) + '</th><td>' + esc(item.length) + '</td></tr>' : '') +
              (item.director ? '<tr><th>' + esc(t('director')) + '</th><td>' + item.director.split(/\s*[/,]\s*/).map(renderPersonLine).join(', ') + '</td></tr>' : '') +
            '</table>' +
            (item.pdfBreakdown ? '<div style="margin-top:12px"><a class="btn btn-olive btn-sm" href="' + esc(item.pdfBreakdown) + '" target="_blank" rel="noopener">📄 ' + esc(t('pdfBreakdown')) + '</a></div>' : '') +
            (item.externalVideoUrl && (!item.videos || !item.videos.length) ? '<div style="margin-top:12px"><a class="btn btn-play btn-sm" href="' + esc(item.externalVideoUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t('extVideoBtn')) + ' ↗</a></div>' : '') +
            (item.externalUrl ? '<div style="margin-top:8px"><a class="btn btn-ghost btn-sm" href="' + esc(item.externalUrl) + '" target="_blank" rel="noopener">' + esc(t('extSite')) + ' ↗</a></div>' : '') +
          '</div>' +
        '</aside>' +

        // Right column: Synopsis, Credits, Galleries, Music
        '<div style="display:flex;flex-direction:column;gap:22px">' +
          '<section class="editorial-card">' +
            '<div class="ribbon-bar"><h1 class="ribbon-title">' + esc(item.title) + ' — ' + esc(t('aboutFilm')) + '</h1></div>' +
            '<div class="editorial-prose">' + (synHtml || '<p>—</p>') + '</div>' +
          '</section>' +

          (item.photos && item.photos.length ? (
            '<section class="editorial-card">' +
              '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(t('photos')) + '</h2><span class="ribbon-meta">' + item.photos.length + '</span></div>' +
              '<div class="gallery-grid">' +
                item.photos.map(function (ph, idx) {
                  return '<button type="button" class="gallery-thumb" data-open-lightbox="' + idx + '" title="' + esc(ph.caption) + '"><img src="' + esc(ph.thumb) + '" alt="' + esc(ph.caption) + '" loading="lazy"></button>';
                }).join('') +
              '</div>' +
            '</section>'
          ) : '') +

          (item.drawings && item.drawings.length ? (
            '<section class="editorial-card">' +
              '<div class="ribbon-bar ribbon-bar--red"><h2 class="ribbon-title">' + esc(t('drawings')) + '</h2><span class="ribbon-meta">' + item.drawings.length + '</span></div>' +
              '<div class="gallery-grid">' +
                item.drawings.map(function (dr, idx) {
                  var offset = (item.photos ? item.photos.length : 0) + idx;
                  return '<button type="button" class="gallery-thumb" data-open-lightbox="' + offset + '" title="' + esc(dr.caption) + '"><img src="' + esc(dr.thumb) + '" alt="' + esc(dr.caption) + '" loading="lazy"></button>';
                }).join('') +
              '</div>' +
            '</section>'
          ) : '') +

          (item.musicNote ? (
            '<section class="editorial-card">' +
              '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(t('music')) + '</h2></div>' +
              '<div class="editorial-prose"><p>' + esc(item.musicNote) + '</p></div>' +
            '</section>'
          ) : '') +

          (item.credits && item.credits.length ? (
            '<section class="editorial-card">' +
              '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(t('credits')) + '</h2></div>' +
              '<div class="credits-list">' +
                item.credits.map(function (row) {
                  return '<div class="credit-row">' +
                    '<div class="credit-role">' + esc(row.role) + '</div>' +
                    '<div class="credit-people">' + row.people.map(function (p) { return '<div>' + renderPersonLine(p) + '</div>'; }).join('') + '</div>' +
                  '</div>';
                }).join('') +
              '</div>' +
            '</section>'
          ) : '') +
        '</div>' +
      '</div>';

    document.getElementById('app').innerHTML = html;

    // Bind inline video switcher
    if (item.videos && item.videos.length > 1) {
      document.querySelectorAll('[data-switch-vid]').forEach(function (btn) {
        btn.onclick = function () {
          var idx = Number(btn.getAttribute('data-switch-vid'));
          var v = item.videos[idx];
          if (!v) return;
          var vidEl = document.getElementById('detail-video');
          if (vidEl) {
            vidEl.pause();
            vidEl.poster = v.poster || '';
            vidEl.src = v.src;
            vidEl.load();
          }
          var tBtn = document.getElementById('detail-theater-btn');
          if (tBtn) {
            tBtn.setAttribute('data-play-video', v.src);
            tBtn.setAttribute('data-play-title', v.title);
          }
          var dlBtn = document.getElementById('detail-dl-btn');
          if (dlBtn) dlBtn.href = v.src;
          document.querySelectorAll('[data-switch-vid]').forEach(function (b, i) {
            b.classList.toggle('is-active', i === idx);
          });
        };
      });
    }

    // Bind gallery lightbox
    if (allGallery.length) {
      document.querySelectorAll('[data-open-lightbox]').forEach(function (btn) {
        btn.onclick = function () {
          openLightbox(allGallery, Number(btn.getAttribute('data-open-lightbox')));
        };
      });
    }
  }

  // ---------- Dubs (Seslendirmeler) ----------
  function renderDubs(autoOpenDubId) {
    var list = DATA.dubs.filter(function (d) {
      if (!STATE.dubQuery) return true;
      var q = normName(STATE.dubQuery);
      var hay = normName(d.title + ' ' + d.sourceFilm + ' ' + d.cast + ' ' + d.editor);
      return hay.includes(q);
    });

    var html = '' +
      '<div class="section-intro">' +
        '<div><h1>' + esc(t('dubsTitle')) + '</h1><p>' + esc(t('dubsSub')) + '</p></div>' +
        '<button type="button" class="btn btn-play" id="start-marathon">' + esc(t('marathonStart')) + '</button>' +
      '</div>' +
      '<div class="filter-bar">' +
        '<input type="search" class="search-input" id="dub-search" value="' + esc(STATE.dubQuery) + '" placeholder="' + esc(t('searchDubsPlaceholder')) + '" style="min-width:280px">' +
        '<span class="badge badge-hd">' + DATA.dubs.length + ' / ' + DATA.dubs.length + ' ' + esc(t('remasterBadge')) + '</span>' +
        '<span class="badge badge-olive">TR · EN · EN (Orig)</span>' +
      '</div>' +
      (list.length ? '<div class="media-grid">' + list.map(function (d) {
        return '<article class="media-card">' +
          '<div class="media-card-ribbon">' +
            '<h2 class="media-card-title">' + esc(d.title) + '</h2>' +
            '<span class="ribbon-meta">' + esc(d.duration || '') + '</span>' +
          '</div>' +
          '<a class="media-card-poster" href="#/dubs/' + esc(d.id) + '" data-play-dub="' + esc(d.id) + '">' +
            '<img src="' + esc(d.poster) + '" alt="' + esc(d.title) + '" loading="lazy">' +
            (d.duration ? '<span class="duration-pill">' + esc(d.duration) + '</span>' : '') +
            '<span class="play-badge-overlay">▶</span>' +
          '</a>' +
          '<div class="media-card-body">' +
            '<div class="media-meta-row">' +
              '<span class="badge badge-red">' + esc(d.sourceFilm) + '</span>' +
              '<span class="badge badge-hd">' + esc(t('remasterBadge')) + '</span>' +
            '</div>' +
            '<div class="dub-credits-mini">' +
              '<div><strong>' + esc(t('castLabel')) + ':</strong> ' + esc(d.cast) + '</div>' +
              (d.editor ? '<div style="margin-top:3px"><strong>' + esc(t('editorLabel')) + ':</strong> ' + esc(d.editor) + '</div>' : '') +
            '</div>' +
            '<div class="media-card-footer">' +
              '<button type="button" class="btn btn-play btn-sm" data-play-dub="' + esc(d.id) + '">' + esc(t('watch')) + '</button>' +
              '<div style="display:flex;gap:8px;align-items:center">' +
                (d.youtube ? '<a class="btn btn-ghost btn-sm" href="' + esc(d.youtube) + '" target="_blank" rel="noopener">YouTube ↗</a>' : '') +
                '<a class="btn btn-ghost btn-sm" href="' + esc(d.video) + '" download>' + esc(t('downloadWebm')) + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('') + '</div>' : '<div class="archive-notice">' + esc(t('noResults')) + '</div>');

    document.getElementById('app').innerHTML = html;

    var search = document.getElementById('dub-search');
    if (search) {
      search.oninput = function () {
        STATE.dubQuery = search.value;
        renderDubs(null);
        var s2 = document.getElementById('dub-search');
        if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
      };
    }

    var marathonBtn = document.getElementById('start-marathon');
    if (marathonBtn) {
      marathonBtn.onclick = function () {
        STATE.marathon = true;
        if (DATA.dubs.length) openDubTheater(DATA.dubs[0].id);
      };
    }

    if (autoOpenDubId) {
      var found = DATA.dubs.find(function (d) { return d.id === autoOpenDubId; });
      if (found) openDubTheater(found.id);
    }
  }

  // ---------- Crew Directory (Ekip) ----------
  function renderCrew(selectedId) {
    var activeMember = DATA.crew.find(function (c) { return c.id === selectedId; }) || DATA.crew[0];
    var filtered = DATA.crew.filter(function (c) {
      if (!STATE.crewQuery) return true;
      return normName(c.name + ' ' + c.role).includes(normName(STATE.crewQuery));
    });

    var initials = activeMember.name.split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2).toUpperCase();

    var html = '' +
      '<div class="section-intro">' +
        '<div><h1>' + esc(t('crewTitle')) + '</h1><p>' + esc(t('crewSub')) + '</p></div>' +
      '</div>' +
      '<div class="crew-layout">' +
        '<aside class="crew-sidebar">' +
          '<div class="ribbon-bar ribbon-bar--red" style="margin:0;border-radius:0"><span class="ribbon-title">' + esc(t('crewTitle')) + '</span><span class="ribbon-meta">' + DATA.crew.length + '</span></div>' +
          '<div class="crew-search-wrap">' +
            '<input type="search" class="search-input" id="crew-search" value="' + esc(STATE.crewQuery) + '" placeholder="' + esc(t('searchCrewPlaceholder')) + '">' +
          '</div>' +
          '<div class="crew-list">' +
            filtered.map(function (c) {
              var count = (c.shortFilmCredits.length + c.workCredits.length + c.dubCredits.length);
              return '<button type="button" class="crew-item-btn' + (c.id === activeMember.id ? ' is-active' : '') + '" data-select-crew="' + esc(c.id) + '">' +
                '<span style="display:inline-flex;align-items:center;gap:8px"><span class="crew-dot"></span>' + esc(c.name) + '</span>' +
                (count ? '<span class="badge">' + count + '</span>' : '') +
              '</button>';
            }).join('') +
          '</div>' +
        '</aside>' +

        '<section class="crew-profile-card">' +
          '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(activeMember.name) + '</h2><span class="ribbon-meta">#' + esc(activeMember.id) + '</span></div>' +
          '<div class="crew-profile-head">' +
            (activeMember.photo
              ? '<img class="crew-avatar" src="' + esc(activeMember.photo) + '" alt="' + esc(activeMember.name) + '">'
              : '<div class="crew-avatar-monogram">' + esc(initials) + '</div>') +
            '<div>' +
              '<h2 style="margin:0 0 4px;font-family:var(--font-serif);font-size:22px">' + esc(activeMember.name) + '</h2>' +
              (activeMember.role ? '<div style="font-weight:600;color:var(--olive);margin-bottom:6px">' + esc(activeMember.role) + '</div>' : '') +
              (activeMember.email ? '<div style="font-size:13px;color:var(--text-muted)"><strong>' + esc(t('emailLabel')) + ':</strong> ' + esc(activeMember.email) + '</div>' : '') +
              (activeMember.id === '1' ? '<div style="margin-top:10px"><a class="btn btn-olive btn-sm" href="../alicanserbest_compreel_breakdown.pdf" target="_blank" rel="noopener">📄 ' + esc(t('pdfBreakdown')) + '</a></div>' : '') +
            '</div>' +
          '</div>' +

          (activeMember.shortFilmCredits.length ? (
            '<div style="margin-bottom:18px">' +
              '<h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:15px">' + esc(t('shortFilmCredits')) + ' (' + activeMember.shortFilmCredits.length + ')</h3>' +
              '<div class="crew-filmography-grid">' +
                activeMember.shortFilmCredits.map(function (fc) {
                  return '<a class="crew-credit-card" href="#/film/' + esc(fc.projectId) + '">' +
                    '<strong>' + esc(fc.title) + '</strong>' +
                    '<span>' + esc(fc.roles.join(' · ')) + '</span>' +
                  '</a>';
                }).join('') +
              '</div>' +
            '</div>'
          ) : '') +

          (activeMember.workCredits.length ? (
            '<div style="margin-bottom:18px">' +
              '<h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:15px">' + esc(t('workCredits')) + ' (' + activeMember.workCredits.length + ')</h3>' +
              '<div class="crew-filmography-grid">' +
                activeMember.workCredits.map(function (wc) {
                  return '<a class="crew-credit-card" href="#/work/' + esc(wc.workId) + '">' +
                    '<strong>' + esc(wc.title) + '</strong>' +
                    '<span>' + esc(wc.roles.join(' · ')) + '</span>' +
                  '</a>';
                }).join('') +
              '</div>' +
            '</div>'
          ) : '') +

          (activeMember.dubCredits.length ? (
            '<div>' +
              '<h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:15px">' + esc(t('dubCredits')) + ' (' + activeMember.dubCredits.length + ')</h3>' +
              '<div class="crew-filmography-grid">' +
                activeMember.dubCredits.map(function (title) {
                  var dubId = DATA.dubIdByTitle[normName(title)];
                  var dubObj = dubId ? DATA.dubs.find(function (d) { return d.id === dubId; }) : null;
                  var subMeta = dubObj ? [dubObj.sourceFilm, dubObj.duration].filter(Boolean).join(' · ') : t('dubCredits');
                  if (dubId) {
                    return '<button type="button" class="crew-credit-card" data-play-dub="' + esc(dubId) + '">' +
                      '<strong>▶ ' + esc(title) + '</strong>' +
                      '<span>' + esc(subMeta) + '</span>' +
                    '</button>';
                  }
                  return '<div class="crew-credit-card"><strong>' + esc(title) + '</strong><span>' + esc(subMeta) + '</span></div>';
                }).join('') +
              '</div>' +
            '</div>'
          ) : '') +
        '</section>' +
      '</div>';

    document.getElementById('app').innerHTML = html;

    document.querySelectorAll('[data-select-crew]').forEach(function (btn) {
      btn.onclick = function () {
        window.location.hash = '#/crew/' + btn.getAttribute('data-select-crew');
      };
    });
    var search = document.getElementById('crew-search');
    if (search) {
      search.oninput = function () {
        STATE.crewQuery = search.value;
        renderCrew(activeMember.id);
        var s2 = document.getElementById('crew-search');
        if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
      };
    }
  }

  // ---------- About ----------
  function renderAbout() {
    var paras = DATA.about[STATE.lang] || DATA.about.tr;
    var photos = DATA.about.photos || [];

    var html = '' +
      '<div class="section-intro"><div><h1>' + esc(t('aboutTitle')) + '</h1></div></div>' +
      '<div class="about-grid">' +
        '<div>' +
          (photos[0] ? '<div class="detail-poster-card"><img src="' + esc(photos[0].full) + '" alt="Babun Film" style="cursor:pointer" data-about-photo="0"></div>' : '') +
          (photos.length > 1 ? (
            '<div class="gallery-grid" style="grid-template-columns:repeat(3,1fr)">' +
              photos.slice(1).map(function (ph, i) {
                return '<button type="button" class="gallery-thumb" data-about-photo="' + (i + 1) + '"><img src="' + esc(ph.thumb) + '" alt="' + esc(ph.caption) + '"></button>';
              }).join('') +
            '</div>'
          ) : '') +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:18px">' +
          '<section class="editorial-card">' +
            '<div class="ribbon-bar"><h2 class="ribbon-title">' + esc(t('aboutTitle')) + '</h2><span class="ribbon-meta">2002</span></div>' +
            '<div class="editorial-prose">' + paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
          '</section>' +
          '<div class="archive-notice">' + esc(t('aboutRestoreNote')) + '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('app').innerHTML = html;
    document.querySelectorAll('[data-about-photo]').forEach(function (el) {
      el.onclick = function () {
        openLightbox(photos, Number(el.getAttribute('data-about-photo')));
      };
    });
  }

  // ---------- FAQ ----------
  function renderFaq() {
    var list = DATA.faq[STATE.lang] || DATA.faq.tr;
    var html = '' +
      '<div class="section-intro"><div><h1>' + esc(t('faqTitle')) + '</h1></div></div>' +
      '<div class="archive-notice">' + esc(t('faqModernNote')) + '</div>' +
      '<div class="faq-list">' +
        list.map(function (item) {
          return '<article class="faq-card">' +
            '<h2 class="faq-q"><span class="faq-q-mark">?</span><span>' + esc(item.q) + '</span></h2>' +
            '<p class="faq-a">' + esc(item.a) + '</p>' +
          '</article>';
        }).join('') +
      '</div>';
    document.getElementById('app').innerHTML = html;
  }

  // ---------- Contact ----------
  function renderContact() {
    var html = '' +
      '<div class="section-intro"><div><h1>' + esc(t('contactTitle')) + '</h1></div></div>' +
      '<div class="archive-notice">' + esc(t('contactArchiveNotice')) + '</div>' +
      '<div class="editorial-card">' +
        '<div class="ribbon-bar"><h2 class="ribbon-title">BABUN FİLM — ' + esc(t('contactTitle')) + '</h2></div>' +
        '<div class="editorial-prose">' +
          '<p><strong>' + esc(t('emailLabel')) + ':</strong> <code>iletisim (@) babun.org</code></p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px">' +
            '<a class="btn btn-ghost" href="../iletisim_yorum.html">' + esc(t('contactClassicComment')) + ' →</a>' +
            '<a class="btn btn-ghost" href="../iletisim_katilim.html">' + esc(t('contactClassicJoin')) + ' →</a>' +
            '<a class="btn btn-olive" href="https://twitter.com/babunfilm" target="_blank" rel="noopener">Twitter (@babunfilm) ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.getElementById('app').innerHTML = html;
  }

  // ---------- Cinema Theater Modal ----------
  var theaterModal = document.getElementById('theater-modal');
  var theaterVideo = document.getElementById('theater-video');
  var theaterTitle = document.getElementById('theater-title');
  var theaterSub = document.getElementById('theater-sub');
  var theaterSubs = document.getElementById('theater-subs');
  var theaterActions = document.getElementById('theater-actions');
  var theaterMeta = document.getElementById('theater-meta');

  function clearTheaterTracks() {
    Array.prototype.slice.call(theaterVideo.querySelectorAll('track')).forEach(function (tr) { tr.remove(); });
  }

  function applyTheaterSubTrack(key) {
    STATE.activeSubKey = key;
    var tracks = theaterVideo.textTracks;
    for (var i = 0; i < tracks.length; i++) {
      var trEl = theaterVideo.querySelectorAll('track')[i];
      var trKey = trEl ? trEl.getAttribute('data-sub-key') : '';
      tracks[i].mode = (key !== 'off' && trKey === key) ? 'showing' : 'disabled';
    }
    theaterSubs.querySelectorAll('.sub-pill').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-sub') === key);
    });
  }

  function openGenericTheater(src, title) {
    STATE.activeDubId = null;
    theaterTitle.textContent = title || 'VIDEO';
    theaterSub.textContent = '';
    clearTheaterTracks();
    theaterVideo.src = src;
    theaterSubs.innerHTML = '';
    theaterActions.innerHTML =
      '<a class="btn btn-ghost btn-sm" style="background:#242c1e;color:#eef0e6;border-color:#4d5b3e" href="' + esc(src) + '" download>' + esc(t('downloadWebm')) + '</a>';
    theaterMeta.innerHTML = '';
    theaterMeta.style.display = 'none';
    theaterModal.classList.add('is-open');
    theaterModal.setAttribute('aria-hidden', 'false');
    theaterVideo.play().catch(function () {});
  }

  function openDubTheater(dubId) {
    var idx = DATA.dubs.findIndex(function (d) { return d.id === dubId; });
    if (idx < 0) return;
    var dub = DATA.dubs[idx];
    STATE.activeDubId = dub.id;

    theaterTitle.textContent = dub.title;
    theaterSub.textContent = dub.sourceFilm + (dub.duration ? ' · ' + dub.duration : '') + ' · 1080p Remaster';

    clearTheaterTracks();
    theaterVideo.src = dub.video;

    dub.subtitles.forEach(function (spec) {
      var tr = document.createElement('track');
      tr.kind = 'subtitles';
      tr.srclang = spec.srclang;
      tr.label = spec.label;
      tr.src = spec.src;
      tr.setAttribute('data-sub-key', spec.key);
      theaterVideo.appendChild(tr);
    });

    // Keep user's chosen subtitle track while navigating inside the theater; start off when opening fresh
    var initialSub = theaterModal.classList.contains('is-open') ? STATE.activeSubKey : 'off';
    var subOpts = [{ key: 'off', label: t('subOff') }].concat(dub.subtitles);
    theaterSubs.innerHTML = '<span class="sub-pills-label">' + esc(t('subtitlesLabel')) + '</span>' +
      subOpts.map(function (o) {
        return '<button type="button" class="sub-pill' + (o.key === initialSub ? ' is-active' : '') + '" data-sub="' + esc(o.key) + '">' + esc(o.label) + '</button>';
      }).join('');

    theaterSubs.querySelectorAll('.sub-pill').forEach(function (btn) {
      btn.onclick = function () { applyTheaterSubTrack(btn.getAttribute('data-sub')); };
    });

    // Ensure tracks respect initialSub
    setTimeout(function () { applyTheaterSubTrack(initialSub); }, 40);

    var prevDub = DATA.dubs[(idx - 1 + DATA.dubs.length) % DATA.dubs.length];
    var nextDub = DATA.dubs[(idx + 1) % DATA.dubs.length];

    theaterActions.innerHTML = '' +
      '<button type="button" class="sub-pill" id="theater-prev-dub">' + esc(t('prevDub')) + '</button>' +
      '<button type="button" class="sub-pill" id="theater-next-dub">' + esc(t('nextDub')) + '</button>' +
      '<button type="button" class="sub-pill' + (STATE.marathon ? ' is-active' : '') + '" id="theater-marathon-toggle">' + esc(STATE.marathon ? t('marathonOn') : t('marathonOff')) + '</button>' +
      '<a class="sub-pill" style="text-decoration:none" href="' + esc(dub.video) + '" download>' + esc(t('downloadWebm')) + '</a>';

    document.getElementById('theater-prev-dub').onclick = function () { openDubTheater(prevDub.id); };
    document.getElementById('theater-next-dub').onclick = function () { openDubTheater(nextDub.id); };
    document.getElementById('theater-marathon-toggle').onclick = function () {
      STATE.marathon = !STATE.marathon;
      this.classList.toggle('is-active', STATE.marathon);
      this.textContent = STATE.marathon ? t('marathonOn') : t('marathonOff');
    };

    theaterMeta.style.display = 'flex';
    theaterMeta.innerHTML =
      '<div><strong>' + esc(t('castLabel')) + ':</strong> ' + esc(dub.cast) + '</div>' +
      '<div><strong>' + esc(t('editorLabel')) + ':</strong> ' + esc(dub.editor) + ' · <strong>' + (idx + 1) + '/' + DATA.dubs.length + '</strong></div>';

    theaterModal.classList.add('is-open');
    theaterModal.setAttribute('aria-hidden', 'false');
    theaterVideo.play().catch(function () {});
  }

  function closeTheater() {
    theaterVideo.pause();
    clearTheaterTracks();
    theaterVideo.removeAttribute('src');
    theaterVideo.load();
    theaterModal.classList.remove('is-open');
    theaterModal.setAttribute('aria-hidden', 'true');
    STATE.activeDubId = null;
  }

  theaterVideo.addEventListener('ended', function () {
    if (STATE.marathon && STATE.activeDubId) {
      var idx = DATA.dubs.findIndex(function (d) { return d.id === STATE.activeDubId; });
      if (idx >= 0) {
        var next = DATA.dubs[(idx + 1) % DATA.dubs.length];
        openDubTheater(next.id);
      }
    }
  });

  // ---------- Lightbox ----------
  var lightboxModal = document.getElementById('lightbox-modal');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCounter = document.getElementById('lightbox-counter');

  function showLightbox(idx) {
    var items = STATE.lightboxItems;
    if (!items.length) return;
    STATE.lightboxIdx = (idx + items.length) % items.length;
    var cur = items[STATE.lightboxIdx];
    lightboxImg.src = cur.full;
    lightboxImg.alt = cur.caption || '';
    lightboxCaption.textContent = cur.caption || 'FOTOĞRAF';
    lightboxCounter.textContent = (STATE.lightboxIdx + 1) + ' / ' + items.length;
  }

  function openLightbox(items, startIdx) {
    STATE.lightboxItems = items;
    showLightbox(startIdx || 0);
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('lightbox-prev').onclick = function () { showLightbox(STATE.lightboxIdx - 1); };
  document.getElementById('lightbox-next').onclick = function () { showLightbox(STATE.lightboxIdx + 1); };

  // ---------- Global Delegation & Keyboard ----------
  document.addEventListener('click', function (e) {
    var dubBtn = e.target.closest('[data-play-dub]');
    if (dubBtn) {
      e.preventDefault();
      openDubTheater(dubBtn.getAttribute('data-play-dub'));
      return;
    }
    var vidBtn = e.target.closest('[data-play-video]');
    if (vidBtn) {
      e.preventDefault();
      openGenericTheater(vidBtn.getAttribute('data-play-video'), vidBtn.getAttribute('data-play-title'));
      return;
    }
    if (e.target.closest('[data-close-theater]')) {
      closeTheater();
      return;
    }
    if (e.target.closest('[data-close-lightbox]')) {
      closeLightbox();
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (lightboxModal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showLightbox(STATE.lightboxIdx - 1);
      else if (e.key === 'ArrowRight') showLightbox(STATE.lightboxIdx + 1);
      return;
    }
    if (theaterModal.classList.contains('is-open')) {
      if (e.key === 'Escape') closeTheater();
      else if (e.key.toLowerCase() === 'c' && STATE.activeDubId) {
        var order = ['off', 'tr', 'en-gag', 'en-orig'];
        var next = order[(order.indexOf(STATE.activeSubKey) + 1) % order.length];
        applyTheaterSubTrack(next);
      }
    }
  });

  // Header controls
  document.getElementById('theme-toggle').onclick = function () {
    applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
  };
  document.getElementById('lang-toggle').onclick = function () {
    applyLang(STATE.lang === 'tr' ? 'en' : 'tr');
  };
  document.getElementById('nav-toggle').onclick = function () {
    var nav = document.getElementById('main-nav');
    var open = nav.classList.toggle('is-open');
    this.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  // ---------- Main Router ----------
  function renderRoute() {
    if (!DATA) return;
    stopCatTimer();
    var nav = document.getElementById('main-nav');
    if (nav) nav.classList.remove('is-open');

    var route = parseRoute();
    renderChrome();

    switch (route.page) {
      case 'about': renderAbout(); break;
      case 'films': renderFilms(); break;
      case 'film': renderDetail('film', route.param); break;
      case 'works': renderWorks(); break;
      case 'work': renderDetail('work', route.param); break;
      case 'dubs': renderDubs(route.param); break;
      case 'crew': renderCrew(route.param); break;
      default: renderHome(); break;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', renderRoute);

  // ---------- Boot ----------
  initPrefs();
  fetch('data.json')
    .then(function (r) { return r.json(); })
    .then(function (json) {
      DATA = json;
      renderRoute();
    })
    .catch(function (err) {
      document.getElementById('app').innerHTML = '<div class="archive-notice">Veri yüklenemedi: ' + esc(err.message) + '</div>';
    });
})();
