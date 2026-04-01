<template>
    <div class="login-container">
      <!-- 背景动画元素 -->
      <div class="bg-bubbles">
        <span v-for="i in 10" :key="i"></span>
      </div>
      
      <div class="login-left">
        <img src="/src/assets/2.png" alt="log"></img>
      </div>
      <div class="login-form">
        <h3>用户登录</h3>
        <div class="form-group">
          <div class="form-group1">用户名</div>
          <div><input type="text"></div>
        </div>
        <div class="form-group">
          <div class="form-group1">密码</div>
          <div><input type="text"></div>
        </div>
      </div>
    </div>
  </template>
  
  <style>
  .login-container {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    height: 100vh;
    display: flex;
    position: relative;
    overflow: hidden;
  }
  
  /* 浮动泡泡背景 */
  .bg-bubbles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
  }
  
  .bg-bubbles span {
    position: absolute;
    bottom: -100px;
    background-color: rgba(255, 255, 255, 0.15);
    border-radius: 50%;
    animation: square 25s infinite;
    animation-delay: calc(var(--i) * 2s);
    box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.2);
  }
  
  .bg-bubbles span:nth-child(1) {
    width: 40px;
    height: 40px;
    left: 10%;
    animation-delay: 0s;
  }
  
  .bg-bubbles span:nth-child(2) {
    width: 30px;
    height: 30px;
    left: 20%;
    animation-delay: 2s;
    animation-duration: 12s;
  }
  
  .bg-bubbles span:nth-child(3) {
    width: 50px;
    height: 50px;
    left: 35%;
    animation-delay: 4s;
  }
  
  .bg-bubbles span:nth-child(4) {
    width: 25px;
    height: 25px;
    left: 50%;
    animation-delay: 0s;
    animation-duration: 18s;
  }
  
  .bg-bubbles span:nth-child(5) {
    width: 60px;
    height: 60px;
    left: 65%;
    animation-delay: 5s;
  }
  
  .bg-bubbles span:nth-child(6) {
    width: 35px;
    height: 35px;
    left: 75%;
    animation-delay: 3s;
  }
  
  .bg-bubbles span:nth-child(7) {
    width: 45px;
    height: 45px;
    left: 90%;
    animation-delay: 7s;
  }
  
  .bg-bubbles span:nth-child(8) {
    width: 25px;
    height: 25px;
    left: 80%;
    animation-delay: 6s;
    animation-duration: 20s;
  }
  
  .bg-bubbles span:nth-child(9) {
    width: 55px;
    height: 55px;
    left: 15%;
    animation-delay: 1s;
  }
  
  .bg-bubbles span:nth-child(10) {
    width: 40px;
    height: 40px;
    left: 5%;
    animation-delay: 8s;
  }
  
  @keyframes square {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
      border-radius: 0;
    }
    100% {
      transform: translateY(-1000px) rotate(720deg);
      opacity: 0;
      border-radius: 50%;
    }
  }
  
  .login-left {
    width: 500px;
    background-color: rgba(255, 255, 255, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 2;
  }
  
  .login-form {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    position: relative;
    z-index: 2;
  }
  
  .form-group {
    display: flex;
    width: 100%;
    max-width: 300px;
  }
  
  .form-group1 {
    margin: 10px;
    width: 50px;
  }
  
  .form-group input {
    margin: 10px;
    flex: 1;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  </style>