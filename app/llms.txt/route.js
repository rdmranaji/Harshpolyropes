// llms.txt: a plain-text summary of the company for AI assistants (ChatGPT, Gemini, Perplexity, Claude)
import { CO, GROUPS, PRODUCTS, FAQ, SITE_URL } from '@/lib/data';
export const dynamic = 'force-static';

export function GET() {
  const u = (p) => `${SITE_URL}${p}`;
  const spec = (p, k) => (p.specs || []).find(([a]) => a === k)?.[1];
  const lines = [
    `# ${CO.name}`,
    '',
    `> ${CO.group} company in the rope trade since 1980: manufacturer, supplier, exporter and wholesaler of polypropylene (PP) rope, HDPE rope and monofilament niwar from Bhavnagar, Gujarat, India. ISO 9001:2026 certified; ISI-marked PP rope to IS 5175 (BIS licence ${CO.isi?.licence || 'CM/L-7600123607'}).`,
    '',
    '## Contact',
    `- Address: ${CO.address}`,
    ...CO.people.map(([n, d]) => `- ${n}: ${d}`),
    `- WhatsApp enquiries: https://wa.me/${CO.wa}`,
    `- Email: ${CO.email}`,
    `- GSTIN: ${CO.gst}`,
    '',
    '## Products',
    ...GROUPS.flatMap((g) => [
      '',
      `### ${g.name}`,
      ...PRODUCTS.filter((p) => p.group === g.id).map((p) => {
        const size = spec(p, 'Diameter') || spec(p, 'Width') || spec(p, 'Sizes');
        return `- [${p.full}](${u(`/products/${p.id}/`)}): ${p.line}${size ? ` Size: ${size}.` : ''}`;
      }),
    ]),
    '',
    '## Key pages',
    `- [Company profile](${u('/about/')})`,
    `- [All products](${u('/products/')})`,
    `- [Application guide](${u('/applications/')})`,
    `- [Become a dealer](${u('/dealer/')})`,
    `- [Contact, bank details and verification](${u('/contact/')})`,
    '',
    '## FAQ',
    ...FAQ.flatMap(([q, a]) => [`- **${q}** ${a}`]),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
