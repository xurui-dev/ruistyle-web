<template>
  <FrontNav v-if="!$route.path.startsWith('/admin') && $route.path !== '/login'" />

  <router-view></router-view>

  <AiAssistant />
</template>

<script setup>
import AiAssistant from '@/components/AiAssistant.vue'
import FrontNav from '@/components/FrontNav.vue' // 引入导航栏
</script>
<style>
/* 建议加上这个，让页面铺满全屏 */
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
}
</style>