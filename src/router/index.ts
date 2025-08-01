import {createRouter, createWebHistory} from "vue-router";
import Index from "@/views/index.vue"

/**
 * 初始化路由插件对象
 */
const routes = [
    {
        path: '',name: '首页',component: Index
    }
]


/**
 * 初始化路由
 */
const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router
