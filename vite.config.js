import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function preloadHeroImage() {
  return {
    name: 'preload-hero-image',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        const heroAsset = Object.values(ctx.bundle).find(
          (item) =>
            item.type === 'asset' &&
            item.fileName.includes('hero-portrait') &&
            item.fileName.endsWith('.webp')
        );
        if (!heroAsset) return [];
        return [
          {
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/webp',
              href: `/${heroAsset.fileName}`,
              fetchpriority: 'high',
            },
            injectTo: 'head',
          },
        ];
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), preloadHeroImage()],
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
