/*
 * @Date         : 2024-12-20 11:54:21
 * @Description  : utils
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
 */

/**
 * @description: 动态获取图片地址
 * @param {*} path
 */
export function getssetImage(path:string) {
  return new URL(`../assets/prize/${path}`, import.meta.url).href
}

export function getAssetsImg(img: string) {
  return new URL(`../assets/${img}`, import.meta.url).href
}
