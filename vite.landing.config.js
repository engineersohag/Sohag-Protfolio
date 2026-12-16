import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.dirname(fileURLToPath(import.meta.url));

/**
 * SohagOps marketing site, deployed at the domain root.
 * Env files are read from the repo root so VITE_API_URL lives next to the
 * portfolio's server-side variables. Only VITE_ variables reach the browser.
 */
export default defineConfig({
  root: path.join(repoRoot, 'landing'),
  envDir: repoRoot,
  publicDir: path.join(repoRoot, 'landing', 'public'),
  plugins: [react(), tailwindcss()],
  server: { port: 5174 },
  build: {
    outDir: path.join(repoRoot, 'dist'),
    emptyOutDir: true,
  },
});
