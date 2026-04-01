<template>
    <div class="login-container">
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
    /* 添加动态背景 */
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
    height: 100vh;
    display: flex;
  }
  
  /* 定义背景动画 */
  @keyframes gradientBG {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
  
  .login-left {
    width: 500px;
    background-color: rgba(255, 255, 255, 0.7); /* 半透明背景 */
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
    background-color: rgba(255, 255, 255, 0.8); /* 半透明背景 */
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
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