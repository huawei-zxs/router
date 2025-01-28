import { defineConfig, mergeConfig } from 'vitest/config'
import { tanstackViteConfig } from '@tanstack/config/vite'
import react from '@vitejs/plugin-react'
import packageJson from './package.json'
import type { UserConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

const alias = {
  '@tanstack/router-core': fileURLToPath(
    new URL('../router-core/src/index.ts', import.meta.url),
  ),
  '@tanstack/history': fileURLToPath(
    new URL('../history/src/index.ts', import.meta.url),
  ),
}

const config = defineConfig({
  plugins: [react()] as UserConfig['plugins'],
  resolve: { alias },
  test: {
    name: packageJson.name,
    dir: './tests',
    watch: false,
    environment: 'jsdom',
    typecheck: { enabled: true },
    setupFiles: ['./tests/setupTests.tsx'],
  },
})

export default mergeConfig(
  config,
  tanstackViteConfig({
    entry: './src/index.tsx',
    srcDir: './src',
  }),
)
