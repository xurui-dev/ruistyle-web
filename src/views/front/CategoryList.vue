<template>
  <div class="category-container">
    <div class="nav-bar">
      <el-button link icon="ArrowLeft" @click="router.push('/')">返回首页</el-button>
      <span class="current-category">当前分类下的文章</span>
    </div>

    <main class="article-list" v-loading="loading">
      <el-empty v-if="articleList.length === 0" description="这个分类下还没有文章哦~" />

      <el-row :gutter="30" v-else>
        <el-col :xs="24" :sm="12" :md="8" v-for="item in articleList" :key="item.id">
          <el-card class="article-card" shadow="hover" @click="goToDetail(item.id)">
            <h3 class="title">{{ item.title }}</h3>
            <p class="summary">{{ item.summary || item.content.substring(0, 50) + '...' }}</p>
            <div class="card-footer">
              <span class="time">{{ item.createTime.substring(0, 10) }}</span>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import request from '@/utils/request'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const articleList = ref([])

const fetchArticlesByCategory = async () => {
  loading.value = true
  // 从路由参数中拿到分类 ID
  const categoryId = route.params.id
  try {
    // ⚠️ 前提：你的后端 /api/articles 接口必须支持传入 categoryId 进行条件查询
    const res = await request.get('/api/articles', {
      params: {
        current: 1,
        size: 50,
        categoryId: categoryId
      }
    })
    if (res.code === 200) {
      articleList.value = res.data.records || []
    }
  } finally {
    loading.value = false
  }
}

const goToDetail = (id) => {
  router.push(`/article/${id}`)
}

// 监听路由参数变化，如果用户在不同分类之间切换，重新获取数据
watch(() => route.params.id, () => {
  if (route.name === 'Category') {
    fetchArticlesByCategory()
  }
})

onMounted(() => {
  fetchArticlesByCategory()
})
</script>

<style lang="scss" scoped>
/* 样式与 Home.vue 类似，此处精简 */
.category-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  min-height: 100vh;

  .nav-bar {
    margin-bottom: 30px;
    display: flex;
    align-items: center;
    gap: 20px;

    .current-category {
      font-size: 20px;
      font-weight: bold;
      color: #1e293b;
    }
  }

  .article-card {
    margin-bottom: 30px;
    cursor: pointer;
    transition: transform 0.3s ease;
    &:hover { transform: translateY(-5px); }
    .title { font-size: 18px; color: #1e293b; }
    .summary { color: #64748b; font-size: 14px; margin: 15px 0; }
    .card-footer { color: #94a3b8; font-size: 12px; }
  }
}
</style>