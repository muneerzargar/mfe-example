/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  resolve: {
    alias: {
      '@shared': path.resolve(dirname, '../../packages/shared/src')
    }
  },
  plugins: [
    react(),
    federation({
      name: 'shell',

      /**
       * REMOTES
       * Future MFE applications this shell will dynamically load at runtime.
       * URLs use the remote's dev server during development and CDN in production.
       * Add each new MFE remote here as the ecosystem grows.
       */
      remotes: {
        product: {
          type: 'module',
          name: 'product',
          entry: 'http://localhost:3001/remoteEntry.js'
        },
        checkout: {
          type: 'module',
          name: 'checkout',
          entry: 'http://localhost:3003/remoteEntry.js'
        }
      },

      /**
       * SHARED
       * Singleton dependencies that must only be instantiated once across
       * the shell and all loaded remotes to prevent conflicts (e.g. React context).
       */
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
        'react-router-dom': { singleton: true, requiredVersion: '^7.0.0' },
      },
    })
  ],
  server: {
    port: 3000,
    strictPort: true,
    cors: true
  },
  build: {
    target: 'esnext',
  },
  test: {
    projects: [{
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});