const path = require('node:path')
const { test, expect } = require('@playwright/test')

async function dashboard (page) {
  const exceptions = []
  page.on('pageerror', error => exceptions.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && /^(TypeError|ReferenceError):/.test(message.text())) {
      exceptions.push(message.text())
    }
  })
  await page.clock.setFixedTime(new Date('2026-01-01T12:00:00Z'))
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
  await expect(page.locator('#app')).toHaveCount(1)
  await expect(page.locator('#app .nav-menu')).toBeVisible()
  await expect(page.locator('#home h2').first()).toHaveCSS('font-size', '32px')
  await expect(page.locator('#home h2').first()).toHaveText('Dashboard')
  await expect(page.locator('#home h4').first()).toHaveText('My funded projects')
  await expect(page.locator('#app .nav-menu')).toHaveCSS('flex-grow', '1')
  await expect(page.locator('#home h4').first()).toHaveCSS('border-radius', '4px')

  const links = page.locator('#app .nav-menu a')
  await links.nth(1).click()
  await expect(page.locator('#home h4').first()).toHaveText('1. Amount to invest')
  await expect(page).toHaveURL(origin + '/#/projects')
  await expect(page.getByText('No projects yet')).toHaveCount(3)
  await expect(page.getByText('ends in 0 days, 01 minutes 00 seconds')).toHaveCount(1)
  await expect(page.getByText('Ended !')).toHaveCount(2)
  await links.nth(2).click()
  await expect(page.locator('#dashboard h1')).toHaveText('Fund my project')
  await expect(page.locator('#dashboard h1')).toHaveCSS('font-size', '40px')
  await expect(page).toHaveURL(origin + '/#/new-project')
  await expect(page.getByText('0days, 01:00')).toHaveCount(1)
  await expect(page.getByText('Ended !')).toHaveCount(2)
  await page.goBack()
  await expect(page.locator('#home h4').first()).toHaveText('1. Amount to invest')
  await page.goBack()
  await expect(page.locator('#home h2').first()).toHaveText('Dashboard')
  expect(exceptions).toEqual([])
}

test('loads the dashboard without a wallet', async ({ page }) => {
  await dashboard(page)
})

test('keeps the fixed dashboard layout at a narrow width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await dashboard(page)
})
