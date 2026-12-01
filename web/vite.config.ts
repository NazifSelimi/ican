import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The admin (Ant Design) is its own ~280 KB file that only loads on /admin, so that's fine.
  build: { chunkSizeWarningLimit: 1000 },
  server: {
    // While developing, send /api requests to the Laravel server
    // (start it with: cd ../api && php artisan serve).
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
