<template>
    <div class="login-container" :style="{ backgroundColor: backgroundColor }">
      <div class="login-left" :style="{ backgroundColor: backgroundColor }">
        <img src="/src/assets/2.png" alt="log" />
      </div>
      <div class="login-form">
        <h3>用户登录</h3>
        <div class="form-group">
          <div class="form-group1">用户名</div>
          <div><input type="text" /></div>
        </div>
        <div class="form-group">
          <div class="form-group1">密码</div>
          <div><input type="password" /></div>
        </div>
        <button @click="toggleBackgroundColor" class="toggle-btn">切换背景颜色</button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue'
  
  // 定义颜色数组
  const colors = ref(['#FFE4C4', '#DDA0DD', '#98FB98', '#87CEEB', '#FFA07A'])
  const currentColorIndex = ref(0)
  
  // 计算当前背景颜色
  const backgroundColor = computed(() => {
    return colors.value[currentColorIndex.value]
  })
  
  // 切换背景颜色的方法
  const toggleBackgroundColor = () => {
    currentColorIndex.value = (currentColorIndex.value + 1) % colors.value.length
  }
  </script>
  
  <style>
  .login-container {
    width: 100%;
    height: 100vh;
    display: flex;
  }
  
  .login-left {
    width: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .login-form {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  
  .form-group {
    display: flex;
  }
  
  .form-group1 {
    margin: 10px;
    width: 50px;
  }
  
  .form-group input {
    margin: 10px;
  }
  
  /* 添加按钮样式 */
  .toggle-btn {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
  }
  
  .toggle-btn:hover {
    background-color: #359c6d;
  }
  </style>