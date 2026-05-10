import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          // additionalData: "@primary-color:#1890ff;"
          additionalData: `@import "${path.resolve(__dirname, 'src/styles/variables.less')}";` //注入全局变量到每个less文件
        }
      }
    },
    server: {
      port: 5173, // 启动端口
      open: true, // 启动完成自动打开浏览器
      proxy: {
        // 配置请求代理
        '/api': {
          target: env.VITE_PROXY_TARGET,
          changeOrigin: true
          // rewrite: path => {
          //   const newPath = path.replace(/^\/api/, '') // 可选：是否重写路径
          //   return newPath
          // }
        }
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'static',
      rollupOptions: {
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: (assetInfo: { name?: string }) => {
            const name = assetInfo.name || ''
            if (/\.css$/.test(name)) return 'static/css/[name]-[hash].[ext]'
            if (/\.(png|jpe?g|gif|svg|ico|webp)$/.test(name))
              return 'static/images/[name]-[hash].[ext]'
            if (/\.(woff2?|eot|ttf|otf)$/.test(name)) return 'static/fonts/[name]-[hash].[ext]'
            return 'static/[name]-[hash].[ext]'
          }
        }
      }
    }
  }
})
