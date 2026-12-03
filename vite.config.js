import { defineConfig } from 'vite'
import fs from 'node:fs'

export default defineConfig({
  base: './',
  plugins: [{
    name: 'copy-game-scripts',
    generateBundle() {
      for (const file of ['firebase-config.js', 'anime-characters.js', 'music.js', 'game.js']) {
        this.emitFile({
          type: 'asset',
          fileName: file,
          source: fs.readFileSync(file)
        })
      }
    }
  }]
})
