import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { APPS } from '../src/data/apps.js'
import { buildAppPrivacyPolicy } from '../src/data/privacySections.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function buildStaticFallbackMarkup(app, policy) {
  const sectionsHtml = policy.sections
    .map((section) => {
      const paragraphs = section.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('')
      const bullets = section.bullets
        ? `<ul>${section.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : ''
      const note = section.closingNote ? `<p>${escapeHtml(section.closingNote)}</p>` : ''
      return `<section><h2>${escapeHtml(section.title)}</h2>${paragraphs}${bullets}${note}</section>`
    })
    .join('')

  return `<main style="max-width:820px;margin:40px auto;padding:0 20px;font-family:system-ui,sans-serif;color:#18181b;line-height:1.6">
  <h1>Privacy Policy for ${escapeHtml(app.name)}</h1>
  <p><strong>Package ID:</strong> ${escapeHtml(app.packageId)} · <strong>Publisher:</strong> ${escapeHtml(policy.publisher)} (${escapeHtml(policy.organization)}) · <strong>Effective Date:</strong> ${escapeHtml(policy.effectiveDate)}</p>
  ${sectionsHtml}
</main>`
}

function injectHeadAndFallback(templateHtml, { title, description, rootMarkup }) {
  let output = templateHtml.replace(
    /<title>.*?<\/title>/s,
    `<title>${escapeHtml(title)}</title>`
  )
  output = output.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  )
  if (rootMarkup) {
    output = output.replace(
      '<div id="root"></div>',
      `<div id="root">${rootMarkup}</div>`
    )
  }
  return output
}

async function main() {
  const indexHtmlPath = path.join(distDir, 'index.html')
  const templateHtml = await fs.readFile(indexHtmlPath, 'utf8')

  // Generate 404.html so unknown deep links load the React router fallback cleanly.
  await fs.writeFile(path.join(distDir, '404.html'), templateHtml, 'utf8')

  // Generate per-app static HTML routes (e.g. /adventurenepal/privacy/index.html)
  // so GitHub Pages returns HTTP 200 + app-specific metadata for Play Store crawlers.
  for (const app of APPS) {
    const policy = buildAppPrivacyPolicy(app)
    const routeDir = path.join(distDir, app.slug, 'privacy')
    await fs.mkdir(routeDir, { recursive: true })

    const html = injectHeadAndFallback(templateHtml, {
      title: `Privacy Policy — ${app.name} | ChillNepal`,
      description: `Official Privacy Policy for ${app.name} (${app.packageId}) by ChillNepal. Offline-first directory (${app.catalogSummary}) with zero user accounts and zero tracking SDKs.`,
      rootMarkup: buildStaticFallbackMarkup(app, policy),
    })

    await fs.writeFile(path.join(routeDir, 'index.html'), html, 'utf8')
  }

  console.log(`Prerendered ${APPS.length} /<slug>/privacy routes and 404.html in dist/`)
}

await main()
