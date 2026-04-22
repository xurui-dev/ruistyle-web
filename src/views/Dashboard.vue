<template>
  <el-container class="layout-container">
    <el-aside width="220px" class="aside">
      <div class="logo-box">RUI STYLE ADMIN</div>
      <el-menu
          router
          :default-active="$route.path"
          background-color="#0f172a"
          text-color="#94a3b8"
          active-text-color="#409eff"
      >
        <el-menu-item index="/admin/articles">
          <el-icon><Document /></el-icon>
          <span>文章管理</span>
        </el-menu-item>

        <el-menu-item index="/admin/publish">
          <el-icon><Edit /></el-icon>
          <span>发布文章</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="header-left">欢迎回来，徐锐</div>
        <div class="header-right">
          <el-button type="danger" plain @click="handleLogout">退出登录</el-button>
        </div>
      </el-header>

      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Document, Edit } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('token') // 清除令牌
  ElMessage.success('已安全退出')
  router.push('/login') // 回到登录页
}
</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;

  .aside {
    background-color: #0f172a;
    .logo-box {
      height: 60px;
      line-height: 60px;
      text-align: center;
      color: #fff;
      font-size: 18px;
      font-weight: bold;
      letter-spacing: 2px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    .el-menu {
      border-right: none;
    }
  }

  .header {
    background-color: #fff;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    .header-left { font-weight: bold; color: #334155; }
  }

  .main-content {
    background-color: #f1f5f9;
    padding: 20px;
  }
}
</style>