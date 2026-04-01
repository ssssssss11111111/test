<template>
  <div>
    <!-- 方法1: 直接使用img标签 -->
    <img :src="imageUrl" alt="动态图片" v-if="imageUrl" />
    
    <!-- 方法2: 显示加载状态 -->
    <div v-if="loading">加载中...</div>
    <img :src="imageUrl" alt="动态图片" v-else-if="imageUrl" />
    <div v-else>加载失败</div>
    
    <!-- 方法3: 使用blob URL -->
    <img :src="blobUrl" alt="blob图片" v-if="blobUrl" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import axios from 'axios'

// 方法1: 直接使用base64
const imageUrl = ref('')
// 方法2: 使用blob URL
const blobUrl = ref('')
const loading = ref(false)

// API基础URL - 根据你的实际配置调整
const API_BASE_URL = 'http://127.0.0.1:5081' // 你的后端地址

// 方法1: 获取图片并转换为base64
const fetchImageAsBase64 = async () => {
  loading.value = true
  try {
    const response = await axios.get(`${API_BASE_URL}/files/image`, {
      responseType: 'arraybuffer'
    })
    
    // 将arraybuffer转换为base64
    const base64 = btoa(
      new Uint8Array(response.data).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ''
      )
    )
    imageUrl.value = `data:image/jpeg;base64,${base64}`
  } catch (error) {
    console.error('加载图片失败:', error)
  } finally {
    loading.value = false
  }
}

// 方法2: 获取图片并创建blob URL（更高效）
const fetchImageAsBlob = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/files/image`, {
      responseType: 'blob'
    })
    
    // 创建blob URL
    const blob = new Blob([response.data], { type: 'image/jpeg' })
    blobUrl.value = URL.createObjectURL(blob)
  } catch (error) {
    console.error('加载图片失败:', error)
  }
}

// 组件挂载时加载图片
onMounted(() => {
  fetchImageAsBlob()
  // 或者使用: fetchImageAsBase64()
})

// 组件卸载时清理blob URL，防止内存泄漏
onUnmounted(() => {
  if (blobUrl.value) {
    URL.revokeObjectURL(blobUrl.value)
  }
})
</script>