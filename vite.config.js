import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    base: '/job.application/',
    build: {
        outDir: 'docs'
    },
    plugins: [vue()],
    server: {
        port: 5173,
        open: true
    }
})
