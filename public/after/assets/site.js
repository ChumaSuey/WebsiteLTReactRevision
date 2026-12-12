/* Corrected site — small, dependency-free behaviour layer.
   No backend: the form is a UI demo and says so. */
(function () {
  var root = document.querySelector('.lz');
  if (!root) return;

  /* ---------- sample-data banner ---------- */
  var BANNER_KEY = 'lz-sample-dismissed';
  var banner = document.getElementById('lz-banner');
  var bannerX = document.getElementById('lz-banner-x');
  try {
    if (localStorage.getItem(BANNER_KEY) === '1' && banner) banner.hidden = true;
  } catch (e) {}
  if (bannerX) {
    bannerX.addEventListener('click', function () {
      if (banner) banner.hidden = true;
      try {
        localStorage.setItem(BANNER_KEY, '1');
      } catch (e) {}
    });
  }

  /* ---------- mobile menu: focus trap + inert background ---------- */
  var nav = document.getElementById('lz-nav');
  var burger = document.getElementById('lz-burger');
  var menu = document.getElementById('lz-menu');
  var mainEl = document.querySelector('main');
  var foot = document.querySelector('.lz-foot');

  function focusables() {
    if (!menu) return [];
    return [].filter.call(menu.querySelectorAll('a,button'), function (el) {
      return el.offsetParent !== null && !el.disabled;
    });
  }

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (mainEl) mainEl.inert = open;
    if (foot) foot.inert = open;
    if (open) {
      var f = focusables();
      if (f[0]) f[0].focus();
    }
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });

    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        burger.focus();
        return;
      }
      if (e.key !== 'Tab' || !nav.classList.contains('is-open')) return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- sticky mobile CTA ---------- */
  var sticky = document.getElementById('lz-sticky');
  /* #hero exists on every page; .lz-hero only on the home page.
     Using the id keeps the sticky bar and annotation button working on
     Websites and Work, which use a plain .lz-sec hero. */
  var hero = document.getElementById('hero') || document.querySelector('.lz-hero');
  var finalSec = document.querySelector('.lz-final');
  var annoBox = document.querySelector('.lz-anno');
  var pastHero = false;
  var atEnd = false;

  function stickyUpdate() {
    if (sticky) sticky.classList.toggle('is-on', pastHero && !atEnd);
    if (annoBox) annoBox.classList.toggle('is-ready', pastHero);
  }

  if (sticky && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      pastHero = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
      stickyUpdate();
    }).observe(hero);

    if (finalSec) {
      new IntersectionObserver(function (entries) {
        atEnd = entries[0].isIntersecting;
        stickyUpdate();
      }).observe(finalSec);
    }
  } else {
    /* no observer: never leave the mobile controls permanently hidden */
    stickyUpdate();
  }

  /* ---------- nav shadow ---------- */
  var footEl = document.querySelector('.lz-foot');
  if (footEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('at-footer', entries[0].isIntersecting);
    }).observe(footEl);
  }

  var ticking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
      });
    },
    { passive: true },
  );

  /* ---------- demo form ---------- */
  document.querySelectorAll('.lz-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.checkValidity()) form.classList.add('is-sent');
    });
  });

  /* ---------- annotation pins + drawer ---------- */
  var annotations = window.LZ_ANNOTATIONS || [];
  var pinCounts = {};
  var annoBtn = document.getElementById('lz-anno-btn');
  var annoPanel = document.getElementById('lz-anno-panel');
  var annoList = document.getElementById('lz-anno-list');
  var annoCount = document.getElementById('lz-anno-count');
  var ANNO_KEY = 'lz-annotations';

  if (annotations.length && annoList) {
    annoCount.textContent = String(annotations.length);

    annotations.forEach(function (item, index) {
      var section = document.getElementById(item.target);
      if (section) {
        var pin = document.createElement('a');
        pin.className = 'lz-pin';
        pin.href = item.href;
        pin.target = '_top';
        pin.textContent = String(index + 1);
        pin.setAttribute('aria-label', 'Fix ' + (index + 1) + ': ' + item.title);
        pin.title = item.title;
        pinCounts[item.target] = (pinCounts[item.target] || 0) + 1;
        pin.style.top = 18 + (pinCounts[item.target] - 1) * 34 + 'px';
        section.appendChild(pin);
      }

      var row = document.createElement('a');
      row.className = 'lz-anno__item';
      row.href = item.href;
      row.target = '_top';

      var n = document.createElement('span');
      n.className = 'lz-anno__n';
      n.textContent = String(index + 1);

      var text = document.createElement('span');
      var title = document.createElement('b');
      title.textContent = item.title;
      var meta = document.createElement('small');
      meta.textContent = item.sev + ' · ' + item.area;
      text.appendChild(title);
      text.appendChild(meta);

      row.appendChild(n);
      row.appendChild(text);
      annoList.appendChild(row);
    });
  }

  function annoOn() {
    return document.body.classList.contains('anno-on');
  }

  var annoCheck = document.getElementById('lz-anno-check');

  function setAnno(on, persist) {
    document.body.classList.toggle('anno-on', on);
    if (annoCheck) annoCheck.checked = on;
    if (persist === false) return;
    try {
      localStorage.setItem(ANNO_KEY, on ? 'on' : 'off');
    } catch (e) {}
  }

  var stored = 'on';
  try {
    stored = localStorage.getItem(ANNO_KEY) || 'on';
  } catch (e) {}

  /* `?anno=off` is used by the report's Preview tab. It must survive
     navigation inside the iframe, so remember it for this tab. An explicit
     "Markers" toggle by the reviewer clears it again. */
  var FORCE_KEY = 'lz-anno-force-off';
  var forceOff = false;
  try {
    var annoParam = new URLSearchParams(window.location.search).get('anno');
    if (annoParam === 'off') {
      forceOff = true;
      sessionStorage.setItem(FORCE_KEY, '1');
    } else if (annoParam === 'on') {
      forceOff = false;
      sessionStorage.removeItem(FORCE_KEY);
    } else {
      forceOff = sessionStorage.getItem(FORCE_KEY) === '1';
    }
  } catch (e) {}

  if (annoBtn && annoPanel) {
    setAnno(!forceOff && stored !== 'off', !forceOff);

    annoBtn.addEventListener('click', function () {
      var willOpen = annoPanel.hidden;
      annoPanel.hidden = !willOpen;
      annoBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    if (annoCheck) {
      annoCheck.addEventListener('change', function () {
        try {
          sessionStorage.removeItem(FORCE_KEY);
        } catch (e) {}
        setAnno(annoCheck.checked);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !annoPanel.hidden) {
        annoPanel.hidden = true;
        annoBtn.setAttribute('aria-expanded', 'false');
        annoBtn.focus();
      }
    });
  }

  /* ---------- current year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
