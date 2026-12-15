/* Site content. Edit stories, clients and posts here. */
var STORIES = [
  { id: 'humann', name: 'Humann', sector: 'Mental health care', scope: 'Branding', q: 'Why do the last two letters hold hands?',
    imgs: [['humann-hero.jpg', 'Humann brand photo with the tagline Mindful matches, holistic healing'], ['humann-card.jpg', 'Humann business card'], ['humann-palette.jpg', 'Humann colour palette: coral orange and melon orange']],
    lead: 'Imagine a world where getting support for your mental health is effortless, stigma-free and made for you.',
    story: 'Humann is an app that matches people with the right therapist in a few clicks. Its goal is to make caring for your mind feel as normal as caring for your body, and to bring that change to mental healthcare in India.',
    logo: 'A typography-based logo. The final two letters, the “n” and “n”, become two people: a therapist and a patient, connected through Humann.',
    parts: [['Two figures', 'The dots above the last two letters turn them into people standing side by side.'], ['The gradient', 'The letters start in deep orange, for a restless mind, and lighten in the final letter as the mind heals.'], ['The tagline', '“Mindful matches, holistic healing” sits on the same baseline, so the promise reads as part of the name.']],
    colours: [['#EE6623', 'Coral orange', 'The chaotic mind. Warm and urgent, never cold or clinical.'], ['#F49148', 'Melon orange', 'The improved state. Lighter and calmer, used for the final letter.'], ['#FFFFFF', 'White', 'Space and quiet. The brand stays modern and minimal.']] },
  { id: 'vitomin', name: 'Vitomin', sector: 'Health drink', scope: 'Packaging design', q: 'Why is the “o” a capsule?',
    imgs: [['vitomin-hero.jpg', 'Vitomin logo over fresh oranges'], ['vitomin-bottle.jpg', 'Vitomin supplement bottle'], ['vitomin-pack.jpg', 'Vitomin vitamin C pack with orange slices']],
    lead: 'A vitamin C drink that wanted to look as fresh as the fruit it comes from.',
    story: 'Supplement shelves are full of clinical white boxes. Vitomin wanted to look natural, bright and full of energy, so the packaging leans into the orange itself: its colour, its slices and its round shape.',
    logo: 'The “o” in the middle of the name is drawn as a capsule. One glance tells you this is a vitamin, and the rounded letters keep it friendly.',
    parts: [['The capsule “o”', 'Turns the name into a picture of the product.'], ['Rounded letters', 'Soft and approachable. Health without the hospital feel.'], ['The capsule pattern', 'Repeated across the packs as a bold, geometric texture.']],
    colours: [['#EC4F24', 'Peel', 'The deep orange of the skin. Used for the logo and key text.'], ['#F49E32', 'Pulp', 'Juicy and warm. Used in large blocks on the packs.'], ['#FAD8A0', 'Pith', 'The soft inside of the fruit. Gives the bold colours room.']] },
  { id: 'srikamatchi', name: 'Srikamatchi Medical Centre', sector: 'Health care', scope: 'Branding · Integrated marketing · Website maintenance', q: 'Why a cross made of pieces?',
    imgs: [['srikamatchi-planner.jpg', 'Srikamatchi Medical Centre 2026 yearly planner'], ['srikamatchi-posters.jpg', 'Srikamatchi social media posters'], ['srikamatchi-website.jpg', 'Srikamatchi Medical Centre website']],
    lead: 'A multi-speciality hospital in Thanjavur that wanted to feel modern, caring and close to its community.',
    story: 'Srikamatchi Medical Centre needed one identity across everything: the yearly planner, daily social posts, bus and roadside publicity, and the website. We built a system that stays recognisable in Tamil and English, on screen and on the street.',
    logo: 'A medical cross built from separate geometric pieces. Each piece is a different speciality, and together they form one complete centre of care.',
    parts: [['The pieces', 'Many specialities, one hospital.'], ['The open shapes', 'Modern and approachable rather than strict and clinical.'], ['Thanjavur', 'The place name is part of the lockup. This is a local hospital and proud of it.']],
    colours: [['#7B3F98', 'Care purple', 'Calm and trustworthy, and different from the usual hospital blue.'], ['#3AAFC4', 'Clean teal', 'Fresh and clinical, used as the support colour.'], ['#FFFFFF', 'White', 'Keeps every poster and page clean and easy to read.']] },
  { id: 'igj', name: "IGJ Women's College", sector: 'Educational institution', scope: 'Re-branding · Environmental graphics', q: 'Why maroon and gold?',
    imgs: [['igj-board.jpg', "IGJ Women's College vision and mission board"], ['igj-signs.jpg', 'IGJ campus signage']],
    lead: 'A leadership campus for women, with the motto “Arise, Awake, Achieve”.',
    story: 'Indira Gandhi Jayanthi Women’s Arts & Science College wanted its campus to feel as confident as its students. We refreshed the crest and wordmark and carried them into the campus itself: notice boards, room signs and the vision and mission walls.',
    logo: 'A crest that carries tradition, paired with a clean serif monogram. The shield speaks to history; the type keeps it current.',
    parts: [['The crest', 'Heritage and pride, the way a college has always been marked.'], ['The IGJ monogram', 'Simple serif letters that work on a lanyard or a 3-metre wall.'], ['The motto', '“Arise, Awake, Achieve” runs under the mark on every application.']],
    colours: [['#77192D', 'Maroon', 'Academic and serious. The colour of achievement and ceremony.'], ['#C9A46A', 'Gold', 'Ambition and honour, used for the crest details.'], ['#FFFFFF', 'White', 'Gives signs and boards maximum contrast for reading at a distance.']] },
  { id: 'elan', name: 'Elan Hospitality', sector: 'Premium hospitality amenities', scope: 'Branding · Packaging', q: 'Why the soft olive?',
    imgs: [['elan-box.jpg', 'Elan amenities boxes, slippers and kit'], ['elan-bottles.jpg', 'Elan toiletry bottles'], ['elan-card.jpg', 'Elan business card']],
    lead: 'Hotel amenities that should feel like a quiet luxury, from the soap to the slippers.',
    story: 'Elan supplies hotels with toiletries, kits and linen. The brand had to look expensive without shouting, so a guest notices the care, not the logo.',
    logo: 'A fine monogram of the E and H, crowned like a hotel crest. It is delicate enough for a soap bottle and elegant enough for a brochure cover.',
    parts: [['The monogram', 'Interlocked letters, the classic signature of a grand hotel.'], ['Thin lines', 'Quiet and refined. Luxury that whispers.'], ['The tagline', '“Experience pure excellence” sets the promise.']],
    colours: [['#7E8660', 'Olive', 'Natural and calm, like a garden spa.'], ['#F7F8F2', 'Linen', 'The colour of fresh hotel sheets.'], ['#2E3222', 'Deep moss', 'For small type, so it stays readable on tiny bottles.']] },
  { id: 'tngts', name: 'Tamil Nadu Global Tourism Summit 2026', sector: 'Government event', scope: 'Event branding', q: 'Why a temple on the water?',
    imgs: [['tngts-arches.jpg', 'Summit entrance arches'], ['tngts-wall.jpg', 'Summit venue walls and graphics']],
    lead: 'A global summit to show the world everything Tamil Nadu has to offer travellers.',
    story: 'The summit brought tourism leaders together in one venue. We created the event identity and turned the venue into a journey through the state, with entrance arches, photo walls and a colourful grid of places, food and culture.',
    logo: 'Tamil Nadu’s iconic temple tower and coastline drawn as one emblem, with bold display type. Heritage and the sea, the two big reasons people visit.',
    parts: [['The temple tower', 'The strongest symbol of Tamil heritage.'], ['The waves', 'A long coastline and the shore temples.'], ['The colour grid', 'Each square is a different experience, together they make the state.']],
    colours: [['#B8862F', 'Temple gold', 'Warm stone and lamps at dusk.'], ['#1E7FA8', 'Bay blue', 'The Bay of Bengal along the coast.'], ['#C8372D', 'Kolam red', 'Festival colour, used for energy and highlights.']] },
  { id: 'vanam', name: 'Vanam', sector: 'Organic millets', scope: 'Re-branding · Packaging', q: 'Why an elephant on the pack?',
    imgs: [['vanam-packs.jpg', 'Vanam millet and rice packs'], ['vanam-redrice.jpg', 'Vanam red rice pack']],
    lead: 'Traditional grains, grown naturally. “From nature’s womb.”',
    story: 'Vanam means forest in Tamil. The re-brand made the Tamil wordmark the hero and gave every grain its own soft pack colour, so shoppers can find their millet at a glance.',
    logo: 'The name is written in Tamil script with a single leaf rising from it. The leaf says organic; the script says rooted in local tradition.',
    parts: [['Tamil script', 'Made for the people who grew up with these grains.'], ['The leaf', 'One shape that says natural and growing.'], ['The elephant', 'A gentle giant of the forest, printed big on every pack.']],
    colours: [['#223C2E', 'Forest', 'Deep and earthy. The colour of the wordmark.'], ['#1E8C4E', 'Leaf', 'Fresh growth, used for the leaf and highlights.'], ['#F2C9B8', 'Grain tones', 'Each grain gets a soft pack colour of its own.']] }
];

var CLIENTS = ['Yasen Yarns','Anandam Law College','Joy Stories','Play Monk','The Barbeque Lounge','Kamatchi Mess','iblinds','Patterns Living','Virtus Book of World Records','TNCPEA','Bharani Express',null,'One Touch Solutionss','Veetula Vishesham','Raghavendra Matric School','Luxus','Vanam','abm Tours & Travels','Marutham Supermarket','The Fabriq Store','Himavath','Ezone Events & Learning','Softgel Healthcare','Acquired Edge','Asian Association of Oral and Maxillofacial Surgeons','Impress',null,'Srikamatchi Medical Centre',null,'Vitomin','Humann','IGJ Women’s College','Elan Hospitality','Tamil Nadu Tourism','Evoke Media',null,'Harting','Vestas','Impreus','IAF','IK Classiva','The Fourth Room','Green Events','Yabs Photobooths','Craft Workshops Chennai','New Freezing Point','Around Safe Nets','Proodle','Voice of Ray'];

var OURS = ['Green Events', 'The Fourth Room', 'Voice of Ray', 'Yabs Photobooths', 'Humann'];

var POSTS = [
  { t: 'Contrast: why black and white never gets old', tag: 'Colour', art: 'contrast',
    b: 'Contrast is the difference between two things: light and dark, big and small, loud and quiet. The eye goes to the place with the most contrast first. That is why black and white is so strong. It is the maximum difference, so nothing gets lost. For readable text, aim for a contrast ratio of at least 4.5 to 1 between text and background.',
    r: 'Make the thing you want seen <span>the most different</span> thing on the page.' },
  { t: 'Hierarchy: the three-second test', tag: 'Layout', art: 'hier',
    b: 'Show your design to someone for three seconds, then hide it. Ask what they remember. If it is not the one thing you wanted, your hierarchy is off. Hierarchy is ranking: one hero, a few supporting players, and everything else quiet. Size, weight, colour and position all add rank. Use too many at once and everything shouts.',
    r: 'One hero per layout. <span>Everything else supports it.</span>' },
  { t: 'White space is not empty', tag: 'Layout', art: 'space',
    b: 'Clients often ask us to fill the gaps. We push back. White space, also called negative space, is what makes the important parts feel important. Luxury brands use lots of it because it signals confidence. Discount flyers use none because they are trying to say everything. Space gives the eye a place to rest and a path to follow.',
    r: 'When in doubt, <span>remove something</span> and add space instead.' },
  { t: 'The grid: an invisible skeleton', tag: 'Layout', art: 'grid',
    b: 'Most good layouts sit on a grid you never see. Columns and rows give every element a place to line up with, so the design feels organised even when it is bold. This website uses a 12-column grid because 12 splits neatly into halves, thirds and quarters. Breaking the grid on purpose works only when there is a grid to break.',
    r: 'Line things up. <span>Then break one rule</span>, on purpose.' },
  { t: 'The 60-30-10 colour rule', tag: 'Colour', art: 'six',
    b: 'Interior designers use this, and it works on screens and packaging too. Use your main colour on about 60 percent of the design, a second colour on 30 percent, and an accent on just 10 percent. The accent becomes special because it is rare. On this site, black and white share the 90 and orange takes the 10.',
    r: 'Your accent colour is <span>loudest when it is rare</span>.' },
  { t: 'Kerning: the gap between letters', tag: 'Type', art: 'kern',
    b: 'Kerning is adjusting the space between specific pairs of letters. Fonts come with default spacing, but some pairs like “AV”, “To” or “LT” leave awkward holes. In body text you rarely notice. In a logo, set huge, those gaps look like mistakes. We kern every wordmark by hand, letter pair by letter pair, until the word reads as one shape.',
    r: 'Judge spacing by the <span>area between letters</span>, not the distance.' },
  { t: 'Can your logo survive 16 pixels?', tag: 'Logos', art: 'small',
    b: 'A logo lives on billboards and on browser tabs, where it is 16 pixels wide. Thin lines disappear, small text turns to mush and gradients go muddy. That is why the strongest logos are simple shapes. Before we present a logo, we test it tiny, in one colour, and reversed out of black. If it fails any test, it is not finished.',
    r: 'If it does not work <span>small and in one colour</span>, it does not work.' },
  { t: 'Gestalt: your brain fills in the gaps', tag: 'Logos', art: 'gestalt',
    b: 'Gestalt is a set of rules for how the brain groups what it sees. Closure means we complete broken shapes. Proximity means things that sit close together feel related. Designers use these to say two things at once: Humann’s last two letters read as two people, and Vitomin’s “o” reads as both a letter and a capsule.',
    r: 'Let the viewer <span>finish the picture</span>. They will remember it.' },
  { t: 'Typeface personality', tag: 'Type', art: 'type',
    b: 'Every typeface has a voice before you read a single word. Serifs feel established and trustworthy. Geometric sans faces feel modern and precise. Condensed capitals feel urgent, like a headline. Rounded faces feel friendly. Picking a typeface is casting an actor: the words are the script, the font is how they are spoken.',
    r: 'Use <span>two typefaces at most</span>: one to speak, one to explain.' }
];

var ART = {
  contrast: '<i style="inset:0 50% 0 0;background:var(--fg)"></i><i style="width:34%;aspect-ratio:1;left:33%;top:20%;border-radius:50%;background:var(--accent)"></i>',
  hier: '<i style="left:10%;top:22%;width:56%;height:22%;background:var(--fg)"></i><i style="left:10%;top:54%;width:36%;height:8%;background:var(--muted)"></i><i style="left:10%;top:68%;width:28%;height:8%;background:var(--muted)"></i><i style="right:10%;top:22%;width:12%;aspect-ratio:1;background:var(--accent)"></i>',
  space: '<i style="width:12%;aspect-ratio:1;left:44%;top:39%;background:var(--accent)"></i>',
  grid: '<i style="inset:12%;background:repeating-linear-gradient(90deg,var(--fg) 0 2px,transparent 2px 16.66%)"></i><i style="left:12%;top:30%;width:50%;height:40%;background:var(--accent)"></i>',
  six: '<i style="inset:0 40% 0 0;background:var(--fg)"></i><i style="inset:0 10% 0 60%;background:var(--bg)"></i><i style="inset:0 0 0 90%;background:var(--accent)"></i>',
  kern: '<i style="left:18%;top:25%;width:28%;height:50%;background:var(--fg);clip-path:polygon(0 0,30% 0,50% 70%,70% 0,100% 0,60% 100%,40% 100%)"></i><i style="left:40%;top:25%;width:28%;height:50%;background:var(--fg);clip-path:polygon(0 100%,40% 0,60% 0,100% 100%,70% 100%,50% 30%,30% 100%)"></i><i style="left:66%;top:25%;width:3%;height:50%;background:var(--accent)"></i>',
  small: '<i style="width:30%;aspect-ratio:1;left:14%;top:20%;border-radius:50%;background:var(--fg)"></i><i style="width:12%;aspect-ratio:1;left:56%;top:46%;border-radius:50%;background:var(--fg)"></i><i style="width:4%;aspect-ratio:1;left:78%;top:58%;border-radius:50%;background:var(--accent)"></i>',
  gestalt: '<i style="width:14%;aspect-ratio:1;left:24%;top:24%;background:var(--fg);clip-path:polygon(0 0,100% 0,100% 30%,30% 30%,30% 100%,0 100%)"></i><i style="width:14%;aspect-ratio:1;right:24%;top:24%;background:var(--fg);clip-path:polygon(0 0,100% 0,100% 100%,70% 100%,70% 30%,0 30%)"></i><i style="width:14%;aspect-ratio:1;left:24%;bottom:14%;background:var(--fg);clip-path:polygon(0 0,30% 0,30% 70%,100% 70%,100% 100%,0 100%)"></i><i style="width:14%;aspect-ratio:1;right:24%;bottom:14%;background:var(--accent);clip-path:polygon(70% 0,100% 0,100% 100%,0 100%,0 70%,70% 70%)"></i>',
  type: '<i style="left:10%;top:30%;width:22%;height:40%;background:var(--fg);clip-path:polygon(0 0,100% 0,100% 20%,60% 20%,60% 100%,40% 100%,40% 20%,0 20%)"></i><i style="left:39%;top:30%;width:22%;height:40%;background:var(--accent);border-radius:999px"></i><i style="left:68%;top:30%;width:22%;height:40%;background:var(--fg);clip-path:polygon(0 100%,50% 0,100% 100%)"></i>'
};

var OURS_NOTE = 'Logo designed by Promake';

var SERVICES = [
  { n: 'Brand identity', d: 'The mark, the colours, the type and the rules that hold them together.', l: ['Logo design', 'Brand strategy', 'Visual identity systems', 'Brand guidelines'], s: 'sphere' },
  { n: 'Creative & marketing design', d: 'Posters, social creatives and campaigns that stop a thumb mid-scroll.', l: ['Social media creatives', 'Poster and campaign designs', 'Advertising concepts', 'Marketing collaterals'], s: 'bars' },
  { n: 'Video, reels & podcasts', d: 'Short-form, long-form and everything that moves or talks.', l: ['Reels and short-form video', 'Brand films', 'Podcast production and artwork', 'Motion graphics'], s: 'cone' },
  { n: 'Print & packaging', d: 'Boxes, bottles and brochures that look good on the shelf and in the hand.', l: ['Product packaging design', 'Brochures and catalogues', 'Corporate stationery', 'Promotional materials'], s: 'cube' },
  { n: 'Website design & management', d: 'Sites designed around your story, then kept fast and safe.', l: ['Custom website design', 'E-commerce websites', 'Maintenance and updates', 'Performance and security'], s: 'half' },
  { n: 'Influencer marketing', d: 'The right voices, the right brief, and numbers that prove it worked.', l: ['Strategy and planning', 'Influencer outreach', 'Campaign management', 'Tracking and reporting'], s: 'ring' }
];

var STEPS = [
  { n: 'Discover', h: 'Ask first.', d: 'We understand your brand, your market position and your growth goals.', l: ['Brand interview', 'Competitor audit', 'Audience notes'] },
  { n: 'Strategise', h: 'Plan it.', d: 'We build a clear creative, digital and influencer roadmap.', l: ['Brand positioning', 'Creative direction', 'Channel plan'] },
  { n: 'Create & execute', h: 'Make it.', d: 'From brand visuals to websites to influencer campaigns, we execute with precision.', l: ['Logo and identity', 'Campaigns and content', 'Website build'] },
  { n: 'Scale & support', h: 'Grow it.', d: 'We monitor, optimise and keep supporting your brand as it grows.', l: ['Performance tracking', 'Website care', 'Ongoing content'] }
];

var BELIEFS = [
  { h: 'Every shape earns its place', d: 'If we can\'t say out loud why a line, a curve or a colour is there, it goes. Simple marks last longer and work everywhere, from a 16-pixel icon to a 40-foot hoarding.' },
  { h: 'Story before style', d: 'Trends fade. A brand built on something true about the business does not. Humann\'s two figures, Vitomin\'s capsule, Vanam\'s elephant: each one comes from the client\'s own world.' },
  { h: 'Looks good, works hard', d: 'Pretty is the minimum. A brand also has to communicate clearly, connect with people and convert. We design for the shelf, the feed and the sales sheet at the same time.' }
];

var MARKS = [['c42', 'Green Events', 'Events'], ['c41', 'The Fourth Room', 'Community space'], ['c48', 'Voice of Ray', 'Logo design'], ['c43', 'Yabs Photobooths', 'Photobooths']];

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
