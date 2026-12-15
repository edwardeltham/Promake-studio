/* Brand Lab: type a name, get a sketch of a brand. */
(function () {
  var st = { name: 'Mango Tree Cafe', ind: 'food', mood: 'bold', seed: 0 };
  var IND = {
    food: { h: 24, word: 'appetite', tag: 'Fresh daily', shape: 'warmth and appetite' },
    fashion: { h: 330, word: 'confidence', tag: 'New season', shape: 'movement and attitude' },
    health: { h: 172, word: 'trust', tag: 'Care first', shape: 'balance and care' },
    tech: { h: 222, word: 'precision', tag: 'Built to scale', shape: 'logic and speed' },
    edu: { h: 350, word: 'ambition', tag: 'Learn more', shape: 'growth and structure' },
    stay: { h: 78, word: 'comfort', tag: 'Stay a while', shape: 'shelter and calm' },
    events: { h: 268, word: 'excitement', tag: 'See you there', shape: 'energy and gathering' }
  };
  var MOOD = {
    bold: { s: 88, l: 52, font: 'f-bold', type: 'A wide, heavy grotesk in lowercase. It takes up space and sounds confident without shouting in capitals.' },
    calm: { s: 38, l: 56, font: 'f-calm', type: 'A clean, open sans at medium weight. Easy to read, never in a hurry.' },
    playful: { s: 92, l: 60, font: 'f-playful', type: 'A rounded, chunky face. Soft corners make it friendly and a little cheeky.' },
    premium: { s: 34, l: 32, font: 'f-premium', type: 'A refined serif. Contrast between thick and thin strokes signals craft and heritage.' }
  };
  function rnd(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ t >>> 15, 1 | t); r ^= r + Math.imul(r ^ r >>> 7, 61 | r); return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function hsl(h, s, l) { s /= 100; l /= 100; var k = function (n) { return (n + h / 30) % 12; }, a = s * Math.min(l, 1 - l), f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); }; return '#' + [f(0), f(8), f(4)].map(function (x) { return Math.round(x * 255).toString(16).padStart(2, '0'); }).join(''); }
  function palette(r) {
    var b = IND[st.ind], m = MOOD[st.mood], h = (b.h + (r() - 0.5) * 24 + 360) % 360;
    var p = hsl(h, m.s, m.l);
    var accH = st.mood === 'playful' ? (h + 150) % 360 : st.mood === 'premium' ? 42 : (h + 30) % 360;
    var acc = st.mood === 'premium' ? hsl(42, 55, 55) : hsl(accH, st.mood === 'calm' ? 30 : 80, st.mood === 'calm' ? 70 : 55);
    var ink = hsl(h, 25, 10), paper = st.mood === 'premium' ? hsl(h, 20, 94) : hsl(h, 30, 97);
    return { p: p, acc: acc, ink: ink, paper: paper, h: h };
  }
  var SHAPES = ['circle', 'square', 'triangle', 'half', 'quarter', 'bars', 'diamond'];
  var MEAN = { circle: 'a circle for community and completeness', square: 'a square for stability and honesty', triangle: 'a triangle for direction and drive', half: 'a half circle, like a sunrise, for a fresh start', quarter: 'a quarter circle for motion turning a corner', bars: 'three bars, our own signature, for rhythm', diamond: 'a diamond for value and focus' };
  function shapeSVG(kind, x, y, w, fill) {
    switch (kind) {
      case 'circle': return '<circle cx="' + (x + w / 2) + '" cy="' + (y + w / 2) + '" r="' + (w / 2) + '" fill="' + fill + '"/>';
      case 'square': return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + fill + '"/>';
      case 'triangle': return '<polygon points="' + x + ',' + (y + w) + ' ' + (x + w / 2) + ',' + y + ' ' + (x + w) + ',' + (y + w) + '" fill="' + fill + '"/>';
      case 'half': return '<path d="M' + x + ' ' + (y + w) + ' A' + (w / 2) + ' ' + (w / 2) + ' 0 0 1 ' + (x + w) + ' ' + (y + w) + ' Z" fill="' + fill + '"/>';
      case 'quarter': return '<path d="M' + x + ' ' + (y + w) + ' L' + x + ' ' + y + ' A' + w + ' ' + w + ' 0 0 1 ' + (x + w) + ' ' + (y + w) + ' Z" fill="' + fill + '"/>';
      case 'bars': var bw = w / 5; return [0, 2, 4].map(function (k) { return '<rect x="' + (x + k * bw) + '" y="' + y + '" width="' + bw + '" height="' + w + '" fill="' + fill + '"/>'; }).join('');
      case 'diamond': return '<polygon points="' + (x + w / 2) + ',' + y + ' ' + (x + w) + ',' + (y + w / 2) + ' ' + (x + w / 2) + ',' + (y + w) + ' ' + x + ',' + (y + w / 2) + '" fill="' + fill + '"/>';
    }
    return '';
  }
  function makeMark(r, pal) {
    var initial = (st.name.trim()[0] || 'P').toUpperCase();
    var layout = Math.floor(r() * 4), a = SHAPES[Math.floor(r() * SHAPES.length)], b = SHAPES[Math.floor(r() * SHAPES.length)];
    if (b === a) b = SHAPES[(SHAPES.indexOf(a) + 3) % SHAPES.length];
    var fontCss = { bold: 'font-family:Archivo,Arial;font-weight:900;font-stretch:118%', calm: 'font-family:Instrument Sans,Arial;font-weight:600', playful: 'font-family:Baloo 2,Arial;font-weight:800', premium: 'font-family:Fraunces,Georgia;font-weight:700' }[st.mood];
    var body = '', used = [];
    if (layout === 0) { a = ['circle', 'square', 'diamond'][Math.floor(r() * 3)]; body = shapeSVG(a, 0, 0, 100, pal.p) + '<text x="50" y="69" text-anchor="middle" font-size="56" style="' + fontCss + '" fill="' + pal.paper + '">' + initial + '</text>'; used = [a]; }
    else if (layout === 1) { body = shapeSVG(a, 0, 0, 50, pal.ink) + shapeSVG(b, 50, 0, 50, pal.p) + shapeSVG(b, 0, 50, 50, pal.p) + shapeSVG(a, 50, 50, 50, pal.acc); used = [a, b]; }
    else if (layout === 2) { body = shapeSVG(a, 18, 0, 64, pal.p) + shapeSVG(b, 30, 58, 40, pal.ink) + '<circle cx="82" cy="18" r="9" fill="' + pal.acc + '"/>'; used = [a, b]; }
    else { body = '<text x="44" y="84" text-anchor="middle" font-size="96" style="' + fontCss + '" fill="' + pal.ink + '">' + initial + '</text>' + shapeSVG(a, 66, 6, 30, pal.p); used = [a]; }
    return { svg: '<svg class="mark" viewBox="0 0 100 100" aria-label="Generated mark">' + body + '</svg>', used: used, layout: layout, initial: initial };
  }
  function render() {
    var r = rnd(hash(st.name.toLowerCase() + '|' + st.ind + '|' + st.mood + '|' + st.seed));
    var pal = palette(r), m = MOOD[st.mood], b = IND[st.ind], mark = makeMark(r, pal);
    var name = esc(st.name.trim() || 'Your brand'), font = m.font;
    var hero = document.getElementById('lab-hero');
    hero.style.setProperty('--paper', pal.paper); hero.style.setProperty('--ink', pal.ink);
    hero.innerHTML = mark.svg + '<div class="wm ' + font + '">' + name + '</div><span class="tag">' + esc(b.tag) + '</span>';
    var sw = [[pal.p, 'Primary', 'The colour people remember'], [pal.ink, 'Ink', 'Type and detail'], [pal.paper, 'Paper', 'Room to breathe'], [pal.acc, 'Accent', 'Used rarely, for sparks']];
    document.getElementById('lab-pal').innerHTML = sw.map(function (c) { return '<div><i style="background:' + c[0] + '"></i><span><b>' + c[1] + '</b><code>' + c[0].toUpperCase() + '</code>' + c[2] + '</span></div>'; }).join('');
    var small = mark.svg.replace('class="mark"', 'width="100%" height="100%"');
    document.getElementById('mk-poster').innerHTML = '<div style="position:absolute;inset:0;background:' + pal.p + '"></div><div style="position:absolute;right:-18%;top:-10%;width:80%;opacity:.9">' + small.replace(new RegExp(pal.p, 'g'), pal.ink) + '</div><div class="' + font + '" style="position:absolute;left:8%;right:8%;bottom:16%;color:' + pal.paper + ';font-size:13cqw;line-height:.9">' + name + '</div><div style="position:absolute;left:8%;bottom:8%;color:' + pal.paper + ';font-family:var(--mono);font-size:3.6cqw;letter-spacing:.1em;text-transform:uppercase">' + esc(b.tag) + '</div><span class="lbl" style="color:' + pal.paper + '">Poster</span>';
    document.getElementById('mk-card').innerHTML = '<div style="position:absolute;inset:0;background:' + pal.paper + '"></div><div style="position:absolute;left:7%;top:14%;width:20%">' + small + '</div><div class="' + font + '" style="position:absolute;left:7%;bottom:24%;color:' + pal.ink + ';font-size:7cqw">' + name + '</div><div style="position:absolute;left:7%;bottom:12%;color:' + pal.ink + ';font-size:3cqw;opacity:.7">hello@' + (st.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'brand') + '.com</div><div style="position:absolute;right:0;top:0;bottom:0;width:6%;background:' + pal.p + '"></div><span class="lbl" style="color:' + pal.ink + '">Business card</span>';
    document.getElementById('mk-post').innerHTML = '<div style="position:absolute;inset:0;background:' + pal.ink + '"></div><div style="position:absolute;left:12%;top:12%;width:30%">' + small + '</div><div class="' + font + '" style="position:absolute;left:12%;right:10%;bottom:14%;color:' + pal.paper + ';font-size:12cqw;line-height:1">' + (st.mood === 'premium' ? 'Now open.' : 'we’re open!') + '</div><span class="lbl" style="color:' + pal.paper + '">Social post</span>';
    document.getElementById('mk-icon').innerHTML = '<div style="width:56%;aspect-ratio:1;border-radius:22%;background:' + pal.paper + ';display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.18)"><div style="width:70%">' + small + '</div></div><span class="lbl">App icon</span>';
    var layoutWhy = ['Your initial sits inside the shape, so the mark still reads as you at the size of a favicon.', 'Four tiles repeat two shapes, which builds a pattern you can use on packaging and walls.', 'Shapes stack like a little totem, with one small spark of accent on top.', 'Your initial does the talking, with one shape tucked in beside it like a signature.'][mark.layout];
    document.getElementById('lab-why').innerHTML =
      '<p><b>The mark.</b> Built from ' + mark.used.map(function (u) { return MEAN[u]; }).join(' and ') + '. ' + layoutWhy + '</p>' +
      '<p><b>The colour.</b> A ' + st.mood + ' take on a hue that suits ' + ({ food: 'food and drink', fashion: 'fashion', health: 'health', tech: 'tech', edu: 'education', stay: 'hospitality', events: 'events' })[st.ind] + ': it says ' + b.word + '. The accent is kept rare so it stays special.</p>' +
      '<p><b>The type.</b> ' + m.type + '</p>';
    document.getElementById('lab-cta').dataset.brief = st.name + ' (' + st.ind + ', ' + st.mood + ')';
  }
  function bindSeg(id, key) {
    document.getElementById(id).addEventListener('click', function (e) {
      var bt = e.target.closest('button'); if (!bt) return; st[key] = bt.dataset.v; st.seed = 0;
      this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === bt ? 'true' : 'false'); });
      render();
    });
  }
  bindSeg('lab-ind', 'ind'); bindSeg('lab-mood', 'mood');
  var t; document.getElementById('lab-name').addEventListener('input', function () { st.name = this.value; clearTimeout(t); t = setTimeout(render, 120); });
  document.getElementById('lab-shuffle').addEventListener('click', function () { st.seed++; render(); });
  document.getElementById('lab-cta').addEventListener('click', function (e) {
    e.preventDefault(); var msg = document.getElementById('f-msg');
    msg.value = 'I tried the Brand Lab with "' + this.dataset.brief + '" and want to make the real one.';
    var c = document.getElementById('contact'); if (window.lenisInst) window.lenisInst.scrollTo(c); else c.scrollIntoView();
  });
  render();
})();
