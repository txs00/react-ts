# 📚 我的 React 后台管理系统

## 基于 React + TypeScript + Vite 构建的现代化后台管理系统，已完成登录认证、路由权限控制、数据可视化仪表盘、个人中心等核心模块，可直接用于生产环境，支持后续扩展。

## ✨ 项目概述

本项目为企业级后台管理系统前端，采用组件化开发模式，代码规范、结构清晰，主要功能包括：

- 用户登录/注册、登录状态持久化
- 路由守卫与权限控制（无闪烁跳转）
- 仪表盘数据可视化（折线/柱状/饼图/雷达图）
- 个人中心（信息展示、修改密码、退出登录）
- 响应式布局，适配桌面端

## 📦 依赖说明（与 package.json 完全对应）

```json
{
  "dependencies": {
    "@ant-design/icons": "^6.2.2",
    "@reduxjs/toolkit": "^2.11.2",
    "antd": "^6.3.7",
    "axios": "^1.16.0",
    "echarts": "^6.0.0",
    "react": "^19.2.5",
    "react-dom": "^19.2.5",
    "react-redux": "^9.2.0",
    "react-router-dom": "^7.14.2"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/node": "^24.12.2",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "eslint": "^10.2.1",
    "eslint-config-prettier": "^10.1.8",
    "eslint-plugin-prettier": "^5.5.5",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.5.0",
    "less": "^4.6.4",
    "prettier": "^3.8.3",
    "typescript": "^6.0.2",
    "typescript-eslint": "^8.58.2",
    "vite": "^8.0.10"
  }
}
```

## 📁 项目结构

```text
# 📁 项目目录结构
src/
├── api/                 # 接口请求统一管理
├── assets/              # 静态资源（图片、图标）
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components/          # 公共复用组件
│   ├── echarts/         # 图表组件目录
│   │   ├── modules/
│   │   │   ├── BarChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   ├── PieChart.tsx
│   │   │   └── RadarChart.tsx
│   │   └── index.tsx    # 图表组件统一导出
│   └── loading/         # 加载组件
│       ├── index.less
│       └── index.tsx
├── hooks/               # 自定义 Hooks
├── layout/              # 后台全局布局组件
│   └── index.tsx
├── pages/               # 业务页面
│   ├── Login/           # 登录 + 注册页面
│   ├── Profile/         # 个人信息管理页面
│   └── Home.tsx         # 数据仪表盘首页
├── router/              # 路由配置
│   ├── modules/         # 路由模块目录
│   ├── AuthGuard.tsx    # 登录路由守卫
│   ├── index.tsx        # 路由总入口
│   ├── LazyLoad.tsx     # 路由懒加载封装
│   └── RouterAuto.tsx   # 路由自动注册/权限处理
├── store/               # Redux 状态管理
│   ├── slices/          # 状态切片目录
│   └── index.ts         # Store 入口配置
├── styles/              # 全局样式
│   ├── global.less      # 全局样式
│   └── variables.less   # 样式变量
├── types/               # TypeScript 类型定义
├── utils/               # 工具函数
│   ├── echarts.ts       # ECharts 工具封装
│   ├── request.ts       # Axios 二次封装
│   └── storage.ts       # 本地存储封装
└── main.tsx             # 项目入口文件
└── vite.config.ts       # Vite 配置
```

## 📌 路由自动注册/权限处理说明

项目采用 **Vite + `import.meta.glob`** 实现路由模块的自动注册，结合 `RouterAuto.tsx` 完成权限控制与懒加载，无需手动维护路由配置。

### 1. 目录结构说明

```
src/router/
├── modules/          # 路由模块目录（自动导入）
│   └── ...           # 各业务模块路由配置文件
├── AuthGuard.tsx     # 登录路由守卫组件
├── index.tsx         # 路由入口，合并所有模块路由
├── LazyLoad.tsx      # 路由懒加载封装
└── RouterAuto.tsx    # 路由自动注册/权限处理核心逻辑
```

### 2. 核心实现逻辑

```ts
// 引入懒加载组件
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
```

### 3. 新增路由的方式

1.  在 `src/router/modules/` 目录下新建业务路由文件（如 `dashboard.ts`）
2.  导出符合 `RouteObject[]` 类型的路由配置：

    ```ts
    // src/router/modules/dashboard.ts

    export default [
      {
        path: '/dashboard',
        element: <Dashboard />,
        meta: { title: '数据大盘' }
      }
    ]
    ```

3.  无需修改任何入口文件，路由会自动注册并生效

### 4. 权限与懒加载处理

- **权限控制**：`AuthGuard.tsx` 统一处理登录状态校验、路由跳转逻辑
- **懒加载封装**：`LazyLoad.tsx` 配合 React.lazy 实现组件懒加载，优化首屏性能
- **自动注册**：`RouterAuto.tsx` 结合 `import.meta.glob` 完成路由的动态注册与权限注入

## 🚀 开发与部署说明

### 1. 环境准备

- Node.js 版本：`v16+`
- 包管理器：`pnpm`（推荐）或 `npm`/`yarn`

```bash
# 安装依赖
pnpm install
```

### 2. 开发环境启动

```bash
# 启动开发服务（默认端口 5173）
pnpm dev
```

访问地址：`http://localhost:5173`

### 3. 生产环境构建

```bash
# 构建生产包，输出到 dist 目录
pnpm build

# 本地预览生产包
pnpm preview
```

### 4. 服务器部署（以 Nginx 为例）

1. 将 `dist` 目录上传至服务器，例如 `/usr/share/nginx/html/my-react-admin`
2. Nginx 配置示例：

```nginx
server {
    listen 80;
    server_name your-domain.com; # 替换为你的域名或服务器IP

    root /usr/share/nginx/html/my-react-admin;
    index index.html;

    # 解决 React 路由刷新 404 问题
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 接口代理（可选）
    location /api {
        proxy_pass http://your-backend-server:port; # 替换为后端接口地址
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

3. 重启 Nginx 生效：

```bash
systemctl restart nginx
```

## 📄 接口文档示例（与项目逻辑完全对应）

### 基础约定

- 统一请求前缀：`/api`
- 请求方式：`POST`/`GET`
- 响应格式：

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

- 错误码：`401` 表示未登录或 Token 无效，`400` 表示参数错误，`500` 表示服务器错误

### 1. 用户登录接口

- 地址：`POST /api/user/login`
- 说明：用户登录并获取 Token

**请求参数：**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| password | string | 是 | 密码 |

**请求示例：**

```json
{
  "username": "admin",
  "password": "123456"
}
```

**成功响应：**

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "username": "admin",
    "email": "admin@111.com"
  }
}
```

### 2. 用户注册接口

- 地址：`POST /api/user/register`
- 说明：新用户注册

**请求参数：**
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| username | string | 是 | 用户名 |
| email | string | 是 | 邮箱 |
| password | string | 是 | 密码 |

**请求示例：**

```json
{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "123456"
}
```

**成功响应：**

```json
{
  "code": 200,
  "message": "注册成功",
  "data": null
}
```

### 3. 获取用户信息接口

- 地址：`GET /api/user/info`
- 说明：获取当前登录用户信息
- 请求头：`Authorization: Bearer {token}`

**成功响应：**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "username": "admin",
    "email": "admin@111.com",
    "role": "超级管理员"
  }
}
```

## 📌 常见问题

1. **路由刷新 404**
   - 解决：Nginx 配置中添加 `try_files $uri $uri/ /index.html;`

2. **登录状态刷新后失效**
   - 检查：Redux 持久化配置、localStorage 中是否保存了 token

3. **ECharts 图表不显示**
   - 检查：`echarts` 是否已安装、DOM 节点是否存在、容器宽高是否不为 0

4. **Ant Design 组件报错**
   - 检查：是否为最新版写法、废弃属性（如 `valueStyle`）是否已替换

## Git 提交规范说明

本文件用于统一项目 Git 提交信息格式，确保提交记录清晰、规范，便于代码追溯和团队协作，所有代码提交均需严格遵守。

一、提交格式（必遵循）

提交信息需严格按照以下格式编写，不可省略或修改结构：

```

<type>: <description>
```

说明：无多余换行，type 与 description 之间用英文冒号 + 空格分隔，description 简洁明了（不超过50字），无需额外换行补充说明。

二、type 类型说明（必选）

type 用于指定提交的类型，仅可从以下选项中选择，小写字母，不可自定义：

- feat：新增功能、页面、接口等

- fix：修复代码 bug、逻辑错误、接口异常等

- docs：修改项目文档、代码注释、README 文件等

- style：代码格式调整（仅空格、换行、分号、缩进等，不影响代码逻辑）

- refactor：代码重构（不新增功能、不修复 bug，仅优化代码结构、简化逻辑）

- perf：性能优化（提升代码运行速度、减少资源占用等）

- test：新增、修改单元测试、接口测试相关代码

- chore：构建脚本、依赖包更新、项目配置修改（不涉及业务代码）

- revert：回滚某次错误的提交

三、提交示例（可直接参考）

```
feat: 完成用户登录接口开发
fix: 修复token过期无法刷新的问题
docs: 更新项目接口说明文档
style: 统一代码缩进为2个空格
refactor: 优化用户密码加密逻辑
perf: 优化数据库查询效率
test: 新增用户注册接口测试用例
chore: 更新npm依赖包
revert: revert "feat: 新增验证码功能"

```
