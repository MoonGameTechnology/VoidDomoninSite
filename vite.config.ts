import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Production uses /about/. Local development uses the root by default.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  server: { host: '0.0.0.0', allowedHosts: ['terminal.local'] },
})
