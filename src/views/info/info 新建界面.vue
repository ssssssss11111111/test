<!-- src/views/project/config.vue -->
<template>
  <div>
      <h2 v-if="!isNewTest">配置页面</h2>
      <button v-if="!isNewTest" @click="navigateToNewProject">点击跳转</button>
      <router-view v-if="isNewTest"></router-view> <!-- 只有在访问子路由时才显示它的内容 -->
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute();
const router = useRouter();

// 计算属性，用于判断当前路由是否是 newtest
console.log("name",route.name)
const isNewTest = computed(() => {
  return route.name === '新建'; // 根据路由的 name 来判断
});

// 跳转到 newtest 子路由
function navigateToNewProject() {
  router.push("/caninfo/infostatus");
}
</script>

<style scoped>
/* 可选样式 */
</style>