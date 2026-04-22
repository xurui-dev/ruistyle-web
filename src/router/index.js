import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        // ================= 前台路由 (面向读者) =================
        {
            path: '/',
            name: 'Home',
            component: () => import('../views/front/Home.vue')
        },
        {
            path: '/article/:id',
            name: 'ArticleDetail',
            component: () => import('../views/front/ArticleDetail.vue')
        },
        // 🌟 新增：时光机归档页
        {
            path: '/archives',
            name: 'Archives',
            component: () => import('../views/front/Archives.vue')
        },
        // 🌟 新增：分类文章列表页 (动态参数 :id)
        {
            path: '/category/:id',
            name: 'Category',
            component: () => import('../views/front/CategoryList.vue')
        },
        {
            path: '/about',
            name: 'About',
            component: () => import('../views/front/About.vue')
        },

        // ================= 后台路由 (面向管理员) =================
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/Login.vue')
        },
        {
            path: '/admin',  // 👈 注意：后台统一切换到 /admin
            name: 'dashboard',
            component: () => import('../views/Dashboard.vue'),
            redirect: '/admin/articles', // 默认跳到文章列表
            children: [
                {
                    path: 'articles',
                    name: 'ArticleList',
                    component: () => import('../views/ArticleList.vue')
                },
                {
                    path: 'publish/:id?',
                    name: 'Publish',
                    component: () => import('../views/ArticlePublish.vue')
                }
            ]
        }
    ]
})

export default router