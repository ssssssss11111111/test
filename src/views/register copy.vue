<template>
    <div class="login-container">
        <div class="login-form">
            <h3>用户注册</h3>
            <div>
                <div class="form-group">
                    <div class="form-group1">用户名</div>
                    <div><input v-model="loginForm.username" type="text"></div>
                </div>
                <div class="form-group">
                    <div class="form-group1">密码</div>
                    <div><input v-model="loginForm.password" type="password"></div>
                </div>
                <div class="but">
                    <div><el-button @click="zhu()">注册</el-button></div>
                    
                </div>
                <div><el-button @click="back()">返回</el-button></div>
              
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { admintask } from '@/api/home'

const route = useRoute();
const router = useRouter();

// 登录表单数据
const loginForm = ref({
    username: '',
    password: ''
})

// 跳转到 home 子路由
function but() {
    // 这里可以添加登录验证逻辑
    console.log('登录信息:', loginForm.value)
    router.push("/home/zi");
}

function zhu(){
    let obj={
        username:loginForm.username,
        password:loginForm.password,
        status:1
    }
    admintask(obj).then((res) => {
        console.log("yyy",res)

})
}
function back(){
    router.push("/");
}


</script>

<style scoped>
.login-container {
    width: 100%;
    background-image: url('/src/assets/1.gif');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.login-form {
    color: white;
    background-color: rgba(255, 255, 255, 0.3); /* 半透明背景 */
    backdrop-filter: blur(10px); /* 毛玻璃效果 */
    border-radius: 10px; /* 圆角 */
    width: 500px;
    height: 400px;
    padding: 20px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1); /* 添加阴影 */
}
.login-form h3 {
    margin-bottom: 30px;
    text-align: center;
}


.form-group {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 20px;
}

.form-group1 {
    width: 70px;
    
    font-weight: bold;
}

/* 输入框样式优化 */
input {
    padding: 8px 12px;
    border: none;
    border-radius: 5px;
    width: 250px;
    background-color: rgba(255, 255, 255, 0.8);
}

/* 按钮样式优化 */
.el-button {
     width: 200px;
    background-color: #409eff;
    border-color: #409eff;
    color: white;
}
.but{
    display: flex;
    justify-content: center;
    margin-top: 30px;
    margin-left: 30px;
}
</style>