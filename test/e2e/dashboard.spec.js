const path = require('node:path')
const { test, expect } = require('@playwright/test')

test('loads the dashboard without a wallet', async ({ page }) => {
  const root = path.resolve(__dirname, '../../dist')
  const origin = 'http://localhost:3001'
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== origin || route.request().method() !== 'GET') return route.abort()
    const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname))
    if (!file.startsWith(root + path.sep)) return route.abort()
    return route.fulfill({ path: file })
  })
  await page.routeWebSocket('**/*', socket => socket.close())
  await page.goto(origin)
  await expect(page.locator('#app .nav-menu')).toBeVisible()
  await expect(page.locator('#home h2').first()).toHaveText('Dashboard')
  await expect(page.locator('#home h4').first()).toHaveText('My funded projects')
  await expect(page.locator('#app .nav-menu')).toHaveCSS('flex-grow', '1')
  await expect(page.locator('#home h4').first()).toHaveCSS('border-radius', '4px')

  const links = page.locator('#app .nav-menu a')
  await links.nth(1).click()
  await expect(page.locator('#home h4').first()).toHaveText('1. Amount to invest')
  await links.nth(2).click()
  await expect(page.locator('#dashboard h1')).toHaveText('Fund my project')
})
