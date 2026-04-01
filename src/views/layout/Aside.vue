<template>
  <div class="menu-container">
    <el-menu 
      :default-active="state.currentPath" 
      mode="vertical"   
       
      text-color="black"
      active-text-color="#13AC5E" 
      @select="handleSelect" 
      :collapse="isCollapsed"
      class="el-menu-vertical-demo"
    >
      <!-- 渲染菜单项 -->
      <template v-for="item in MENU__CONFIG" :key="item.path">
        <!-- 有子菜单的项 -->
        <el-sub-menu v-if="item.items && item.items.length > 0" :index="item.path">
          <template #title>
            <div class="menu-item-content">
              <svg class="icon" style="width: 20px; height: 20px; margin-right: 5px;"  :style="{ fill: isMenuItemActive(item.path) ? '#13AC5E' : '' }">
                <use :href="item.icon"></use>
              </svg>
              <span v-show="!isCollapsed">{{ item.title }}</span>
            </div>
          </template>
          <!-- 登录 -->
          <!-- 子菜单项 -->
          <el-menu-item v-for="child in item.items" :key="child.path" :index="child.path">
            <svg class="icon" style="width: 20px; height: 20px; margin-right: 5px;"   :style="{ fill: isMenuItemActive(child.path) ? '#13AC5E' : '' }" >
              <use :href="child.icon || item.icon"></use>
            </svg>
            <span v-show="!isCollapsed">{{ child.title }}</span>
          </el-menu-item>
        </el-sub-menu>
<!-- 参数信息 -->
        <!-- 无子菜单的项 -->
        <el-menu-item v-else :index="item.path" class="menu-item">
          <div class="menu-item-content">
            <svg class="icon" style="width: 20px; height: 20px; margin-right: 5px;" :style="{ fill: isMenuItemActive(item.path) ? '#13AC5E' : 'black' }">
              <use :href="item.icon"></use>
            </svg>
            <span v-show="!isCollapsed">{{ item.title }}</span>
          </div>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
import { watch, reactive, ref } from 'vue'
import { MENU__CONFIG } from "@/config/menu"
import { useRouter, useRoute } from 'vue-router'

const isCollapsed = ref(false);
const router = useRouter()
const route = useRoute()

// 接收父组件传递的 collapsed prop
const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

// 使用 watch 监听 props 变化
watch(
  () => props.collapsed,
  (newVal) => {
    isCollapsed.value = newVal
  },
  { immediate: true }
)

let state = reactive({
  currentPath: route.path,
})

// 监听路由变化，同步更新激活状态
watch(
  () => route.path,
  (newPath) => {
    console.log("fffroute.path",route.path)
    state.currentPath = newPath;
  },
  { immediate: true }
)

const handleSelect = (index) => {
  router.push(index);
}

//可以点击参数信息再点击新建颜色依然存在
// 修改这个函数来判断菜单项是否应该处于激活状态
const isMenuItemActive = (menuPath) => {
  // 完全匹配
  if (state.currentPath === menuPath) {
    return true;
  }
  
  // 前缀匹配 - 处理子路由情况
  if (state.currentPath.startsWith(menuPath) && menuPath !== '/') {
    return true;
  }
  
  // 特殊处理根路径
  if (menuPath === '/' && state.currentPath === '/') {
    return true;
  }
  
  return false;
}
</script>

<style scoped>
.menu-container {
  display: flex;
  align-items: center;
  height: 100vh;
}

.menu-item-content {
  display: flex;
  align-items: center;
  height: 60px;
}

.icon {
  transition: fill 0.3s;
}

/* 设置垂直菜单的宽度 */
.el-menu {
  height: 100%;
}

/* 确保展开和折叠状态下都有合适的宽度 */
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}

.el-menu--collapse {
  width: 64px;
}

/* 折叠时居中图标 */
.el-menu--collapse .menu-item-content {
  justify-content: center;
  height: auto;
}
</style>