// Render the two website sharing layouts with local assets. No network requests.
const {chromium} = require('playwright')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
;(async () => {
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage({viewport:{width:1200,height:1400},offline:true})
    await page.goto(pathToFileURL(path.join(__dirname,'website-preview.html')).href)
    await page.evaluate(() => Promise.all([document.fonts.ready,...Array.from(document.images, i => i.decode())]))
    for (const [layout, name] of [['landscape','social'],['portrait','share-card']]) {
      const card = page.locator('.'+layout)
      const fits = await card.evaluate(el => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth)
      if (!fits) throw new Error('Content outside the '+layout+' card')
      await card.screenshot({path:path.join(__dirname,'../dist/'+name+'.jpg'),type:'jpeg',quality:95})
    }
  } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
