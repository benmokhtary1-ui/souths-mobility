import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { resolve } from 'node:path'
import { copyPublishedPublic } from './scripts/copier-public-dist.mjs'

let publicRoot,outputRoot;

// Public data are built from the canonical dossiers. Copy only files actually
// published; retain the unchanged dev directory and all country URLs.
export default defineConfig({
  build: {
    copyPublicDir: false,
    // Consolidate small modules that are already part of the first load.
    // The large, independently lazy corpora stay deliberately ungrouped.
    rolldownOptions: {output: {codeSplitting: {groups: [
      {name:'core-data',test:/[\\/]src[\\/](?:data[\\/](?:mondeData|destinationDistribution|treatyLists|countries|globalContext|nationalMapIndex|atlasScope|recMembers|communities|normlexSource|exportMetadata|measurement|nationalCoverage|nationalFormat)|censusData)\.js$/},
      {name:'core-tools',test:/[\\/]src[\\/](?:nationalTransport|navigationHistory|readingControls|editorial|africaPreview)\.js$|[\\/]src[\\/]data[\\/](?:nationalTransport|readingControls)\.js$/},
      {name:'core-icons',test:/[\\/]lucide-react[\\/].*[\\/](?:arrow-right|database|download|external-link|landmark|shield-alert|scale|globe|book-open)\.js$/},
    ]}}}
  },
  plugins: [
    react(),
    { name: 'pages-publiques', apply: 'build',
      configResolved(config) { publicRoot = config.publicDir; outputRoot = resolve(config.root,config.build.outDir); },
      closeBundle() {
        const {skippedBytes,omitted}=copyPublishedPublic(publicRoot,outputRoot);
        console.log('Production: '+omitted.length+' unpublished raw aggregates never copied ('+skippedBytes+' bytes saved during build).');
        execFileSync(process.execPath,['scripts/generer-pages-publiques.mjs'],{stdio:'inherit'});
        execFileSync(process.execPath,['scripts/verifier-seo.mjs','--dist'],{stdio:'inherit'});
      } },
  ],
})
