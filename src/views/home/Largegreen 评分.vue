<!-- <template>
  <el-rate
    v-model="value"  allow-half  clearable
    :texts="['oops', 'disappointed', 'normal', 'good', 'great']"
    show-text
  />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref()
</script> -->
<template>
  <el-rate
    v-model="value"
    :icons="icons"
    :void-icon="ChatRound"  allow-half  clearable
    :colors="['#409eff', '#67c23a', '#FF9900']"    
  />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ChatDotRound, ChatLineRound, ChatRound } from '@element-plus/icons-vue'

const value = ref()
const icons = [ChatRound, ChatLineRound, ChatDotRound] // same as { 2: ChatRound, 4: { value: ChatLineRound, excluded: true }, 5: ChatDotRound }
</script>
