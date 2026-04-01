<!-- 第一种 -->
  
<template>
  <div class="common-layout">
    <el-container>
      <el-aside width="200px" class="aside">   <Aside></Aside></el-aside>
      <el-container>
        <el-header class="header">
          <Header>

          </Header>
        </el-header>
        <el-main class="main"><RouterView></RouterView></el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import {ref,reactive} from "vue"
import Header from "./Header.vue"
import Aside from "./Aside.vue"
import Largegreen from "@/views/home/Largegreen.vue"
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

