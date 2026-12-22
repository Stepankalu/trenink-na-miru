
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],

    // GitHub Pages používá adresu s názvem repozitáře.
    // Lokální vývoj a budoucí vlastní doména používají kořen webu.
    base: process.env.GITHUB_ACTIONS
        ? '/trenink-na-miru/'
        : '/',

    build: {
        rollupOptions: {
            input: {
                main: resolve(process.cwd(), 'index.html'),
                blog: resolve(process.cwd(), 'blog/index.html'),
            },
        },
    },
})
