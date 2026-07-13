import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'docs', 'screenshots')
const baseUrl = 'http://127.0.0.1:4173'

function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now()
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(url)
        if (res.ok) return resolve()
      } catch {
        // server not ready yet
      }
      if (Date.now() - start > timeoutMs) return reject(new Error(`Server not ready: ${url}`))
      setTimeout(tick, 400)
    }
    tick()
  })
}

const preview = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173'], {
  cwd: root,
  shell: true,
  stdio: 'ignore',
})

try {
  await waitForServer(baseUrl)
  await mkdir(outDir, { recursive: true })

  const browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  })

  const landing = await context.newPage()
  await landing.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  await landing.waitForTimeout(1200)
  await landing.screenshot({ path: path.join(outDir, 'landing-desktop.png') })
  await landing.screenshot({ path: path.join(outDir, 'landing-hero.png'), clip: { x: 0, y: 0, width: 1440, height: 900 } })

  const dashboard = await context.newPage()
  await dashboard.goto(`${baseUrl}/dashboard`, { waitUntil: 'networkidle' })
  await dashboard.waitForTimeout(2000)
  await dashboard.screenshot({ path: path.join(outDir, 'dashboard-desktop.png'), fullPage: true })

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  })
  const mobileLanding = await mobile.newPage()
  await mobileLanding.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  await mobileLanding.waitForTimeout(800)
  await mobileLanding.screenshot({ path: path.join(outDir, 'landing-mobile.png'), fullPage: true })

  await browser.close()
  console.log('Screenshots saved to docs/screenshots/')
} finally {
  preview.kill('SIGTERM')
}
