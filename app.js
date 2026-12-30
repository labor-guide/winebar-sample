/* ==========================================================================
   달빛잔 DALBITJAN — app.js
   · 16개 언어 전환 (기본 한국어, 아랍어는 문단별 dir="rtl")
   · 메뉴 탭 · 갤러리 라이트박스 · 모바일 메뉴 · 헤더 스크롤
   ========================================================================== */
(function () {
  'use strict';

  var SUPPORTED = ['ko', 'en', 'ja', 'zh', 'es', 'vi', 'th', 'id', 'tl', 'ar', 'de', 'fr', 'pt', 'ru', 'hi', 'tr'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-CN', es: 'es', vi: 'vi', th: 'th', id: 'id', tl: 'tl', ar: 'ar', de: 'de', fr: 'fr', pt: 'pt', ru: 'ru', hi: 'hi', tr: 'tr' };
  var LANG_NAME = {
    ko: '한국어', en: 'English', ja: '日本語', zh: '中文', es: 'Español',
    vi: 'Tiếng Việt', th: 'ไทย', id: 'Bahasa Indonesia', tl: 'Tagalog', ar: 'العربية',
    de: 'Deutsch', fr: 'Français', pt: 'Português', ru: 'Русский', hi: 'हिन्दी', tr: 'Türkçe'
  };

  var MENU = [
    {
      id: 'red', img: 'images/menu-wine.jpg', cap: 'menu.cap_red',
      items: [
        { n: 'm.r1n', d: 'm.r1d', tag: 'menu.tag_gb' },
        { n: 'm.r2n', d: 'm.r2d', tag: 'menu.tag_gb' },
        { n: 'm.r3n', d: 'm.r3d', tag: 'menu.tag_gb' }
      ]
    },
    {
      id: 'white', img: 'images/menu-white.jpg', cap: 'menu.cap_white',
      items: [
        { n: 'm.w1n', d: 'm.w1d', tag: 'menu.tag_gb' },
        { n: 'm.w2n', d: 'm.w2d', tag: 'menu.tag_gb' },
        { n: 'm.w3n', d: 'm.w3d', tag: 'menu.tag_gb' }
      ]
    },
    {
      id: 'spark', img: 'images/menu-spark.jpg', cap: 'menu.cap_spark',
      items: [
        { n: 'm.s1n', d: 'm.s1d', tag: 'menu.tag_gb' },
        { n: 'm.s2n', d: 'm.s2d', tag: 'menu.tag_gb' },
        { n: 'm.s3n', d: 'm.s3d', tag: 'menu.tag_gb' }
      ]
    },
    {
      id: 'cock', img: 'images/menu-cocktail.jpg', cap: 'menu.cap_cock',
      items: [
        { n: 'm.c1n', d: 'm.c1d', tag: 'menu.tag_sig' },
        { n: 'm.c2n', d: 'm.c2d', tag: 'menu.tag_sig' },
        { n: 'm.c3n', d: 'm.c3d', tag: 'menu.tag_sig' }
      ]
    },
    {
      id: 'zero', img: 'images/menu-zero.jpg', cap: 'menu.cap_zero',
      items: [
        { n: 'm.z1n', d: 'm.z1d', tag: 'menu.tag_zero' },
        { n: 'm.z2n', d: 'm.z2d', tag: 'menu.tag_zero' },
        { n: 'm.z3n', d: 'm.z3d', tag: 'menu.tag_zero' }
      ]
    },
    {
      id: 'plate', img: 'images/menu-food.jpg', cap: 'menu.cap_plate',
      items: [
        { n: 'm.p1n', d: 'm.p1d', tag: 'menu.tag_plate' },
        { n: 'm.p2n', d: 'm.p2d', tag: 'menu.tag_plate' },
        { n: 'm.p3n', d: 'm.p3d', tag: 'menu.tag_plate' }
      ]
    }
  ];

  var current = 'ko';
  var currentCat = 'red';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function t(key) {
    var dict = (window.I18N && window.I18N[current]) || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var ko = (window.I18N && window.I18N.ko) || {};
    return Object.prototype.hasOwnProperty.call(ko, key) ? ko[key] : key;
  }

  /* ---------------- language ---------------- */
  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1 || !window.I18N || !window.I18N[lang]) lang = 'ko';
    current = lang;

    var html = document.documentElement;
    html.setAttribute('lang', HTML_LANG[lang]);
    html.setAttribute('data-lang', lang);
    if (lang === 'ar') html.setAttribute('dir', 'ltr'); else html.removeAttribute('dir');

    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));

    var isRtl = (lang === 'ar');
    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
      if (isRtl) el.setAttribute('dir', 'rtl'); else el.removeAttribute('dir');
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    $$('img[data-cap]').forEach(function (img) {
      img.setAttribute('alt', t(img.getAttribute('data-cap')));
    });
    $$('[data-lang]').forEach(function (btn) {
      if (btn.tagName === 'HTML') return;
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      if (btn.getAttribute('role') === 'option') btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var cur = $('#langCurrent');
    if (cur) cur.textContent = LANG_NAME[lang];

    renderMenu();
    if (lightboxOpen) updateLightbox();

    if (persist !== false) {
      try { localStorage.setItem('dalbitjan-lang', lang); } catch (e) {}
    }
  }

  /* ---------------- menu ---------------- */
  function renderMenu() {
    var cat = MENU.filter(function (c) { return c.id === currentCat; })[0] || MENU[0];
    $$('.menu-tab').forEach(function (b) {
      var on = b.getAttribute('data-cat') === cat.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var img = $('#menuImg');
    if (img) { img.src = cat.img; img.alt = t(cat.cap); }
    var cap = $('#menuCap');
    if (cap) {
      cap.textContent = t(cat.cap);
      if (current === 'ar') cap.setAttribute('dir', 'rtl'); else cap.removeAttribute('dir');
    }
    var list = $('#menuList');
    if (!list) return;
    list.innerHTML = '';
    cat.items.forEach(function (it, i) {
      var row = document.createElement('article');
      row.className = 'menu-item';
      var no = document.createElement('span');
      no.className = 'mi-no';
      no.textContent = String(i + 1).padStart(2, '0');
      var body = document.createElement('div');
      body.className = 'mi-body';
      var h3 = document.createElement('h3');
      h3.textContent = t(it.n);
      var p = document.createElement('p');
      p.textContent = t(it.d);
      var tag = document.createElement('span');
      tag.className = 'mi-tag';
      tag.textContent = t(it.tag);
      if (current === 'ar') { h3.setAttribute('dir', 'rtl'); p.setAttribute('dir', 'rtl'); tag.setAttribute('dir', 'rtl'); }
      body.appendChild(h3); body.appendChild(p);
      row.appendChild(no); row.appendChild(body); row.appendChild(tag);
      list.appendChild(row);
    });
  }

  /* ---------------- lightbox ---------------- */
  var GAL = [];
  var lightbox = $('#lightbox');
  var lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
  var lbIdx = 0, lightboxOpen = false;

  function updateLightbox() {
    if (!GAL.length) return;
    var fig = GAL[lbIdx];
    var img = fig.querySelector('img');
    var capEl = fig.querySelector('figcaption');
    if (img && lbImg) { lbImg.src = img.getAttribute('src'); lbImg.alt = img.getAttribute('alt') || ''; }
    if (lbCap && capEl) {
      lbCap.textContent = capEl.textContent;
      if (current === 'ar') lbCap.setAttribute('dir', 'rtl'); else lbCap.removeAttribute('dir');
    }
    if (lbCount) lbCount.textContent = (lbIdx + 1) + ' / ' + GAL.length;
  }
  function openLightbox(i) {
    lbIdx = (i + GAL.length) % GAL.length;
    lightboxOpen = true;
    if (lightbox) { lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); }
    document.body.classList.add('no-scroll');
    updateLightbox();
  }
  function closeLightbox() {
    lightboxOpen = false;
    if (lightbox) { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); }
    document.body.classList.remove('no-scroll');
  }
  function stepLightbox(dir) { openLightbox(lbIdx + dir); }

  /* ---------------- copy protection (사진 저장 억제) ---------------- */
  function initCopyProtection() {
    var WM = '샘플 · 기획자 김상순';
    $$('img').forEach(function (img) {
      img.setAttribute('draggable', 'false');
      var host = img.parentElement;
      if (!host) return;
      if (host.querySelector(':scope > .img-shield')) return;
      var cs = window.getComputedStyle(host);
      if (cs.position === 'static') host.classList.add('img-shield-host');
      var sh = document.createElement('span');
      sh.className = 'img-shield';
      sh.setAttribute('aria-hidden', 'true');
      var wm = document.createElement('i');
      wm.className = 'img-wm';
      wm.textContent = WM;
      sh.appendChild(wm);
      host.appendChild(sh);
    });
    document.addEventListener('contextmenu', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('img, .img-shield')) e.preventDefault();
    });
    document.addEventListener('dragstart', function (e) {
      var t = e.target;
      if (t && (t.tagName === 'IMG' || (t.closest && t.closest('.img-shield')))) e.preventDefault();
    });
  }

  /* ---------------- init ---------------- */
  function init() {
    GAL = $$('.g-item');

    // 초기 언어: ?lang= > 저장값 > ko
    var qs = '';
    try { qs = new URLSearchParams(window.location.search).get('lang') || ''; } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem('dalbitjan-lang'); } catch (e) {}
    var initial = (SUPPORTED.indexOf(qs) !== -1) ? qs : ((saved && SUPPORTED.indexOf(saved) !== -1) ? saved : 'ko');
    applyLang(initial, false);

    // 언어 선택 드롭다운
    var picker = $('#langPicker'), langBtn = $('#langBtn');
    if (langBtn && picker) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = picker.classList.toggle('open');
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      picker.addEventListener('click', function (e) {
        var opt = e.target.closest ? e.target.closest('.lang-opt') : null;
        if (!opt) return;
        applyLang(opt.getAttribute('data-lang'));
        picker.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', function (e) {
        if (!picker.contains(e.target)) {
          picker.classList.remove('open');
          langBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    // 푸터 언어 버튼
    $$('.foot-lang-list [data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    // 메뉴 탭
    $$('.menu-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        currentCat = b.getAttribute('data-cat');
        renderMenu();
      });
    });

    // 모바일 메뉴
    var navToggle = $('#navToggle'), mobileNav = $('#mobileNav');
    if (navToggle && mobileNav) {
      navToggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', t(open ? 'nav.closeAria' : 'nav.menuAria'));
      });
      $$('a', mobileNav).forEach(function (a) {
        a.addEventListener('click', function () {
          mobileNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', t('nav.menuAria'));
        });
      });
    }

    // 헤더 스크롤 상태
    var shell = $('#topShell');
    function onScroll() {
      if (!shell) return;
      shell.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 갤러리 라이트박스
    GAL.forEach(function (fig, i) {
      fig.setAttribute('tabindex', '0');
      fig.setAttribute('role', 'button');
      fig.addEventListener('click', function () { openLightbox(i); });
      fig.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
      });
    });
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      var c = $('#lbClose'), p = $('#lbPrev'), n = $('#lbNext');
      if (c) c.addEventListener('click', closeLightbox);
      if (p) p.addEventListener('click', function () { stepLightbox(-1); });
      if (n) n.addEventListener('click', function () { stepLightbox(1); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (lightboxOpen) closeLightbox();
        var openPicker = $('#langPicker');
        if (openPicker) { openPicker.classList.remove('open'); var lb = $('#langBtn'); if (lb) lb.setAttribute('aria-expanded', 'false'); }
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (navToggle) { navToggle.setAttribute('aria-expanded', 'false'); navToggle.setAttribute('aria-label', t('nav.menuAria')); }
        }
      }
      if (!lightboxOpen) return;
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // 맨 위로
    var top = $('#toTop');
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    initCopyProtection();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
