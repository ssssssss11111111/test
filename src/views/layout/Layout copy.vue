<template>
  <div class="common-layout">
    <el-container style="height: 100vh;">
      <!-- 修复：添加动态宽度绑定 -->
      <el-aside  >
        <Aside :collapsed="isCollapsed"></Aside>
      </el-aside>

      <div style="width: 100%; height: 100vh; flex: 1; margin-left:1px;">
        <el-container style="width: 100%; height: 100%;">
          <el-header style="height: 50px;">
            <Header @configSubmitted="handleClick"></Header>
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
import { ElContainer, ElHeader, ElAside, ElMain, ElFooter } from 'element-plus';
import { onMounted, watch, ref, reactive } from 'vue';
import Header from '@/views/layout/Header.vue';
// import Headertwo from '@/views/layout/Headertwo.vue';
import Footer from '@/views/layout/Footer.vue';
import Aside from '@/views/layout/Aside.vue';
const leftWidth = ref(200); // 初始左侧宽度
const marg = ref(2); // 初始左侧宽度
let post = reactive({
  judge: ''
});

const isCollapsed = ref(false);
const asideWidth = ref(200); // 新增：控制侧边栏宽度
function handleClick(val) {
  isCollapsed.value = val
 
}
 

function handleRadioChange(value) {
  isCollapsed.value =value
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