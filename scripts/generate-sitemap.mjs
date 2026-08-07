import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const SITE = 'https://crowndentalclinics.com'

// Mirrors src/data/services.ts. Kept in sync manually; if the service list changes,
// update this array too (or migrate to a shared JSON source in a future iteration).
const services = [
  ['dental', 'dental-implants'], ['dental', 'root-canal-treatment'], ['dental', 'smile-makeover'],
  ['dental', 'veneers'], ['dental', 'dental-crowns-and-bridges'], ['dental', 'braces-and-orthodontics'],
  ['dental', 'clear-aligners'], ['dental', 'teeth-whitening'], ['dental', 'teeth-cleaning-and-scaling'],
  ['dental', 'wisdom-tooth-removal'], ['dental', 'dentures'], ['dental', 'kids-dentistry'],
  ['skin', 'acne-and-acne-scar-treatment'], ['skin', 'pigmentation-treatment'], ['skin', 'anti-ageing-and-botox'],
  ['skin', 'dermal-fillers'], ['skin', 'hydrafacial'], ['skin', 'skin-boosters'],
  ['laser', 'laser-hair-removal'], ['laser', 'laser-skin-treatments'],
  ['hair', 'prp-hair-treatment'], ['hair', 'hair-fall-treatment'],
]

const blogSlugs = [
  'does-root-canal-hurt', 'dental-implant-cost-gurgaon', 'laser-hair-removal-vs-waxing',
  'signs-you-need-smile-makeover', 'adult-acne-treatment-guide',
]

const staticRoutes = [
  ['/', 1.0], ['/services', 0.9],
  ['/services/dental', 0.9], ['/services/skin', 0.9], ['/services/laser', 0.9], ['/services/hair', 0.9],
  ['/about', 0.7], ['/about/dr-tanvi-yadav', 0.7], ['/about/technology', 0.6], ['/about/safety-and-sterilisation', 0.6],
  ['/smile-gallery', 0.7], ['/patient-stories', 0.7], ['/clinic-tour', 0.5],
  ['/contact', 0.8], ['/book-appointment', 0.9], ['/pricing', 0.8],
  ['/blog', 0.6], ['/faq', 0.7],
]

const urls = [
  ...staticRoutes.map(([path, priority]) => ({ path, priority })),
  ...services.map(([cat, slug]) => ({ path: `/services/${cat}/${slug}`, priority: 0.8 })),
  ...blogSlugs.map((slug) => ({ path: `/blog/${slug}`, priority: 0.5 })),
]

const lastmod = new Date().toISOString().split('T')[0]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

writeFileSync(resolve(__dirname, '../public/sitemap.xml'), xml)
console.log(`Generated sitemap.xml with ${urls.length} URLs`)
