// Builds the company-profile HTML from lib/data.js. Used by scripts/make-profile-pdf.py
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const tmp = path.join(root, '.profile-data.mjs');
fs.copyFileSync(path.join(root, 'lib/data.js'), tmp);
const D = await import(url.pathToFileURL(tmp).href);
fs.unlinkSync(tmp);
const { CO, GROUPS, PRODUCTS, APPLICATIONS, ONLINE, SITE_URL } = D;
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'public/brand/logo.png')).toString('base64');
const logoL = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'public/brand/logo-light.png')).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fam = GROUPS.map((g) => {
  const items = PRODUCTS.filter((p) => p.group === g.id).map((p) => `<li><b>${esc(p.full)}</b>${p.model !== 'On request' ? ` <span class="m">${esc(p.model)}</span>` : ''}</li>`).join('');
  return `<div class="fam"><h3>${esc(g.name)}</h3><p>${esc(g.intro)}</p><ul>${items}</ul></div>`;
}).join('');
const pg = PRODUCTS.find((p) => p.id === 'polygold-pp-rope');
const spec = pg.specs.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('');
const apps = APPLICATIONS.map((a) => `<tr><th>${esc(a.name)}</th><td>${a.groups.map((g) => esc(GROUPS.find((x) => x.id === g).name)).join(', ')}</td></tr>`).join('');
const online = ONLINE.map((o) => `<li><b>${esc(o.name)}</b> ${esc(o.note)}</li>`).join('');
process.stdout.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Harsh Poly Ropes Pvt. Ltd. – Company Profile</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Sora:wght@300;600&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0}
body{font:10.5pt/1.55 Manrope,Arial,sans-serif;color:#16171a}
h1,h2,h3{font-family:Sora,Arial,sans-serif;letter-spacing:-.02em;line-height:1.1}
.page{width:210mm;height:297mm;padding:18mm 18mm 16mm;position:relative;page-break-after:always;overflow:hidden}
.cover{background:#0b0c0e;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.cover:after{content:"";position:absolute;right:-60mm;bottom:-50mm;width:170mm;height:170mm;border-radius:50%;background:repeating-linear-gradient(135deg,rgba(247,166,33,.22) 0 5mm,transparent 5mm 12mm)}
.cover img{width:95mm}
.cover h1{font-size:34pt;font-weight:600;max-width:150mm;position:relative;z-index:1}
.cover h1 span{display:block;font-weight:300;opacity:.55}
.cover .facts{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;border-top:1px solid rgba(255,255,255,.2);padding-top:6mm;position:relative;z-index:1}
.cover .facts b{display:block;font:600 20pt Sora,Arial}
.cover .facts small{opacity:.65;font-size:8.5pt}
.eb{font-size:8.5pt;font-weight:700;color:#9a5c00;text-transform:none;margin-bottom:3mm}
.cover .eb{color:#f7a621}
h2{font-size:20pt;margin-bottom:5mm}
.hdr{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e3dfd8;padding-bottom:5mm;margin-bottom:8mm}
.hdr img{height:13mm}.hdr span{font-size:8.5pt;color:#6b6f76}
.two{display:grid;grid-template-columns:1.1fr .9fr;gap:9mm}
p{margin-bottom:3mm}
table{width:100%;border-collapse:collapse;font-size:9.5pt}
th,td{text-align:left;padding:2.3mm 0;border-bottom:1px solid #e9e6e0;vertical-align:top}
th{width:42%;color:#6b6f76;font-weight:600}
.fam{padding:5mm;border-radius:4mm;background:#f4f2ee;margin-bottom:4mm}
.fam h3{font-size:13pt;margin-bottom:1.5mm}.fam p{color:#555a61;font-size:9.5pt;margin-bottom:2mm}
.fam ul{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:1.6mm}
.fam li{background:#fff;border-radius:10mm;padding:1.2mm 3.2mm;font-size:9pt}
.fam .m{color:#9a5c00;font-size:8pt}
.contact{background:#0b0c0e;color:#fff;border-radius:4mm;padding:6mm;margin-top:5mm}
.contact h3{font-size:14pt;margin-bottom:3mm}
.contact .g{display:grid;grid-template-columns:1fr 1fr;gap:4mm 8mm;font-size:9.5pt}
.contact small{display:block;color:#f7a621;font-weight:700;font-size:8pt}
ul.ol{list-style:none;padding:0;columns:2;font-size:9.3pt}ul.ol li{margin-bottom:1.6mm;break-inside:avoid}
.foot{position:absolute;left:18mm;right:18mm;bottom:9mm;display:flex;justify-content:space-between;font-size:8pt;color:#8a8e95}
</style></head><body>
<section class="page cover">
  <img src="${logoL}" alt="Harsh Poly Ropes">
  <div style="position:relative;z-index:1"><p class="eb">${esc(CO.group)} · Company profile · ${new Date().getFullYear()}</p>
  <h1>Engineered rope.<span>Trusted since 1980.</span></h1>
  <p style="margin-top:6mm;max-width:130mm;opacity:.8">Manufacturer, supplier, exporter and wholesaler of synthetic ropes and twines from Bhavnagar, Gujarat. ISO 9001:2026 certified; ISI-marked products with BIS approval.</p></div>
  <div class="facts"><div><b>1980</b><small>Group founded</small></div><div><b>8</b><small>Manufacturing units</small></div><div><b>300+</b><small>Tons per month</small></div><div><b>13</b><small>Product brands</small></div></div>
</section>
<section class="page">
  <div class="hdr"><img src="${logo}" alt=""><span>${esc(CO.name)} · Company profile</span></div>
  <div class="two">
    <div><p class="eb">About us</p><h2>Four decades of rope making</h2>
      <p>Harsh Poly Ropes began in 1980 as a rope trading unit in Bhavnagar, Gujarat. As demand grew, we moved into manufacturing and opened new units one by one.</p>
      <p>Today the group runs eight manufacturing units with a capacity of more than 300 tons a month, building towards 500. Our products carry the ISI mark with BIS approval.</p>
      <p>Quality and strength are our motto: every rope starts with quality raw material.</p>
      <p class="eb" style="margin-top:6mm">Flagship: Polygold PP rope</p>
      <table>${spec}</table></div>
    <div><p class="eb">At a glance</p>
      <table>
        <tr><th>Company</th><td>${esc(CO.name)} (${esc(CO.group)})</td></tr>
        <tr><th>Established</th><td>1980 (group)</td></tr>
        <tr><th>Capacity</th><td>300+ tons a month</td></tr>
        <tr><th>Facilities</th><td>8 manufacturing units</td></tr>
        <tr><th>Team</th><td>30 people</td></tr>
        <tr><th>Certification</th><td>${esc(CO.iso.std)} (${esc(CO.iso.no)}, ICI UK)<br>ISI marked: ${esc(CO.isi.std)}, licence ${esc(CO.isi.licence)}<br>Test certificate with every order</td></tr>
        <tr><th>Delivery</th><td>15–20 days from order</td></tr>
        <tr><th>Exhibitions</th><td>Plastindia 2026, Plastasia 2025, Plastfocus 2024</td></tr>
        <tr><th>Directors</th><td>Nirav Vachhani (production)<br>Vikas Vachhani (marketing)</td></tr>
        <tr><th>GSTIN</th><td>${esc(CO.gst)}</td></tr>
        <tr><th>Udyam</th><td>${esc(CO.udyam)}</td></tr>
      </table></div>
  </div>
  <div class="foot"><span>${SITE_URL.replace('https://', '')}</span><span>2</span></div>
</section>
<section class="page">
  <div class="hdr"><img src="${logo}" alt=""><span>Products &amp; applications</span></div>
  <p class="eb">Product range</p><h2>Three families. Thirteen brands.</h2>
  ${fam}
  <div class="foot"><span>${SITE_URL.replace('https://', '')}</span><span>3</span></div>
</section>
<section class="page" style="page-break-after:auto">
  <div class="hdr"><img src="${logo}" alt=""><span>Applications &amp; contact</span></div>
  <p class="eb">Application-wise products</p><h2>Which product for which job</h2>
  <table style="margin-bottom:9mm">${apps}</table>
  <p class="eb">Dealers &amp; bulk buyers</p><h2>Become a dealer</h2>
  <p>We are appointing dealers and distributors across India. Factory rates, 13 brands and steady supply. Apply at ${SITE_URL.replace('https://', '')}/dealer or WhatsApp us.</p>
  <div class="contact"><h3>Get in touch</h3><div class="g">
    <div><small>Call / WhatsApp</small>${CO.people.map(([n, ph]) => `${esc(n)}: ${esc(ph)}`).join('<br>')}</div>
    <div><small>Email</small>${esc(CO.email)}</div>
    <div><small>Factory & office</small>${esc(CO.address)}</div>
    <div><small>Website &amp; updates</small>${SITE_URL.replace('https://', '')}<br>WhatsApp Channel: follow for latest prices</div>
    <div><small>Bank details</small>${esc(CO.bank.holder)}<br>${esc(CO.bank.bank)}, ${esc(CO.bank.branch)}<br>A/c ${esc(CO.bank.acc)} · IFSC ${esc(CO.bank.ifsc)}</div>
    <div><small>Before paying</small>We never change bank details by message. Call ${esc(CO.people[0][1])} to confirm.</div>
  </div></div>
  <p class="eb" style="margin-top:8mm">Find us online</p>
  <ul class="ol">${online}</ul>
  <div class="foot"><span>${SITE_URL.replace('https://', '')}</span><span>4</span></div>
</section>
</body></html>`);
