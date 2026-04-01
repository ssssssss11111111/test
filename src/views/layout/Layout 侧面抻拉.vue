<template>
  <div class="common-layout">
    <el-container style="height: 100vh;">
      <el-aside :style="{ width: asideWidth + 'px' }" class="aside-container">
       
        <div class="drag-line" >
          <div class="drag-icon" @click="toggleAsideWidth">
            <el-icon>
              <ArrowLeftBold v-if="asideWidth > 150" />
              <ArrowRightBold v-else />
            </el-icon>
          </div>
        </div>
        <div>{{  isCollapsed}}</div>
        <Aside :collapsed="isCollapsed"></Aside>
      </el-aside>

      <div style="width: 100%; height: 100vh; flex: 1; margin-left:1px;">
        <el-container style="width: 100%; height: 100%;">
          <el-header style="height: 50px;">
            <Header @childClick="handleClick"></Header>
          </el-header>
          <el-main class="main">
            <RouterView></RouterView>
          </el-main>
        </el-container>
      </div>
    </el-container>
  </div>
</template>

<script setup>
import { ElContainer, ElHeader, ElAside, ElMain, ElFooter, ElIcon } from 'element-plus'
import { ArrowLeftBold, ArrowRightBold } from '@element-plus/icons-vue'
import { onMounted, watch, ref, reactive } from 'vue'
import Header from '@/views/layout/Header.vue'
import Footer from '@/views/layout/Footer.vue'
import Aside from '@/views/layout/Aside.vue'

const leftWidth = ref(200)
const marg = ref(2)
let post = reactive({
  judge: ''
})

const isCollapsed = ref(false)
const asideWidth = ref(200)
const isResizing = ref(false)

// 定义固定的宽度选项
const widthOptions = [ 200,60]
const currentWidthIndex = ref(0)

function handleClick(val) {
  isCollapsed.value = !isCollapsed.value
}
 

// 点击图标切换固定宽度
function toggleAsideWidth() {
  // 更新索引循环切换
  currentWidthIndex.value = (currentWidthIndex.value + 1) % widthOptions.length
  asideWidth.value = widthOptions[currentWidthIndex.value]
  // 如果宽度小于100，则折叠菜单
  isCollapsed.value = asideWidth.value < 100
  console.log("isCollapsed1",isCollapsed.value)
}
</script>

<style scoped>
.common-layout {
  height: 100vh;
  display: flex;
}

.el-main {
 
}

.el-header {
  margin-bottom: 1px;
 
}

.el-aside {
 
  position: relative;
}

.drag-line {
  position: absolute;
  top: 0;
  right: 0;
  width: 1px;
  height: 100%;
  cursor: col-resize;
  background-color: transparent;
  transition: background-color 0.3s;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.drag-line:hover {
  background-color: #409eff;
}

.drag-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 40px;
  background-color: #409eff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  color: white;
  opacity: 1;
  transition: opacity 0.3s;
  cursor: pointer;
}

.drag-line:hover {
  background-color: #409eff;
}
</style>