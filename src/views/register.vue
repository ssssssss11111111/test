<template>
  <div class="login-container">
    <div class="login-form">
      <h3>用户登录</h3>
      <!-- prop="username"校验 :rules="rules" -->
      <div style="display: flex; justify-content: center;margin-top: 50px;margin-right: 20px;">
        <el-form ref="ruleFormRef" :model="loginForm" :rules="rules" label-width="80px">
          <el-form-item prop="username">
            <el-input v-model="loginForm.username" type="text" placeholder="请输入用户名" :prefix-icon="UserFilled" />
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="loginForm.password" :type="passwordVisible ? 'text' : 'password'" placeholder="请输入密码"
              :prefix-icon="Unlock">
              <template #suffix>
                <el-icon @click="togglePasswordVisibility">
                  <View v-if="passwordVisible" />
                  <Hide v-else />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="back()">返回</el-button>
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
import { admincheck, admintask } from '@/api/home'
import { Search, UserFilled, Unlock, View, Hide } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const route = useRoute();
const router = useRouter();
const ruleFormRef = ref();

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

// 添加密码可见性状态
const passwordVisible = ref(false)
// 侧边栏状态
const sidebarOpen = ref(false);

// 切换侧边栏
function toggleSidebar() {
  sidebarOpen.value = !sidebarOpen.value;
}

// 切换密码可见性
function togglePasswordVisibility() {
  passwordVisible.value = !passwordVisible.value
}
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

    console.log("登录信息", obj)
    admincheck(obj).then((res) => {
      router.push("/home/zi");
    }).catch((error) => {
      console.error("登录失败", error);
      ElMessage.error('用户名或密码错误');
    })
  });
}

function zhu() {
  ruleFormRef.value.validate((valid) => {
    if (!valid) {
      ElMessage.error('请正确填写用户名和密码');
      return;
    }
    
    let obj = {
      username: loginForm.username,
      password: loginForm.password,
      status: 1
    }
    
    admintask(obj).then((res) => {
       
      if(res.data.data=="用户存在"){
        ElMessage.error('用户名已存在');
      }
      else{
        ElMessage.success('注册成功');
      // 可选：注册成功后跳转到登录页或直接登录
      // router.push("/login");
      back()
      }
     
    }).catch((error) => {
      console.error("注册失败", error);
      ElMessage.error('注册失败，请重试');
    })
  })
}

function back() {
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
</style>