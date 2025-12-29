/**
 * @Date         : 2021-06-08 16:13:08
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
 * @LastEditTime : 2023-11-21 16:51:25
 */

module.exports = {
  plugins: {
    'postcss-px-to-viewport-8-plugin': {
      viewportWidth: 750,
      exclude: [/node_modules/]
    },
  },
}
