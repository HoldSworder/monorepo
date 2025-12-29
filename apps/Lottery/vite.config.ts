import { defineConfig } from 'vite'
import ViteBase from '../../config/vite/src/index.ts'

export default defineConfig(({ mode }) => {
  const baseUrl = '/lottery'

  const config = ViteBase({ mode, baseUrl })

  return config
})
