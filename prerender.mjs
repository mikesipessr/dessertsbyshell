import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')
const serverDir = path.join(distDir, 'server')
const SITE = 'https://dessertsbyshell.com'

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

const routes = [
  {
    url: '/',
    out: 'index.html',
    title: 'Desserts By Shell — Custom Cookies, Cupcakes & Cakes',
    description: 'Desserts By Shell — custom sugar cookies, cupcakes, and cakes baked with love. Home-based bakery taking custom orders.',
  },
  {
    url: '/portfolio',
    out: 'portfolio/index.html',
    title: 'Portfolio — Desserts By Shell',
    description: 'Browse the gallery of hand-decorated sugar cookies, cupcakes, and custom cakes from Desserts By Shell.',
  },
  {
    url: '/contact',
    out: 'contact/index.html',
    title: 'Contact — Desserts By Shell',
    description: 'Place a custom order with Desserts By Shell. Tell us about your event and get a quote within 24 hours.',
  },
]

const replaceTag = (html, regex, replacement) => {
  if (!regex.test(html)) {
    throw new Error(`prerender: pattern not found in template: ${regex}`)
  }
  return html.replace(regex, replacement)
}

for (const { url, out, title, description } of routes) {
  const appHtml = render(url)
  const canonical = `${SITE}${url}`
  let final = template
  final = replaceTag(final, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  final = replaceTag(
    final,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
  )
  final = replaceTag(
    final,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonical}" />`,
  )
  final = replaceTag(
    final,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonical}" />`,
  )
  final = replaceTag(
    final,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  )
  final = replaceTag(
    final,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
  )
  final = replaceTag(
    final,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
  )
  final = replaceTag(
    final,
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${description}" />`,
  )
  final = final.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  const outPath = path.join(distDir, out)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, final)
  console.log(`prerendered ${url} -> dist/${out}`)
}

fs.rmSync(serverDir, { recursive: true, force: true })
