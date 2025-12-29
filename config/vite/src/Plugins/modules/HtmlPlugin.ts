import HtmlPlugin, { Options } from 'vite-plugin-html-config'

export default function(plugins, env) {
  const HtmlPluginOptions: Options = {
    // scripts: [
    //   {
    //     src: '//fp.yangcong345.com/web-track-1.1.0/webTrack.js',
    //     crossorigin: true
    //   },
    //   {
    //     src: '//fp.yangcong345.com/fe-monitor-1.2.8/monitor.js',
    //     crossorigin: true
    //   },
    //   `
    //   OnionWebMonitor.run({
    //       appKey: 'kefu-web',
    //       env: location.host === '7to12.yangcong345.com' ? 'prod' : 'dev'
    //   })
    //   `
    // ]
  }

  // if (env === 'stage' || env === 'development' || env === 'test') {
  //   HtmlPluginOptions.headScripts = [
  //     {
  //       src: '//fp.yangcong345.com/middle/2.4.1/eruda.js'
  //     },
  //     `
  //       eruda.init()
  //       eruda.position({ x: window.innerWidth - 50, y: window.innerHeight / 2 });
  //       let allDiv = document.documentElement.querySelectorAll('div')
  //       let erudaDom = allDiv ? allDiv[allDiv.length - 1] : null
  //       let erudaDevTools = erudaDom ? erudaDom.shadowRoot.querySelector('.eruda-dev-tools') : null
  //       erudaDevTools ? erudaDevTools.style['paddingBottom'] = 'calc(env(safe-area-inset-bottom) + 20px)' : null
  //     `
  //   ]
  // }

  plugins.push(HtmlPlugin(HtmlPluginOptions))
}
