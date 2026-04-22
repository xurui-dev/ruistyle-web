<template>
  <div class="home-container">
    <header class="hero">
      <h1 class="brand">RUI STYLE</h1>
      <p class="slogan">探索技术与生活的无限可能</p>
    </header>

    <main class="article-list" v-loading="loading">
      <el-row :gutter="30">
        <el-col :xs="24" :sm="12" :md="8" v-for="item in articleList" :key="item.id">
          <el-card class="article-card" shadow="hover" @click="goToDetail(item.id)">
            <div class="card-content">
              <h3 class="title">{{ item.title }}</h3>
              <p class="summary">
                {{ item.summary || item.content.substring(0, 50) + '...' }}
              </p>
              <div class="card-footer">
                <el-tag size="small" type="info">{{ item.categoryName || '默认分类' }}</el-tag>
                <span class="time">{{ item.createTime.substring(0, 10) }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import request from '@/utils/request'

const router = useRouter()
const loading = ref(false)
const articleList = ref([])

const fetchList = async () => {
  loading.value = true
  try {
    const res = await request.get('/api/articles', {
      params: { current: 1, size: 20 } // 首页暂定展示最新20条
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

onMounted(() => {
  fetchList()
})
</script>

<style lang="scss" scoped>
.home-container {
  min-height: 100vh;
  background-color: #f8fafc;

  .hero {
    height: 300px;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;

    .brand {
      font-size: 48px;
      letter-spacing: 6px;
      margin: 0 0 10px 0;
    }
    .slogan {
      color: #94a3b8;
      font-size: 18px;
      letter-spacing: 2px;
    }
  }

  .article-list {
    max-width: 1200px;
    margin: -40px auto 0; /* 负边距让列表稍微向上压住 Banner，营造层次感 */
    padding: 0 20px 40px;

    .article-card {
      margin-bottom: 30px;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);
      }

      .title {
        font-size: 20px;
        color: #1e293b;
        margin-top: 0;
        margin-bottom: 15px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .summary {
        color: #64748b;
        font-size: 14px;
        line-height: 1.6;
        height: 44px; /* 固定高度，避免卡片高低不平 */
        overflow: hidden;
        margin-bottom: 20px;
      }

      .card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid #f1f5f9;
        padding-top: 15px;

        .time {
          font-size: 12px;
          color: #94a3b8;
        }
      }
    }
  }
}
</style>