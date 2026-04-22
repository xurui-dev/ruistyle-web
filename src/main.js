import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 引入路由配置
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css' // 必须引入样式文件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 注册 Element Plus 所有图标（登录页的 User 和 Lock 图标需要它）
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.use(router)        // 重点：挂载路由
app.use(ElementPlus)   // 重点：挂载 UI 库
app.mount('#app')