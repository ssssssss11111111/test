import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// import ElementPlus from 'unplugin-element-plus/vite' // 不加这个配置，ElMessage出不来
// import { visualizer } from 'rollup-plugin-visualizer'
import viteCompression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    vue({
      script: {
        defineModel: true
      }
    }),
    // 按需引入，主题色的配置，需要加上 importStyle: 'sass'
    Components({
      resolvers: [ElementPlusResolver({
        importStyle: 'sass'
      })],
    }),
    // ElementPlus(),
    // visualizer({
    //   emitFile: false,
    //   filename: 'stats.html',
    //   open: true,
    //   sourcemap: true
    // }),
    viteCompression({
      verbose: true,
      disable: false,
      deleteOriginFile: false,
      threshold: 5120,
      algorithm: "gzip",
      ext: ".gz",
    })

  ],
  envDir: './env',
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './'),
      '@': path.resolve(__dirname, 'src')
    },
  },
  // css: {
  //   preprocessorOptions: {
  //     // 覆盖掉element-plus包中的主题变量文件
  //     scss: {
  //       additionalData: `@use "@/styles/element/index.scss" as *;`,
  //       api: 'modern-compiler', // or 'modern'
  //     },
  //   },
  // },
  define: {
    'process.env': { ...process.env, TINY_MODE: 'pc' },
    eval: 'window.eval'
  },

}

)
