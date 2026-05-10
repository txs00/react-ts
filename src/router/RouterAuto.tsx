import { lazyLoad } from './LazyLoad'

// 自动扫描所有路由模块
const modules = import.meta.glob('./modules/**/*.ts', { eager: true })

// 收集所有路由
let routes: any[] = []
Object.values(modules).forEach((mod: any) => {
  routes = routes.concat(mod.default)
})

// 自动懒加载
const finalRoutes = routes.map(route => ({
  ...route,
  element: lazyLoad(route.component)
}))
// 4. 导出最终路由
export default finalRoutes
