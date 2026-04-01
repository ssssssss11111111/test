<!-- 第二种 -->

<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <Header>

        </Header>
      </el-header>
      <el-container>
        <el-aside width="200px">
          <Aside></Aside>
        </el-aside>
        <el-container>
          <el-main>
            <RouterView></RouterView>
          </el-main>
          <el-footer>Footer</el-footer>
        </el-container>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import Header from "./Header.vue"
import Aside from "./Aside.vue"
import Largegreen from "@/views/home/Largegreen.vue"
</script>

<style>
.common-layout {
  height: 100vh;
  /* 使用视口高度 */
}

.el-header {
  
  /* 更现代的深色 */
  color: white;
  line-height: 60px;
  /* 增加行高 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, .12);
  /* 添加阴影 */
}

.el-aside {
  background-color: #545c64;
  /* 更专业的侧边栏颜色 */
  color: white;
  min-height: calc(100vh - 60px);
  /* 减去头部高度 */
}

.el-main {
  background-color: #f5f5f5;
  /* 更柔和的背景色 */
  padding: 20px;
  min-height: calc(100vh - 60px);
  /* 确保最小高度 */
}

.el-footer {
  background-color: #e9e9e9;
  color: #606266;
  text-align: center;
  line-height: 60px;
}
</style>