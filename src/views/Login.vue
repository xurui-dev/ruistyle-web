<template>
  <div class="login-container">
    <div class="glow-circle top"></div>
    <div class="glow-circle bottom"></div>

    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <h2>RUI STYLE</h2>
          <span>后台管理系统</span>
        </div>
      </template>

      <el-form :model="loginForm" :rules="rules" ref="loginRef" size="large">
        <el-form-item prop="username">
          <el-input v-model="loginForm.username" placeholder="用户名" prefix-icon="User" />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="密码"
              prefix-icon="Lock"
              show-password
              @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">
          进入系统
        </el-button>
        </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import request from '@/utils/request' // 昨晚封装的 axios

const router = useRouter()
const loginRef = ref(null)
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const handleLogin = async () => {
  await loginRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const res = await request.post('/api/auth/login', loginForm)
        if (res.code === 200) {
          localStorage.setItem('token', res.data)
          ElMessage.success('登录成功，欢迎回来')
          router.push('/admin/articles')        } else {
          ElMessage.error(res.message)
        }
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style lang="scss" scoped>
// 定义 SCSS 变量
$primary-color: #409eff;
$bg-dark: #0f172a;

.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: $bg-dark;
  position: relative;
  overflow: hidden;

  // SCSS 嵌套语法演示
  .glow-circle {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba($primary-color, 0.15) 0%, transparent 70%);
    filter: blur(50px);

    &.top { top: -100px; right: -100px; }
    &.bottom { bottom: -100px; left: -100px; }
  }

  .login-card {
    width: 400px;
    border: none;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    color: #fff;

    // 深度作用选择器，修改 Element Plus 内部组件样式
    :deep(.el-card__header) {
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding: 30px;
    }

    .card-header {
      text-align: center;
      h2 { margin: 0; letter-spacing: 4px; font-size: 24px; color: #fff; }
      span { font-size: 12px; color: #94a3b8; margin-top: 8px; display: block; }
    }

    .login-btn {
      width: 100%;
      height: 45px;
      margin-top: 10px;
      font-weight: bold;
      letter-spacing: 2px;
      background: linear-gradient(90deg, #3b82f6, #2563eb);
      border: none;
      transition: 0.3s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(37, 99, 235, 0.4);
      }
    }

    // 修改输入框样式使其更具科技感
    :deep(.el-input__wrapper) {
      background-color: rgba(255, 255, 255, 0.05);
      box-shadow: none;
      border: 1px solid rgba(255, 255, 255, 0.1);
      .el-input__inner { color: #fff; }
    }
  }
}
</style>