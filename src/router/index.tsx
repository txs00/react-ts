import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '@/layout'
import AuthGuard from '@/router/AuthGuard'
import Login from '@/pages/Login'
import Home from '@/pages/Home'
import routes from './RouterAuto'
export const allRouter = [
  // 登录页
  { path: '/login', element: <Login />, meta: { title: '登录' } },
  // 主应用
  {
    path: '/',
    element: <Layout />,
    children: [
      // 首页 不需要懒加载的
      {
        index: true,
        element: <Home />,
        meta: { title: '首页' }
      },
      // 自动懒加载modules下的路由集合
      ...routes
    ]
  },
  // 404
  { path: '*', element: <div>404 页面不存在</div>, meta: { title: 'Not Found' } }
]

const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthGuard />,
    children: allRouter
  }
])
export default function AppRouter() {
  return <RouterProvider router={router} />
}
