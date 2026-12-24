import type { APIRoute } from 'astro'
import { SITE_URL } from '@/lib/data'

// Search engines and AI assistants are all welcome.
const AI_AND_SEARCH_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'Google-Extended', 'GoogleOther', 'PerplexityBot', 'Perplexity-User', 'Bingbot', 'Applebot', 'Applebot-Extended',
  'DuckDuckBot', 'cohere-ai', 'Meta-ExternalAgent', 'Bytespider', 'CCBot',
]

export const GET: APIRoute = () => {
  const base = SITE_URL.replace(/\/$/, '')
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...AI_AND_SEARCH_BOTS.map((b) => `User-agent: ${b}`),
    'Allow: /',
    'Allow: /llms.txt',
    'Allow: /llms-full.txt',
    '',
    `Host: ${base}`,
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
