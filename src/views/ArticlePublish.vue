<template>
  <el-card class="publish-card" shadow="never">
    <template #header>
      <div class="card-header">
        <span>{{ articleId ? '编辑文章' : '发布新文章' }}</span>
        <div class="actions">
          <el-button @click="goBack">取消</el-button>
          <el-button type="primary" @click="publishArticle" :loading="loading" icon="Position">
            {{ articleId ? '保存更新' : '立刻发布' }}
          </el-button>
        </div>
      </div>
    </template>

    <el-form :model="articleForm" label-width="80px" class="meta-form">
      <el-form-item label="文章标题" required>
        <el-input
            v-model="articleForm.title"
            placeholder="请输入极其吸引人的标题..."
            maxlength="100"
            show-word-limit
            size="large"
        />
      </el-form-item>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="文章分类" required>
            <el-select v-model="articleForm.categoryId" placeholder="请选择分类" class="w-full">
              <el-option label="后端开发" :value="1" />
              <el-option label="前端技术" :value="2" />
              <el-option label="随笔生活" :value="3" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="文章标签">
            <el-select v-model="articleForm.tagIds" multiple placeholder="请选择标签（可多选）" class="w-full">
              <el-option label="Spring Boot" :value="1" />
              <el-option label="Vue 3" :value="2" />
              <el-option label="服务器" :value="3" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <div class="editor-container">
      <MdEditor
          v-model="articleForm.content"
          style="height: 600px"
          @onUploadImg="onUploadImg"
          placeholder="在这里开始你的创作..."
      />
    </div>
  </el-card>



  <el-form-item label="文章标题" required>
    <el-input
        v-model="articleForm.title"
        placeholder="请输入标题..."
        maxlength="100"
        size="large"
    >
      <template #append>
        <el-button
            type="primary"
            @click="handlePolishTitle"
            :loading="isPolishing"
            icon="MagicStick">
          AI 润色
        </el-button>
      </template>
    </el-input>
  </el-form-item>

  <el-form-item label="文章摘要">
    <div style="display: flex; gap: 10px; width: 100%;">
      <el-input
          v-model="articleForm.summary"
          type="textarea"
          :rows="3"
          placeholder="一两句话介绍文章内容，或者让 AI 帮你写..."
          resize="none"
      />
      <el-button
          type="success"
          style="height: auto;"
          @click="handleGenerateSummary"
          :loading="isGenerating"
          icon="Cpu">
        AI 提取摘要
      </el-button>
    </div>
  </el-form-item>
</template>

<script setup>
// 引入图标
import { MagicStick, Cpu } from '@element-plus/icons-vue'
// 引入 onMounted 生命周期钩子
import { ref, reactive, onMounted } from 'vue'
// 引入 useRoute 获取 URL 参数
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'
import { MdEditor } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'

// 增加两个 Loading 状态
const isPolishing = ref(false)
const isGenerating = ref(false)

// 🚀 核心动作：AI 润色标题
const handlePolishTitle = async () => {
  if (!articleForm.title) {
    return ElMessage.warning('请先随便写一个初版标题，AI 才能帮你润色哦！')
  }
  isPolishing.value = true
  try {
    const res = await request.post('/api/ai/polish-title', { message: articleForm.title })
    if (res.code === 200) {
      // 神奇的一刻：直接把 AI 返回的标题替换掉输入框里的内容！
      articleForm.title = res.data.replace(/["']/g, '') // 去除可能带有的双引号
      ElMessage.success('✨ 标题润色完成！')
    } else {
      ElMessage.error(res.message)
    }
  } catch (error) {
    ElMessage.error('网络请求异常')
  } finally {
    isPolishing.value = false
  }
}

// 🚀 核心动作：AI 生成摘要
const handleGenerateSummary = async () => {
  if (!articleForm.content) {
    return ElMessage.warning('正文空空如也，AI 巧妇难为无米之炊啊！')
  }
  // 如果正文太长，我们可以只截取前 2000 个字发给大模型，节省 token 且速度更快
  const textToSend = articleForm.content.substring(0, 2000)

  isGenerating.value = true
  try {
    const res = await request.post('/api/ai/generate-summary', { message: textToSend })
    if (res.code === 200) {
      // 直接填入摘要输入框
      articleForm.summary = res.data
      ElMessage.success('✨ 摘要已自动提取！')
    } else {
      ElMessage.error(res.message)
    }
  } catch (error) {
    ElMessage.error('网络请求异常')
  } finally {
    isGenerating.value = false
  }
}


const router = useRouter()
const route = useRoute()

// 获取地址栏的 ID (例如 /publish/123，这里就会拿到 123)
const articleId = route.params.id
const loading = ref(false)

const articleForm = reactive({
  id: null, // 新增 id 字段，专门给更新接口用
  title: '',
  content: '',
  categoryId: null,
  tagIds: []
})

// 返回上一页
const goBack = () => {
  router.back()
}

// ================= 核心改造区 =================

/**
 * 页面挂载时触发
 * 检查如果是编辑模式（有 ID），就去后端拉取老数据
 */
onMounted(() => {
  if (articleId) {
    fetchArticleDetail()
  }
})

/**
 * 获取旧文章详情并回显到表单
 */
const fetchArticleDetail = async () => {
  try {
    const res = await request.get(`/api/articles/${articleId}`)
    if (res.code === 200) {
      // 将后端返回的对象直接覆盖到表单对象上
      Object.assign(articleForm, res.data)

      // 【防坑指南】如果你的后端返回的标签格式是包含对象的数组 (如 [{id: 1, name: "Java"}])
      // 而我们的 el-select 需要的是纯 ID 数组 (如 [1])，则需要做一次转换。
      // 如果后端本身返回的就是 ID 数组，或者你还没配好标签关联，这一步先放着不影响。
      if (res.data.tags && Array.isArray(res.data.tags)) {
        articleForm.tagIds = res.data.tags.map(t => t.id)
      }
    } else {
      ElMessage.error(res.message)
    }
  } catch (error) {
    ElMessage.error('获取文章详情失败')
  }
}

/**
 * 提交发布文章（智能区分新增与更新）
 */
const publishArticle = async () => {
  if (!articleForm.title.trim()) return ElMessage.warning('文章标题不能为空')
  if (!articleForm.categoryId) return ElMessage.warning('请选择文章分类')
  if (!articleForm.content.trim()) return ElMessage.warning('文章内容不能为空')

  loading.value = true
  try {
    let res
    if (articleId) {
      // 模式 A：有 ID，说明是编辑旧文章，发送 PUT 请求
      articleForm.id = articleId
      res = await request.put('/api/articles', articleForm)
    } else {
      // 模式 B：没 ID，说明是写新文章，发送 POST 请求
      res = await request.post('/api/articles', articleForm)
    }

    if (res.code === 200) {
      // 动态提示成功信息
      ElMessage.success(articleId ? '🎉 文章更新成功！' : '🎉 文章发布成功！')
      router.push('/admin/articles')
    } else {
      ElMessage.error(res.message)
    }
  } catch (error) {
    console.error('操作失败', error)
  } finally {
    loading.value = false
  }
}

// ================= 图片上传保持不变 =================
const onUploadImg = async (files, callback) => {
  const form = new FormData()
  form.append('file', files[0])
  try {
    const res = await request.post('/api/upload/image', form)
    if (res.code === 200) {
      callback([res.data])
      ElMessage.success('图片上传成功')
    } else {
      ElMessage.error(res.message || '上传失败')
    }
  } catch (error) {
    ElMessage.error('图片上传网络异常')
    console.error(error)
  }
}
</script>