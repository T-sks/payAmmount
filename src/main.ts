import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import "element-plus/dist/index.css"
import router from "@/router"
import ElementPlus from "element-plus"
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as Icons from '@element-plus/icons-vue'


const app = createApp(App)

for (const name in Icons){ app.component(name,(Icons as any)[name]) }

app.use(router)
    .use(ElementPlus,{ locale : zhCn })
    .mount('#app')
