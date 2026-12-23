import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { api } from './server/api.js'

export default defineConfig({
  plugins: [
    react(),
    // em desenvolvimento as salas rodam dentro do próprio Vite
    { name: 'foke-salas', configureServer: (s) => void s.middlewares.use(api) },
  ],
  server: { port: 5173, watch: { ignored: ['**/data/**'] } },
})
