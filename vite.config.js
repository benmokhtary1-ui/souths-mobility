import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // copie404 : GitHub Pages ne reecrit pas les adresses, il sert 404.html.
    // On y depose l'application pour que les liens profonds fonctionnent aussi.
    { name: 'copie404', closeBundle() {
        execFileSync(process.execPath,['scripts/generer-pages-publiques.mjs'],{stdio:'inherit'});
        execFileSync(process.execPath,['scripts/verifier-seo.mjs','--dist'],{stdio:'inherit'});
        if (existsSync('dist/index.html')) copyFileSync('dist/index.html', 'dist/404.html');
      } },
  ],
})
