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
  street: 'Plot No. 26, Near Madhu Silica, G.I.D.C., Chitra',
  city: 'Bhavnagar', region: 'Gujarat', pin: '364004',
  address: 'Plot No. 26, Near Madhu Silica, G.I.D.C., Chitra, Bhavnagar, Gujarat 364004',
  maps: 'https://maps.app.goo.gl/xzgZ6wBVPC9hhNpU9',
  brochure: 'https://harshpolyropes.com/product-brouchere.pdf',
  youtube: 'https://youtube.com/@harshpolyropespolygoldppro7992',
  facebook: 'https://www.facebook.com/share/1CkSW8EB94/',
  instagram: 'https://www.instagram.com/yogicorp',
  gst: '24AAHCH9100L1ZK',
  udyam: 'UDYAM-GJ-05-0072877',
};

export const VIDEOS = []; // YouTube video IDs, e.g. ['abc123XYZ']

export const waLink = (t = 'Hello Harsh Poly Ropes, I would like a quote.') =>
  `https://wa.me/${CO.wa}?text=${encodeURIComponent(t)}`;

const PP_FEATURES = ['Lightweight and easy to handle', 'High tensile strength', 'Floats on water',
  'Resists rot, mildew and moisture', 'Good abrasion resistance', 'Corrosion and chemical resistant',
  'UV-stabilised grades available', 'Easy knotting and splicing'];

export const PRODUCTS = [
  { id: 'polygold', name: 'Polygold', full: 'POLYGOLD Polypropylene Rope', model: 'HPRPL/PG', cat: 'PP Ropes', img: 'home-about.jpg',
    line: 'Our flagship rope, made from 100% virgin polypropylene.',
    desc: 'Strong, light and water-resistant. Built for tying, binding, lifting and securing loads in farms, ports, factories and fishing fleets.',
    specs: [['Material', '100% virgin polypropylene'], ['Construction', '3-strand twisted / braided'], ['Specific gravity', '≈ 0.91, floats on water'],
      ['Diameter', '2 mm – 45 mm'], ['Colours', 'Made to order'], ['Length & breaking strength', 'Made to order']],
    features: PP_FEATURES },
  { id: 'goldmedal', name: 'Gold Medal', full: 'GOLD MEDAL Polypropylene Rope', model: 'HPRPL/GM', cat: 'PP Ropes', img: 'product/08.jpg',
    line: 'Dependable PP rope for everyday industrial use.',
    desc: 'Made from virgin polypropylene for consistent strength in agriculture, packaging, transport and marine work.',
    specs: [['Material', 'Virgin polypropylene'], ['Construction', '3-strand twisted / braided'], ['Specific gravity', '≈ 0.91, floats on water'],
      ['Diameter', '2 mm – 45 mm'], ['Colours', 'Made to order'], ['Length & breaking strength', 'Made to order']],
    features: PP_FEATURES },
  { id: 'everest', name: 'Everest', full: 'EVEREST HDPE Rope', model: 'On request', cat: 'HDPE Ropes', img: 'product/04.jpg',
    line: 'HDPE rope for outdoor and marine work.',
    desc: 'Tough HDPE rope for agriculture, fishing and outdoor use. Share your requirement for sizes, colours and breaking strength.',
    specs: [['Material', 'HDPE'], ['Diameter', 'On request'], ['Colours', 'On request']], features: [] },
  { id: 'niwar', name: 'Plastic Niwar', full: 'Plastic Niwar', model: 'On request', cat: 'Plastic Niwar', img: 'product/11.jpg',
    line: 'Woven plastic tape for cots, furniture and packing.',
    desc: 'Plastic niwar for cots, furniture, packing and general use. Widths and colours on request.',
    specs: [['Widths', 'On request'], ['Colours', 'On request']], features: [] },
  { id: 'packet', name: 'Packet Ropes', full: 'Packet Ropes', model: 'On request', cat: 'Packet Ropes', img: 'product/06.jpg',
    line: 'Retail-ready packed rope for traders and dealers.',
    desc: 'Ready-packed rope for dealers, hardware stores and retail counters. Pack sizes on request.',
    specs: [['Pack sizes', 'On request'], ['Colours', 'On request']], features: [] },
];

export const CATS = [
  { name: 'PP Ropes', img: 'product/07.jpg', d: 'Polygold & Gold Medal, 2–45 mm' },
  { name: 'HDPE Ropes', img: 'product/04.jpg', d: 'Everest series for outdoor use' },
  { name: 'Plastic Niwar', img: 'product/11.jpg', d: 'Cots, furniture and packing' },
  { name: 'Packet Ropes', img: 'product/06.jpg', d: 'Retail packs for dealers' },
];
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

export const STATS = [['1980', 'Group founded', ''], ['8', 'Manufacturing units', ''], ['300', 'Tons per month', '+'], ['50', 'Industries served', '+']];

export const FAQ = [
  ['What sizes do you make?', 'PP ropes from 2 mm to 45 mm diameter, in the length, colour and breaking strength you need.'],
  ['What quality do you supply?', 'Polygold is made from 100% virgin polypropylene. Our products carry the ISI mark with BIS approval.'],
  ['How long does supply take?', 'Usually 15 to 20 days after the order is confirmed. Ask us about ready stock for faster dispatch.'],
  ['What is the rate?', 'Rates depend on size, grade and quantity. Send your requirement on WhatsApp and we will quote quickly.'],
  ['Which rope suits my application?', 'Tell us the use, such as fishing, farming, packing or lifting, and we will suggest the right grade and size.'],
];

export const GALLERY = ['slides/slider1.jpg', 'home-about.jpg', 'slides/slider2.jpg', 'slides/slider3.jpg',
  ...Array.from({ length: 12 }, (_, i) => `product/${String(i + 1).padStart(2, '0')}.jpg`),
  ...['fishing', 'shipping', 'transportation', 'industrial', 'agriculture'].map((n) => `application/${n}.jpg`)];

// Blog drafts — live only when BLOG_ENABLED = true. Lines starting "## " become headings.
export const POSTS = [
  { slug: 'choosing-pp-rope-size', title: 'How to choose the right PP rope size', date: 'Draft', img: 'product/07.jpg',
    excerpt: "Diameter, construction and working load: a buyer's checklist before you place a bulk order.",
    body: ['Buying rope in bulk starts with one question: what will the rope hold, and how? The answer decides the diameter, the construction and the grade.',
      '## Start with the job', 'Tying and bundling light goods needs a thin rope that is easy to knot. Securing loads on trucks or boats needs a thicker rope with more strength and grip. Lifting should only be done with rope rated for it, so share the load with us before ordering.',
      '## Match the diameter to the load', 'Strength rises with diameter. Our PP ropes run from 2 mm to 45 mm, so there is a size for everything from packing twine to mooring work. If you are unsure, tell us the weight and use and we will recommend a size.',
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
  ['/', 'Home'], ['/about/', 'Company'], ['/products/', 'Products'], ['/industries/', 'Industries'],
  ['/gallery/', 'Gallery'], ['/videos/', 'Videos'], ...(BLOG_ENABLED ? [['/blog/', 'Insights']] : []), ['/contact/', 'Contact'],
];

// Per-page SEO helper
export function seo({ title, description, path, image = 'slides/slider1.jpg', noindex = false }) {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: CO.name, type: 'website', locale: 'en_IN', images: [{ url: IMG + image }] },
    twitter: { card: 'summary_large_image', title, description, images: [IMG + image] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
