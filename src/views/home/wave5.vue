<template>
    <div class="wave-container">
      <svg width="100%" height="200" viewBox="0 0 800 200" preserveAspectRatio="none">
        <path :d="wavePath" fill="url(#waveGradient)" />
        <defs>
          <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4F8BF9" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#4F8BF9" stop-opacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  
  // 波形路径数据
  const wavePath = ref('')
  
  // 动画控制参数
  const animationRef = ref(null)
  const time = ref(0)
  
  // 生成波形路径
  const generateWavePath = () => {
    const amplitude = 30 // 振幅
    const frequency = 0.02 // 频率
    const segments = 800 // 分段数
    
    let pathData = `M 0 ${100 + amplitude * Math.sin(time.value)}`
    
    for (let i = 1; i <= segments; i++) {
      const x = i
      const y = 100 + amplitude * Math.sin((i * frequency) + time.value)
      pathData += ` L ${x} ${y}`
    }
    
    // 闭合路径
    pathData += ` L 800 200 L 0 200 Z`
    return pathData
  }
  
  // 动画循环
  const animate = () => {
    time.value += 0.05
    wavePath.value = generateWavePath()
    animationRef.value = requestAnimationFrame(animate)
  }
  
  // 组件挂载时启动动画
  onMounted(() => {
    wavePath.value = generateWavePath()
    animate()
  })
  
  // 组件卸载前清理动画
  onBeforeUnmount(() => {
    if (animationRef.value) {
      cancelAnimationFrame(animationRef.value)
    }
  })
  </script>
  
  <style scoped>
  .wave-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    overflow: hidden;
  }
  </style>