<template>
  <input v-model="input" style="width: 240px" placeholder="Please input" class="input" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const input = ref('')
</script>

<style scoped>
.input {
  border: 1px solid black;
}

.input:focus {
  border: 1px solid black;
  outline: none;
  /* 移除浏览器默认的焦点轮廓线 */
}
</style>