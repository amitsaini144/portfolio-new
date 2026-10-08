import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { ROUTE_META, canonicalFor } from './src/seo/routes.js'

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// Emits dist/<Route>.html for each route with its own title, description and
// canonical, so crawlers don't see every page canonicalised to the homepage.
function perRouteHtml() {
  let outDir
  return {
    name: 'per-route-html',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const [route, { title, description }] of Object.entries(ROUTE_META)) {
        if (route === '/') continue
        const url = canonicalFor(route)
        const t = escapeAttr(title)
        const d = escapeAttr(description)
        const html = base
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${d}$2`)
        fs.writeFileSync(path.join(outDir, `${route.slice(1)}.html`), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), perRouteHtml()],
})
