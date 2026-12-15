/* Promake Studio site: rendering, routing, scroll and the small interactions.
   Content lives in data.js. The 3D sculpture lives in scene.js. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return String(n).padStart(2, '0'); };

  /* ---------- Scene bridge (scene.js is a module and loads last) ---------- */
  var queue = [];
  function scene(fn, arg) {
    if (window.SCENE) window.SCENE[fn](arg); else queue.push([fn, arg]);
  }
  window.addEventListener('scene:ready', function () { queue.forEach(function (q) { window.SCENE[q[0]](q[1]); }); queue = []; });

  /* ---------- Colour helpers ---------- */
  function lum(hex) {
    var c = hex.replace('#', '');
    var rgb = [0, 2, 4].map(function (i) { var v = parseInt(c.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  function inkOn(hex) { return lum(hex) > 0.35 ? '#0c0c0d' : '#f4f2ed'; }

  /* ---------- Render: home ---------- */
  var FEATURED = ['srikamatchi', 'elan', 'tngts', 'vanam'];
  function storyById(id) { for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i]; return null; }
  function idx(s) { return STORIES.indexOf(s); }

  $('#home-cases').innerHTML = FEATURED.map(function (id, n) {
    var s = storyById(id), i = idx(s);
    return '<li class="case rv' + (n % 2 ? ' alt' : '') + '"><a href="#work/' + s.id + '" data-tilt>' +
      '<div class="case-img"><img src="assets/work/' + s.imgs[0][0] + '" alt="' + esc(s.imgs[0][1]) + '" loading="lazy">' +
      '<span class="case-tag mono">' + pad(i + 1) + ' / ' + esc(s.sector) + '</span>' +
      '<span class="case-q">' + esc(s.q) + '</span>' +
      '<span class="case-sw">' + s.colours.map(function (c) { return '<i style="background:' + c[0] + '"></i>'; }).join('') + '</span></div>' +
      '<div class="case-meta"><b>' + esc(s.name) + '</b><span class="mono muted">' + esc(s.scope) + '</span><span class="arr">↗</span></div>' +
      '</a></li>';
  }).join('');

  function svcHTML(open) {
    return SERVICES.map(function (s, i) {
      return '<li class="rv"><button type="button" class="svc-row" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="mono n">' + pad(i + 1) + '</span><span class="svc-name">' + esc(s.n) + '</span><span class="svc-d">' + esc(s.d) + '</span><span class="plus" aria-hidden="true"></span></button>' +
        '<div class="svc-body"><ul>' + s.l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></li>';
    }).join('');
  }
  $('#home-svc').innerHTML = svcHTML(false);
  $('#studio-svc').innerHTML = svcHTML(true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.svc-row'); if (!b) return;
    b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });

  var stepsHTML = STEPS.map(function (s, i) {
    return '<li class="rv"><span class="mono">' + pad(i + 1) + ' / ' + esc(s.n) + '</span><h3>' + esc(s.h) + '</h3><p>' + esc(s.d) + '</p><ul>' + s.l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></li>';
  }).join('');
  $('#home-steps').innerHTML = stepsHTML;
  $('#studio-steps').innerHTML = stepsHTML;

  $('#beliefs').innerHTML = BELIEFS.map(function (b, i) {
    return '<li class="rv"><span class="shape s' + i + '" aria-hidden="true"></span><span class="mono">' + pad(i + 1) + '</span><h3>' + esc(b.h) + '</h3><p>' + esc(b.d) + '</p></li>';
  }).join('');

  /* Clients: Panko-style cards in two opposite marquees */
  var cl = [];
  CLIENTS.forEach(function (n, i) { if (n) cl.push({ n: n, i: i, ours: OURS.indexOf(n) >= 0 }); });
  function card(c, k) {
    return '<div class="ccard' + (c.ours ? ' ours' : '') + '" title="' + esc(c.n) + (c.ours ? ' · ' + OURS_NOTE : '') + '"><span class="ccard-n">' + esc(c.n) + '</span><span class="mono">' + pad(k + 1) + '</span><img src="assets/clients/c' + pad(c.i) + '.png" alt="' + esc(c.n) + '" loading="lazy"></div>';
  }
  var half = Math.ceil(cl.length / 2);
  [['#clients-a', cl.slice(0, half), 0], ['#clients-b', cl.slice(half), half]].forEach(function (m) {
    var html = m[1].map(function (c, k) { return card(c, m[2] + k); }).join('');
    $(m[0]).innerHTML = '<div class="mtrack">' + html + '</div><div class="mtrack" aria-hidden="true">' + html + '</div>';
  });

  $('#marks').innerHTML = MARKS.map(function (m) {
    return '<figure class="rv"><div class="m-img"><img src="assets/clients/' + m[0] + '.png" alt="' + esc(m[1]) + ' logo" loading="lazy"></div><figcaption><b>' + esc(m[1]) + '</b><span class="mono muted">' + esc(m[2]) + ' · Logo</span></figcaption></figure>';
  }).join('');

  /* Posts */
  function postHTML(p) {
    var tryIt = /Colour|Layout|Type/.test(p.tag) ? '<a class="try mono" href="#playground">Try it in the Playground ↗</a>' : '';
    return '<article class="post rv" data-tag="' + p.tag + '"><div class="art" aria-hidden="true">' + (ART[p.art] || '') + '</div><div class="body"><p class="mono k"><span>' + p.tag + '</span><span>30 sec read</span></p><h3>' + esc(p.t) + '</h3><p>' + esc(p.b) + '</p><p class="rule">' + p.r + '</p>' + tryIt + '</div></article>';
  }
  $('#all-posts').innerHTML = POSTS.map(postHTML).join('');
  $('#home-posts').innerHTML = [POSTS[2], POSTS[4], POSTS[7]].map(postHTML).join('');
  $('#blog-filter').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('#all-posts .post').forEach(function (p) { p.hidden = !(b.dataset.f === 'all' || p.dataset.tag === b.dataset.f); });
  });

  /* ---------- Work index with a floating peek ---------- */
  $('#work-index').innerHTML = STORIES.map(function (s, i) {
    return '<li class="rv"><a href="#work/' + s.id + '" data-img="assets/work/' + s.imgs[0][0] + '" data-c="' + s.colours[0][0] + '">' +
      '<span class="mono n">' + pad(i + 1) + '</span><span class="w-name">' + esc(s.name) + '</span><span class="w-q">' + esc(s.q) + '</span>' +
      '<span class="w-sec mono muted">' + esc(s.sector) + '</span><span class="w-sw">' + s.colours.map(function (c) { return '<i style="background:' + c[0] + '"></i>'; }).join('') + '</span></a></li>';
  }).join('');
  var peek = $('#peek'), peekImg = $('img', peek), px = 0, py = 0, tx = 0, ty = 0, peekOn = false;
  $('#work-index').addEventListener('pointerover', function (e) {
    var a = e.target.closest('a'); if (!a || e.pointerType === 'touch') return;
    peekImg.src = a.dataset.img; peek.classList.add('on'); peekOn = true;
  });
  $('#work-index').addEventListener('pointerleave', function () { peek.classList.remove('on'); peekOn = false; });
  window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function follow() {
    px += (tx - px) * 0.14; py += (ty - py) * 0.14;
    if (peekOn) peek.style.transform = 'translate(' + px + 'px,' + py + 'px) translate(-50%,-50%) rotate(' + ((tx - px) * 0.05) + 'deg)';
    requestAnimationFrame(follow);
  })();

  /* ---------- Story template ---------- */
  function renderStory(s) {
    var i = idx(s), n = STORIES[(i + 1) % STORIES.length];
    var words = (s.lead + s.story + s.logo + s.parts.join(' ') + s.colours.join(' ')).split(/\s+/).length;
    var mins = Math.max(1, Math.round(words / 160 + 0.4));
    var shots = s.imgs.slice(1).map(function (im) { return '<figure class="rv"><img src="assets/work/' + im[0] + '" alt="' + esc(im[1]) + '" loading="lazy"></figure>'; }).join('');
    var ch = 0;
    function chapter(title, body) { ch++; return '<section class="chapter" data-scene="drift"><div class="wrap ch-grid"><p class="mono ch-l">' + pad(ch) + ' / ' + title + '</p><div class="ch-r">' + body + '</div></div></section>'; }
    $('#story').innerHTML =
      '<header class="story-hero" data-scene="story"><div class="hero-drag" data-drag></div><div class="wrap">' +
        '<p class="kicker"><span>Story ' + pad(i + 1) + ' / ' + pad(STORIES.length) + '</span><a href="#work" class="back">← All stories</a></p>' +
        '<h1 class="mega story-name">' + esc(s.name) + '</h1>' +
        '<p class="story-q">' + esc(s.q) + '</p>' +
        '<dl class="meta"><div><dt class="mono">Sector</dt><dd>' + esc(s.sector) + '</dd></div><div><dt class="mono">Scope</dt><dd>' + esc(s.scope) + '</dd></div><div><dt class="mono">Read</dt><dd>' + mins + ' min</dd></div><div><dt class="mono">Palette</dt><dd class="dots">' + s.colours.map(function (c) { return '<i style="background:' + c[0] + '"></i>'; }).join('') + '</dd></div></dl>' +
      '</div></header>' +
      '<figure class="story-cover wrap rv"><img src="assets/work/' + s.imgs[0][0] + '" alt="' + esc(s.imgs[0][1]) + '"></figure>' +
      chapter('The story', '<p class="lead">' + esc(s.lead) + '</p><p>' + esc(s.story) + '</p>') +
      chapter('Why the logo', '<p class="lead">' + esc(s.logo) + '</p><ol class="parts">' + s.parts.map(function (p, k) { return '<li class="rv"><span class="mono">' + pad(k + 1) + '</span><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ol>') +
      chapter('Why the colours', '<p class="lead">Tap a colour to copy it. Watch the sculpture wear it.</p>') +
      '<div class="bands">' + s.colours.map(function (c) { return '<button type="button" class="band rv" data-hex="' + c[0] + '" style="--c:' + c[0] + ';--ink:' + inkOn(c[0]) + '"><span class="mono hex">' + c[0] + '</span><b>' + esc(c[1]) + '</b><span class="why">' + esc(c[2]) + '</span><span class="copy mono">Copy</span></button>'; }).join('') + '</div>' +
      (shots ? chapter('What we made', '<div class="shots">' + shots + '</div>') : '') +
      '<a class="next-story" href="#work/' + n.id + '" data-scene="story"><div class="wrap"><span class="mono">Next story · ' + esc(n.sector) + '</span><b class="mega">' + esc(n.name) + ' <span class="arr">↗</span></b><span class="q">' + esc(n.q) + '</span></div></a>';
    scene('palette', s.colours.map(function (c) { return c[0]; }));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.band'); if (!b) return;
    var hex = b.dataset.hex, done = function () { b.classList.add('copied'); $('.copy', b).textContent = 'Copied'; setTimeout(function () { b.classList.remove('copied'); $('.copy', b).textContent = 'Copy'; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, done); else done();
    if (window.SCENE) { var cols = $$('.band').map(function (x) { return x.dataset.hex; }); var k = cols.indexOf(hex); cols.unshift(cols.splice(k, 1)[0]); scene('palette', cols); }
  });

  /* ---------- Router ---------- */
  var VIEWS = ['home', 'work', 'studio', 'playground', 'lab', 'blog'];
  var first = true, currentView = null;
  function route() {
    var h = (location.hash || '#home').slice(1);
    if (h === 'contact') {
      if (!currentView) { first = false; currentView = 'home'; $$('.view').forEach(function (v) { v.hidden = v.dataset.view !== 'home'; }); setupView(); }
      $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); closeMenu(); return;
    }
    if (h === 'main') return;
    var parts = h.split('/'), view = parts[0], story = null;
    if (view === 'work' && parts[1]) { story = storyById(parts[1]); view = story ? 'story' : 'work'; }
    if (view !== 'story' && VIEWS.indexOf(view) < 0) view = 'home';
    var key = view + (story ? '/' + story.id : '');
    if (key === currentView) return;
    var label = story ? story.name : ({ home: 'Promake', work: 'Work', studio: 'Studio', playground: 'Playground', lab: 'Brand Lab', blog: 'Blog' })[view];
    var swap = function () {
      $$('.view').forEach(function (v) { v.hidden = v.dataset.view !== view; });
      if (story) renderStory(story); else scene('palette', null);
      $$('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === view || (view === 'story' && a.dataset.nav === 'work')); });
      window.scrollTo(0, 0);
      document.title = (story ? story.name + ' · ' : view === 'home' ? '' : label + ' · ') + 'Promake Studio';
      currentView = key;
      closeMenu();
      setupView();
    };
    if (first || reduce) { first = false; swap(); return; }
    var w = $('#wipe'); $('#wipe-label').textContent = view === 'home' ? '' : label; w.classList.toggle('is-home', view === 'home');
    w.classList.remove('out'); w.classList.add('in');
    setTimeout(function () { swap(); w.classList.remove('in'); w.classList.add('out'); }, 520);
  }
  window.addEventListener('hashchange', route);

  /* ---------- Per-view setup: reveals, scene sections, word scrub, counts ---------- */
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  function setupView() {
    $$('.rv:not(.in)').forEach(function (el) { io.observe(el); });
    sceneSections = $$('[data-scene]').filter(function (el) { return el.offsetParent !== null || el.closest('.view:not([hidden])') || el.id === 'contact'; });
    wordEls = $$('[data-words]').filter(function (el) { return !el.closest('[hidden]'); });
    lastScene = null;
    onScroll();
    $$('.count').forEach(function (c) { if (!c.closest('[hidden]')) countUp(c); });
  }

  var sceneSections = [], wordEls = [], lastScene = null;
  function onScroll() {
    var mid = window.innerHeight * 0.45, pick = null;
    for (var i = 0; i < sceneSections.length; i++) {
      var r = sceneSections[i].getBoundingClientRect();
      if (r.height && r.top <= mid && r.bottom > mid) { pick = sceneSections[i]; }
    }
    var name = pick ? pick.dataset.scene : 'drift';
    if (name !== lastScene) { lastScene = name; scene('set', name); }
    wordEls.forEach(function (el) {
      var r = el.getBoundingClientRect(), p = (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35);
      var ws = el._w, n = Math.round(Math.max(0, Math.min(1, p)) * ws.length);
      for (var k = 0; k < ws.length; k++) ws[k].classList.toggle('lit', k < n);
    });
    var bar = $('#top'); bar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* Split [data-words] into spans once */
  $$('[data-words]').forEach(function (el) {
    var out = [];
    (function walk(node, wrapEm) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) c.textContent.split(/(\s+)/).forEach(function (w) { if (!w) return; out.push(/\s+/.test(w) ? w : '<span class="w' + (wrapEm ? ' em' : '') + '">' + esc(w) + '</span>'); });
        else walk(c, wrapEm || c.tagName === 'EM');
      });
    })(el, false);
    el.innerHTML = out.join('');
    el._w = $$('.w', el);
    if (reduce) el._w.forEach(function (w) { w.classList.add('lit'); });
  });

  function countUp(el) {
    if (el._done) return; el._done = true;
    var to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    if (reduce) { el.textContent = to + suf; return; }
    (function step(t) { var p = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(step); })(t0);
  }

  /* ---------- Hero chip, weird button, scene pops ---------- */
  var CHIPS = ['logos', 'posters', 'packaging', 'reels', 'podcasts', 'websites', 'campaigns'], ci = 0, chip = $('#chip');
  if (!reduce) setInterval(function () {
    ci = (ci + 1) % CHIPS.length; chip.classList.add('swap');
    setTimeout(function () { chip.textContent = CHIPS[ci]; chip.classList.remove('swap'); }, 220);
  }, 2000);
  $('#go-weird-hero').addEventListener('click', function () {
    scene('weird'); lastScene = 'weird';
    document.documentElement.classList.add('weird'); setTimeout(function () { document.documentElement.classList.remove('weird'); }, 900);
  });
  $('#go-weird').addEventListener('click', function () { scene('weird'); lastScene = 'weird'; });

  /* ---------- Theme ---------- */
  var themeBtn = $('#theme-btn');
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme');
    $('meta[name="theme-color"]').content = t === 'dark' ? '#0c0c0d' : '#f2f0eb';
    try { localStorage.setItem('pm-theme', t); } catch (e) {}
    scene('theme', t);
  }
  themeBtn.addEventListener('click', function () { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); });
  setTheme(document.documentElement.dataset.theme || 'dark');

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menu-btn');
  function closeMenu() { document.documentElement.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = document.documentElement.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Back to top ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-top]'); if (!a) return;
    e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Cursor (mouse only) ---------- */
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    var cur = $('#cursor'), cx = -100, cy = -100, kx = -100, ky = -100;
    document.documentElement.classList.add('has-cursor');
    window.addEventListener('pointermove', function (e) { cx = e.clientX; cy = e.clientY; }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest('a,button,input,textarea,label,[data-drag]');
      cur.classList.toggle('big', !!t && !t.matches('[data-drag]'));
      cur.classList.toggle('drag', !!t && t.matches('[data-drag]'));
    });
    (function move() { kx += (cx - kx) * 0.22; ky += (cy - ky) * 0.22; cur.style.transform = 'translate(' + kx + 'px,' + ky + 'px)'; requestAnimationFrame(move); })();
  }

  /* ---------- Tilt on case cards ---------- */
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var a = e.target.closest('[data-tilt]'); if (!a) return;
      var r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      a.style.setProperty('--rx', (-y * 4) + 'deg'); a.style.setProperty('--ry', (x * 5) + 'deg');
    });
    document.addEventListener('pointerout', function (e) {
      var a = e.target.closest('[data-tilt]'); if (a && !a.contains(e.relatedTarget)) { a.style.setProperty('--rx', '0deg'); a.style.setProperty('--ry', '0deg'); }
    });
  }

  /* ---------- Contact: opens the visitor's mail app with the message filled in ---------- */
  $('#contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), msg = $('#f-msg').value.trim(), st = $('#f-status');
    if (!/^\S+@\S+\.\S+$/.test(email)) { st.textContent = 'Add a valid email so we can reply.'; return; }
    var body = msg + '\n\n' + name + '\n' + email;
    location.href = 'mailto:abdul@promakestudio.com?subject=' + encodeURIComponent('New project' + (name ? ' from ' + name : '')) + '&body=' + encodeURIComponent(body);
    st.textContent = 'Your mail app should open with the message ready. If it doesn\'t, write to abdul@promakestudio.com.';
  });

  route();
})();
