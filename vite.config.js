import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const injectCrawlContent = () => ({
  name: 'inject-crawl-content',
  transformIndexHtml(html) {
    const fragment = fs.readFileSync(path.resolve(__dirname, 'seo/crawl-content.html'), 'utf-8')
    return html.replace('<div id="root"></div>', `<div id="root">${fragment}</div>`)
  },
})

export default defineConfig({
  plugins: [react(), injectCrawlContent()],
})
