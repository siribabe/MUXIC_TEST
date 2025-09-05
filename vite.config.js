// 导入Vite配置函数
import { defineConfig } from 'vite'
// 导入React插件
import react from '@vitejs/plugin-react'
// 导入路径处理模块
import path from 'path'

// 导出Vite配置
export default defineConfig({
  // 插件配置
  plugins: [react()],              // 启用React插件
  
  // 模块解析配置
  resolve: {
    alias: {
      // 设置路径别名：@ 指向项目根目录
      // 这样就可以用 @/Components/... 代替 ./Components/...
      '@': path.resolve(__dirname, '.'),
    },
  },
})