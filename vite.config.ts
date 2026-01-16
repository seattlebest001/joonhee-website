import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { compression } from 'vite-plugin-compression2';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import { splitVendorChunkPlugin } from 'vite';
// Visualizer commented out as it's not installed
// import { visualizer } from 'rollup-plugin-visualizer';

// https://vitejs.dev/config/
export default defineConfig({
  assetsInclude: ['**/*.JPG', '**/*.jpg', '**/*.png', '**/*.webp'],
  plugins: [
    react(),
    splitVendorChunkPlugin(), // Split vendor chunks more effectively
    ViteImageOptimizer({
      jpg: {
        quality: 80,
        progressive: true,
      },
      jpeg: {
        quality: 80,
        progressive: true,
      },
      png: {
        quality: 80,
        progressive: true,
        compressionLevel: 9, // Maximum compression
      },
      webp: {
        quality: 75, // Slightly reduced quality for faster loading
        lossless: false,
        effort: 6, // Higher compression effort
      },
      avif: {
        quality: 80,
        lossless: false,
      },
      cache: true,
      cacheLocation: '.image-cache',
    }),
    compression({
      algorithm: 'gzip',
      exclude: [/\.(br)$/, /\.(gz)$/],
      threshold: 1024,
    }),
    compression({
      algorithm: 'brotliCompress',
      exclude: [/\.(br)$/, /\.(gz)$/],
      threshold: 1024,
      compressionOptions: {
        params: {
          [0]: 11 // Maximum compression level for Brotli
        }
      },
    }),
    // Uncomment to analyze bundle size when needed (requires rollup-plugin-visualizer)
    // visualizer({
    //   open: true,
    //   gzipSize: true,
    //   brotliSize: true,
    // }),
  ],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion'],
    exclude: ['lucide-react'],
    esbuildOptions: {
      target: 'esnext',
    },
  },
  build: {
    outDir: 'build',
    sourcemap: false,
    modulePreload: {
      polyfill: true,
    },
    assetsInlineLimit: 0, // Prevent base64 inlining of assets
    rollupOptions: {
      output: {
        // Improved chunking strategy for better critical request chain management
        manualChunks: (id) => {
          // Core React vendor bundle - critical for initial render
          if (id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')) {
            return 'react-vendor';
          }
          
          // Router bundle - needed early but not in critical path
          if (id.includes('node_modules/react-router') ||
              id.includes('node_modules/@remix-run/router')) {
            return 'router';
          }
          
          // Animation library - can be loaded after initial render
          if (id.includes('node_modules/framer-motion')) {
            return 'motion';
          }
          
          // Icons - can be loaded after initial render
          if (id.includes('node_modules/lucide-react')) {
            return 'icons';
          }
          
          // Critical utilities needed for image loading
          if (id.includes('/src/utils/images.ts')) {
            return 'critical-utils';
          }
          
          // Critical components needed for initial render
          if (id.includes('/src/components/shared/OptimizedImage.tsx') ||
              id.includes('/src/components/Layout.tsx')) {
            return 'critical-components';
          }
          
          // Non-critical shared components
          if (id.includes('/src/components/shared/')) {
            return 'components';
          }
          
          // Page-specific chunks
          if (id.includes('/src/pages/Home.tsx')) {
            return 'page-home'; // Home page is critical
          }
          if (id.includes('/src/pages/')) {
            return 'pages'; // Other pages can be loaded on demand
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name || '';
          const extType = info.split('.').at(1) || '';
          if (/png|jpe?g|svg|gif|tiff|bmp|ico|webp|avif/i.test(extType)) {
            return 'assets/images/[name]-[hash][extname]';
          }
          if (/css/i.test(extType)) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[ext]/[name]-[hash][extname]';
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.trace'],
      },
    },
    copyPublicDir: true,
    target: 'esnext',
    cssCodeSplit: true, // Split CSS into smaller chunks
    chunkSizeWarningLimit: 1000,
  },
  server: {
    open: true,
    host: true,
    port: 5173,
  },
});
