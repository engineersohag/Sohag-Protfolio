import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Dev-only bridge so `npm run dev` can exercise the real contact function
 * (netlify/functions/contact.mjs) at /api/contact without the Netlify CLI.
 * Server-side env vars from `.env` are loaded into this Node process only;
 * Vite never exposes non-VITE_ variables to the browser bundle.
 */
const contactApiDevServer = (mode) => ({
  name: 'contact-api-dev-server',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv(mode, process.cwd(), '')
    for (const [key, value] of Object.entries(env)) {
      if (!key.startsWith('VITE_') && process.env[key] === undefined) process.env[key] = value
    }

    server.middlewares.use('/api/contact', async (req, res) => {
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const request = new Request(`http://localhost${req.originalUrl || req.url}`, {
          method: req.method,
          headers: req.headers,
          body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks),
        })
        const mod = await server.ssrLoadModule('/netlify/functions/contact.mjs')
        const response = await mod.default(request, { ip: req.socket.remoteAddress })
        res.statusCode = response.status
        response.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(Buffer.from(await response.arrayBuffer()))
      } catch (error) {
        server.config.logger.error(`[contact-api] ${error?.message}`)
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false, error: 'Local contact API error.' }))
      }
    })
  },
})

// https://vite.dev/config/
// Production deploys the founder portfolio under /bd/. Local `npm run dev`
// leaves PORTFOLIO_BASE unset so the app still serves from /.
export default defineConfig(({ mode }) => ({
  base: process.env.PORTFOLIO_BASE || '/',
  plugins: [react(), tailwindcss(), contactApiDevServer(mode)],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
}))
