// Resum de teoria d'una SA sencera en un sol PDF (IE Temple), ORDENAT PER TEMES.
// El contingut és a scripts-teoria/resum-<sa>.mjs (temes → blocs de text i figures).
// Una sola columna, sense colors de subratllat, només figures completes i etiquetades.
// Portada amb índex de temes i llista d'interactius; a cada tema, els seus enllaços.
// Ús: node scripts-teoria/generate-resum-sa.mjs sa2   →  public/teoria/sa2-resum-teoria.pdf
import { chromium } from 'playwright-core'
import { pathToFileURL, fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(__dirname, '..')
const pubDir = path.join(webRoot, 'public')
const outDir = path.join(pubDir, 'teoria')
const SITE = 'https://templeobert.cat/bio-geo-3r/'
const SA_ACCENT = { sa1: '#7c3aed', sa2: '#c0392b', sa3: '#157f6b', sa4: '#8350c8' }

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
const short = (url) => url.replace(/^https?:\/\//, '')
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' }

function dataUri (src) {
  const f = path.join(pubDir, src.replace(/^\//, ''))
  if (!fs.existsSync(f)) { console.error(`✗ falta la figura ${src}`); return '' }
  return `data:${MIME[path.extname(f).toLowerCase()]};base64,${fs.readFileSync(f).toString('base64')}`
}

function block (b) {
  let h = ''
  if (b.h) h += `<h3>${esc(b.h)}</h3>`
  if (b.formula) h += `<div class="formula">${esc(b.formula)}</div>`
  if (b.p) h += `<p>${rich(b.p)}</p>`
  if (b.list) h += `<ol>${b.list.map((li) => `<li>${rich(li)}</li>`).join('')}</ol>`
  if (b.fig) h += `<figure><img src="${dataUri(b.fig)}" style="max-width:${b.w || 140}mm" /><figcaption>${rich(b.cap || '')}</figcaption></figure>`
  return h
}

async function main () {
  const saId = process.argv[2] || 'sa2'
  const accent = SA_ACCENT[saId]
  const { resum, linkNames } = await import(pathToFileURL(path.join(__dirname, `resum-${saId}.mjs`)).href)
  const sesUrl = (n) => `${SITE}#/sa/${saId}/s${n}`
  const linkItem = (u) => `<a href="${esc(SITE + u.replace(/^\//, ''))}"><b>${esc(linkNames[u] || u)}</b><span>${esc(short(SITE + u.replace(/^\//, '')))}</span></a>`

  const temes = resum.temes.map((t, i) => {
    const anims = (t.anim || []).map((n) => `<a href="${esc(sesUrl(n))}"><b>Animacions de la sessió ${n}</b><span>${esc(short(sesUrl(n)))}</span></a>`)
    const box = (t.links.length || anims.length)
      ? `<div class="ilinks"><div class="ilinks-t">Al web: practica-ho amb els interactius</div>${t.links.map(linkItem).join('')}${anims.join('')}</div>`
      : ''
    return `<section class="tema" id="${t.id}"><h2><span>${i + 1}</span>${esc(t.title)}</h2>${t.blocks.map(block).join('')}${box}</section>`
  })

  const totsLinks = [...new Set(resum.temes.flatMap((t) => t.links))]
  const cover = `<section class="cover">
    <div class="kicker">IE Temple · Biologia i Geologia 3r ESO · ${esc(saId.toUpperCase())}</div>
    <h1>${esc(resum.title)}</h1>
    <p class="q">${esc(resum.subtitle)}</p>
    <p>Aquí tens tota la teoria de la situació d'aprenentatge, ordenada per temes. Fes-la servir per estudiar i per preparar l'informe i la prova.</p>
    <h2 class="c">Índex</h2>
    <ol class="toc">${resum.temes.map((t) => `<li><a href="#${t.id}">${esc(t.title)}</a></li>`).join('')}</ol>
    <h2 class="c">Interactius al web</h2>
    <p>Al PDF, els enllaços es poden clicar. En paper, escriu l'adreça al navegador. Les animacions són a la pàgina de cada sessió: <b>${esc(short(SITE))}</b></p>
    <div class="ilinks cover-links">${totsLinks.map(linkItem).join('')}</div>
  </section>`

  const doc = `<!doctype html><html lang="ca"><head><meta charset="utf-8" /><style>
  @import url('https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@400;600;700&family=Quicksand:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #2f2828; font-family: 'Quicksand', sans-serif; }
  body { font-size: 11.5px; line-height: 1.55; }
  b { font-weight: 700; color: inherit; }
  h1, h2, h3, .kicker, .formula, .ilinks-t { font-family: 'Fira Sans Extra Condensed', sans-serif; }
  .kicker { text-transform: uppercase; letter-spacing: .09em; font-size: 9px; font-weight: 700; color: ${accent}; }
  .cover h1 { font-size: 34px; line-height: 1.05; margin: 2mm 0 2mm; }
  .cover .q { font-family: 'Fira Sans Extra Condensed', sans-serif; font-size: 17px; color: ${accent}; margin: 0 0 4mm; padding-bottom: 4mm; border-bottom: 2.5px solid ${accent}; }
  h2.c { font-size: 18px; margin: 6mm 0 2mm; }
  .toc { margin: 0; padding-left: 6mm; font-size: 13px; }
  .toc li { padding: 1mm 0; }
  a { color: inherit; text-decoration: none; }
  .tema { break-before: page; }
  .tema h2 { font-size: 24px; margin: 0 0 3mm; padding-bottom: 2mm; border-bottom: 2.5px solid ${accent}; display: flex; align-items: baseline; gap: 3mm; }
  .tema h2 span { color: ${accent}; }
  h3 { font-size: 15.5px; margin: 4.5mm 0 1mm; break-after: avoid; }
  p { margin: 0 0 2mm; text-align: justify; }
  ol { margin: 0 0 2mm; padding-left: 6mm; } ol li { margin-bottom: 1mm; }
  .formula { font-size: 17px; font-weight: 600; text-align: center; padding: 2.5mm; margin: 1mm 0 2.5mm; border: 1.5px solid #2f2828; border-radius: 2mm; break-after: avoid; }
  figure { margin: 3mm 0 4mm; text-align: center; break-inside: avoid; }
  figure img { width: 100%; max-height: 105mm; object-fit: contain; }
  figcaption { font-size: 10px; color: #5d5252; font-style: italic; margin-top: 1mm; }
  .ilinks { margin: 5mm 0 0; padding: 2.5mm 3.5mm; border: 1.2px solid ${accent}; border-radius: 2mm; break-inside: avoid; }
  .ilinks-t { font-weight: 700; font-size: 13px; color: ${accent}; margin-bottom: 1mm; }
  .ilinks a { display: flex; justify-content: space-between; gap: 4mm; font-size: 11px; padding: 1.3mm 0; border-top: 1px dashed rgba(74,63,63,.2); }
  .ilinks a:first-of-type { border-top: 0; }
  .ilinks a span { color: ${accent}; font-size: 9.5px; text-align: right; word-break: break-all; }
  </style></head><body>${cover}${temes.join('\n')}</body></html>`

  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setContent(doc, { waitUntil: 'networkidle' })
  await page.evaluate(() => Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {}))))
  // Les figures PNG pesen molt: es recodifiquen a JPEG (fons blanc, màx. 1300 px)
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
    margin: { top: '12mm', bottom: '14mm', left: '16mm', right: '16mm' },
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="font-size:7px;width:100%;text-align:center;color:#9b8f8f;">IE Temple · Biologia i Geologia 3r ESO · ${saId.toUpperCase()} · resum de teoria — <span class="pageNumber"></span>/<span class="totalPages"></span></div>`
  })
  if (process.env.RESUM_HTML) fs.writeFileSync(process.env.RESUM_HTML, doc)
  await browser.close()
  const pages = (fs.readFileSync(outPath).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
  console.log(`✓ ${path.relative(webRoot, outPath)} (${pages} pàg., ${resum.temes.length} temes, ${totsLinks.length} interactius)`)
}

main().catch((e) => { console.error(e); process.exit(1) })
