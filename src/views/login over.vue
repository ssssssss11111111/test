<template>
    <div class="login-container">
        <div class="login-form">
            <h3>用户登录</h3>
            <div>
                <div class="form-group">
                    <div class="form-group1">用户名</div>
                    <div>
                        <input v-model="loginForm.username" type="text" placeholder="请输入用户名">
                        <div class="error-msg" v-if="errors.username">{{ errors.username }}</div>
                    </div>
                </div>
                <div class="form-group">
                    <div class="form-group1">密码</div>
                    <div>
                        <input v-model="loginForm.password" type="password" placeholder="请输入密码">
                        <div class="error-msg" v-if="errors.password">{{ errors.password }}</div>
                    </div>
                </div>
                <div class="but">
                    <div><el-button @click="but()">登录</el-button></div>
                </div>
                <div @click="zhu()">注册用户</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { admincheck } from '@/api/home'

const route = useRoute();
const router = useRouter();

// 登录表单数据
const loginForm = ref({
    username: '',
    password: ''
})

// 错误信息
const errors = reactive({
    username: '',
    password: ''
})

// 清除错误信息
function clearErrors() {
    errors.username = '';
    errors.password = '';
}

// 表单校验
function validateForm() {
    clearErrors();
    let isValid = true;
    
    // 用户名校验
    if (!loginForm.value.username) {
        errors.username = '用户名不能为空';
        isValid = false;
    } 
    // else if (loginForm.value.username.length < 3) {
    //     errors.username = '用户名至少3个字符';
    //     isValid = false;
    // }
    
    // 密码校验
    if (!loginForm.value.password) {
        errors.password = '密码不能为空';
        isValid = false;
    } 
    
    // else if (loginForm.value.password.length < 6) {
    //     errors.password = '密码至少6个字符';
    //     isValid = false;
    // }
    
    return isValid;
}

// 登录处理
function but() {
    // 先进行表单校验
    if (!validateForm()) {
        return;
    }
    
    let obj = {
        username: loginForm.value.username,
        password: loginForm.value.password,
    }

    console.log("登录信息", obj)
    admincheck(obj).then((res) => {
        router.push("/home/zi");
    }).catch((error) => {
        // 处理登录失败的情况
        console.error("登录失败", error);
        errors.password = '用户名或密码错误';
    })
}

function zhu(){
    router.push("/register");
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

/* 错误信息样式 */
.error-msg {
    color: #ff4d4f;
    font-size: 12px;
    margin-top: 5px;
    text-align: left;
}

/* 按钮样式优化 */
.el-button {
    width: 200px;
    background-color: #409eff;
    border-color: #409eff;
    color: white;
}

.but {
    display: flex;
    justify-content: center;
    margin-top: 30px;
    margin-left: 30px;
}
</style>