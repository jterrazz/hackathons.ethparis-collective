const { test, expect } = require('@playwright/test')
const path = require('node:path')
const webpack = require('webpack')
const config = require('../../build/webpack.config')

test('renders the footer links and attribution', async ({ page }, testInfo) => {
  const output = testInfo.outputPath('fixture')
  const bundle = config({}, { mode: 'development' })
  bundle.entry = './test/unit/footer.js'
  bundle.output = { path: output, filename: 'footer.js', publicPath: '/' }
  await new Promise((resolve, reject) => {
    webpack(bundle, (err, stats) => {
      if (err) return reject(err)
      if (stats.hasErrors()) return reject(new Error(stats.toString('errors-only')))
      resolve()
    })
  })

  await page.route('**/*', route => route.abort())
  await page.setContent('<div id="mount"></div>')
  await page.addScriptTag({ path: path.join(output, 'footer.js') })
  const footer = page.locator('#footer-template')
  await expect(footer.locator('.links a')).toHaveCount(2)
  await expect(footer.locator('.copyleft')).toContainText('Copyleft')
})
