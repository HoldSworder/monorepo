import { createApp } from 'vue'
import App from './App.vue'

import router from './router/index'
import pinia from '@/store'

import Plugins from '@/plugins'

// import 'element-plus/theme-chalk/el-message.css'

import 'virtual:svg-icons-register'
import 'virtual:uno.css'
import '@unocss/reset/normalize.css'

const app = createApp(App)

app.use(Plugins)
app.use(router)
app.use(pinia)
app.mount('#app')
