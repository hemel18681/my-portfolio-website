import type { APIRoute } from 'astro'
import { SITE_URL } from '@/lib/data'
import { techPages } from '@/lib/tech-pages'

export const GET: APIRoute = () => {
  const base = SITE_URL.replace(/\/$/, '')
  const today = new Date().toISOString().slice(0, 10)
  const urls: [string, string, number][] = [
    ['/', 'weekly', 1],
    ['/hire', 'monthly', 0.9],
    ...techPages.map((p) => [`/hire/${p.slug}`, 'monthly', 0.8] as [string, string, number]),
    ['/llms.txt', 'monthly', 0.5],
    ['/llms-full.txt', 'monthly', 0.5],
  ]
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(([p, f, pr]) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`)
  .join('\n')}
</urlset>
`
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
