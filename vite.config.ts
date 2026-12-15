import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Build every page, not just index.html.
const page = (name: string) => resolve(import.meta.dirname, name)

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: page('index.html'),
        parts: page('parts.html'),
        story: page('story.html'),
        contact: page('contact.html'),
        credits: page('credits.html'),
      },
    },
  },
})
