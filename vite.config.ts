import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Desktop and mobile optimized build
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: mode === 'production',
        drop_debugger: mode === 'production',
        pure_funcs: mode === 'production' ? ['console.log', 'console.info', 'console.warn'] : [],
        passes: 2,
        unsafe: true,
        unsafe_comps: true,
        unsafe_math: true,
        hoist_funs: true,
        hoist_vars: true,
      },
      mangle: {
        safari10: true,
        properties: {
          regex: /^_/,
        },
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Desktop-optimized chunks for performance
          if (id.includes('node_modules')) {
            if (id.includes('react')) return 'react-vendor';
            if (id.includes('router')) return 'router';
            if (id.includes('@radix-ui')) return 'ui';
            if (id.includes('lucide')) return 'icons';
            if (id.includes('helmet')) return 'seo';
            return 'vendor';
          }
          if (id.includes('pages/')) return 'pages';
          if (id.includes('components/ui/')) return 'ui-components';
          if (id.includes('MobilePerformanceOptimizer') || id.includes('MobilePerformanceBooster')) return 'mobile-perf';
          if (id.includes('DesktopPerformanceOptimizer')) return 'desktop-perf';
        },
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || [];
          const ext = info[info.length - 1] || '';
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/img/[name]-[hash][extname]`;
          }
          if (/css/i.test(ext)) {
            return `assets/css/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    // Desktop-optimized chunk size (larger chunks OK for desktop)
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Optimize for mobile networks
    reportCompressedSize: false,
  },
  // Optimize for mobile devices
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
}));
