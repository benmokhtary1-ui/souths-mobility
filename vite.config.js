import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Public pages are generated; Vite copies the dedicated static 404.
    { name: 'pages-publiques', closeBundle() {
        execFileSync(process.execPath,['scripts/generer-pages-publiques.mjs'],{stdio:'inherit'});
        execFileSync(process.execPath,['scripts/verifier-seo.mjs','--dist'],{stdio:'inherit'});
      } },
  ],
})
