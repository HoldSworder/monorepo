/*
 * @Date         : 2024-01-22 15:15:21
 * @Description  : 图形化性能分析插件
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
 */

import { visualizer } from 'rollup-plugin-visualizer'

export default function(plugins, env) {
  if (env === 'test') {
    plugins.push(
      visualizer({
        filename: './node_modules/.cache/visualizer/stats.html',
        open: true,
        gzipSize: true,
        brotliSize: true,
      })
    )
  }

}
