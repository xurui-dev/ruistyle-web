<template>
  <div class="front-nav">
    <div class="nav-content">
      <div class="logo" @click="router.push('/')">
        RUI STYLE
      </div>

      <el-menu
          :default-active="route.path"
          class="nav-menu"
          mode="horizontal"
          router
          :ellipsis="false"
      >

        <el-menu-item index="/about">
          <el-icon><User/></el-icon>关于我
        </el-menu-item>

        <el-menu-item index="/">
          <el-icon><House /></el-icon>首页
        </el-menu-item>

        <el-menu-item index="/archives">
          <el-icon><Clock /></el-icon>时光机
        </el-menu-item>

        <el-sub-menu index="categories">
          <template #title><el-icon><Collection /></el-icon>分类</template>
          <el-menu-item index="/category/1">后端开发</el-menu-item>
          <el-menu-item index="/category/2">前端技术</el-menu-item>
          <el-menu-item index="/category/3">随笔生活</el-menu-item>
        </el-sub-menu>

        <el-menu-item index="/admin" class="admin-entry">
          <el-icon><Setting /></el-icon>后台
        </el-menu-item>
      </el-menu>
    </div>
  </div>
</template>

<script setup>
import { User } from '@element-plus/icons-vue'
import { useRoute, useRouter } from 'vue-router'
import { House, Clock, Collection, Setting } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
</script>

<style lang="scss" scoped>
.front-nav {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px); /* 毛玻璃特效 */
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);

  .nav-content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 60px;
    padding: 0 20px;

    .logo {
      font-size: 20px;
      font-weight: 900;
      letter-spacing: 2px;
      color: #1e293b;
      cursor: pointer;
    }

    .nav-menu {
      border-bottom: none;
      background: transparent;

      .admin-entry {
        margin-left: 20px;
        opacity: 0.5;
        &:hover { opacity: 1; }
      }
    }
  }
}
</style>