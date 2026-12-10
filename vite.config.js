import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/main.js',
      name: 'DisplayListWatcher',
      fileName: (format) => `display-list-watcher.${format}.js`,
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: ['phaser'],
      output: {
        globals: {
          phaser: 'Phaser'
        },
        dir: 'dist'
      }
    },
    minify: false
  },
  esbuild: {
    drop: ['console'],
    legalComments: 'eof'
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.js', 'package.test.js'],
          clearMocks: true
        }
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['tests/browser/**/*.test.js'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }]
          }
        }
      }
    ]
  }
})
