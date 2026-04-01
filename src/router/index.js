// src/router/index.js

import { createRouter, createWebHashHistory } from 'vue-router'

const Layout = () => import("@/views/layout/Layout.vue")


const Login = () => import("@/views/login.vue")
const login1 = () => import("@/views/login1.vue")
const Register = () => import("@/views/register.vue")
const homeRoutes = {
    path: "/home",
    component: Layout,
    redirect: "/home/Large-screen",
    name: '首页', 
    children: [
        {
            path: 'Large-screen',
            component: () => import("@/views/home/Largegreen.vue")
        },
        {
            path: 'login',
            name: '登录', 
            component: () => import("@/views/home/login.vue")
        },
        {
            path: 'zi',
            name: '类别', 
            component: () => import("@/views/home/zi.vue")
        },
        {
            path: 'zixin',
            name: '类别新增', 
            component: () => import("@/views/home/zixin.vue")
        },
        // {
        //     path: 'register',
        //     component: () => import("@/views/home/register.vue")
        // },
        // {
        //     path: 'mgc',
        //     component: () => import("@/views/home/mgc.vue")
        // },
    ]
}

const infoRoutes = {
    path: "/caninfo",
    component: Layout,
    redirect: "/caninfo/info",
    name: '参数信息', 
    children: [
        {
            path: 'info',
          
            component: () => import("@/views/info/info.vue")
        },
        {
            path: 'infostatus',
            name: '新建', 
            component: () => import("@/views/info/infostatus.vue")
        },
       
    ]
}

const infouser = {
    path: "/userinfo",
    component: Layout,
    redirect: "/userinfo/user",
    name: '用户信息', 
    children: [
        {
            path: 'user',
            name: '用户', 
            component: () => import("@/views/userinfo/user.vue")
        },
      
        {
            path: 'file',
            name: '文件图片', 
            component: () => import("@/views/userinfo/file.vue")
        },
        {
            path: 'home',
            name: '主界面', 
            component: () => import("@/views/userinfo/home.vue")
        },
    ]
}
 
// 修改路由映射
const routes = [
    {
        path: "/",
        component: Login,
    },
    {
        path: "/register",  // 修改为独立的路径
        component: Register,
    },

    {
        path: "/login1",  // 修改为独立的路径
        component: login1,
    },
    homeRoutes,
    infoRoutes,
    infouser
]

// 创建路由实例
const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router