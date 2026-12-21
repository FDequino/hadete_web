(function () {
  'use strict';

  /* ── header state ─────────────────────────────────────── */
  var header = document.getElementById('siteHeader');
  var burger = document.getElementById('burger');

  var alwaysSolid = header.dataset.alwaysSolid === 'true';
  /* the catalogue's sticky search bar/sidebar need the header's height to be
     a constant they can offset against — letting it tuck away on scroll (like
     every other page) kept leaving a gap or a mismatched patch above them */
  var noTuck = header.dataset.noTuck === 'true';
  var lastY = window.scrollY, acc = 0, tucked = false;
  function onScroll() {
    var y = Math.max(0, window.scrollY);
    var d = y - lastY;
    /* pages that open on a light background keep the solid header from the
       first pixel, otherwise the white wordmark sits on cream and vanishes */
    if (!alwaysSolid) header.classList.toggle('solid', y > 40);

    if (Math.abs(d) < 3) { lastY = y; return; }
    if ((d > 0) !== (acc > 0)) acc = 0;
    acc += d;

    if (!noTuck && !header.classList.contains('open')) {
      if (y <= 420 && tucked) { tucked = false; header.classList.remove('hidden'); acc = 0; }
      else if (!tucked && acc > 160 && y > 420) { tucked = true; header.classList.add('hidden'); acc = 0; }
      else if (tucked && acc < -110) { tucked = false; header.classList.remove('hidden'); acc = 0; }
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#primaryNav a').forEach(function (a) {
    a.addEventListener('click', function () {
      header.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ── language ───────────────────────────────────────────
     Each language has its own URL, so switching is a link, not a
     DOM rewrite. English lives at the root, Spanish under /es/. ── */
  var DICT = (window.I18N && window.I18N.DICT) || {};
  var today = new Date().getMonth() + 1;
  var selected = today;

  /* the page is already in its language; this only reaches the few
     strings the calendar builds at runtime */
  function t(key) {
    return (DICT[LANG] && DICT[LANG][key]) || '';
  }
  var IS_ES = document.documentElement.lang === 'es';
  var LANG = IS_ES ? 'es' : 'en';

  (function buildSwitch() {
    var box = document.getElementById('langSwitch');
    if (!box) return;
    var LANGS = (window.I18N && window.I18N.LANGS) || [{ code: 'en', label: 'EN', name: 'English' }];
    var here = location.pathname.split('/').pop() || 'index.html';
    var clean = here === 'index.html' ? '' : here;   // '' → forma de carpeta, sin index.html
    var up = LANG === 'en' ? '' : '../';              // English lives at root, others under /code/
    function hrefFor(code) {
      var sub = code === 'en' ? '' : code + '/';
      return (up + sub + clean) || './';
    }
    var current = LANGS.filter(function (l) { return l.code === LANG; })[0] || LANGS[0];

    var items = LANGS.map(function (l) {
      if (l.code === LANG) {
        return '<span class="on" aria-current="true" hreflang="' + l.code + '">' + l.name + '</span>';
      }
      return '<a role="menuitem" hreflang="' + l.code + '" href="' + hrefFor(l.code) + '">' + l.name + '</a>';
    }).join('');

    box.innerHTML =
      '<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language">' +
        '<span class="lang-cur">' + current.label + '</span>' +
        '<svg class="lang-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">' +
          '<path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>' +
      '<div class="lang-menu" role="menu">' + items + '</div>';

    var btn = box.querySelector('.lang-btn');
    function close() { box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  })();

  /* ── leaving for the portal: fade out first, no hard flash ── */
  (function () {
    var reduceMo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Array.prototype.slice.call(document.querySelectorAll('a[href^="https://erp.hadete.com"]'))
      .forEach(function (link) {
        link.addEventListener('click', function (e) {
          if (reduceMo || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
          e.preventDefault();
          var url = link.href;
          document.body.classList.add('leaving');
          setTimeout(function () { window.location.href = url; }, 340);
        });
      });
  })();

  /* ── harvest calendar data ────────────────────────────── */
  var CAL = {
    months: {
      en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      es: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    },
    short: {
      en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
    },
    /* a new language needs its own row labels and month names here too */
    rows: [
      { en: 'Extra virgin olive oil', es: 'Aceite de oliva extra virgen', pick: [3, 6], ship: [6, 11] },
      { en: 'Sun-dried raisins', es: 'Pasas de uva', pick: [1, 5], ship: [4, 9] },
      { en: 'Mung beans', es: 'Poroto mung', pick: [3, 5], ship: [6, 11] }
    ],
    fallback: 'en'
  };

  function calLang() { return CAL.months[LANG] ? LANG : CAL.fallback; }

  var STR = {
    en: {
      picking: 'Picking',
      loading: 'New crop ready to load',
      none: 'No new crop lands this month; we load against what is left of the last harvest.'
    }
  };

  /* ── harvest calendar ─────────────────────────────────── */
  var monthsEl = document.getElementById('calMonths');
  var rowsEl = document.getElementById('calRows');
  var readEl = document.getElementById('calRead');
  var hasCal = !!(monthsEl && rowsEl && readEl);

  function pct(n) { return (n / 12 * 100) + '%'; }

  function buildCal() {
    if (!hasCal) return;
    var cl = calLang();
    var shortNames = CAL.short[cl];

    /* month header */
    monthsEl.innerHTML = '<div class="cal-spacer"></div><div class="strip"></div>';
    var strip = monthsEl.querySelector('.strip');
    shortNames.forEach(function (name, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<b>' + name + '</b><i>' + name.charAt(0) + '</i>';
      b.setAttribute('aria-label', CAL.months[cl][i]);
      if (i + 1 === today) b.classList.add('today');
      b.addEventListener('click', function () { select(i + 1); });
      strip.appendChild(b);
    });

    /* product rows */
    rowsEl.innerHTML = '';
    CAL.rows.forEach(function (row) {
      var r = document.createElement('div');
      r.className = 'cal-row';

      var label = document.createElement('div');
      label.className = 'cal-label';
      label.textContent = row[cl] || row[CAL.fallback];

      var track = document.createElement('div');
      track.className = 'cal-track';

      var cells = document.createElement('div');
      cells.className = 'cal-cells';
      for (var i = 0; i < 12; i++) cells.appendChild(document.createElement('i'));
      track.appendChild(cells);

      track.appendChild(bar('pick', row.pick, shortNames));
      track.appendChild(bar('ship', row.ship, shortNames));

      r.appendChild(label);
      r.appendChild(track);
      rowsEl.appendChild(r);
    });

    select(selected);
  }

  function bar(kind, range, shortNames) {
    var el = document.createElement('div');
    el.className = 'bar ' + kind;
    el.style.left = pct(range[0] - 1);
    el.style.width = pct(range[1] - range[0] + 1);
    var s = document.createElement('span');
    s.textContent = shortNames[range[0] - 1] + '–' + shortNames[range[1] - 1];
    el.appendChild(s);
    return el;
  }

  function inRange(m, r) { return m >= r[0] && m <= r[1]; }

  function select(m) {
    if (!hasCal) return;
    selected = m;

    monthsEl.querySelectorAll('button').forEach(function (b, i) {
      b.classList.toggle('on', i === m - 1);
    });
    rowsEl.querySelectorAll('.cal-cells').forEach(function (cells) {
      cells.querySelectorAll('i').forEach(function (c, i) {
        c.classList.toggle('on', i === m - 1);
      });
    });

    var picking = CAL.rows.filter(function (r) { return inRange(m, r.pick); }).map(function (r) { return (r[calLang()] || r[CAL.fallback]).toLowerCase(); });
    var loading = CAL.rows.filter(function (r) { return inRange(m, r.ship); }).map(function (r) { return (r[calLang()] || r[CAL.fallback]).toLowerCase(); });

    var strings = {
      picking: t('harvest.picking') || STR.en.picking,
      loading: t('harvest.loading') || STR.en.loading,
      none: t('harvest.none') || STR.en.none
    };

    var out = [CAL.months[calLang()][m - 1] + '.'];
    if (picking.length) out.push(strings.picking + ': ' + list(picking) + '.');
    if (loading.length) out.push(strings.loading + ': ' + list(loading) + '.');
    else out.push(strings.none);

    readEl.textContent = out.join(' ');
  }

  function list(items) {
    var and = (DICT[LANG] && DICT[LANG]['list.and']) || ' and ';
    if (items.length === 1) return items[0];
    return items.slice(0, -1).join(', ') + and + items[items.length - 1];
  }

  /* ── reveal the calendar once, when it comes into view ── */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var calEl = document.getElementById('cal');
  if (calEl && !reduce && 'IntersectionObserver' in window) {
    calEl.classList.add('reveal');
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { calEl.classList.add('in'); obs.disconnect(); }
      });
    }, { threshold: .3 }).observe(calEl);
  }

  /* ── origin map follows the region you are reading ────── */
  var regions = Array.prototype.slice.call(document.querySelectorAll('.region'));
  var pins = Array.prototype.slice.call(document.querySelectorAll('.geo-map .pin'));

  function lightZone(zone) {
    pins.forEach(function (p) { p.classList.toggle('on', p.dataset.zone === zone); });
    regions.forEach(function (r) { r.classList.toggle('on', r.dataset.zone === zone); });
  }
  if (regions.length) {
    lightZone(regions[0].dataset.zone);
    regions.forEach(function (r) {
      r.addEventListener('mouseenter', function () { lightZone(r.dataset.zone); });
      r.addEventListener('focus', function () { lightZone(r.dataset.zone); });
    });
    if ('IntersectionObserver' in window) {
      var zoneObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) lightZone(e.target.dataset.zone);
        });
      }, { rootMargin: '-38% 0px -38% 0px' });
      regions.forEach(function (r) { zoneObserver.observe(r); });
    }
  }

  /* ── the steps light up as you read them ──────────────── */
  var steps = document.querySelector('.steps');
  if (steps) {
    var items = Array.prototype.slice.call(steps.children);
    if (!reduce && 'IntersectionObserver' in window) {
      steps.classList.add('stagger');
      new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { steps.classList.add('in'); obs.disconnect(); }
        });
      }, { threshold: .25 }).observe(steps);
    }
    if ('IntersectionObserver' in window) {
      var stepObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) e.target.classList.add('lit');
        });
      }, { rootMargin: '0px 0px -38% 0px' });
      items.forEach(function (li) { stepObserver.observe(li); });
    } else {
      items.forEach(function (li) { li.classList.add('lit'); });
    }
  }

  /* ── the links draw across the world as you scroll ──────
     The dots are real <circle> elements laid along each path.
     Scrolling only flips how many of them are visible, which is
     far cheaper than re-rasterising an SVG mask every frame. ── */
  var world = document.querySelector('.world .world-live');
  if (world) {
    var DOT_GAP = 7;                       /* space between dots, in viewBox units */
    var linkPaths = Array.prototype.slice.call(world.querySelectorAll('.link'));
    var places = {};
    Array.prototype.slice.call(world.querySelectorAll('.place')).forEach(function (g) {
      places[g.dataset.place] = g;
    });

    function dotify(path, r) {
      var len = path.getTotalLength();
      var n = Math.max(2, Math.round(len / DOT_GAP));
      var group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'linkdots');
      var dots = [];
      for (var i = 0; i <= n; i++) {
        var pt = path.getPointAtLength(len * i / n);
        var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', pt.x.toFixed(1));
        c.setAttribute('cy', pt.y.toFixed(1));
        c.setAttribute('r', r);
        group.appendChild(c);
        dots.push(c);
      }
      path.parentNode.insertBefore(group, path);
      path.remove();
      return { dots: dots, shown: -1 };
    }

    /* every route on the map is the same thing: a chain of dots that
       fills in as you scroll. The three contact routes go first, the
       market routes follow, but they are built and drawn identically. */
    var chains = linkPaths.map(function (path) { return dotify(path, 1.15); });
    Array.prototype.slice.call(world.querySelectorAll('.mlink')).forEach(function (path) {
      chains.push(dotify(path, 1.15));
    });

    var order = ['mvd', 'mia', 'kul'];
    var track = document.querySelector('.world-track');
    var worldOn = true;
    /* on phones the map is static: no scroll-jacking, everything drawn at once */
    var worldStatic = window.matchMedia('(max-width:860px)').matches;

    function drawLinks() {
      var b = track.getBoundingClientRect();
      var vh = window.innerHeight;
      var travel = b.height - vh * 0.85;
      var p = travel > 0 ? (vh * 0.15 - b.top) / travel : 0;
      p = Math.max(0, Math.min(1, p));

      chains.forEach(function (ch, i) {
        /* the three contact routes lead, the nine markets follow close behind */
        var from = i < 3 ? i * 0.10 : 0.30 + (i - 3) * 0.042;
        var k = Math.max(0, Math.min(1, (p - from) / 0.36));
        var want = Math.round(k * ch.dots.length);
        if (want !== ch.shown) {                       /* only touch what changed */
          var lo = Math.min(want, ch.shown < 0 ? 0 : ch.shown);
          var hi = Math.max(want, ch.shown < 0 ? ch.dots.length : ch.shown);
          for (var j = lo; j < hi; j++) {
            ch.dots[j].style.opacity = j < want ? 1 : 0;
          }
          ch.shown = want;
        }
        var g = places[order[i]];
        if (g) g.classList.toggle('lit', k > 0.9);
      });

      world.parentNode.classList.toggle('markets-in', p > 0.3);
    }

    /* the handler only runs while the map is anywhere near the screen */
    if (!worldStatic && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        worldOn = entries[0].isIntersecting;
        if (worldOn) drawLinks();
      }, { rootMargin: '200px 0px 200px 0px' }).observe(track);
    }

    /* ── hovering a destination tells you what moves there ── */
    var tip = document.getElementById('mapTip');
    var wrap = world.parentNode;
    if (tip) {
      function notes() {
        return (window.I18N && window.I18N[IS_ES ? 'MAPNOTES_ES' : 'MAPNOTES_EN']) || {};
      }
      function showTip(node) {
        var key = node.dataset.place || node.dataset.market;
        var info = notes()[key];
        if (!info) return;
        tip.innerHTML = '<b></b><span></span>';
        tip.querySelector('b').textContent = info[0];
        tip.querySelector('span').textContent = info[1];

        var c = node.querySelector('circle');
        var box = world.getBoundingClientRect();
        var pt = c.getBoundingClientRect();
        var x = pt.left - box.left + pt.width / 2;
        var y = pt.top - box.top;
        tip.style.left = Math.min(Math.max(x + 14, 8), box.width - 262) + 'px';
        tip.style.top = Math.max(y - 12, 8) + 'px';
        tip.classList.add('on');
      }
      function hideTip() { tip.classList.remove('on'); }

      Array.prototype.slice.call(world.querySelectorAll('.place, .mnode')).forEach(function (g) {
        g.addEventListener('mouseenter', function () { showTip(g); });
        g.addEventListener('mouseleave', hideTip);
      });
      wrap.addEventListener('mouseleave', hideTip);
    }

    if (worldStatic) {
      /* draw every route and light every contact at once, no scroll needed */
      chains.forEach(function (ch) {
        ch.dots.forEach(function (d) { d.style.opacity = 1; });
        ch.shown = ch.dots.length;
      });
      world.parentNode.classList.add('markets-in');
      order.forEach(function (k) { if (places[k]) places[k].classList.add('lit'); });
    } else {
      var wTicking = false;
      window.addEventListener('scroll', function () {
        if (!worldOn || wTicking) return;
        wTicking = true;
        requestAnimationFrame(function () { drawLinks(); wTicking = false; });
      }, { passive: true });
      window.addEventListener('resize', drawLinks);
      drawLinks();
    }
  }

  /* ── products come in once, quietly ───────────────────── */
  var prods = Array.prototype.slice.call(document.querySelectorAll('.prod'));
  if (prods.length && !reduce && 'IntersectionObserver' in window) {
    prods.forEach(function (el) { el.classList.add('reveal'); });
    var prodObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); prodObs.unobserve(e.target); }
      });
    }, { threshold: .12 });
    prods.forEach(function (el) { prodObs.observe(el); });
  }

  /* ── which section you are in ─────────────────────────── */
  /* links read index.html#products, not #products, so match on the hash */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#primaryNav a[href*="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute('href').split('#')[1];
      if (id) byId[id] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('current'); });
        var a = byId[e.target.id];
        if (a) a.classList.add('current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }


  /* ── WhatsApp composer ─────────────────────────────────
     The bubble used to jump straight to WhatsApp with a fixed string.
     Now it opens a small composer: the visitor sees the draft, can edit
     it, and only then leaves the site. Fewer empty chats, better first
     messages, and the send still counts as a conversion. ── */
  (function () {
    var bubble = document.querySelector('a.wa');
    var panel = document.getElementById('waPanel');
    if (!bubble || !panel) return;

    var NUMBER = '5493515902479';
    var text = document.getElementById('waText');
    var send = document.getElementById('waSend');
    var close = document.getElementById('waClose');

    var DRAFT_EN = 'Hi, Hadeté team. I would like a quote for:\n\n' +
                   '· Product:\n· Volume:\n· Destination port:\n\nThanks.';

    function draft() {
      var d = window.I18N && window.I18N.DICT &&
              window.I18N.DICT[document.documentElement.lang];
      return (d && d['wa.draft']) || DRAFT_EN;
    }

    function open_() {
      if (!text.value.trim()) text.value = draft();
      panel.hidden = false;
      requestAnimationFrame(function () { panel.classList.add('open'); });
      bubble.setAttribute('aria-expanded', 'true');
      setTimeout(function () { text.focus(); text.setSelectionRange(text.value.length, text.value.length); }, 120);
    }
    function close_() {
      panel.classList.remove('open');
      bubble.setAttribute('aria-expanded', 'false');
      setTimeout(function () { panel.hidden = true; }, 220);
    }

    bubble.setAttribute('aria-expanded', 'false');
    bubble.addEventListener('click', function (e) {
      e.preventDefault();                      /* the href stays as the no-JS fallback */
      if (panel.hidden) open_(); else close_();
    });
    close.addEventListener('click', close_);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) close_();
    });

    send.addEventListener('click', function () {
      var body = text.value.trim() || draft();
      if (window.hadeteTrack) window.hadeteTrack('contact_whatsapp', { channel: 'whatsapp' });
      window.open('https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
      close_();
    });
  })();

  /* ── product lines: tabs ──────────────────────────────────
     Progressive enhancement. The markup ships with every panel
     visible; here we switch the container into tabbed mode and
     show one line at a time. Without JS, all nine fichas render. */
  (function prodTabs() {
    var wrap = document.querySelector('.products');
    if (!wrap) return;
    var tabs = Array.prototype.slice.call(wrap.querySelectorAll('.prod-tab'));
    var panels = Array.prototype.slice.call(wrap.querySelectorAll('.prod-panel'));
    if (tabs.length < 2 || !panels.length) return;

    wrap.classList.add('js-tabs');

    function reveal(panel) {
      /* a panel hidden at load never intersected, so its .prod are still
         opacity:0 waiting for the reveal observer — light them now */
      panel.querySelectorAll('.prod.reveal').forEach(function (p) { p.classList.add('in'); });
    }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      var line = tab.getAttribute('data-line');
      panels.forEach(function (p) {
        var on = p.getAttribute('data-line') === line;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
        if (on) reveal(p);
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });

    var initial = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    select(initial, false);
  })();

  /* ── catalogue page ───────────────────────────────────── */
  (function catalogue() {
    var grid = document.getElementById('catGrid');
    var CAT = window.CATALOG;
    if (!grid || !CAT) return;

    var procGrid = document.getElementById('catProcGrid');
    var proc = document.getElementById('catProc');
    var empty = document.getElementById('catEmpty');
    var countEl = document.getElementById('catCount');
    var gateLocked = document.getElementById('catGateLocked');
    var gateOpen = document.getElementById('catGateOpen');
    var oilFacetSize = document.getElementById('oilFacetSize');
    var detailEl = document.getElementById('catDetail');
    var searchRowEl = document.querySelector('.cat-search-row');
    var browseLayoutEl = document.querySelector('.cat-browse-layout');

    /* "how do you want it" is one control for the whole catalogue: bulk
       (the other eight products, in bulk terms — the oil line has no bulk
       "how do you want it" is multi-select: any combination of bulk/Hadeté
       brand/private label can be checked at once, and the grid shows the
       union of whatever's checked — every active product carries its own
       card per mode (see expandVariants), so this is a plain membership
       test, not an exclusive choice */
    var state = { line: 'all', modes: { bulk: false, hadete: true, retail: false }, q: '', facet: { size: 'all' } };
    var pendingProduct = null;
    var UNLOCK_KEY = 'hadete-catalog-unlock';
    var unlocked = false;
    try { unlocked = localStorage.getItem(UNLOCK_KEY) === '1'; } catch (e) {}

    /* English lives at the call site, exactly like CAL.rows above;
       Spanish comes from DICT.es when the page is the /es/ build. */
    function tt(key, en) { return (LANG === 'es' && t(key)) || en; }

    function lbl(key) {
      if (LANG === 'es') {
        var v = DICT.es && DICT.es['l.' + key];
        if (v) return v;
      }
      return (CAT.LABELS_EN && CAT.LABELS_EN[key]) || key;
    }

    var LINES = {
      oils: ['line.oils', 'Olives & oils'],
      nuts: ['line.nuts', 'Nuts & dried'],
      pulses: ['line.pulses', 'Pulses'],
      spices: ['line.spices', 'Spices'],
      industrial: ['line.industrial', 'Industrialised']
    };
    function lineLabel(line) {
      var m = LINES[line];
      return m ? tt(m[0], m[1]) : line;
    }

    function pend(v) { return v.charAt(0) === '[' ? ' class="cat-pend"' : ''; }

    function quickFacts() {
      var rows = [
        ['moq', CAT.MOQ[LANG]],
        ['incoterm', CAT.INCOTERM[LANG]],
        ['leadtime', CAT.LEAD_TIME[LANG]]
      ];
      return '<dl class="cat-quick">' + rows.map(function (r) {
        return '<div><dt>' + lbl(r[0]) + '</dt><dd' + pend(r[1]) + '>' + r[1] + '</dd></div>';
      }).join('') + '</dl>';
    }

    function photo(p) {
      return photoMarkup(p.img, p.alt[LANG]);
    }

    function photoMarkup(img, alt) {
      if (!img) {
        return '<span class="cat-ph-pending">' + tt('cat.photo.pending', 'Photo coming soon') + '</span>';
      }
      /* root-absolute: this same markup renders at both /catalog.html and
         /es/catalog.html, and a page-relative path would break on the second */
      var base = '/assets/r/' + img;
      var sizes = '(max-width:599px) 100vw, (max-width:979px) 50vw, 33vw';
      return '<picture>' +
        '<source type="image/avif" sizes="' + sizes + '" srcset="' + base + '-440.avif 440w, ' + base + '-700.avif 700w, ' + base + '-900.avif 900w">' +
        '<source type="image/webp" sizes="' + sizes + '" srcset="' + base + '-440.webp 440w, ' + base + '-700.webp 700w, ' + base + '-900.webp 900w">' +
        '<img src="' + base + '-700.jpg" sizes="' + sizes + '" srcset="' + base + '-440.jpg 440w, ' + base + '-700.jpg 700w, ' + base + '-900.jpg 900w" ' +
        'alt="' + alt + '" loading="lazy" decoding="async" width="900" height="900">' +
        '</picture>';
    }

    function card(p) {
      /* every active product is variant-based now, where p.bulk === p.retail
         already (one fixed set of rows per mode/size/variety combination);
         kept as two fields only so an archived flat product still renders
         correctly if it's ever brought back */
      var rows = p.retail || p.bulk;
      var valueIndex = LANG === 'es' ? 2 : 1;
      var btn;
      if (!p.spec) {
        btn = '<button class="cat-btn cat-btn--off" type="button" disabled>' + tt('cat.btn.prep', 'Spec in preparation') + '</button>';
      } else {
        btn = '<button class="cat-btn js-cat-spec" type="button" data-id="' + p.id + '" data-pdf="' + p.pdf + '">' +
          (unlocked ? tt('cat.btn.download', 'Download spec') : tt('cat.btn.spec', 'Specification')) + '</button>';
      }
      var quoteSubject = encodeURIComponent('Quote request — ' + p.name.en);
      return '<article class="cat-card" id="cat-' + p.id + '" data-line="' + p.line + '">' +
        '<div class="cat-ph' + (p.img ? '' : ' cat-ph--none') + '">' + photo(p) + '<span class="cat-tag">' + p.key[LANG] + '</span></div>' +
        '<div class="cat-body">' +
          '<div class="cat-line">' + lineLabel(p.line) + '</div>' +
          '<h2>' + p.name[LANG] + '</h2>' +
          '<div class="cat-sci">' + p.sci + '</div>' +
          quickFacts() +
          '<details class="cat-spec"><summary>' + tt('cat.btn.spec', 'Specification') +
            ' <span class="cat-arrow" aria-hidden="true">&#9662;</span></summary><dl>' +
            rows.map(function (r) {
              var val = r[valueIndex];
              return '<div><dt>' + lbl(r[0]) + '</dt><dd' + pend(val) + '>' + val + '</dd></div>';
            }).join('') +
          '</dl></details>' +
          '<div class="cat-acts">' +
            '<a class="cat-btn cat-btn--prim" href="mailto:sales@hadete.com?subject=' + quoteSubject + '">' + tt('hero.cta', 'Request a quotation') + '</a>' +
            btn +
          '</div>' +
        '</div></article>';
    }

    /* a product that carries `variants` (brand → size → variety) instead of
       flat `bulk`/`retail` rows — only `oil` today — expands into one flat,
       independent product per combination, rendered by the same card() as
       everything else; the pattern stays generic for future products. */
    function expandVariants(p) {
      var out = [];
      var common = p.variants.specCommon;
      p.variants.brands.forEach(function (brand) {
        /* bulk has one generic "size" (there's no 500/250 ml equivalent for
           a flexitank), so naming it after the brand again would just repeat
           "Bulk, Bulk" — only hadete/retail sizes are worth naming */
        var showSize = brand.id !== 'bulk';
        brand.sizes.forEach(function (size) {
          size.varieties.forEach(function (variety) {
            var rowKey = size.rowKey || 'netweight';
            var rows = [
              ['origin', variety.origin.en, variety.origin.es],
              [rowKey, size.netweight.en, size.netweight.es]
            ].concat(common);
            out.push({
              id: p.id + '-' + brand.id + '-' + variety.id + '-' + size.id,
              line: p.line,
              spec: !!variety.pdf,
              pdf: variety.pdf,
              img: variety.img || size.img,
              alt: variety.alt || size.alt,
              name: {
                en: variety.name.en + ' — ' + brand.label.en + (showSize ? ', ' + size.label.en : ''),
                es: variety.name.es + ' — ' + brand.label.es + (showSize ? ', ' + size.label.es : '')
              },
              sci: p.variants.genus + ' · ' + variety.name.en,
              key: variety.name,
              bulk: rows,
              retail: rows,
              mode: brand.id,
              oilSize: p.line === 'oils' ? size.id : undefined
            });
          });
        });
      });
      return out;
    }

    var FLAT = CAT.PRODUCTS.filter(function (p) { return !p.archived; }).reduce(function (acc, p) {
      return acc.concat(p.variants ? expandVariants(p) : [p]);
    }, []);

    var FLAT_BY_ID = {};
    FLAT.forEach(function (p) { FLAT_BY_ID[p.id] = p; });

    function wireSpecButtons(root) {
      Array.prototype.forEach.call(root.querySelectorAll('.js-cat-spec'), function (b) {
        b.addEventListener('click', function () {
          var info = { id: b.getAttribute('data-id'), pdf: b.getAttribute('data-pdf') };
          if (unlocked) { downloadSheet(info); return; }
          pendingProduct = info;
          var gateBtn = document.getElementById('catGateBtn');
          if (gateBtn) {
            gateBtn.setAttribute('data-i18n', 'cat.gate.btn.view');
            gateBtn.textContent = tt('cat.gate.btn.view', 'View sheet');
          }
          var gate = document.getElementById('catGate');
          if (gate) gate.scrollIntoView({ behavior: 'smooth', block: 'center' });
          var mail = document.getElementById('catMail');
          if (mail) mail.focus({ preventScroll: true });
        });
      });
    }

    function matchesFilters(p) {
      if (state.q && p.name[LANG].toLowerCase().indexOf(state.q) === -1) return false;
      if (p.mode && !state.modes[p.mode]) return false;
      if (p.oilSize && state.facet.size !== 'all' && p.oilSize !== state.facet.size) return false;
      return true;
    }

    function draw() {
      /* the oil-only size facet would otherwise sit there doing nothing while
         browsing an unrelated category, which reads as "the filters are broken" */
      var showOilFacets = state.line === 'all' || state.line === 'oils';
      if (oilFacetSize) oilFacetSize.hidden = !showOilFacets;

      var main = FLAT.filter(function (p) {
        return p.line !== 'industrial' && (state.line === 'all' || state.line === p.line) && matchesFilters(p);
      });
      var procItems = FLAT.filter(function (p) { return p.line === 'industrial' && matchesFilters(p); });
      var showProc = (state.line === 'all' || state.line === 'industrial') && procItems.length > 0;

      grid.innerHTML = main.map(card).join('');
      if (procGrid) procGrid.innerHTML = procItems.map(card).join('');
      if (proc) proc.hidden = !showProc;
      if (empty) empty.hidden = !(main.length === 0 && !showProc);

      var n = main.length + (showProc ? procItems.length : 0);
      if (countEl) {
        countEl.textContent = n + ' ' + tt(n === 1 ? 'cat.count.one' : 'cat.count.many', n === 1 ? 'product' : 'products');
      }

      wireSpecButtons(grid);
      if (procGrid) wireSpecButtons(procGrid);
      wireCardClicks(grid);
      if (procGrid) wireCardClicks(procGrid);
    }

    function wireCardClicks(root) {
      Array.prototype.forEach.call(root.querySelectorAll('.cat-card'), function (el) {
        var id = el.id.replace(/^cat-/, '');
        Array.prototype.forEach.call(el.querySelectorAll('.cat-ph, h2'), function (hot) {
          hot.style.cursor = 'pointer';
          hot.addEventListener('click', function () { openDetail(id); });
        });
      });
    }

    function renderDetail(p) {
      var rows = p.retail || p.bulk;
      var valueIndex = LANG === 'es' ? 2 : 1;
      var quoteSubject = encodeURIComponent('Quote request — ' + p.name.en);
      var btn;
      if (!p.spec) {
        btn = '<button class="cat-btn cat-btn--off" type="button" disabled>' + tt('cat.btn.prep', 'Spec in preparation') + '</button>';
      } else {
        btn = '<button class="cat-btn js-cat-spec" type="button" data-id="' + p.id + '" data-pdf="' + p.pdf + '">' +
          (unlocked ? tt('cat.btn.download', 'Download spec') : tt('cat.btn.spec', 'Specification')) + '</button>';
      }
      return '<a class="cat-detail-back" href="catalog.html" id="catDetailBack">&larr; ' + tt('cat.detail.back', 'Back to catalogue') + '</a>' +
        '<div class="cat-detail-in">' +
          '<div class="cat-detail-ph' + (p.img ? '' : ' cat-ph--none') + '">' + photoMarkup(p.img, p.alt[LANG]) + '</div>' +
          '<div class="cat-detail-body">' +
            '<div class="cat-line">' + lineLabel(p.line) + '</div>' +
            '<h1>' + p.name[LANG] + '</h1>' +
            '<div class="cat-sci">' + p.sci + '</div>' +
            quickFacts() +
            '<dl class="cat-detail-spec">' +
              rows.map(function (r) {
                var val = r[valueIndex];
                return '<div><dt>' + lbl(r[0]) + '</dt><dd' + pend(val) + '>' + val + '</dd></div>';
              }).join('') +
            '</dl>' +
            '<div class="cat-acts">' +
              '<a class="cat-btn cat-btn--prim" href="mailto:sales@hadete.com?subject=' + quoteSubject + '">' + tt('hero.cta', 'Request a quotation') + '</a>' +
              btn +
            '</div>' +
          '</div>' +
        '</div>';
    }

    function openDetail(id) {
      var p = FLAT_BY_ID[id];
      if (!p || !detailEl) return;
      detailEl.innerHTML = renderDetail(p);
      wireSpecButtons(detailEl);
      var back = document.getElementById('catDetailBack');
      if (back) back.addEventListener('click', function (e) { e.preventDefault(); closeDetail(true); });
      if (browseLayoutEl) browseLayoutEl.hidden = true;
      if (searchRowEl) searchRowEl.hidden = true;
      detailEl.hidden = false;
      try { history.pushState({ catDetail: id }, '', '?p=' + id); } catch (e) {}
      window.scrollTo(0, 0);
    }

    function closeDetail(pushState) {
      if (detailEl) detailEl.hidden = true;
      if (browseLayoutEl) browseLayoutEl.hidden = false;
      if (searchRowEl) searchRowEl.hidden = false;
      if (pushState) { try { history.pushState({}, '', location.pathname); } catch (e) {} }
    }

    window.addEventListener('popstate', function () {
      var id = null;
      try { id = new URLSearchParams(location.search).get('p'); } catch (e) {}
      if (id && FLAT_BY_ID[id]) openDetail(id); else closeDetail(false);
    });

    function downloadSheet(info) {
      if (!info || !info.pdf) return;
      if (window.hadeteTrack) window.hadeteTrack('download_datasheet', { product: info.id, language: document.documentElement.lang });
      window.open(info.pdf, '_blank', 'noopener');
    }

    function gateSync() {
      if (gateLocked) gateLocked.hidden = unlocked;
      if (gateOpen) gateOpen.hidden = !unlocked;
    }

    function setUnlocked(v) {
      unlocked = v;
      try { localStorage.setItem(UNLOCK_KEY, v ? '1' : '0'); } catch (e) {}
      gateSync();
      draw();
    }

    var searchInput = document.getElementById('catSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value.trim().toLowerCase();
        draw();
      });
    }

    /* filters sit behind a toggle on a phone (so the grid isn't pushed far
       below the fold); always open at desktop width regardless of this */
    var filtersToggle = document.getElementById('catFiltersToggle');
    var sidebarEl = document.getElementById('catSidebar');
    if (filtersToggle && sidebarEl) {
      filtersToggle.addEventListener('click', function () {
        var open = sidebarEl.classList.toggle('is-open');
        filtersToggle.setAttribute('aria-expanded', String(open));
      });
    }

    /* switching to a shorter result set otherwise leaves the viewport
       wherever it was — past the new, shorter page — which reads as being
       dumped at the bottom instead of at the results. Pin the sticky
       search bar back to the top of the viewport after any filter change. */
    function scrollToResults() {
      /* targets #catBrowse itself, not the sticky search bar inside it —
         once a sticky element is actually stuck, its own bounding rect sits
         at the viewport top regardless of real scroll position, so asking
         a sticky element to scrollIntoView can look like a no-op */
      var el = document.getElementById('catBrowse');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function closeFiltersPanel() {
      if (sidebarEl && sidebarEl.classList.contains('is-open')) {
        sidebarEl.classList.remove('is-open');
        if (filtersToggle) filtersToggle.setAttribute('aria-expanded', 'false');
      }
    }

    Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-line]'), function (c) {
      c.addEventListener('click', function () {
        state.line = c.getAttribute('data-line');
        Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-line]'), function (o) {
          o.setAttribute('aria-pressed', String(o === c));
        });
        draw();
        closeFiltersPanel();
        scrollToResults();
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-group]'), function (b) {
      b.addEventListener('click', function () {
        var group = b.getAttribute('data-group');
        var val = b.getAttribute('data-val');
        state.facet[group] = val;
        Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-group="' + group + '"]'), function (o) {
          o.setAttribute('aria-pressed', String(o === b));
        });
        draw();
        scrollToResults();
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-mode]'), function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-mode');
        state.modes[m] = !state.modes[m];
        b.setAttribute('aria-pressed', String(state.modes[m]));
        draw();
        scrollToResults();
      });
    });

    var gateForm = document.getElementById('catGateForm');
    if (gateForm) {
      gateForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameField = document.getElementById('catName');
        var name = nameField ? nameField.value.trim() : '';
        var mail = document.getElementById('catMail');
        var email = mail ? mail.value.trim() : '';
        if (!email) return;
        /* soft gate: the download never waits on this request */
        fetch('/lead-proxy.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name,
            email: email,
            product: (pendingProduct && pendingProduct.id) || '',
            language: document.documentElement.lang,
            source: 'catalog'
          })
        }).catch(function () {});
        setUnlocked(true);
        if (pendingProduct) {
          downloadSheet(pendingProduct);
          pendingProduct = null;
          var gateBtn = document.getElementById('catGateBtn');
          if (gateBtn) {
            gateBtn.setAttribute('data-i18n', 'cat.gate.btn');
            gateBtn.textContent = tt('cat.gate.btn', 'Unlock');
          }
        }
      });
    }

    gateSync();
    draw();

    /* a link can skip straight to one side (?mode=bulk / ?mode=retail), or
       straight to a single product's detail (?p=<id>, set by openDetail) */
    (function initFromUrl() {
      var params = null;
      try { params = new URLSearchParams(location.search); } catch (e) {}
      var urlMode = params && params.get('mode');
      if (urlMode && state.modes.hasOwnProperty(urlMode)) {
        Object.keys(state.modes).forEach(function (m) { state.modes[m] = m === urlMode; });
        Array.prototype.forEach.call(document.querySelectorAll('.cat-fbtn[data-mode]'), function (o) {
          o.setAttribute('aria-pressed', String(o.getAttribute('data-mode') === urlMode));
        });
        draw();
      }
      var urlProduct = params && params.get('p');
      if (urlProduct && FLAT_BY_ID[urlProduct]) openDetail(urlProduct);
    })();
  })();

  /* ── contact form (home) ──────────────────────────────── */
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var defaultView = document.getElementById('contactFormDefault');
    var sentView = document.getElementById('contactFormSent');
    var err = {
      en: "Couldn't send it — please email sales@hadete.com directly.",
      es: 'No pudimos enviarlo — escribinos directo a sales@hadete.com.'
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.querySelector('[name="_honey"]').value) return;

      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      var data = {};
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.name === '_honey') return;
        data[el.name] = el.value;
      });
      data.language = document.documentElement.lang;

      fetch('/lead-proxy.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error('bad status');
        return r.json();
      }).then(function (j) {
        if (!j || !j.ok) throw new Error('not ok');
        if (defaultView) {
          defaultView.classList.add('cf-fade');
          setTimeout(function () {
            defaultView.hidden = true;
            if (sentView) {
              sentView.hidden = false;
              sentView.classList.add('cf-fade');
              void sentView.offsetWidth;
              sentView.classList.remove('cf-fade');
            }
          }, 250);
        } else if (sentView) {
          sentView.hidden = false;
        }
      }).catch(function () {
        if (btn) btn.disabled = false;
        window.alert(err[document.documentElement.lang] || err.en);
      });
    });
  })();

  /* ── boot ─────────────────────────────────────────────── */
  if (hasCal) buildCal();

  /* first visit only: send a Spanish-speaking browser to /es/ once */
  (function suggestLang() {
    if (IS_ES) return;
    var seen = null;
    try { seen = sessionStorage.getItem('hadete-lang-seen'); } catch (e) {}
    if (seen) return;
    try { sessionStorage.setItem('hadete-lang-seen', '1'); } catch (e) {}
    if ((navigator.language || '').slice(0, 2).toLowerCase() !== 'es') return;
    /* /c es el redirector fijo del QR de las tarjetas: su referrer es del
       propio sitio, pero el visitante nunca vio ni eligió un idioma ahí,
       así que no cuenta como "ya navegó por hadete.com" */
    var fromCard = /\/c\/?(?:$|[?#])/.test(document.referrer);
    if (document.referrer && document.referrer.indexOf(location.host) > -1 && !fromCard) return;
    var here = location.pathname.split('/').pop() || 'index.html';
    var clean = here === 'index.html' ? '' : here;
    location.replace('es/' + clean + location.search + location.hash);
  })();
})();
