import NProgress from "nprogress";
import 'nprogress/nprogress.css'
import router from "@/router/index.ts";

/**
 * 路由守卫 前置
 */
router.beforeEach((to, from, next) => {
    console.log(to, from)
    NProgress.start(); // 开始进度条

    // 判断权限路由是否存在
    next()
})



router.afterEach(() => {
    NProgress.done();   // 结束进度条
})
