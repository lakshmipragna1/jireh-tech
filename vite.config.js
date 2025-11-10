import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/jireh-tech/",
  build: {
    outDir: 'docs' // Forces Vite to build into a /docs folder
  },
  plugins: [react()],
})
