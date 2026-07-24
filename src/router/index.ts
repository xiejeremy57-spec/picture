import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import UserLoginPage from '../pages/user/UserLoginPage.vue'
import UserRegisterPage from '../pages/user/UserRegisterPage.vue'
import UserManagePage from '../pages/admin/UserManagePage.vue'
import ACCESS_ENUM from '@/access/accessEnum.ts'
import HelloWorld from '../components/HelloWorld.vue'
import TheWelcome from '../components/TheWelcome.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
     {
      path: '/user/login',
      name: '用户登录',
      component: UserLoginPage,
    },
     {
      path: '/about',
      name: '关于',
      component: HelloWorld,
    },
     {
      path: '/others',
      name: '其他',
      component: TheWelcome,
    },
    
     {
      path: '/user/register',
      name: '用户注册',
      component: UserRegisterPage,
    },
     {
      path: '/admin/user-manage',
      name: '管理员',
      component: UserManagePage,
      meta: {
        access: ACCESS_ENUM.ADMIN,
      },
    },
    
  ],
})

export default router
