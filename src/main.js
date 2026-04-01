import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'
import App from './App.vue'
import { createPinia } from 'pinia'
// import './uni.promisify.adaptor'
// Vue.config.productionTip = false
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//引入阿里巴巴
import './assets/iconfont/iconfont.js'
//引入图
import DataVVue3 from '@kjgl77/datav-vue3'
import 'leaflet/dist/leaflet.css'
//ws
import { WebSocketManager } from "@/utils/wss.js";
const pinia = createPinia()
const app = createApp(App)
const locale = zhCn;
app.use(pinia)
app.use(ElementPlus, { locale })
app.use(DataVVue3)
app.use(ElementPlus)
app.use(router)
const ws1 = new WebSocketManager()
app.config.globalProperties.$ws = ws1;
app.mount('#app')