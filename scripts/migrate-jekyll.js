/**
 * One-off migration: Jekyll `_posts/*.md` -> `data/blog/*.md`.
 *
 * Usage: node scripts/migrate-jekyll.js <jekyll-root>
 *   <jekyll-root> must contain `_posts/` and `assets/`.
 *
 * - date comes from the filename (YYYY-MM-DD-title.md), or front matter `date` if present
 * - tags / categories become a tag array
 * - local images under assets/ are copied to public/static/assets/ and links are rewritten
 * - a redirect page is written for each old Jekyll URL (/YYYY-MM-DD/title)
 */
const fs = require('fs')
const path = require('path')
const matter = require('gray-matter')

const src = path.resolve(process.argv[2] || '')
if (!fs.existsSync(path.join(src, '_posts'))) {
  console.error('usage: node scripts/migrate-jekyll.js <jekyll-root>')
  process.exit(1)
}

const root = process.cwd()
const blogDir = path.join(root, 'data', 'blog')
const publicDir = path.join(root, 'public')
const assetOut = path.join(publicDir, 'static', 'assets')

const safeName = (s) => s.replace(/[\s:]+/g, '-')

// 1. copy assets (images, pdf) with filesystem/URL-safe names
function copyAssets(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'js' || entry.name.endsWith('.scss')) continue
    const from = path.join(dir, entry.name)
    const relPath = path.join(rel, safeName(entry.name))
    if (entry.isDirectory()) copyAssets(from, relPath)
    else {
      fs.mkdirSync(path.join(assetOut, rel), { recursive: true })
      fs.copyFileSync(from, path.join(assetOut, relPath))
    }
  }
}
copyAssets(path.join(src, 'assets'))

// 2. convert posts
const slugify = (s) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')

const existing = new Set(
  fs.readdirSync(blogDir).map((f) => f.replace(/\.(mdx|md)$/, '').toLowerCase())
)

function parseTags(value) {
  if (value == null) return []
  if (Array.isArray(value)) return value.map(String)
  const v = String(value)
    .replace(/&nbsp;/g, ' ')
    .trim()
  if (!v) return []
  if (/\s/.test(v) && /^[A-Z]/.test(v) && v.includes(' Patterns')) return [v]
  return v.split(/\s+/)
}

function rewriteLinks(body) {
  // ](...assets/foo/bar.png) -> ](/static/assets/foo/bar.png)
  return body.replace(/\]\(([^)\s]*assets\/[^)\s]*)\)/g, (m, url) => {
    const rest = url.slice(url.lastIndexOf('assets/') + 'assets/'.length)
    const fixed = decodeURIComponent(rest).split('/').map(safeName).join('/')
    return `](/static/assets/${fixed})`
  })
}

function makeSummary(body) {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .split('\n')
    .filter((l) => l.trim() && !/^\s*(#|!\[|>|\||-{3,}|<)/.test(l))
    .join(' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/^\s*[-*+]\s+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > 150 ? text.slice(0, 150) + '…' : text
}

const redirects = []
const files = fs.readdirSync(path.join(src, '_posts')).filter((f) => f.endsWith('.md'))
for (const file of files) {
  const raw = fs.readFileSync(path.join(src, '_posts', file), 'utf8')
  const { data, content } = matter(raw)
  const m = file.normalize('NFC').match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/)

  let date, fileTitle, draft
  if (m) {
    date = m[1]
    fileTitle = m[2]
    draft = false
  } else {
    // unpublished draft without the Jekyll date prefix (e.g. 2025_회고록.md)
    fileTitle = file.replace(/\.md$/, '').replace(/_/g, ' ')
    date = new Date().toISOString().slice(0, 10)
    draft = true
    console.warn(`  draft (no date in filename): ${file}`)
  }
  if (data.date) {
    const d = data.date instanceof Date ? data.date.toISOString() : String(data.date)
    date = d.slice(0, 10)
  }

  let slug = slugify(fileTitle)
  if (existing.has(slug)) slug = `${slug}-${date}`
  existing.add(slug)

  const title = data.title ? String(data.title) : fileTitle
  const tags = [...new Set([...parseTags(data.tags), ...parseTags(data.categories)])]
  const body = rewriteLinks(content)

  const fm = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `date: '${date}'`,
    `tags: ${JSON.stringify(tags)}`,
    `draft: ${draft}`,
    `summary: ${JSON.stringify(makeSummary(body))}`,
    '---',
    '',
  ].join('\n')
  fs.writeFileSync(path.join(blogDir, `${slug}.md`), fm + body.replace(/^\n+/, ''))

  // old Jekyll URL: permalink /:year-:month-:day/:title  ->  <date>/<title>.html
  if (m) redirects.push({ oldPath: path.join(m[1], m[2] + '.html'), slug })
}

// 3. redirect pages for old URLs
for (const { oldPath, slug } of redirects) {
  const target = `/blog/${encodeURIComponent(slug)}`
  const out = path.join(publicDir, oldPath)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(
    out,
    `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Redirecting…</title>` +
      `<link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${target}">` +
      `<meta name="robots" content="noindex"></head>` +
      `<body><a href="${target}">${target}</a></body></html>\n`
  )
}

console.log(`converted ${files.length} posts, ${redirects.length} redirects`)
