<!-- src/components/Breadcrumb.vue -->
<template>
  <el-breadcrumb separator="/" class="breadcrumb">
    <el-breadcrumb-item 
      v-for="(item, index) in breadcrumbList" 
      :key="index"
      >
      {{ item.title }}
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { MENU__CONFIG } from '@/config/menu'

const route = useRoute()
const breadcrumbList = ref([])

// 根据当前路由生成面包屑
const generateBreadcrumb = () => {
  const matched = []
  console.log("route",route.matched)
  for(const men of route.matched){
 if(men.name==undefined){
  break
 }
         matched.push({
       
        title: men.name
      })
  }
  // // 遍历所有一级菜单
  // for (const menu of MENU__CONFIG) {
  //   // 检查是否匹配一级菜单
  //   if (menu.path === route.path) {
  //     matched.push({
  //       path: menu.path,
  //       title: menu.title
  //     })
  //     break
  //   }
    
  //   // 检查是否匹配二级菜单项(items)
  //   if (menu.items && menu.items.length > 0) {
  //     const subItem = menu.items.find(item => item.path === route.path)
  //     if (subItem) {
  //       // 先添加一级菜单
  //       matched.push({
  //         path: menu.path,
  //         title: menu.title
  //       })
  //       // 再添加二级菜单项
  //       matched.push({
  //         path: subItem.path,
  //         title: subItem.title
  //       })
  //       break
  //     }
  //   }
  // }
  
  breadcrumbList.value = matched
  console.log("matched",matched)
}

// 初始化并监听路由变化
generateBreadcrumb()
watch(() => route.path, () => {
  console.log("route.path",route )
  generateBreadcrumb()
})
</script>

<style scoped>
.breadcrumb {
  margin-left: 20px;
  line-height: 50px;
  color:black
}
</style>