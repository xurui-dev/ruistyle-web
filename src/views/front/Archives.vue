<template>
  <div class="archives-container">
    <header class="hero">
      <h1 class="title">时光机</h1>
      <p class="subtitle">记录技术与生活的点滴轨迹</p>
    </header>

    <main class="timeline-area" v-loading="loading">
      <el-card shadow="never" class="timeline-card">
        <el-timeline>
          <el-timeline-item
              v-for="article in articleList"
              :key="article.id"
              :timestamp="formatDate(article.createTime)"
              placement="top"
              type="primary"
              hollow
          >
            <el-card shadow="hover" class="article-item" @click="goToDetail(article.id)">
              <h3 class="article-title">{{ article.title }}</h3>
              <div class="article-meta">
                <el-tag size="small" type="info">{{ article.categoryName || '默认分类' }}</el-tag>
                <span class="views"><el-icon><View /></el-icon> {{ article.viewCount }} 阅读</span>
              </div>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { View } from '@element-plus/icons-vue'
import request from '@/utils/request'

const router = useRouter()
const loading = ref(false)
const articleList = ref([])

// 获取所有文章（为了简单，我们请求较大的 size 把文章都拉下来，或者后端专门写个按时间排序的接口）
const fetchArchives = async () => {
  loading.value = true
  try {
    const res = await request.get('/api/articles', {
      params: { current: 1, size: 100 } // 取最新的100篇作为归档
    })
    if (res.code === 200) {
      articleList.value = res.data.records || []
    }
  } finally {
    loading.value = false
  }
}

// 格式化时间，只保留 YYYY-MM-DD
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return dateStr.substring(0, 10)
}

const goToDetail = (id) => {
  router.push(`/article/${id}`)
}

onMounted(() => {
  fetchArchives()
})
</script>

<style lang="scss" scoped>
.archives-container {
  min-height: 100vh;
  background-color: #f8fafc;
  padding-bottom: 40px;

  .hero {
    height: 200px;
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;

    .title { font-size: 36px; margin: 0 0 10px 0; letter-spacing: 4px; }
    .subtitle { color: #cbd5e1; font-size: 16px; }
  }

  .timeline-area {
    max-width: 800px;
    margin: -30px auto 0;
    padding: 0 20px;

    .timeline-card {
      border-radius: 12px;
      padding: 20px;
      border: none;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .article-item {
      cursor: pointer;
      border: 1px solid #f1f5f9;
      transition: all 0.3s;

      &:hover {
        transform: translateX(10px);
        border-color: #409eff;
      }

      .article-title { margin: 0 0 10px 0; color: #1e293b; font-size: 18px; }
      .article-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #94a3b8;
        font-size: 13px;

        .views { display: flex; align-items: center; gap: 4px; }
      }
    }
  }
}
</style>