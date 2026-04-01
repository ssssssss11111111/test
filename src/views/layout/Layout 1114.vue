<template>
  <div class="common-layout">
    <el-container class="main-container">
      <el-aside :style="{ width: isCollapsed ? '60px' : '150px' }" class="aside-container">
        <Aside :collapsed="isCollapsed"></Aside>
      </el-aside>
      <!-- 添加分割线 -->
      <div class="divider"></div>
      <div class="content-container">
        <el-container class="inner-container">
          <!-- 修改地方 -->
          <el-header class="header-container">
            <Header @configSubmitted="handleRadioChange"></Header>
          </el-header>
          <div style="width: 100%; height:1px; background-color: #ccc;"></div>
          <!-- 分割线 -->
          <el-main class="main-content">
            <RouterView></RouterView>
          </el-main>
        </el-container>
      </div>
    </el-container>
  </div>
</template>

<script setup>
import { ElContainer, ElHeader, ElAside, ElMain } from 'element-plus';
import { ref } from 'vue';
import Header from '@/views/layout/Header.vue';
import Aside from '@/views/layout/Aside.vue';
import { RouterView } from 'vue-router';

const isCollapsed = ref(false);

function handleRadioChange(value) {
  isCollapsed.value = value;
}
</script>

<style scoped>
.common-layout {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}

.main-container {
  height: 100%;
  width: 100%;
}

.aside-container {
  background-color: #505050;
  transition: width 0.3s ease;
  height: 100%;

}

.content-container {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

.inner-container {
  height: 100%;
  width: 100%;
}

.header-container {
  height: 50px;
  background-color: #505050;

}

.main-content {
  background-color: #505050;
  /* 修改地方 */
  /* height: calc(100% - 51px); */
  height: 100%;
  overflow-y: auto;
}

/* 添加分割线样式 */
.divider {
  width: 1px;
  background-color: #ccc;
  /* 分割线颜色 */
  height: 100%;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .aside-container {
    width: 60px !important;
  }
}

@media (max-width: 480px) {
  .header-container {
    height: 40px;
  }

  .main-content {
    height: calc(100% - 41px);
  }
}
</style>