// ============ SITE CONTENT — edit here, then `npm run build` ============
export const SITE_URL = 'https://www.harshpolyropes.com';
export const IMG = 'https://harshpolyropes.com/img/'; // change to '/img/' once photos are copied into /public/img
export const BASE = process.env.BASE_PATH || ''; // for files in /public (set only on the GitHub Pages preview)
export const BLOG_ENABLED = false; // false = blog hidden from menu, home page, sitemap and Google

export const CO = {
  name: 'Harsh Poly Ropes Pvt. Ltd.',
  wa: '919825621156',
  phones: ['+91 98256 21156', '+91 98252 08166'],
  tel: ['+919825621156', '+919825208166'],
  email: 'harshpolyropes@gmail.com',
  group: 'Yogi Group',
  tagline: 'We define strength',
  street: 'Plot No. 26, Near Madhu Silica, Opp. Shiv Gas Agency, G.I.D.C., Chitra',
  city: 'Bhavnagar', region: 'Gujarat', pin: '364004',
  address: 'Plot No. 26, Near Madhu Silica, Opp. Shiv Gas Agency, G.I.D.C., Chitra, Bhavnagar 364004, Gujarat, India',
  people: [['Nirav Vachhani', '+91 98256 21156', '+919825621156'], ['Vikas Vachhani', '+91 98252 08166', '+919825208166'], ['Office', '0278 244 5240', '+912782445240']],
  maps: 'https://maps.app.goo.gl/xzgZ6wBVPC9hhNpU9',
  brochure: '/downloads/harsh-poly-ropes-company-profile.pdf',
  ytChannelId: 'UC3xf7qxncG4lXcCYgmWHY8Q',
  reviews: 'https://www.google.com/search?q=Harsh+Poly+Ropes+Pvt.+Ltd.+Reviews',
  iso: { std: 'ISO 9001:2026', name: 'Quality Management Systems', no: 'ICI/1157402/26', body: 'International Certification & Inspection UK (ICI UK)',
    from: '18 December 2026', until: '17 December 2029', scope: 'Manufacturing of different types of plastic items including ropes, yarn, niwar, nets and others',
    site: 'Plot 26, GIDC Chitra, Bhavnagar, Gujarat 364004', verify: 'https://www.ici-uk.com',
    pdf: '/certificates/harsh-poly-ropes-iso-9001-certificate.pdf', img: '/certificates/iso-9001.jpg' },
  isi: { std: 'IS 5175:2026', licence: 'CM/L-7600123607', product: 'Polypropylene rope', sample: '/certificates/sample-test-certificate-is-5175.pdf', img: '/certificates/test-certificate.jpg', mark: '/certificates/isi-mark-v2.jpg', verify: 'https://www.bis.gov.in' },
  bank: { holder: 'Harsh Poly Ropes Private Limited', bank: 'HDFC Bank', branch: 'Chitra Branch, Bhavnagar', acc: '99999825208166', ifsc: 'HDFC0001715' },
  youtube: 'https://youtube.com/@harshpolyropespolygoldppro7992',
  facebook: 'https://www.facebook.com/yogicorp/',
  waChannel: 'https://whatsapp.com/channel/0029Vb7Be2DLdQekyVUMtW3J',
  card: 'https://dzicard.com/dbc/harsh-poly-ropes',
  polygoldSite: 'https://www.polygoldpprope.com',
  instagram: 'https://www.instagram.com/yogicorp',
  gst: '24AAHCH9100L1ZK',
  udyam: 'UDYAM-GJ-05-0072877',
};

export const VIDEOS = []; // Optional: specific YouTube video IDs to feature. The full channel playlist is always shown.

// Photo paths: 'products/x.jpg' style = old site's /img/; '/products/x.jpg' = our own /public folder; http = full URL
export const imgUrl = (i) => (i?.startsWith('http') ? i : i?.startsWith('/') ? BASE + i : IMG + i);

export const waLink = (t = 'Hello Harsh Poly Ropes, I would like a quote.') =>
  `https://wa.me/${CO.wa}?text=${encodeURIComponent(t)}`;

const PP_FEATURES = ['Lightweight and easy to handle', 'High tensile strength', 'Floats on water',
  'Resists rot, mildew and moisture', 'Good abrasion resistance', 'Corrosion and chemical resistant',
  'UV-stabilised grades available', 'Easy knotting and splicing'];
const ON_REQ = 'On request';

// Product families. `img` is optional: products without a real photo show a branded tile instead.
export const GROUPS = [
  { id: 'pp-rope', name: 'Polypropylene Rope', short: 'PP Rope', img: 'product/07.jpg',
    d: 'Polygold, Polysoft, Goldmedal and Gaurav PP ropes, 2–44 mm',
    buyers: ['Agricultural stores', 'Electrical shops', 'Rural retailers', 'General merchants', 'Fishing harbour suppliers', 'Aquaculture & fish farms',
      'Shipbuilding companies', 'Dockyard suppliers', 'Cargo handling companies', 'Railway contractors', 'Mining companies', 'Quarry operators',
      'Timber merchants', 'Furniture manufacturers', 'Carpet manufacturers', 'Mattress manufacturers', 'Sports ground operators',
      'Adventure & camping businesses', 'Swimming pool contractors', 'Industrial maintenance contractors', 'Government infrastructure contractors'],
    intro: 'Light, strong and water-resistant polypropylene ropes that float. The everyday choice for fishing, farming, packing, transport and industry.' },
  { id: 'hdpe-rope', name: 'HDPE Rope', short: 'HDPE Rope', img: '/products/hdpe-ropes.jpg',
    d: '2 mm – 14 mm, made 100% to your requirement',
    intro: 'Tough high-density polyethylene ropes from 2 mm to 14 mm for outdoor, agricultural and marine work. We produce HDPE rope 100% customised to your need: size, colour, length and packing.' },
  { id: 'monofilament-niwar', name: 'Monofilament Niwar', short: 'Niwar', img: '/products/niwar-range.jpg',
    photos: ['/products/niwar-range.jpg', '/products/niwar-utsav.jpg', '/products/niwar-hot-n-cool.jpg', '/products/niwar-plain-colours.jpg', '/products/niwar-white-stripe.jpg', '/products/niwar-black-stripe.jpg', '/products/niwar-madhuban.jpg', '/products/niwar-paradise.jpg'],
    d: 'Supremo, 5 Star, Utsav, Hot n Cool, Madhuban and Paradise',
    intro: 'Woven monofilament niwar for cots (charpai), furniture and household use, in a range of brands, colours and widths.' },
];

// Client-supplied details per niwar brand (override the defaults below)
const NIWAR_DETAILS = {
  paradise: {
    full: 'Paradise Pachranga Niwar', img: '/products/niwar-paradise.jpg',
    line: 'Premium quality, vibrant colours, attractive design.',
    desc: 'A premium multicolour woven niwar made for folding beds. 100% HDPE/PP, with a vibrant five-colour Pachranga design that gives folding beds a stylish, premium look.',
    specs: [['Type', 'Pachranga (multicolour) woven niwar'], ['Material', '100% HDPE/PP'], ['Width', '2 inch'], ['Design', 'Five-colour Pachranga'],
      ['Roll weight', '1 kg, 1.2 kg, 1.5 kg'], ['Main use', 'Folding beds (charpai)']],
    features: ['Attractive five-colour design', 'Premium woven construction', '100% HDPE/PP material', 'Stylish, colourful look', 'Made for folding bed manufacturing', 'Three roll weights'],
  },
  'hot-n-cool': {
    full: 'Hot & Cool Monofilament Niwar',
    line: 'A famous, trusted name for folding cots.',
    desc: 'Specially designed for folding cot manufacturing, with an attractive woven, multicolour striped design. Made from reprocessed plastic, it gives good strength and durability at an economical price, for furniture makers and seating too.',
    specs: [['Type', 'Monofilament niwar'], ['Material', 'Reprocessed plastic'], ['Width', '2 inch'], ['Colours', 'Red, green, blue, orange'],
      ['Roll weight', '1 kg, 1.2 kg, 1.5 kg'], ['Design', 'Multicolour striped weave']],
    features: ['Made for folding cots', 'Attractive striped design', 'Good strength and durability', 'Economical pricing', 'Four colour options', 'Famous traditional brand'],
    buyers: ['Folding cots', 'Furniture manufacturing', 'Sofa seating', 'Chairs', 'Beds', 'Charpoys (traditional cots)', 'Outdoor furniture', 'Garden furniture',
      'Hospital beds', 'Waiting room seating', 'School furniture', 'Camping cots', 'Portable beds', 'Special furniture applications'],
  },
  madhuban: {
    full: 'Madhuban Niwar', img: '/products/niwar-madhuban.jpg',
    line: 'Attractive look, good quality, affordable price.',
    desc: 'A woven plastic niwar with colourful patterns and a good finish, made from a blend of semi-virgin and reprocessed plastic. Great value for folding cots, charpai, bed weaving and general household use.',
    specs: [['Type', 'Woven plastic niwar'], ['Material', 'Semi-virgin and reprocessed plastic blend'], ['Width', '2 inch'], ['Colours', 'Red, blue, green, orange'],
      ['Roll weight', '800 g']],
    features: ['Colourful woven patterns', 'Good finish, appealing look', 'Suits home and commercial use', 'Economical, budget-friendly', 'Ideal for charpai weaving', 'Great value for money'],
    buyers: ['Folding cots', 'Furniture manufacturing', 'Sofa seating', 'Chairs', 'Beds', 'Charpoys (traditional cots)', 'Outdoor furniture', 'Garden furniture',
      'Hospital beds', 'Waiting room seating', 'School furniture', 'Camping cots', 'Portable beds', 'Special furniture applications'],
  },
  '5-star': {
    full: '5 Star Monofilament Niwar', img: '/products/niwar-white-stripe.jpg',
    line: 'Strong, long-lasting niwar for cots and furniture.',
    desc: 'Made from near-virgin raw material, with very high tensile strength and load-bearing capacity. Built for long-lasting, reliable use in folding cots, beds and furniture weaving.',
    specs: [['Type', 'Monofilament niwar'], ['Material', 'Near-virgin raw material'], ['Width', '2 inch'], ['Colours', 'Red, green, blue, orange'],
      ['Roll weight', '1 kg, 1.2 kg, 1.5 kg'], ['Also available', '5 Star Super Semi Niwar (HDPE + PP)']],
    features: ['Very high tensile strength', 'Excellent load-bearing capacity', 'Special construction', 'Long-lasting performance', 'Near-virgin raw material', 'Four bright colours'],
    buyers: ['Folding cots', 'Furniture manufacturing', 'Sofa seating', 'Chairs', 'Beds', 'Charpoys (traditional cots)', 'Outdoor furniture', 'Garden furniture',
      'Hospital beds', 'Waiting room seating', 'School furniture', 'Camping cots', 'Portable beds', 'Special furniture applications'],
  },
  supremo: {
    full: 'Supremo Monofilament Niwar', img: '/products/niwar-black-stripe.jpg',
    line: 'A trusted name in niwar, built for strength and long life.',
    desc: 'A well-established brand known for quality and durability. Made from near-virgin raw material, with very high tensile strength and load-bearing capacity. Its special construction sets it apart from ordinary niwar, for folding cots, beds and furniture weaving.',
    specs: [['Type', 'Monofilament niwar'], ['Material', 'Near-virgin raw material'], ['Width', '2 inch'], ['Colours', 'Red, green, blue'], ['Roll weight', '1 kg, 1.2 kg, 1.5 kg']],
    features: ['Very high tensile strength', 'Excellent load-bearing capacity', 'Unique design and construction', 'Long-lasting performance', 'Near-virgin raw material', 'Long-standing market reputation'],
    buyers: ['Folding cots', 'Furniture manufacturing', 'Sofa seating', 'Chairs', 'Beds', 'Charpoys (traditional cots)', 'Outdoor furniture', 'Garden furniture',
      'Hospital beds', 'Waiting room seating', 'School furniture', 'Camping cots', 'Portable beds', 'Special furniture applications'],
  },
};

export const PRODUCTS = [
  // ---- Polypropylene rope
  { id: 'polygold-pp-rope', name: 'Polygold', full: 'Polygold PP Rope', group: 'pp-rope', model: 'HPRPL/PG', img: '/products/polygold-pp-rope.jpg', flagship: true,
    line: 'Our flagship rope, made from 100% virgin polypropylene.',
    desc: 'Strong, light and water-resistant. Built for tying, binding, lifting and securing loads in farms, ports, factories and fishing fleets.',
    specs: [['Standard', 'IS 5175:2026, ISI marked (CM/L-7600123607)'], ['Material', '100% virgin polypropylene'], ['Construction', '3-strand twisted / braided'], ['Specific gravity', '≈ 0.91, floats on water'],
      ['Diameter', '2 mm – 44 mm'], ['Colours', 'Yellow, green, white, silver, orange, multicolour'], ['Coil length', '50 m, 110 m, 220 m, 330 m, 440 m, 500 m'],
      ['Marking & finish', 'Metre marking on the rope, UV resistant'], ['Breaking strength', 'As per IS 5175, test certificate with every order']],
    features: PP_FEATURES },
  { id: 'polysoft-pp-rope', name: 'Polysoft', full: 'Polysoft PP Rope', group: 'pp-rope', model: ON_REQ, img: '/products/polysoft-pp-rope.jpg',
    line: 'Softness you can trust, strength you can depend on.',
    desc: 'Premium polypropylene rope with a soft, smooth finish that is easy on the hands. Strong, flexible and light, it resists moisture, water, rot and mildew, for farm, fishing, transport, packing, marine and industrial use.',
    specs: [['Material', 'Polypropylene'], ['Diameter', '4 mm – 36 mm'], ['Colours', 'Yellow, green, white'], ['Coil length', '110 m, 220 m, 500 m, 1000 m']],
    features: ['Soft, smooth surface finish', 'Light and easy to handle', 'Good strength and flexibility', 'Moisture and water resistant', 'Durable and versatile', 'Multiple colours and sizes'] },
  { id: 'goldmedal-pp-rope', name: 'Goldmedal', full: 'Goldmedal PP Rope', group: 'pp-rope', model: 'HPRPL/GM', img: '/products/goldmedal-pp-rope.jpg',
    line: 'Reliable strength at an economical price.',
    desc: 'A quality polypropylene tape rope made from next-to-virgin raw material. Good strength, durability and reliable performance at an economical price, widely used in industrial work and for submersible pumps.',
    specs: [['Material', 'Polypropylene tape rope, next-to-virgin raw material'], ['Construction', '3-strand twisted'], ['Diameter', '3 mm – 36 mm'],
      ['Colours', 'Yellow, green'], ['Coil length', '110 m, 220 m, 500 m'], ['Marking', 'Metre marking available']],
    features: ['Next-to-virgin quality material', 'Strong and economical tape rope', 'Suited to industrial applications', 'Ideal for submersible pumps',
      'Metre marking available', 'Cost-effective for regular industrial needs'] },
  { id: 'gaurav-pp-rope', name: 'Gaurav', full: 'Gaurav PP Rope', group: 'pp-rope', model: ON_REQ, img: null,
    line: 'Affordable PP rope for farm and industrial use.',
    desc: 'An economical polypropylene rope made from reprocessed PP, for customers who want an affordable rope for general agricultural and industrial work: tying, bundling and securing.',
    specs: [['Material', 'Reprocessed polypropylene'], ['Construction', 'Twisted'], ['Diameter', '4 mm – 36 mm'], ['Colour', 'Yellow']],
    features: ['Budget-friendly rope', 'Wide size range, 4 mm to 36 mm', 'For tying, bundling and securing', 'Suited to farm use', 'Good for general industrial work'] },
  // ---- HDPE rope
  { id: 'everest-hdpe-rope', name: 'Everest', full: 'Everest HDPE Rope', group: 'hdpe-rope', model: ON_REQ,
    img: '/products/everest-hdpe-rope.jpg', photos: ['/products/everest-hdpe-rope.jpg', '/products/everest-packet-rope.jpg', '/products/hdpe-ropes.jpg'],
    line: 'Strength, softness and durability.',
    desc: 'Made from 100% HDPE, Everest ropes combine strength, flexibility and softness with an attractive shiny finish. Soft and smooth to handle and tie, light and durable, for farm, household and general industrial use. Also sold in ready packets for retail.',
    specs: [['Material', '100% HDPE (high-density polyethylene)'], ['Construction', 'Twisted'], ['Diameter', '2 mm – 12 mm'], ['Colours', 'Red, green, blue, yellow, radium'],
      ['Packing', 'Loose coil or ready packet; lengths and packing as per your need']],
    features: ['Made from 100% HDPE', 'Soft, smooth and shiny finish', 'Light, flexible and easy to handle', 'Five bright colours', 'Loose coil or ready packet', 'Custom lengths and packing'],
    buyers: ['Agriculture & farming', 'Household & domestic use', 'Clotheslines & drying clothes', 'General tying & bundling', 'Packaging & transport',
      'Gardening & nursery', 'General industrial use', 'Daily utility use'] },
  { id: 'everest-packet-rope', name: 'Everest Packet', full: 'Everest HDPE Packet Rope', group: 'hdpe-rope', model: ON_REQ, img: '/products/everest-packet-rope.jpg',
    line: 'Everyday convenience, reliable quality.',
    desc: 'A light, strong and durable HDPE rope in ready pre-cut packets for household, domestic and general use: hanging and drying clothes, household tying and packing. Smooth, attractive finish, easy to handle, and resistant to moisture and everyday outdoor conditions.',
    specs: [['Material', 'HDPE'], ['Sizes', '4 mm, 5 mm, 6 mm'], ['Pre-cut lengths', '5 m, 10 m, 15 m, 20 m'], ['Colours', 'Red, green, yellow, blue, radium']],
    features: ['Light, strong and durable', 'Smooth, attractive finish', 'Ready pre-cut lengths', 'Resists moisture and weather', 'Easy to store and transport', 'Economical for home and shop use'],
    buyers: ['Agriculture & farming', 'Greenhouse & polyhouse farming', 'Plant & tree support', 'Nursery & gardening', 'Packaging & bundling',
      'Industrial tying & fastening', 'Transport & cargo securing', 'Fishing & aquaculture', 'Tent & tarpaulin fixing', 'Shade net installation',
      'Poultry farms', 'Dairy & animal husbandry', 'Construction sites', 'Household & domestic use', 'Outdoor & general-purpose tying'] },
  { id: 'goldmedal-black-rope', name: 'Goldmedal Black', full: 'Goldmedal HDPE Black Rope', group: 'hdpe-rope', model: ON_REQ, img: '/products/goldmedal-black-rope.jpg',
    line: 'Reliable quality, practical strength, economical pricing.',
    desc: 'An economical, good-quality HDPE rope made from reprocessed HDPE, built for agriculture and transport. Black with a virgin-material tracer for easy identification, and supplied in the length you need.',
    specs: [['Material', 'Reprocessed HDPE'], ['Colour', 'Black, with a virgin-material tracer'], ['Other colours', 'Red, green, yellow, blue'], ['Diameter', '6 mm – 14 mm'],
      ['Coil length', '100 m, or as per your requirement']],
    features: ['Good quality at economical rates', 'Virgin tracer for easy identification', 'Reliable strength and durability', 'Lengths cut to your requirement',
      'Suits outdoor farm use', 'Practical for transport and packing'],
    buyers: ['Agricultural bundling & tying', 'Supporting farm materials', 'Tying crops & farm equipment', 'Packing & bundling goods',
      'Securing loads in transport', 'General tying & fastening', 'Outdoor agricultural use'] },
  // ---- Monofilament niwar
  ...[['supremo', 'Supremo'], ['5-star', '5 Star'], ['utsav', 'Utsav'], ['hot-n-cool', 'Hot n Cool'], ['madhuban', 'Madhuban'], ['paradise', 'Paradise']]
    .map(([id, name]) => ({
      id: `${id}-niwar`, name, full: `${name} Niwar`, group: 'monofilament-niwar', model: ON_REQ,
      img: { utsav: '/products/niwar-utsav.jpg', 'hot-n-cool': '/products/niwar-hot-n-cool.jpg' }[id] || null,
      line: `Monofilament niwar for cots, furniture and household use.`,
      desc: `${name} monofilament niwar for cots (charpai), furniture and household use. Widths, colours and roll lengths on request.`,
      specs: [['Type', 'Monofilament niwar'], ['Widths', ON_REQ],
        ['Colours', id === 'supremo' ? 'Maroon striped; more on request' : ON_REQ],
        ...(id === '5-star' ? [['Also available', '5 Star Super Semi Niwar (HDPE + PP)']] : [])], features: [],
      ...(NIWAR_DETAILS[id] || {}),
    })),
];
// Proof a buyer can check for themselves
export const VERIFY = [
  { t: `${CO.iso.std} certified`, v: `Certificate ${CO.iso.no}, ${CO.iso.body.split(' (')[0]}`, how: 'View the certificate', url: CO.iso.pdf },
  { t: 'GST registered', v: CO.gst, how: 'Check on the GST portal', url: 'https://services.gst.gov.in/services/searchtp' },
  { t: 'Udyam (MSME) registered', v: CO.udyam, how: 'Check on Udyam portal', url: 'https://udyamregistration.gov.in/Udyam_Verify.aspx' },
  { t: 'ISI marked (BIS licence)', v: `${CO.isi.std} · Licence ${CO.isi.licence}`, how: 'Check on bis.gov.in', url: CO.isi.verify },
  { t: 'Test certificate with every order', v: `Tested in our in-house lab as per ${CO.isi.std}: breaking load, factor of safety, safe load`, how: 'See a sample', url: CO.isi.sample },
  { t: 'Private Limited company', v: 'Harsh Poly Ropes Pvt. Ltd., Yogi Group', how: 'In the rope trade since 1980', url: null },
  { t: 'Verified B2B listings', v: 'IndiaMART · TradeIndia · JustDial', how: 'See our listings', url: '/contact/#online' },
];

export const productsIn = (gid) => PRODUCTS.filter((p) => p.group === gid);
export const groupOf = (p) => GROUPS.find((g) => g.id === p.group);

// Application-wise products: which product families suit each use. Suitability by material; confirm grade with the team.
export const APPLICATIONS = [
  { id: 'fishing-marine', name: 'Fishing & marine', img: 'application/fishing.jpg', groups: ['pp-rope', 'hdpe-rope'],
    why: 'PP rope floats and does not rot in water; HDPE is tough for nets, boats and moorings.' },
  { id: 'agriculture', name: 'Agriculture & farming', img: 'application/agriculture.jpg', groups: ['pp-rope', 'hdpe-rope'],
    why: 'Tying crops, fencing, shade nets, livestock and greenhouses. Ask for UV-stabilised grades for long outdoor use.' },
  { id: 'packaging', name: 'Packaging & bundling', img: 'product/06.jpg', groups: ['pp-rope', 'hdpe-rope'],
    why: 'Light, knot-friendly rope for tying, bundling and baling goods.' },
  { id: 'transport-logistics', name: 'Transport & logistics', img: 'application/transportation.jpg', groups: ['pp-rope', 'hdpe-rope'],
    why: 'Securing loads on trucks, tarpaulins and containers.' },
  { id: 'shipping-ports', name: 'Shipping & ports', img: 'application/shipping.jpg', groups: ['pp-rope'],
    why: 'Heavier PP rope sizes up to 44 mm for port, harbour and handling work.' },
  { id: 'construction-industry', name: 'Construction & industry', img: 'application/industrial.jpg', groups: ['pp-rope', 'hdpe-rope'],
    why: 'Site work, scaffolding ties, mining and general industrial handling.' },
  { id: 'cots-furniture', name: 'Cots, furniture & household', img: '/products/niwar-plain-colours.jpg', groups: ['monofilament-niwar'],
    why: 'Monofilament niwar for weaving charpai, chairs and furniture, in many colours.' },
  { id: 'retail-hardware', name: 'Retail & hardware stores', img: 'product/10.jpg', groups: ['hdpe-rope', 'pp-rope', 'monofilament-niwar'],
    why: 'Everest packet rope and fast-moving PP and niwar brands for dealer counters.', featured: ['everest-packet-rope'] },
];

// Where buyers can find Harsh Poly Ropes online
export const ONLINE = [
  { name: 'WhatsApp Channel', note: 'Latest prices & launches', url: CO.waChannel },
  { name: 'IndiaMART', note: 'Yogi Corporation (Yogi Group)', url: 'https://www.indiamart.com/yogi-corporation-bhavnagar/' },
  { name: 'TradeIndia', note: 'Verified seller since 1980', url: 'https://www.tradeindia.com/harsh-poly-ropes-private-limited-18039298/' },
  { name: 'JustDial', note: 'Rope & niwar manufacturer, Chitra', url: 'https://www.justdial.com/Bhavnagar/Harsh-Poly-Ropes-Near-Madhu-Silica-Chitra/0278PX278-X278-200131202347-E3I4_BZDET' },
  { name: 'Google Maps', note: 'Factory location & directions', url: CO.maps },
  { name: 'Polygold PP Rope', note: 'polygoldpprope.com', url: CO.polygoldSite },
  { name: 'YouTube', note: 'Production & product videos', url: CO.youtube },
  { name: 'Facebook', note: '@yogicorp', url: CO.facebook },
  { name: 'Instagram', note: '@yogicorp', url: CO.instagram },
  { name: 'Digital business card', note: 'Save our contact', url: CO.card },
];

// Old category list kept for footer/home tiles
export const CATS = GROUPS.map((g) => ({ name: g.name, id: g.id, img: g.img, d: g.d }));
export const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');

export const SECTORS = [
  ['Agriculture & horticulture', 'application/agriculture.jpg', ['Agriculture', 'Horticulture', 'Nursery', 'Greenhouse', 'Dairy', 'Livestock & poultry', 'Irrigation']],
  ['Fishing & marine', 'application/fishing.jpg', ['Fishing', 'Marine', 'Aquaculture', 'Shipbuilding']],
  ['Shipping & logistics', 'application/shipping.jpg', ['Shipping', 'Port & harbour', 'Logistics & warehousing', 'Airport logistics', 'Packaging']],
  ['Transport & automobile', 'application/transportation.jpg', ['Transportation', 'Automobile', 'Railways', 'Rubber & tyre']],
  ['Construction & heavy industry', 'application/industrial.jpg', ['Construction', 'Infrastructure', 'Mining', 'Quarry', 'Cement', 'Steel', 'Ceramic']],
  ['Energy & utilities', 'application/telecommunication.jpg', ['Power & electrical', 'Solar', 'Wind', 'Oil & gas', 'Chemicals', 'Fertilizer']],
  ['Government & defence', 'application/submarcible.jpg', ['Defence', 'Government & municipal', 'Railways']],
  ['Trade, events & household', 'about.jpg', ['Retail & wholesale', 'Tent & decoration', 'Events', 'Sports', 'Camping', 'Hotels', 'Household', 'Handicraft', 'Textile', 'Furniture', 'Food processing']],
];
export const ALL_INDUSTRIES = [...new Set(SECTORS.flatMap((s) => s[2]))].sort();

export const STATS = [['1980', 'Group founded', ''], ['8', 'Manufacturing units', ''], ['300', 'Tons per month', '+'], ['13', 'Product brands', '']];

export const FAQ = [
  ['What do you make?', 'Polypropylene ropes (Polygold, Polysoft, Goldmedal, Gaurav), HDPE ropes (Everest, Everest packet rope, Goldmedal black) and monofilament niwar (Supremo, 5 Star, Utsav, Hot n Cool, Madhuban, Paradise).'],
  ['What sizes do you make?', 'PP ropes from 2 mm to 44 mm diameter, in the length, colour and breaking strength you need.'],
  ['What quality do you supply?', 'We are ISO 9001:2026 certified. Our PP rope carries the ISI mark under IS 5175:2026 (BIS licence CM/L-7600123607), and every order can come with a test certificate from our in-house lab showing breaking load and safe load.'],
  ['How long does supply take?', 'Usually 15 to 20 days after the order is confirmed. Ask us about ready stock for faster dispatch.'],
  ['What is the rate?', 'Rates depend on size, grade and quantity. Send your requirement on WhatsApp and we will quote quickly.'],
  ['Which rope suits my application?', 'See our application guide, or tell us the use, such as fishing, farming, packing or lifting, and we will suggest the right grade and size.'],
  ['How do I become a dealer?', 'Fill in the dealer form on our website or WhatsApp us. Our marketing team will contact you with rates and terms for your area.'],
];

export const GALLERY = ['/products/polygold-pp-rope.jpg', '/products/everest-hdpe-rope.jpg', '/products/niwar-range.jpg', '/products/hdpe-ropes.jpg', 'slides/slider1.jpg', 'home-about.jpg', 'slides/slider2.jpg', 'slides/slider3.jpg',
  ...Array.from({ length: 12 }, (_, i) => `product/${String(i + 1).padStart(2, '0')}.jpg`),
  ...['fishing', 'shipping', 'transportation', 'industrial', 'agriculture'].map((n) => `application/${n}.jpg`),
  ...['utsav', 'hot-n-cool', 'plain-colours', 'white-stripe', 'black-stripe', 'madhuban', 'paradise'].map((n) => `/products/niwar-${n}.jpg`)];

// Blog drafts — live only when BLOG_ENABLED = true. Lines starting "## " become headings.
export const POSTS = [
  { slug: 'choosing-pp-rope-size', title: 'How to choose the right PP rope size', date: 'Draft', img: 'product/07.jpg',
    excerpt: "Diameter, construction and working load: a buyer's checklist before you place a bulk order.",
    body: ['Buying rope in bulk starts with one question: what will the rope hold, and how? The answer decides the diameter, the construction and the grade.',
      '## Start with the job', 'Tying and bundling light goods needs a thin rope that is easy to knot. Securing loads on trucks or boats needs a thicker rope with more strength and grip. Lifting should only be done with rope rated for it, so share the load with us before ordering.',
      '## Match the diameter to the load', 'Strength rises with diameter. Our PP ropes run from 2 mm to 44 mm, so there is a size for everything from packing twine to mooring work. If you are unsure, tell us the weight and use and we will recommend a size.',
      '## Think about the environment', 'Polypropylene floats and does not rot, which makes it a strong choice for fishing and marine work. For long outdoor use, ask for a UV-stabilised grade.',
      '## Order to spec', 'Colour, length per coil and breaking strength can all be made to order. Send your requirement on WhatsApp for a quote.'] },
  { slug: 'pp-vs-hdpe-rope', title: 'PP rope vs HDPE rope: which one do you need?', date: 'Draft', img: 'product/04.jpg',
    excerpt: 'Both are light, strong and water-resistant. Here is how to pick between them.',
    body: ['Polypropylene (PP) and high-density polyethylene (HDPE) ropes look alike and are both widely used in India. The right choice depends on where and how the rope works.',
      '## What they share', 'Both are lightweight, resist water and rot, and float. Both are cost-effective compared with many other rope materials.',
      '## Where PP fits', 'PP rope is the everyday all-rounder: tying, bundling, packing, agriculture, transport and fishing. It is easy to handle and knot.',
      '## Where HDPE fits', 'HDPE rope is often chosen for outdoor, agricultural and marine use. Ask us about our Everest HDPE range for your application.',
      '## Still not sure?', 'Tell us the job and we will recommend the right rope, size and grade.'] },
  { slug: 'isi-mark-on-ropes', title: 'Why the ISI mark matters when you buy rope', date: 'Draft', img: 'slides/slider1.jpg',
    excerpt: 'For tenders, government supply and big buyers, certified rope is the safe choice.',
    body: ['The ISI mark shows that a product is certified by the Bureau of Indian Standards (BIS) against the relevant Indian Standard.',
      '## Why buyers ask for it', 'Government departments, railways, defence suppliers and large companies often require ISI-marked products in their tenders. It gives them confidence the rope meets a known standard.',
      '## What it means for you', 'Buying certified rope means fewer rejections, consistent quality between orders, and an easier approval process.',
      '## Our products', 'Harsh Poly Ropes products carry the ISI mark with BIS approval. Share your tender specification and we will quote against it.'] },
];

export const NAV = () => [
  ['/about/', 'Company'], ['/products/', 'Products'], ['/applications/', 'Applications'],
  ['/dealer/', 'Dealers'], ['/gallery/', 'Gallery'], ['/videos/', 'Videos'], ...(BLOG_ENABLED ? [['/blog/', 'Insights']] : []), ['/contact/', 'Contact'],
];

// Per-page SEO helper
export function seo({ title, description, path, image = 'slides/slider1.jpg', noindex = false }) {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: CO.name, type: 'website', locale: 'en_IN', images: [{ url: imgUrl(image) }] },
    twitter: { card: 'summary_large_image', title, description, images: [imgUrl(image)] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
