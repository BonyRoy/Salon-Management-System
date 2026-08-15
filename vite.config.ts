import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Web / build config flags.
 * Default for `use_sample_data`. Runtime override via localStorage key
 * `kmn-use-sample-data` (`"true"` / `"false"`), then refresh.
 */
const use_sample_data = true

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __USE_SAMPLE_DATA__: JSON.stringify(use_sample_data),
  },
  optimizeDeps: {
    include: ['react-icons/fa'],
  },
})
