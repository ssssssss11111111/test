<template>
  <div class="login-container">
    <div class="sidebar-toggle" @click="toggleSidebar">
      <span v-if="!sidebarOpen">▶</span>
      <span v-else>◀</span>
    </div>

    <div class="sidebar" :class="{ open: sidebarOpen }">
      <el-button @click="qie">切换图标模式</el-button>
    </div>

    <div class="login-form">
      <h3>用户登录</h3>

      <div style="display: flex; justify-content: center;margin-top: 50px;margin-right: 20px;">
        <el-form ref="ruleFormRef" :model="loginForm" :rules="rules" label-width="80px">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="loginForm.username" type="text" placeholder="请输入用户名" />

          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="but()">登录</el-button>
            <el-button @click="zhu()">注册用户</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { admincheck } from '@/api/home'
import { useFormStore } from '@/store/index'

const formStore = useFormStore()
const route = useRoute();
const router = useRouter();
const ruleFormRef = ref();

// 侧边栏状态
const sidebarOpen = ref(false);

// 切换侧边栏
function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value;

}

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

// 表单验证规则
const rules = {
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { min: 3, message: '用户名至少3个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { min: 6, message: '密码至少6个字符', trigger: 'blur' }
  ]
}

// 登录处理
function but() {
  ruleFormRef.value.validate((valid) => {
    if (!valid) {
      return;
    }

    let obj = {
      username: loginForm.username,
      password: loginForm.password,
    }
   

    admincheck(obj).then((res) => {
      console.log("res.data", res.data.data)
      let data = res.data.data
      if (data == null) {
        ElMessage.error('用户名或密码错误');
      }
      else {
        let obj = {
          username: data.username,
          status: data.status
        }
        // 存储到本地存储
        localStorage.setItem('userInfo', JSON.stringify(obj))
        // 或者存储 token（如果有）
        if (data.token) {
          localStorage.setItem('token', data.token)
        }

        formStore.changeStoreName(obj)
        router.push("/home/zi");
      }

    }).catch((error) => {
      console.error("登录失败", error);
      ElMessage.error('用户名或密码错误');
    })
  });
}

function zhu() {
  router.push("/register");
}

function qie() {
  router.push("/login1");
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
  position: relative;
}

.sidebar-toggle {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.7);
  padding: 10px;
  cursor: pointer;
  border-radius: 0 5px 5px 0;
  z-index: 100;
}

.sidebar {
  position: absolute;
  left: -120px;
  top: 50%;
  transform: translateY(-50%);
  transition: left 0.3s ease;
  z-index: 99;
}

.sidebar.open {
  left: 20px;
}

.login-form {
  color: white;
  background-color: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  width: 500px;
  height: 400px;
  padding: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.login-form h3 {
  margin-bottom: 30px;
  text-align: center;
}

:deep(.el-form-item__label) {
  color: white;
}

:deep(.el-input__wrapper) {
  background-color: rgba(255, 255, 255, 0.8);
}
</style>