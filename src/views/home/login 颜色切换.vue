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
        
        <!-- 颜色选择器 -->
        <div class="color-picker-container">
          <label for="bg-color-picker">选择背景颜色:</label>
          <input 
            id="bg-color-picker" 
            type="color" 
            v-model="selectedColor" 
            @input="changeBackgroundColor"
            class="color-picker"
          />
        </div>
        
        <!-- 预设颜色按钮 -->
        <!-- <div class="preset-colors">
          <span>预设颜色:</span>
          <div class="color-options">
            <div 
              v-for="(color, index) in presetColors" 
              :key="index"
              :style="{ backgroundColor: color }"
              @click="setBackgroundColor(color)"
              class="color-option"
            ></div>
          </div>
        </div> -->
        
        <!-- <button @click="toggleBackgroundColor" class="toggle-btn">切换背景颜色</button> -->
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue'
  
  // 定义预设颜色数组
  const presetColors = ref(['#FFE4C4', '#DDA0DD', '#98FB98', '#87CEEB', '#FFA07A', '#F0E68C', '#DDA0DD'])
  
  // 当前背景颜色索引
  const currentColorIndex = ref(0)
  
  // 用户选择的颜色
  const selectedColor = ref('#FFE4C4')
  
  // 计算当前背景颜色（优先使用用户选择的颜色）
  const backgroundColor = computed(() => {
    return selectedColor.value
  })
  
//   // 切换背景颜色的方法（在预设颜色间循环）
//   const toggleBackgroundColor = () => {
//     currentColorIndex.value = (currentColorIndex.value + 1) % presetColors.value.length
//     selectedColor.value = presetColors.value[currentColorIndex.value]
//   }
  
  // 通过颜色选择器改变背景颜色
  const changeBackgroundColor = (event) => {
    selectedColor.value = event.target.value
  }
  
//   // 设置特定预设颜色
//   const setBackgroundColor = (color) => {
//     selectedColor.value = color
//   }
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
  
  /* 颜色选择器容器 */
  .color-picker-container {
    margin: 20px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .color-picker-container label {
    margin-bottom: 10px;
    font-weight: bold;
  }
  
  .color-picker {
    width: 60px;
    height: 40px;
    border: none;
    cursor: pointer;
  }
  
  /* 预设颜色选项 */
  .preset-colors {
    margin: 15px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .preset-colors span {
    margin-bottom: 10px;
    font-weight: bold;
  }
  
  .color-options {
    display: flex;
    gap: 10px;
  }
  
  .color-option {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    cursor: pointer;
    border: 2px solid #ccc;
    transition: transform 0.2s;
  }
  
  .color-option:hover {
    transform: scale(1.2);
  }
  
  /* 切换按钮样式 */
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