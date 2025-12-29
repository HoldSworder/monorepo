import { defineConfig } from 'vite'
import ViteBase from '../../config/vite/src/index.ts'

export default defineConfig(({ mode }) => {
  const baseUrl = '/guide'

  const config = ViteBase({ mode, baseUrl })

  return config
})
