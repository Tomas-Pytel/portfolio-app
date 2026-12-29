import fs from "node:fs"
import path from "node:path"

const distDir = path.resolve("dist")
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8")

// SEO texts shared with the app (src/lib/use-page-meta.ts)
const { siteUrl, pages } = JSON.parse(
  fs.readFileSync(path.resolve("src/lib/seo.json"), "utf-8")
)

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

// Fails the build when a tag is missing instead of silently skipping it
function replaceTag(html, pattern, tag) {
  if (!pattern.test(html)) throw new Error(`postbuild: ${pattern} not found`)
  return html.replace(pattern, () => tag)
}

function renderPage({ path: pagePath, title, description }) {
  const safeTitle = escapeHtml(title)
  const safeDescription = escapeHtml(description)
  const url = siteUrl + pagePath

  const tags = [
    [/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`],
    [
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${safeDescription}" />`,
    ],
    [/<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`],
    [
      /<meta\s+property="og:title"[^>]*>/,
      `<meta property="og:title" content="${safeTitle}" />`,
    ],
    [
      /<meta\s+property="og:description"[^>]*>/,
      `<meta property="og:description" content="${safeDescription}" />`,
    ],
    [
      /<meta\s+property="og:url"[^>]*>/,
      `<meta property="og:url" content="${url}" />`,
    ],
  ]
  return tags.reduce((html, [pattern, tag]) => {
    return replaceTag(html, pattern, tag)
  }, template)
}

// HTML file for every page
for (const page of Object.values(pages)) {
  const pageDir = path.join(distDir, page.path)
  fs.mkdirSync(pageDir, { recursive: true })
  fs.writeFileSync(path.join(pageDir, "index.html"), renderPage(page))
}

// GitHub Pages serves this file for unknown addresses
fs.writeFileSync(path.join(distDir, "404.html"), template)

const urls = Object.values(pages)
  .map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`)
  .join("\n")
fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
)
