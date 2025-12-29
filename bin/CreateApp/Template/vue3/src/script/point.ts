import { BuryPoint, getQueryObject } from '@guanghe-pub/onion-utils'
import axios from 'axios'
/**
 * https://guanghe.feishu.cn/sheets/shtcnTP5rhn8AJIpuQwCLJPACIc?sheet=b7c3e3
 */
const points = {

}

export default new BuryPoint(points, {
  env: import.meta.env.VITE_GETHOST,
  axios
})
