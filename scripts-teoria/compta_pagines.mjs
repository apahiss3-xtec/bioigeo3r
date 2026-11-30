// Ús: node web/scripts-teoria/compta_pagines.mjs fitxa1.html fitxa2.html ...
// Imprimeix cada fitxa a PDF (A4, com el botó «Imprimir») i diu quantes pàgines fa.
// Amb --pdf DIR desa també els PDF a DIR.
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const args = process.argv.slice(2)
let outDir = null
const i = args.indexOf('--pdf')
if (i >= 0) { outDir = args[i + 1]; args.splice(i, 2); fs.mkdirSync(outDir, { recursive: true }) }

const browser = await chromium.launch()
const page = await browser.newPage()
for (const f of args) {
  await page.goto(pathToFileURL(path.resolve(f)).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const buf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })
  const n = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
  console.log(String(n).padStart(3), 'pàg ·', path.basename(f))
  if (outDir) fs.writeFileSync(path.join(outDir, path.basename(f).replace(/\.html$/, '.pdf')), buf)
}
await browser.close()
