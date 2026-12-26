// "vite build" sonrasında her rota için dolu HTML, 404.html ve sitemap.xml üretir.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { routes, notFoundPage, render, renderHead, SITE_URL, SOURCES, TERMS } =
  await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const TITLE = '<title>Otomotiv Teknolojileri</title>'
const ROOT = '<div id="root"></div>'
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
for (const marker of [TITLE, ROOT]) {
  if (!template.includes(marker)) throw new Error(`index.html içinde bulunamadı: ${marker}`)
}

for (const field of ['title', 'description']) {
  const seen = new Map()
  for (const page of routes) {
    if (seen.has(page[field])) {
      throw new Error(`${page.path} ve ${seen.get(page[field])} aynı ${field} değerini kullanıyor`)
    }
    seen.set(page[field], page.path)
  }
}

const termIds = new Set()
for (const term of TERMS) {
  const fail = (message) => { throw new Error(`glossary.js, "${term.id}": ${message}`) }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(term.id)) fail('id yalnızca a-z, rakam ve tire içerebilir')
  if (termIds.has(term.id)) fail('bu id birden fazla kez kullanılmış')
  termIds.add(term.id)
  for (const field of ['tr', 'en', 'desc', 'detail']) {
    if (!term[field]) fail(`"${field}" alanı eksik`)
  }
  if (!SOURCES[term.source]) fail(`kaynak bulunamadı: ${term.source}`)
}
for (const { id, related = [] } of TERMS) {
  const missing = related.find((other) => !termIds.has(other))
  if (missing) throw new Error(`glossary.js, "${id}": ilgili terim bulunamadı: ${missing}`)
}
for (const { id, link } of TERMS) {
  if (link && !routes.some((route) => route.path === link.to)) {
    throw new Error(`glossary.js, "${id}": sitede böyle bir sayfa yok: ${link.to}`)
  }
}

const buildHtml = (page, location) => {
  const attribute = page.path ? ` data-route="${page.path}"` : ''
  return template
    .replace(TITLE, () => renderHead(page))
    .replace(ROOT, () => `<div id="root"${attribute}>${render(location)}</div>`)
}

const write = (file, content) => {
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

for (const page of routes) {
  const html = buildHtml(page, page.path)
  if (page.path === '/') {
    write('index.html', html)
  } else {
    // GitHub Pages: /yol -> yol.html, /yol/ -> yol/index.html
    write(`${page.path}.html`, html)
    write(`${page.path}/index.html`, html)
  }
}
write('404.html', buildHtml(notFoundPage, '/404'))

// lastmod yalnızca yayın tarihi bilinen yazılarda
const urls = routes.map(({ path: route, card }) => {
  const lastmod = card ? `<lastmod>${card.date}</lastmod>` : ''
  return `  <url><loc>${SITE_URL}${route}</loc>${lastmod}</url>`
})
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`${routes.length} sayfa, 404.html ve sitemap.xml üretildi`)
