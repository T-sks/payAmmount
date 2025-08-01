import {defineConfig, loadEnv} from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig(({ mode}) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [vue()],
    server:{
      open: true,     //是否浏览器自动打开
      host: '0.0.0.0',
      port: 80,       //端口号
      proxy:{
        [env.VITE_APP_BASE_API]: {
          target: env.VITE_APP_BASE_URL,
          changeOrigin: true,
          rewrite: (path: any) => {
            return path.replace('/api', '');
          }
        }
      },
    },
    resolve:{
      alias:[
        { find: '@', replacement: path.resolve(__dirname, './src') },
        { find: '@comp', replacement: path.resolve(__dirname, './src/components') },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
    }
  }
})
