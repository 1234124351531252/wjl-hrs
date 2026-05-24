import router from './router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { Message } from 'element-ui'
import { getToken, getUserInfo, removeToken, removeUserInfo } from '@/utils/cookies'
import Cookies from 'js-cookie'
import store from './store'
import { asyncRoutes, filterAsyncRoutes } from './router/asyncRoutes'
import { getHasGetPermission, setHasGetPermission } from './store'

NProgress.configure({ 'showSpinner': false })

const whiteList = ['/login', '/register', '/404'] // 白名单，不需要权限验证的路由

router.beforeEach(async (to, from, next) => {
  NProgress.start()
  const token = getToken()
  
  console.log('路由守卫触发:', {
    to: to.path,
    from: from.path,
    hasToken: !!token,
    hasGetPermission: getHasGetPermission(),
    notNeedAuth: to.meta.notNeedAuth
  })
  
  if (token) {
    if (to.path === '/login') {
      // 已登录，跳转到首页
      next({ path: '/' })
      NProgress.done()
    } else {
      // 检查是否已经获取过权限
      if (getHasGetPermission()) {
        next()
      } else {
        try {
          // 获取用户信息（包含权限）
          const userInfo = getUserInfo()
          
          if (!userInfo || !userInfo.permissions) {
            // 如果没有权限信息，重新登录
            await store.dispatch('user/resetToken')
            removeToken()
            removeUserInfo()
            next(`/login?redirect=${to.path}`)
            NProgress.done()
            return
          }
          
          const permissions = userInfo.permissions
          console.log('用户权限列表:', permissions)
          
          // 根据权限过滤路由
          const accessRoutes = filterAsyncRoutes(asyncRoutes, permissions)
          console.log('过滤后的路由:', accessRoutes)
          
          // 动态添加路由
          accessRoutes.forEach(route => {
            router.addRoute(route)
          })
          
          // 标记已获取权限
          setHasGetPermission(true)
          
          // 保存权限到 Vuex
          store.commit('SET_PERMISSIONS', permissions)
          
          // 确保路由已添加，重新导航
          next({ ...to, replace: true })
        } catch (error) {
          console.error('获取权限失败:', error)
          // 获取权限失败，重新登录
          await store.dispatch('user/resetToken')
          removeToken()
          removeUserInfo()
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      }
    }
  } else {
    // 没有 token
    if (whiteList.indexOf(to.path) !== -1) {
      // 在白名单中，直接放行
      next()
    } else {
      // 不在白名单中，跳转到登录页
      console.log('未登录，跳转到登录页')
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

router.afterEach((to) => {
  NProgress.done()
  document.title = to.meta.title || '人力资源管理系统'
})
