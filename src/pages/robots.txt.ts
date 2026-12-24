import type { APIRoute } from 'astro'
import { SITE_URL } from '@/lib/data'

// Search engines and AI assistants are all welcome.
const AI_AND_SEARCH_BOTS = [
  // Search engines
  'Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot',
  // AI assistants and their search
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'Google-Extended', 'GoogleOther',
  'PerplexityBot', 'Perplexity-User',
  'Applebot-Extended', 'cohere-ai', 'Meta-ExternalAgent', 'Bytespider', 'CCBot',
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
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
