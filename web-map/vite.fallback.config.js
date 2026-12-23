import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({
  base:'./',
  build:{
    target:'chrome100',
    outDir:'dist-fallback',
    emptyOutDir:true,
    rollupOptions:{input:resolve(import.meta.dirname,'fallback.html')}
  }
});
