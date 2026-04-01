<!-- src/views/layout/Layout.vue -->
<template>
  <div class="common-layout">
    <el-container>
      <div v-if="showAside">
        <el-aside width="200px" class="aside">
          <Aside></Aside>
        </el-aside>
      </div>
     
      <el-container>
        <el-header class="header">
          <Header @configSubmitted="handleToggle"></Header>
        </el-header>
        <el-main class="main">
          <RouterView></RouterView>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref } from "vue"
import Header from "./Header.vue"
import Aside from "./Aside.vue"
import { RouterView } from "vue-router"

// 控制侧边栏显示状态，默认显示
const showAside = ref(true)

function handleToggle(data) {
  showAside.value = data
  console.log("侧边栏状态:", showAside.value)
}
</script>

<style scoped>
.common-layout {
  height: 100vh;
}

.el-container {
  height: 100%;
}

.aside {
  background-color: #304156;
  color: #fff;
  text-align: center;
  line-height: 200px;
}

.header {
  background-color: #fff;
  color: #333;
  line-height: 60px;
}

.main {
  background-color: #f0f2f5;
  padding: 20px;
  height: calc(100% - 60px);
}
</style>