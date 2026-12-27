// src/content/blogs/*.md dosyalarını build sırasında doğrular, HTML'e çevirir ve
// "virtual:markdown-posts" modülü olarak sunar. Taslaklar modüle hiç girmez.
import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'
import { pages } from '../src/content/pages.js'
import { AUDIENCES, CATEGORIES } from '../src/content/blogMeta.js'

const VIRTUAL_ID = 'virtual:markdown-posts'
const RESOLVED_ID = '\0' + VIRTUAL_ID
const REQUIRED_FIELDS = ['title', 'description', 'date', 'category', 'audience', 'image']
const FIELDS = [...REQUIRED_FIELDS, 'draft']

function parseFrontmatter(source, fail) {
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(source)
  if (!match) fail('üst bilgi (--- satırları arası) bulunamadı; dosya UTF-8 olmalı')

  const data = {}
  for (const line of match[1].split('\n')) {
    if (!line.trim()) continue
    const field = /^(\w+):(.*)$/.exec(line)
    if (!field) fail(`üst bilgi satırı anlaşılamadı: "${line}"`)
    const [, key, raw] = field
    // Yanlış yazılan "draft" alanı yazıyı sessizce yayına almasın
    if (!FIELDS.includes(key)) fail(`bilinmeyen alan "${key}" (geçerli alanlar: ${FIELDS.join(', ')})`)
    if (key in data) fail(`"${key}" alanı birden fazla kez yazılmış`)
    data[key] = raw.trim().replace(/^(["'])(.*)\1$/, '$2').trim()
  }
  return { data, body: source.slice(match[0].length) }
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

// marked düz metinde de kaçış uygular; React başlığı yeniden kaçıracağı için geri çevrilir
const decodeEntities = (text) => text
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"')
  .replaceAll('&#39;', "'").replaceAll('&amp;', '&')

const slugify = (text) => text.toLocaleLowerCase('tr')
  .replaceAll('ı', 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// "Kısa özet" bölümü yazının başında ayrı bir kutuda gösterilir
const wrapSummary = (html) => html.replace(
  /^\s*(<h2 id="kisa-ozet">[\s\S]*?)(?=<h2|$)/,
  '<section class="summary">$1</section>',
)

function createMarkdown(checkImage, toc) {
  const usedIds = new Map()
  return new Marked({
    renderer: {
      // Sayfanın h1'i yazının başlığıdır
      heading({ tokens, depth }) {
        const level = Math.max(depth, 2)
        const title = this.parser.parseInline(tokens, this.parser.textRenderer)
        const slug = slugify(title)
        const repeat = usedIds.get(slug) ?? 0
        usedIds.set(slug, repeat + 1)
        const id = repeat ? `${slug}-${repeat + 1}` : slug
        if (level === 2) toc.push({ id, title: decodeEntities(title) })
        return `<h${level} id="${id}">${this.parser.parseInline(tokens)}</h${level}>\n`
      },
    },
    walkTokens(token) {
      if (token.type === 'image') checkImage(token.href)
    },
    hooks: {
      postprocess: (html) => wrapSummary(html)
        .replace(/<table(?=[\s>])[^>]*>/g, '<div class="table-scroll">$&')
        .replaceAll('</table>', '</table></div>')
        .replaceAll('<img src=', '<img loading="lazy" src='),
    },
  })
}

function readPosts(contentDir, publicDir) {
  const usedPaths = new Map(pages.map((page) => [page.path, 'src/content/pages.js']))
  // Listeyle karşılaştırılır: Windows/macOS'ta existsSync harf farkını görmez,
  // GitHub Pages ise görür. Klasörler de elenmiş olur.
  const publicFiles = new Set(
    fs.readdirSync(publicDir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => '/' + path.relative(publicDir, path.join(entry.parentPath, entry.name))
        .replaceAll('\\', '/').normalize('NFC')),
  )
  const posts = []

  for (const file of fs.readdirSync(contentDir).sort()) {
    if (!/\.md$/i.test(file)) continue
    const fail = (message) => {
      throw new Error(`src/content/blogs/${file}: ${message}`)
    }

    const slug = file.slice(0, -3)
    // "index", /blogs sayfasının dosyasıyla çakışır
    if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(slug) || slug === 'index') {
      fail('dosya adı adres olarak kullanılamaz; küçük harf (a-z), rakam ve tire kullanın')
    }

    const source = fs.readFileSync(path.join(contentDir, file), 'utf8')
      .replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').normalize('NFC')
    const { data, body } = parseFrontmatter(source, fail)

    const missing = REQUIRED_FIELDS.filter((field) => !data[field])
    if (missing.length) fail(`zorunlu alan eksik: ${missing.join(', ')}`)
    if (!body.trim()) fail('yazı metni boş')
    if (!isValidDate(data.date)) fail(`geçersiz tarih "${data.date}" (YYYY-AA-GG olmalı)`)
    if (!Object.hasOwn(CATEGORIES, data.category)) {
      fail(`geçersiz kategori "${data.category}" (geçerli: ${Object.keys(CATEGORIES).join(', ')})`)
    }
    if (!Object.hasOwn(AUDIENCES, data.audience)) {
      fail(`geçersiz audience "${data.audience}" (geçerli: ${Object.keys(AUDIENCES).join(', ')})`)
    }
    if (!['true', 'false', undefined].includes(data.draft)) {
      fail(`draft "true" veya "false" olmalı, "${data.draft}" yazılmış`)
    }

    const url = `/blogs/${slug}`
    if (usedPaths.has(url)) fail(`${url} adresi zaten kullanılıyor (${usedPaths.get(url)})`)
    usedPaths.set(url, file)

    const checkImage = (src) => {
      if (/^https:\/\//.test(src)) return
      if (!publicFiles.has(decodeURI(src).normalize('NFC'))) {
        fail(`görsel bulunamadı: "${src}" (public/ içindeki dosya için "/dosya-adi.webp" yazın; büyük/küçük harf aynı olmalı)`)
      }
    }
    checkImage(data.image)
    const toc = []
    const html = createMarkdown(checkImage, toc).parse(body)

    if (data.draft === 'true') continue
    const { title, description, date, category, audience, image } = data
    posts.push({ slug, title, description, date, category, audience, image, html, toc })
  }
  return posts
}

export default function markdownPosts() {
  let contentDir
  let publicDir

  return {
    name: 'markdown-posts',
    configResolved(config) {
      contentDir = path.join(config.root, 'src/content/blogs')
      publicDir = config.publicDir
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(readPosts(contentDir, publicDir))}`
    },
    // Geliştirmede .md eklenince, değişince veya silinince sayfayı yenile
    configureServer(server) {
      server.watcher.on('all', (event, file) => {
        if (path.dirname(file) !== contentDir || !/\.md$/i.test(file)) return
        const module = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}
