import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver, ElementPlusResolver } from 'unplugin-vue-components/resolvers'

import viteCompression from 'vite-plugin-compression'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

import UnoCss from 'unocss/vite'
import legacy from '@vitejs/plugin-legacy'

import HtmlPlugin from './modules/HtmlPlugin'
import CdnPlugin from './modules/CdnPlugin'
import Visualizer from './modules/VisualizerPlugin'
import OnionOss from './modules/OnionOssPlugin'

export default function (config, { env, baseUrl }) {
  const plugins = [
    vue(),
    legacy({
      targets: ['> 1%', 'IOS >= 11', 'Android >= 5']
    }),
    createSvgIconsPlugin({
      // 指定需要缓存的图标文件夹
      iconDirs: [resolve(process.cwd(), 'src/assets/svg')],
      // 指定symbolId格式
      symbolId: 'icon-[name]'
    }),
    AutoImport({
      resolvers: [VantResolver(), ElementPlusResolver()],
      imports: ['vue', 'vue-router', 'pinia']
    }),
    Components({
      resolvers: [VantResolver(), ElementPlusResolver()]
    }),
    viteCompression(),
    UnoCss()
  ]

  CdnPlugin(plugins)
  HtmlPlugin(plugins, env)
  OnionOss(plugins, config, { env, baseUrl })
  Visualizer(plugins, env)

  config.plugins.push(plugins)

  return plugins
}
