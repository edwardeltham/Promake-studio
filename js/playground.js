/* Playground: design a poster, learn why it works. */
(function () {
var poster = document.getElementById('poster'), svg = document.getElementById('p-svg');
var DEF = { shape: 'circle', align: 'left', palette: 'accent', font: 'grotesk', size: 15, margin: 8, text: 'Weird & mad', sub: 'Promake Studio · 2026', bg: '#ffffff', fg: '#0b0b0b', ac: '#ff5a1f' };
var S = Object.assign({}, DEF);
var PALETTES = {
  mono: { bg: '#ffffff', fg: '#0b0b0b', ac: '#0b0b0b' },
  accent: { bg: '#ffffff', fg: '#0b0b0b', ac: '#ff5a1f' },
  complement: { bg: '#1d3fbb', fg: '#ffffff', ac: '#ff7a1a' },
  analog: { bg: '#ffd23f', fg: '#7a1f00', ac: '#ff5a1f' }
};
var LESSONS = {
  shape: {
    circle: '<b>Circles feel friendly and complete.</b> No corners means nothing feels sharp. They draw the eye to their centre, which is why so many logos and buttons are round.',
    square: '<b>Squares feel stable and honest.</b> Four equal sides suggest order, reliability and strength. Think of a building block.',
    triangle: '<b>Triangles feel like energy and direction.</b> They point somewhere, so the eye follows. Point up for growth, sideways for movement.',
    stack: '<b>Stacking creates rhythm.</b> Repeating a shape in growing sizes builds a visual beat and a sense of balance. It is the shape on the first page of our own profile.',
    bars: '<b>Repetition builds pattern.</b> Three bars read as a group, not three separate lines. Our brain groups things that look alike, which is called similarity.'
  },
  align: {
    left: '<b>Flush left is the easiest to read.</b> Every line starts in the same place, so the eye knows where to return. It feels modern and confident.',
    center: '<b>Centred feels formal and calm.</b> Great for invitations and short titles, but hard work for long text because each line starts in a new place.',
    thirds: '<b>The rule of thirds adds tension.</b> Split the frame into three by three. Putting the key element on one of those lines, not dead centre, feels more alive.'
  },
  palette: {
    mono: '<b>One colour, maximum contrast.</b> Black and white forces the design to work through shape and type alone. If it works in mono, it will work in anything.',
    accent: '<b>Mono plus one accent.</b> Black and white do 90 percent of the work and the accent takes the 10. The eye goes straight to the orange.',
    complement: '<b>Complementary colours sit opposite on the colour wheel.</b> Blue and orange make each other look brighter. High energy, so use with care.',
    analog: '<b>Analogous colours sit side by side on the wheel.</b> Yellow, orange and red feel warm and harmonious, but check the text still has enough contrast.',
    custom: '<b>Your own palette.</b> Keep an eye on the contrast score. Pretty colours mean nothing if people cannot read the words.'
  },
  font: {
    grotesk: '<b>Wide, heavy grotesks feel bold and loud.</b> Wide letters take up space and demand attention. This is the voice of our own headlines.',
    condensed: '<b>Condensed capitals feel urgent.</b> Narrow letters fit more words into a tall space, like a newspaper headline or a fashion label.',
    humanist: '<b>Friendly sans faces feel approachable.</b> Softer letter shapes and normal case read like a conversation rather than a shout.',
    mono: '<b>Monospaced type feels technical.</b> Every letter takes the same width, like a typewriter or code. Good for a nerdy, honest voice.'
  }
};
function lum(hex) {
  var c = hex.replace('#', ''); if (c.length === 3) c = c.split('').map(function (x) { return x + x; }).join('');
  var rgb = [0, 2, 4].map(function (i) { var v = parseInt(c.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function ratio(a, b) { var l1 = lum(a), l2 = lum(b); var hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + 0.05) / (lo + 0.05); }
function shapeSVG() {
  var a = S.ac, f = S.fg;
  switch (S.shape) {
    case 'circle': return '<circle cx="270" cy="150" r="110" fill="' + a + '"/>';
    case 'square': return '<rect x="170" y="40" width="200" height="200" fill="' + a + '"/><rect x="140" y="210" width="60" height="60" fill="' + f + '"/>';
    case 'triangle': return '<polygon points="380,30 380,290 120,290" fill="' + a + '"/>';
    case 'stack': return '<circle cx="290" cy="50" r="18" fill="' + f + '" opacity=".25"/><circle cx="290" cy="110" r="32" fill="' + f + '"/><circle cx="290" cy="200" r="52" fill="' + a + '"/>';
    case 'bars': return '<rect x="250" y="0" width="22" height="260" fill="' + a + '"/><rect x="292" y="0" width="22" height="260" fill="' + f + '"/><rect x="334" y="0" width="22" height="260" fill="' + a + '"/>';
  }
  return '';
}
function pill(cls, txt) { return '<span class="pill ' + cls + '">' + txt + '</span>'; }
function renderPoster() {
  poster.style.setProperty('--pbg', S.bg); poster.style.setProperty('--pfg', S.fg); poster.style.setProperty('--pac', S.ac);
  poster.style.setProperty('--m', S.margin + '%'); poster.style.setProperty('--hs', S.size);
  poster.dataset.align = S.align; poster.dataset.font = S.font;
  svg.innerHTML = shapeSVG();
  document.getElementById('p-h1').textContent = S.text || ' ';
  document.getElementById('p-sub').textContent = S.sub;
  document.getElementById('l-shape').innerHTML = LESSONS.shape[S.shape];
  document.getElementById('l-align').innerHTML = LESSONS.align[S.align];
  document.getElementById('l-palette').innerHTML = LESSONS.palette[S.palette];
  document.getElementById('l-font').innerHTML = LESSONS.font[S.font];
  document.getElementById('c-bg').value = S.bg; document.getElementById('c-fg').value = S.fg; document.getElementById('c-ac').value = S.ac;
  document.querySelectorAll('.seg[data-ctl]').forEach(function (g) { var k = g.dataset.ctl; g.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === S[k] ? 'true' : 'false'); }); });

  var cr = ratio(S.fg, S.bg);
  var hier = (S.size * 0.5) / 2.6;
  var words = (S.text.trim().match(/\S+/g) || []).length;
  var c1 = cr >= 7 ? pill('good', 'AAA') : cr >= 4.5 ? pill('good', 'AA') : cr >= 3 ? pill('ok', 'Large only') : pill('bad', 'Hard to read');
  var c2 = hier >= 3 ? pill('good', 'Clear') : hier >= 2 ? pill('ok', 'Close') : pill('bad', 'Fighting');
  var c3 = S.margin >= 6 && S.margin <= 12 ? pill('good', 'Balanced') : S.margin < 6 ? pill(S.margin < 3 ? 'bad' : 'ok', 'Cramped') : pill('ok', 'Very airy');
  var c4 = words === 0 ? pill('bad', 'Empty') : words <= 4 ? pill('good', 'Punchy') : words <= 7 ? pill('ok', 'Wordy') : pill('bad', 'Too long');
  document.getElementById('checks').innerHTML =
    '<div class="check"><div class="k"><b>Contrast</b>' + c1 + '</div><p class="v">' + cr.toFixed(1) + ' : 1 text on background</p></div>' +
    '<div class="check"><div class="k"><b>Hierarchy</b>' + c2 + '</div><p class="v">Headline is ' + hier.toFixed(1) + '× the small line</p></div>' +
    '<div class="check"><div class="k"><b>White space</b>' + c3 + '</div><p class="v">' + S.margin + '% margin</p></div>' +
    '<div class="check"><div class="k"><b>Message</b>' + c4 + '</div><p class="v">' + words + ' word' + (words === 1 ? '' : 's') + ' in the headline</p></div>';
}
document.querySelectorAll('.seg[data-ctl]').forEach(function (g) {
  g.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var k = g.dataset.ctl; S[k] = b.dataset.v;
    if (k === 'palette') Object.assign(S, PALETTES[S.palette]);
    renderPoster();
  });
});
document.getElementById('pg-text').addEventListener('input', function () { S.text = this.value; renderPoster(); });
document.getElementById('pg-sub').addEventListener('input', function () { S.sub = this.value; renderPoster(); });
document.getElementById('pg-size').addEventListener('input', function () { S.size = +this.value; renderPoster(); });
document.getElementById('pg-margin').addEventListener('input', function () { S.margin = +this.value; renderPoster(); });
['bg', 'fg', 'ac'].forEach(function (k) {
  document.getElementById('c-' + k).addEventListener('input', function () { S[k] = this.value; S.palette = 'custom'; renderPoster(); });
});
document.getElementById('p-grid').addEventListener('click', function () {
  var on = poster.classList.toggle('grid-on'); this.setAttribute('aria-pressed', on ? 'true' : 'false'); this.textContent = on ? 'Hide grid' : 'Show grid';
});
function syncInputs() { document.getElementById('pg-text').value = S.text; document.getElementById('pg-sub').value = S.sub; document.getElementById('pg-size').value = S.size; document.getElementById('pg-margin').value = S.margin; }
document.getElementById('p-reset').addEventListener('click', function () { S = Object.assign({}, DEF); syncInputs(); renderPoster(); });
document.getElementById('go-weird').addEventListener('click', function () {
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  S.shape = pick(['circle', 'square', 'triangle', 'stack', 'bars']);
  S.align = pick(['left', 'center', 'thirds']);
  S.font = pick(['grotesk', 'condensed', 'humanist', 'mono']);
  S.palette = pick(['mono', 'accent', 'complement', 'analog']);
  Object.assign(S, PALETTES[S.palette]);
  S.size = 10 + Math.floor(Math.random() * 16);
  S.margin = 4 + Math.floor(Math.random() * 10);
  S.text = pick(['Weird & mad', 'Look good', 'Make it loud', 'Less is more', 'Hello, brand']);
  syncInputs(); renderPoster();
});
renderPoster();
})();
