<template>
  <div class="captcha-container">
    <div class="captcha-display" @click="refreshCaptcha">
      <canvas ref="captchaCanvas" width="120" height="40"></canvas>
    </div>
    <div class="captcha-input">
      <input 
        type="text" 
        v-model="userInput" 
        placeholder="请输入验证码"
        maxlength="4"
      />
      <button @click="refreshCaptcha">刷新</button>
    </div>
    <div class="captcha-message">
      <span v-if="message" :class="messageType">{{ message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 定义响应式数据
const captchaCode = ref('')
const userInput = ref('')
const message = ref('')
const messageType = ref('')
const captchaCanvas = ref(null)

// 生成随机验证码
const generateCaptcha = () => {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  captchaCode.value = code
  drawCaptcha()
}

// 获取随机颜色
const getRandomColor = (min, max) => {
  min = min || 0
  max = max || 255
  const r = min + Math.random() * (max - min)
  const g = min + Math.random() * (max - min)
  const b = min + Math.random() * (max - min)
  return `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`
}

// 绘制验证码到canvas
const drawCaptcha = () => {
  const canvas = captchaCanvas.value
  const ctx = canvas.getContext('2d')
  
  // 清空画布
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // 绘制背景
  ctx.fillStyle = getRandomColor(180, 240)
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  // 绘制文字
  ctx.font = '20px Arial bold'
  ctx.textBaseline = 'middle'
  
  const chars = captchaCode.value.split('')
  for (let i = 0; i < chars.length; i++) {
    const x = 20 + i * 20
    const y = 20
    ctx.fillStyle = getRandomColor(50, 160)
    ctx.save()
    ctx.translate(x, y)
    const angle = Math.random() * 0.8 - 0.4
    ctx.rotate(angle)
    ctx.fillText(chars[i], 0, 0)
    ctx.restore()
  }
  
  // 绘制干扰线
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = getRandomColor(100, 200)
    ctx.beginPath()
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.stroke()
  }
  
  // 绘制干扰点
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = getRandomColor(150, 220)
    ctx.beginPath()
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      Math.random() * 2,
      0,
      Math.PI * 2
    )
    ctx.fill()
  }
}

// 刷新验证码
const refreshCaptcha = () => {
  userInput.value = ''
  message.value = ''
  generateCaptcha()
}

// 验证用户输入
const validateCaptcha = () => {
  if (userInput.value.toLowerCase() === captchaCode.value.toLowerCase()) {
    message.value = '验证码正确!'
    messageType.value = 'success'
    return true
  } else {
    message.value = '验证码错误，请重新输入'
    messageType.value = 'error'
    refreshCaptcha()
    return false
  }
}

// 在组件挂载时生成验证码
onMounted(() => {
  generateCaptcha()
})

// 暴露方法给父组件使用
defineExpose({
  validateCaptcha
})
</script>

<style scoped>
.captcha-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.captcha-display {
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 10px;
}

.captcha-input {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.captcha-input input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  width: 120px;
}

.captcha-input button {
  padding: 8px 12px;
  background-color: #f0f0f0;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.captcha-input button:hover {
  background-color: #e0e0e0;
}

.captcha-message .success {
  color: green;
  font-weight: bold;
}

.captcha-message .error {
  color: red;
  font-weight: bold;
}
</style>