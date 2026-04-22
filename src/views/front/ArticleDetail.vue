<template>
  <div class="article-container" v-loading="loading">
    <div class="nav-bar">
      <el-button link icon="ArrowLeft" @click="router.push('/')">返回首页</el-button>
    </div>

    <div class="article-header">
      <h1 class="title">{{ article.title }}</h1>
      <div class="meta">
        <span class="author">Rui Style</span>
        <span class="time">{{ article.createTime }}</span>
        <span class="views"><el-icon><View /></el-icon> {{ article.viewCount }} 阅读</span>
      </div>
    </div>

    <div class="article-content">
      <MdPreview
          :editorId="previewId"
          :modelValue="article.content"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import request from '@/utils/request'
// 引入 md-editor-v3 的只读预览组件
import { MdPreview } from 'md-editor-v3'
import 'md-editor-v3/lib/preview.css'

const route = useRoute()
const router = useRouter()
const previewId = 'my-preview-id' // 编辑器内部标识，随便起

const loading = ref(false)
const article = ref({
  title: '',
  content: '',
  createTime: '',
  viewCount: 0
})

const fetchArticle = async () => {
  loading.value = true
  try {
    const res = await request.get(`/api/articles/${route.params.id}`)
    if (res.code === 200) {
      article.value = res.data
    }
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchArticle()
})
</script>

<style lang="scss" scoped>
.article-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  background-color: #fff;
  min-height: 100vh;

  .nav-bar {
    margin-bottom: 30px;
  }

  .article-header {
    text-align: center;
    margin-bottom: 50px;

    .title {
      font-size: 32px;
      color: #1e293b;
      font-weight: 800;
      margin-bottom: 20px;
    }

    .meta {
      color: #64748b;
      font-size: 14px;
      display: flex;
      justify-content: center;
      gap: 20px;
      align-items: center;

      .views {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }
  }

  .article-content {
    border-top: 1px solid #f1f5f9;
    padding-top: 30px;
  }
}
</style>