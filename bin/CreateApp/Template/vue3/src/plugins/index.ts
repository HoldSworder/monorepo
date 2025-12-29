import commonComponents from './useComponents'

const Plugin:any = {}

Plugin.install = (Vue:any, options:any) => {
  commonComponents(Vue)
}

export default Plugin
