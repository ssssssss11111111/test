<template>
  <el-badge :value="messageCount" :max="10" class="item">
    <el-button @click="sendMessage">发送消息</el-button>
  </el-badge>
</template>

<script setup>
import { ref } from 'vue'

// 消息计数器
const messageCount = ref(0)

// 发送消息函数
const sendMessage = () => {
  messageCount.value++
}
</script>

<style scoped>
.item {
  margin-top: 10px;
  margin-right: 40px;
}
</style>