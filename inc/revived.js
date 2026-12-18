(function () {
  // 1. Homepage catselect showcase (exact items from archived cat_templates.xml)
  var catRoot = document.getElementById('babun-catselect');
  if (catRoot) {
    var slides = [
      { title: 'Hakimiyet', href: 'projesayfasi-8.html', img: 'img/shortsPics/hakimiyet.jpg' },
      { title: 'Bellydance of the Bumblebee', href: 'issayfasi-4.html', img: 'img/icons/bumblebee_indir.jpg' },
      { title: 'Fidye', href: 'projesayfasi-5.html', img: 'img/shortsPics/fidye.jpg' },
      { title: 'Anima - El Kadar Bir Kız', href: 'issayfasi-1.html', img: 'img/shortsPics/elkadar.jpg' },
      { title: 'Lady X - Bölüm 12', href: 'projesayfasi-2.html', img: 'img/shortsPics/ladyx.jpg' },
      { title: 'Kurnaz - Çiçek', href: 'issayfasi-8.html', img: 'img/shortsPics/cicek.jpg' },
      { title: 'Eject', href: 'projesayfasi-3.html', img: 'img/shortsPics/eject.jpg' },
      { title: 'Leke', href: 'projesayfasi-6.html', img: 'img/shortsPics/leke.jpg' },
      { title: 'Ekip 42', href: 'projesayfasi-4.html', img: 'img/shortsPics/ekip42.jpg' },
      { title: 'Patina', href: 'projesayfasi-12.html', img: 'img/shortsPics/patina.jpg' }
    ];
    var titleEl = document.getElementById('catselect-title');
    var linkEl = document.getElementById('catselect-link');
    var imgEl = document.getElementById('catselect-img');
    var tabsEl = document.getElementById('catselect-tabs');
    var idx = 0;
    var timer = null;

    slides.forEach(function (s, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catselect-tab';
      btn.title = s.title;
      btn.setAttribute('aria-label', s.title);
      btn.addEventListener('click', function () { show(i); resetTimer(); });
      tabsEl.appendChild(btn);
    });

    function show(n) {
      idx = (n + slides.length) % slides.length;
      var s = slides[idx];
      titleEl.textContent = s.title;
      linkEl.href = s.href;
      imgEl.src = s.img;
      imgEl.alt = s.title;
      Array.prototype.forEach.call(tabsEl.children, function (el, i) {
        el.classList.toggle('is-active', i === idx);
      });
    }
    function resetTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 4500);
    }
    catRoot.querySelector('.catselect-prev').addEventListener('click', function () { show(idx - 1); resetTimer(); });
    catRoot.querySelector('.catselect-next').addEventListener('click', function () { show(idx + 1); resetTimer(); });
    show(0);
    resetTimer();
  }

  // 2. Archival HTML5 Video Modal Player + 3-Track Subtitles (off by default)
  var modal = document.getElementById('babun-modal');
  var modalTitle = document.getElementById('babun-modal-title');
  var modalVideo = document.getElementById('babun-modal-video');
  var modalDl = document.getElementById('babun-modal-download');
  var modalFooter = modal ? modal.querySelector('.babun-modal-footer') : null;

  var SUBTITLED_DUBS = {
    ayi: 1, babam: 1, bakkal: 1, basvuru: 1,
    ciftlik: 1, cuzdan: 1, dede: 1, dost: 1,
    durak: 1, film: 1, gokdelen: 1, istek: 1,
    korku: 1, kurbaga: 1, tayin: 1, yazlik: 1
  };
  var SUB_TRACKS = [
    { key: 'tr',      srclang: 'tr', label: 'Türkçe',             pill: 'Türkçe' },
    { key: 'en-gag',  srclang: 'en', label: 'English',            pill: 'English' },
    { key: 'en-orig', srclang: 'en', label: 'English (Original)', pill: 'English (Original)' }
  ];

  var subBar = null;
  if (modalFooter) {
    subBar = document.createElement('div');
    subBar.className = 'babun-sub-pills';
    subBar.style.display = 'none';
    modalFooter.insertBefore(subBar, modalFooter.firstChild);
  }

  function clearTracks() {
    if (!modalVideo) return;
    Array.prototype.slice.call(modalVideo.querySelectorAll('track')).forEach(function (t) {
      t.remove();
    });
    if (subBar) {
      subBar.innerHTML = '';
      subBar.style.display = 'none';
    }
  }

  function syncSubPills() {
    if (!subBar || !modalVideo) return;
    var activeKey = 'off';
    var tracks = modalVideo.textTracks;
    for (var i = 0; i < tracks.length; i++) {
      if (tracks[i].mode === 'showing') {
        activeKey = SUB_TRACKS[i] ? SUB_TRACKS[i].key : 'off';
        break;
      }
    }
    Array.prototype.forEach.call(subBar.querySelectorAll('.babun-sub-pill'), function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-sub') === activeKey);
    });
  }

  function selectSubTrack(key) {
    if (!modalVideo) return;
    var tracks = modalVideo.textTracks;
    for (var i = 0; i < tracks.length; i++) {
      var trackKey = SUB_TRACKS[i] ? SUB_TRACKS[i].key : '';
      tracks[i].mode = (key !== 'off' && trackKey === key) ? 'showing' : 'disabled';
    }
    syncSubPills();
  }

  function attachSubtitles(src) {
    clearTracks();
    var m = /videos\/([a-z0-9_-]+)\.webm$/i.exec(src || '');
    if (!m || !SUBTITLED_DUBS[m[1].toLowerCase()]) return;
    var dubId = m[1].toLowerCase();

    SUB_TRACKS.forEach(function (spec) {
      var tr = document.createElement('track');
      tr.kind = 'subtitles';
      tr.srclang = spec.srclang;
      tr.label = spec.label;
      tr.src = 'subtitles/' + dubId + '.' + spec.key + '.vtt';
      modalVideo.appendChild(tr);
    });

    // Ensure all tracks start disabled (off by default)
    for (var i = 0; i < modalVideo.textTracks.length; i++) {
      modalVideo.textTracks[i].mode = 'disabled';
    }

    if (subBar) {
      var lbl = document.createElement('span');
      lbl.className = 'babun-sub-label';
      lbl.textContent = 'Altyazı:';
      subBar.appendChild(lbl);

      var opts = [{ key: 'off', pill: 'Kapalı' }].concat(SUB_TRACKS);
      opts.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'babun-sub-pill' + (opt.key === 'off' ? ' is-active' : '');
        btn.setAttribute('data-sub', opt.key);
        btn.textContent = opt.pill;
        btn.addEventListener('click', function () { selectSubTrack(opt.key); });
        subBar.appendChild(btn);
      });
      subBar.style.display = 'flex';
    }
  }

  if (modalVideo && modalVideo.textTracks) {
    modalVideo.textTracks.addEventListener('change', syncSubPills);
  }

  function openVideo(src, title) {
    if (!modal || !modalVideo) return;
    modalTitle.textContent = title || 'VIDEO';
    modalVideo.src = src;
    attachSubtitles(src);
    modalDl.href = src;
    modalDl.setAttribute('download', src.split('/').pop());
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modalVideo.play().catch(function () {});
  }

  function closeVideo() {
    if (!modal || !modalVideo) return;
    modalVideo.pause();
    clearTracks();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', function (e) {
    var playEl = e.target.closest('[data-video]');
    if (playEl) {
      e.preventDefault();
      openVideo(playEl.getAttribute('data-video'), playEl.getAttribute('data-title'));
      return;
    }
    if (e.target.closest('[data-close-modal]')) {
      closeVideo();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeVideo();
  });

  // Also make seslendirmeler card 64x64 thumbnails clickable to play the card's video
  document.querySelectorAll('table[width="330"]').forEach(function (card) {
    var btn = card.querySelector('[data-video]');
    var thumb = card.querySelector('img[src*="img/icons/"]');
    if (btn && thumb) {
      thumb.style.cursor = 'pointer';
      thumb.title = (btn.getAttribute('data-title') || '') + ' - İzlemek için tıklayın';
      thumb.addEventListener('click', function () {
        openVideo(btn.getAttribute('data-video'), btn.getAttribute('data-title'));
      });
    }
  });
})();
