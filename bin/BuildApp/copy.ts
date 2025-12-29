/**
 * @Date         : 2023-11-02 12:28:09
 * @Description  :
 * @Autor        : Qzr(z5021996@vip.qq.com)
 * @LastEditors  : Qzr(z5021996@vip.qq.com)
 * @LastEditTime : 2023-11-02 14:35:08
 */

import fse from 'fs-extra'
import path from 'path'
import chalk from 'chalk'

let appRoot = path.join(process.cwd(), `./apps`)
let serviceRoot = path.join(process.cwd(), './service')
let buildDir = path.join(process.cwd(), `./dist`)

function copy() {
  let dirs = fse.readdirSync(appRoot)
  dirs.forEach((dir) => {
    let pathname = path.join(appRoot, dir)
    let packageName = path.join(pathname, 'package.json')
    if (fse.statSync(pathname).isDirectory() && fse.existsSync(packageName)) {
      fse.copySync(path.join(pathname, 'dist'), path.join(buildDir, 'apps', dir))
    }
  })
}

function copyService() {
  let dirs = fse.readdirSync(serviceRoot)
  dirs.forEach((dir) => {
    let pathname = path.join(serviceRoot, dir)
    let packageName = path.join(pathname, 'package.json')
    if (fse.statSync(pathname).isDirectory() && fse.existsSync(packageName)) {
      fse.copySync(path.join(pathname), path.join(buildDir, 'service', dir))
    }
  })
}

function removeBuild() {
  return fse.remove(buildDir)
}
async function run() {
  await removeBuild()
  copy()
  copyService()
  console.log(chalk.green('app拷贝完成'))
}
run()

