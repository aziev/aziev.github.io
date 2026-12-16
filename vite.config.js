import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// One plain page per language. The Ingush draft (inh/index.html) is left out of the
// build until its translation is finished; `npm run dev` still serves it at /inh/.
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        en: resolve(import.meta.dirname, 'index.html'),
        ru: resolve(import.meta.dirname, 'ru/index.html'),
      },
    },
  },
})
