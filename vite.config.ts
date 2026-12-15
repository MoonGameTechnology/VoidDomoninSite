import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Pages builds use the repository path. Local development defaults to the root.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  server: { host: '0.0.0.0', allowedHosts: ['terminal.local'] },
})
