import { fileURLToPath, URL } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import compressionImport from 'vite-plugin-compression'
import { VitePWA } from 'vite-plugin-pwa'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import { company } from './src/constant/company.ts'
import { generateAiCatalogJson, generateLlmsTxt } from './src/seo/agentic/llms.ts'
import { PRERENDER_ROUTES, toCanonicalUrl } from './src/seo/routes.ts'

type ViteCompressionFn = (options?: {
  algorithm?: 'gzip' | 'brotliCompress' | 'deflate' | 'deflateRaw'
  ext?: string
  threshold?: number
}) => Plugin

const viteCompression = (
  (compressionImport as unknown as { default?: ViteCompressionFn }).default ??
  compressionImport
) as ViteCompressionFn

const SITE_URL = company.contact.website.replace(/\/+$/, '')

function buildSitemapXml(): string {
  const urlEntries = PRERENDER_ROUTES.map(
    (route) =>
      `  <url>\n    <loc>${toCanonicalUrl(SITE_URL, route)}</loc>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
  ).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
}

function buildRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
}

function attachSeoStaticMiddleware(middlewares: {
  use: (
    route: string,
    handler: (
      req: unknown,
      res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (body: string) => void },
    ) => void,
  ) => void
}) {
  const endpoints = [
    { path: '/sitemap.xml', type: 'application/xml; charset=utf-8', body: buildSitemapXml },
    { path: '/robots.txt', type: 'text/plain; charset=utf-8', body: buildRobotsTxt },
    { path: '/llms.txt', type: 'text/plain; charset=utf-8', body: generateLlmsTxt },
    {
      path: '/.well-known/ai-catalog.json',
      type: 'application/json; charset=utf-8',
      body: generateAiCatalogJson,
    },
    {
      path: '/.well-known/ard.json',
      type: 'application/json; charset=utf-8',
      body: generateAiCatalogJson,
    },
  ]

  for (const endpoint of endpoints) {
    middlewares.use(endpoint.path, (_req, res) => {
      res.statusCode = 200
      res.setHeader('Content-Type', endpoint.type)
      res.setHeader('Access-Control-Allow-Origin', '*')
      res.end(endpoint.body())
    })
  }
}

function seoStaticFilesPlugin(): Plugin {
  const ssrPorts: MessagePort[] = []
  let isBuild = false

  return {
    name: 'seo-static-files',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    buildStart() {
      // Bun/Node keeps MessageChannel ports alive after react-dom/server.browser
      // assigns port1.onmessage during SSG prerendering unless unref'd/closed.
      if (isBuild && typeof globalThis.MessageChannel === 'function') {
        const NativeMessageChannel = globalThis.MessageChannel
        globalThis.MessageChannel = class extends NativeMessageChannel {
          constructor() {
            super()
            ssrPorts.push(this.port1, this.port2)
          }
        }
      }
    },
    closeBundle() {
      for (const port of ssrPorts) {
        ;(port as unknown as { unref?: () => void }).unref?.()
        port.close?.()
      }
      ssrPorts.length = 0
    },
    configureServer(server) {
      attachSeoStaticMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachSeoStaticMiddleware(server.middlewares)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemapXml(),
      })

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: buildRobotsTxt(),
      })

      this.emitFile({
        type: 'asset',
        fileName: 'llms.txt',
        source: generateLlmsTxt(),
      })

      const catalogJson = generateAiCatalogJson()
      this.emitFile({
        type: 'asset',
        fileName: '.well-known/ai-catalog.json',
        source: catalogJson,
      })
      this.emitFile({
        type: 'asset',
        fileName: '.well-known/ard.json',
        source: catalogJson,
      })
    },
  }
}

function optimizeHtmlCriticalPathPlugin(): Plugin {
  return {
    name: 'optimize-html-critical-path',
    apply: 'build',
    enforce: 'post',
    generateBundle(_opts, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type !== 'asset' || !asset.fileName.endsWith('.html')) {
          continue
        }

        let html = String(asset.source)

        // 1. Inline render-blocking stylesheet to eliminate an extra RTT before FCP.
        html = html.replace(
          /<link\s+rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/gi,
          (match, cssPath: string) => {
            const cssAsset = bundle[cssPath]
            if (cssAsset && cssAsset.type === 'asset') {
              return `<style>${String(cssAsset.source)}</style>`
            }
            return match
          },
        )

        // 2. Move LCP image preload links to the top of <head> right after viewport.
        const imagePreloads: string[] = []
        html = html.replace(
          /<link\s+rel="preload"\s+as="image"[^>]*>\s*/gi,
          (match) => {
            imagePreloads.push(match.trim())
            return ''
          },
        )
        if (imagePreloads.length > 0) {
          html = html.replace(
            /(<meta\s+name="viewport"[^>]*>)/i,
            `$1\n    ${imagePreloads.join('\n    ')}`,
          )
        }

        // 3. Move module entry script to end of <body> so <head> stays non-blocking.
        const moduleScripts: string[] = []
        html = html.replace(
          /<script\s+type="module"[^>]*src="[^"]+"[^>]*><\/script>\s*/gi,
          (match) => {
            moduleScripts.push(match.trim())
            return ''
          },
        )
        if (moduleScripts.length > 0) {
          html = html.replace(
            /<\/body>/i,
            `  ${moduleScripts.join('\n    ')}\n  </body>`,
          )
        }

        asset.source = html
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  build: {
    modulePreload: false,
  },
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      includeAssets: [
        'favicon/favicon.ico',
        'favicon/favicon.svg',
        'favicon/apple-touch-icon.png',
      ],
      manifest: {
        name: `${company.name} | ${company.profession}`,
        short_name: company.shortName,
        description: company.description,
        theme_color: '#08233e',
        background_color: '#fcf7f1',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/favicon/web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/favicon/web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,webp,avif}'],
        // Prerendered SSG pages have their own */index.html; do not hijack
        // route refreshes like /contact with root index.html in the SW.
        navigateFallback: undefined,
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
    }),
    ...vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: fileURLToPath(
        new URL('./src/prerender.tsx', import.meta.url),
      ),
      additionalPrerenderRoutes: [...PRERENDER_ROUTES],
      previewMiddlewareFallback: '/index.html',
    }),
    optimizeHtmlCriticalPathPlugin(),
    seoStaticFilesPlugin(),
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024,
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
