<template>
  <div class="menu-container">
    <el-menu 
      :default-active="state.currentPath" 
      mode="vertical"
      background-color="#505050" 
      text-color="white" 
      active-text-color="#13AC5E" 
      @select="handleSelect">
      <!-- 渲染菜单项 -->
      <template v-for="item in MENU__CONFIG" :key="item.path">
        <!-- 有子菜单的项 -->
        <el-sub-menu v-if="item.items && item.items.length > 0" :index="item.path">
          <template #title>
            <div class="menu-item-content">
              <svg 
                class="icon" 
                style="width: 20px; height: 20px; margin-right: 5px;"
                :style="{ fill: state.currentPath.startsWith(item.path) ? '#13AC5E' : 'white' }">
                <use :href="item.icon"></use>
              </svg>
              <span>{{ item.title }}</span>
            </div>
          </template>
          <!-- 子菜单项 -->
          <el-menu-item 
            v-for="child in item.items" 
            :key="child.path" 
            :index="child.path">
            {{ child.title }}
          </el-menu-item>
        </el-sub-menu>
        
        <!-- 无子菜单的项 -->
        <el-menu-item v-else :index="item.path" class="menu-item">
          <div class="menu-item-content">
            <svg 
              class="icon" 
              style="width: 20px; height: 20px; margin-right: 5px;"
              :style="{ fill: state.currentPath === item.path ? '#13AC5E' : 'white' }">
              <use :href="item.icon"></use>
            </svg>
            <span>{{ item.title }}</span>
          </div>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
import { watch, reactive } from 'vue'
import { MENU__CONFIG } from "@/config/menu"
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

let state = reactive({
  currentPath: route.path,
})

// 监听路由变化，同步更新激活状态
watch(
  () => route.path,
  (newPath) => {
    state.currentPath = newPath;
  },
  { immediate: true }
)

const handleSelect = (index) => {
  router.push(index);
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
  width: 200px;
  height: 100%;
}
</style>