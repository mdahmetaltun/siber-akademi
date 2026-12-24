import { defineConfig } from 'vite';
/* İki sayfa: portal ve girişsiz açılan belge doğrulama. */
export default defineConfig({ build: { rollupOptions: { input: ['index.html', 'verify.html'] } } });
