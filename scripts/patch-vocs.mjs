// Vocs 1.4.1 prerenders every page against the router without its basePath, so with
// basePath: '/docs' each page builds as an empty "Page Not Found" shell. This gives the
// StaticRouter the full location (`/docs/faqs`) while route matching keeps the bare path.
// Runs on postinstall; vocs is pinned in package.json so this file matches what it patches.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(process.cwd(), 'node_modules/vocs')
const file = join(root, '_lib/app/index.server.js')
const from = '_jsx(StaticRouter, { location: location, basename: basePath,'
const to = '_jsx(StaticRouter, { location: basePath ? `${basePath}${location}` : location, basename: basePath,'
const src = readFileSync(file, 'utf8')
if (src.includes(to)) process.exit(0)
if (!src.includes(from)) throw new Error(`patch-vocs: pattern not found in ${file}; vocs changed, recheck basePath prerendering`)
writeFileSync(file, src.replace(from, to))
console.log('patch-vocs: applied basePath prerender fix')
