import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    // Relative base so the build works at the GitHub Pages sub-path
    // (amanch1ik.github.io/mainframe/) and at dev root alike.
    base: './',
    plugins: [react()],
});
