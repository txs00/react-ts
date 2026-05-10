import prettier from 'eslint-plugin-prettier/recommended'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      ...tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      prettier // 加入 Prettier 兼容配置
    ],
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      // React 19 不需要手动引入 React，关闭这个规则
      'react/react-in-jsx-scope': 'off',
      // 可选：放宽 any 类型警告，避免写 TS 太难受
      '@typescript-eslint/no-explicit-any': 'warn',
      // 让 Prettier 格式化错误在 ESLint 里标出来
      'prettier/prettier': 'error',
      // 3. any 类型：只警告，不阻断构建
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        "warn",        // 重点：保持 warn，不报错
        {
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
        }
      ],
      "no-unused-vars": "off", // 关闭原生ESLint规则，避免冲突
      // 5. hooks 依赖警告：只提示，不报错
      'react-hooks/exhaustive-deps': 'warn',
      // 6. Prettier 格式错误：只提示，不报错
      'prettier/prettier': 'warn',
      // 不强制限制 “一个文件只能导出组件”
      'react-refresh/only-export-components': 'off'
    }
  }
])