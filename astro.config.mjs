import { defineConfig } from 'astro/config'

// Static site: every page is plain HTML with its CSS inlined, plus one small script.
export default defineConfig({
  site: 'https://hemel18681.netlify.app',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
})
