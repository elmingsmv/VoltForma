import { defineConfig } from 'vite'

export default defineConfig({
  build: { modulePreload: false },
  server: { host: '127.0.0.1', fs: { strict: true, allow: ['.'] } }
})
