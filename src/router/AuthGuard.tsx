import { Navigate, useLocation, Outlet, matchRoutes } from 'react-router-dom'
import { useAppSelector } from '@/store'
import { useEffect } from 'react'
import { allRouter } from '.'
import type { RouteObject } from 'react-router-dom'

type CustomRouteObject = RouteObject & {
  meta?: {
    title?: string
    requiresAuth?: boolean
    [key: string]: any
  }
}

const AuthGuard = () => {
  const location = useLocation() // 获取当前路由
  // 从 Redux 取登录状态，统一管理，不用再读 localStorage
  const { isLogin } = useAppSelector(state => state.user)
  // 路由匹配
  const matchedRoutes = matchRoutes(allRouter, location)
  // 获取到当前路由
  const currentRoute = matchedRoutes?.at(-1)?.route as CustomRouteObject
  // ==========================
  // 可以在这里写任意全局逻辑
  // 例如：统计、埋点、权限、日志、拦截...
  // 路由变化时只打印一次
  useEffect(() => {
    console.log('全局守卫触发 → 当前路径：', currentRoute, location.pathname)
    if (currentRoute?.meta) {
      document.title = currentRoute?.meta.title || 'my-react'
    }
  }, [location.pathname])
  // 1. 核心逻辑：未登录用户访问需要权限的页面 → 跳登录页，并记录当前路径
  if (!isLogin && location.pathname !== '/login') {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  // 已登录 访问登录页 → 跳首页
  else if (isLogin && location.pathname === '/login') {
    return <Navigate to="/" replace />
  }

  // 2. 已登录用户，正常渲染页面
  return <Outlet />
}

export default AuthGuard
