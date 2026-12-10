// Resum de teoria d'una SA sencera en un sol PDF (IE Temple)
// Reaprofita buildHtml() de generate-teoria-pdfs.mjs: el contingut de cada sessió és
// exactament el dels PDFs de teoria per sessió (punts de teoria + figures). Hi afegeix
// una portada amb índex i la llista d'interactius, i a cada sessió els enllaços directes
// a les apps i laboratoris del web.
// Ús: node scripts-teoria/generate-resum-sa.mjs sa2   →  public/teoria/sa2-resum-teoria.pdf
import { chromium } from 'playwright-core'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { buildHtml } from './generate-teoria-pdfs.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(__dirname, '..')
const outDir = path.join(webRoot, 'public', 'teoria')
const SITE = 'https://templeobert.cat/bio-geo-3r/'
const SA_SESSIONS = { sa1: 4, sa2: 7, sa3: 5, sa4: 4 }
const SA_ACCENT = { sa1: '#7c3aed', sa2: '#c0392b', sa3: '#157f6b', sa4: '#8350c8' }
const SA_LABEL = { sa1: 'La cèl·lula', sa2: 'El cos humà', sa3: 'Defensors del cos', sa4: 'Créixer i reproduir-se' }

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (t) => String(t || '').replace(/==/g, '').replace(/\|[apogrb]/g, '')
const short = (url) => url.replace(/^https?:\/\//, '')

const APP_NAMES = {
  '/apps/app_sistema_circulatori.html': "App · el viatge d'una molècula d'O₂ pel cos",
  '/apps/app_sna.html': 'App · accelerador i fre (simpàtic i parasimpàtic)',
  '/apps/app_entrenament_informe.html': "Interactiu · Entrenament per a l'informe (A/B · C · urdú i àrab)"
}

// Apps i laboratoris interactius (HTML) que la sessió enllaça, amb un nom llegible
function interactius (session) {
  const out = new Map()
  const add = (url, label, note) => {
    if (!/^\/(apps|labs)\/.+\.html$/.test(url) || out.has(url)) return
    out.set(url, { url: SITE + url.replace(/^\//, ''), label: plain(label), note: plain(note || '') })
  }
  const tema = plain(session.title)
  if (session.appSrc) add(session.appSrc, APP_NAMES[session.appSrc] || `App interactiva · ${tema}`)
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk)
    if (!o || typeof o !== 'object') return
    for (const v of Object.values(o)) {
      if (typeof v === 'string' && /^\/(apps|labs)\//.test(v)) {
        add(v, APP_NAMES[v] || (v.includes('/labs/') ? `Laboratori virtual · ${tema}` : (o.title || o.label || `App interactiva · ${tema}`)), o.who || '')
      } else walk(v)
    }
  }
  walk(session)
  return [...out.values()]
}

const linkBox = (items, accent) => !items.length ? '' : `<div class="ilinks">
  <div class="ilinks-t">🖱️ Interactius d'aquesta sessió</div>
  ${items.map((i) => `<a href="${esc(i.url)}"><b>${esc(i.label)}</b><span>${esc(short(i.url))}</span></a>`).join('')}
</div>`

async function main () {
  const saId = process.argv[2] || 'sa2'
  const n = SA_SESSIONS[saId]
  const accent = SA_ACCENT[saId]
  const idx = (await import(pathToFileURL(path.join(webRoot, 'src', 'data', saId, 'index.js')).href))
  const saMeta = Object.values(idx).find((v) => v && typeof v === 'object' && v.title) || {}

  let style = ''
  const sections = []
  const totsInteractius = []
  for (let i = 1; i <= n; i++) {
    const id = `s${i}`
    const mod = await import(pathToFileURL(path.join(webRoot, 'src', 'data', saId, `${id}.js`)).href)
    const session = mod[`${saId}${id}`]
    if (!session) { console.error(`✗ falta ${saId}${id}`); continue }
    const html = buildHtml(session)
    if (!style) style = html.match(/<style>([\s\S]*?)<\/style>/)[1]
    const body = html.match(/<body>([\s\S]*?)<\/body>/)[1]
    const its = interactius(session)
    its.forEach((x) => { if (!totsInteractius.some((y) => y.url === x.url)) totsInteractius.push({ ...x, ses: session.sessionNumber }) })
    sections.push({ session, html: `<section class="ses" id="${id}">${body.replace(/<\/div>\s*$/, `${linkBox(its, accent)}</div>`)}</section>` })
  }

  const cover = `<section class="cover">
    <div class="kicker">IE Temple · Biologia i Geologia 3r ESO · ${esc(saId.toUpperCase())} · ${esc(SA_LABEL[saId])}</div>
    <h1>${esc(saMeta.title || SA_LABEL[saId])}</h1>
    <p class="q">${esc(saMeta.subtitle || '')}</p>
    <p class="intro">Tota la teoria de la situació d'aprenentatge, resumida: és la mateixa dels fulls de teoria de cada sessió del web. Fes-la servir per estudiar i per preparar l'informe i la prova.</p>
    <h2>Índex</h2>
    <ol class="toc">${sections.map(({ session }) => `<li><a href="#s${session.sessionNumber}"><b>Sessió ${session.sessionNumber}</b> · ${esc(plain(session.title))}</a></li>`).join('')}</ol>
    <h2>Interactius al web</h2>
    <p class="intro">Al PDF, els enllaços es poden clicar. En paper, escriu l'adreça al navegador. Les animacions són a la pàgina de cada sessió: <b>${esc(short(SITE))}</b></p>
    <div class="ilinks cover-links">${totsInteractius.map((i) => `<a href="${esc(i.url)}"><b>S${i.ses} · ${esc(i.label)}</b><span>${esc(short(i.url))}</span></a>`).join('')}</div>
  </section>`

  const doc = `<!doctype html><html lang="ca"><head><meta charset="utf-8" /><style>${style}
  .ses { break-before: page; }
  .cover { padding-top: 6mm; }
  .cover .kicker { font-family: 'Fira Sans Extra Condensed', sans-serif; text-transform: uppercase; letter-spacing: .09em; font-size: 9px; font-weight: 700; color: ${accent}; }
  .cover h1 { font-family: 'Fira Sans Extra Condensed', sans-serif; font-size: 34px; line-height: 1.05; margin: 2mm 0 2mm; }
  .cover .q { font-family: 'Fira Sans Extra Condensed', sans-serif; font-size: 16px; color: ${accent}; margin: 0 0 4mm; padding-bottom: 4mm; border-bottom: 2.5px solid ${accent}; }
  .cover h2 { font-family: 'Fira Sans Extra Condensed', sans-serif; font-size: 17px; margin: 6mm 0 2mm; }
  .cover .intro { font-size: 11px; margin: 0 0 2mm; }
  .toc { margin: 0; padding-left: 0; list-style: none; font-size: 12px; }
  .toc li { padding: 1.6mm 3mm; margin-bottom: 1.4mm; border-left: 3px solid ${accent}; background: rgba(192,57,43,.05); border-radius: 1.5mm; }
  .toc a, .ilinks a { color: #4a3f3f; text-decoration: none; }
  .ilinks { margin: 0 0 3.2mm 0; padding: 2.4mm 3mm; border: 1.2px solid ${accent}; border-radius: 2mm; background: rgba(192,57,43,.05); break-inside: avoid; }
  .ilinks-t { font-family: 'Fira Sans Extra Condensed', sans-serif; font-weight: 700; font-size: 11px; color: ${accent}; margin-bottom: 1.2mm; }
  .ilinks a { display: block; font-size: 9.5px; padding: 1mm 0; border-top: 1px dashed rgba(74,63,63,.18); }
  .ilinks a:first-of-type { border-top: 0; }
  .ilinks a span { display: block; color: ${accent}; font-size: 8px; word-break: break-all; }
  .cover-links a { display: flex; justify-content: space-between; gap: 4mm; }
  .cover-links a span { text-align: right; }
  .cover-links a { font-size: 11px; padding: 1.6mm 0; }
  .cover-links a span { font-size: 9.5px; }
  </style></head><body>${cover}${sections.map((s) => s.html).join('\n')}</body></html>`

  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setContent(doc, { waitUntil: 'networkidle' })
  await page.evaluate(() => Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {}))))
  // Les figures PNG pesen molt: es recodifiquen a JPEG (fons blanc, màx. 1300 px) perquè el PDF es pugui baixar al mòbil
  await page.evaluate(async () => {
    for (const img of Array.from(document.images)) {
      if (!/^data:image\/(png|jpeg|webp)/.test(img.src) || !img.naturalWidth) continue
      const k = Math.min(1, 1300 / img.naturalWidth)
      const c = document.createElement('canvas')
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k)
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height)
      img.src = c.toDataURL('image/jpeg', 0.84)
      await img.decode().catch(() => {})
    }
  })
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, `${saId}-resum-teoria.pdf`)
  await page.pdf({
    path: outPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '8mm', bottom: '13mm', left: '10mm', right: '10mm' },
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="font-size:7px;width:100%;text-align:center;color:#9b8f8f;">IE Temple · Biologia i Geologia 3r ESO · ${saId.toUpperCase()} · resum de teoria — <span class="pageNumber"></span>/<span class="totalPages"></span></div>`
  })
  if (process.env.RESUM_HTML) fs.writeFileSync(process.env.RESUM_HTML, doc)
  await browser.close()
  const pages = (fs.readFileSync(outPath).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
  console.log(`✓ ${path.relative(webRoot, outPath)} (${pages} pàg., ${totsInteractius.length} interactius)`)
}

main().catch((e) => { console.error(e); process.exit(1) })
