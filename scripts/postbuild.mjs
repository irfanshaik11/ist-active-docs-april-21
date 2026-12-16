// Post-build steps for serving the docs at blinktrade.ai/docs.
//
// 1. Vocs hardcodes a few root links that ignore basePath (skip-to-content, llms.txt);
//    rewrite them so they stay under /docs.
// 2. On Vercel, Vocs writes the Build Output API (.vercel/output/static) with no routes.
//    Files must sit under static/docs/ to answer /docs/* (the app proxies blinktrade.ai/docs/*
//    here), and the retired docs hostnames redirect to the new location.
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BASE = '/docs'
const NEW_HOME = 'https://blinktrade.ai/docs'
const RETIRED_HOSTS = ['docs.interstate.trade', 'docs.interstate.so']

const onVercel = Boolean(process.env.VERCEL)
const outDir = onVercel ? '.vercel/output/static' : 'docs/dist'

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f)
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []
})
let n = 0
for (const file of walk(outDir)) {
  const src = readFileSync(file, 'utf8')
  const out = src
    .replace(/href="\/(llms(?:-full)?\.txt)"/g, `href="${BASE}/$1"`)
    .replace(/href="\/(?!docs[/"])([^"]*#vocs-content)"/g, `href="${BASE}/$1"`)
    .replace(/href="\/#vocs-content"/g, `href="${BASE}/#vocs-content"`)
  if (out !== src) { writeFileSync(file, out); n++ }
}
console.log(`postbuild: fixed base links in ${n} files`)

if (onVercel) {
  const tmp = mkdtempSync(join(tmpdir(), 'docs-static-'))
  cpSync(outDir, tmp, { recursive: true })
  rmSync(outDir, { recursive: true, force: true })
  cpSync(tmp, join(outDir, BASE.slice(1)), { recursive: true })
  rmSync(tmp, { recursive: true, force: true })

  const routes = RETIRED_HOSTS.map((host) => ({
    src: '^/(?:docs/?)?(.*)$',
    has: [{ type: 'host', value: host }],
    status: 308,
    headers: { Location: `${NEW_HOME}/$1` },
  }))
  routes.push({ src: '^/$', status: 308, headers: { Location: `${BASE}` } })
  // Pages renamed, merged or retired in the Blink docs rewrite keep their old URLs alive.
  const moved = JSON.parse(readFileSync(new URL('./redirects.json', import.meta.url), 'utf8'))
  for (const [from, to] of Object.entries(moved)) {
    routes.push({ src: `^${BASE}/${from.replace(/[.]/g, '\\.')}/?$`, status: 308, headers: { Location: `${BASE}/${to}` } })
  }
  routes.push({ handle: 'filesystem' })
  writeFileSync('.vercel/output/config.json', JSON.stringify({ version: 3, routes }, null, 2))
  console.log(`postbuild: moved output under ${BASE}/, redirecting ${RETIRED_HOSTS.join(', ')}`)
}
if (!existsSync(outDir)) throw new Error(`postbuild: ${outDir} missing`)
