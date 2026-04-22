<template>
  <el-card class="box-card" shadow="never">
    <div class="header-action">
      <span>文章管理</span>
      <el-button type="primary" @click="goPublish" icon="Edit">写新文章</el-button>
    </div>

    <el-table :data="tableData" v-loading="loading" border style="width: 100%; margin-top: 20px;">
      <el-table-column prop="id" label="ID" width="200" align="center" />
      <el-table-column prop="title" label="文章标题" min-width="200" show-overflow-tooltip />
      <el-table-column prop="categoryName" label="分类" width="120" align="center">
        <template #default="scope">
          <el-tag type="info">{{ scope.row.categoryName || '默认分类' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="发布时间" width="180" align="center" />

      <el-table-column label="操作" width="150" align="center" fixed="right">
        <template #default="scope" >
          <el-button size="small" type="primary" link @click="handleEdit(scope.row.id)">编辑</el-button>
          <el-button size="small" type="danger" link @click="handleDelete(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination
          v-model:current-page="pageParams.pageNum"
          v-model:page-size="pageParams.pageSize"
          :page-sizes="[10, 20, 50]"
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
      />
    </div>
  </el-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '@/utils/request'

const router = useRouter()

// 数据状态
const loading = ref(false)
const tableData = ref([])
const total = ref(0)

// 分页参数
const pageParams = reactive({
  pageNum: 1,
  pageSize: 10
})

// 处理编辑跳转
const handleEdit = (id) => {
  // 跳转到发布页，并带上文章 ID
  router.push(`/admin/publish/${id}`)
}

const goPublish = () => {
  router.push('/admin/publish') // 跳转到发布路由
}

// 核心：请求后端分页接口获取数据
const fetchArticleList = async () => {
  loading.value = true
  try {
    // 1. 修正路径：把 '/api/articles/page' 改成 '/api/articles'
    // 2. 修正参数：把前端的 pageNum/pageSize 映射成后端的 current/size
    const res = await request.get('/api/articles', {
      params: {
        current: pageParams.pageNum,
        size: pageParams.pageSize
      }
    })

    if (res.code === 200) {
      // MyBatis Plus 的 Page 对象返回的数据结构刚好就是 records 和 total
      tableData.value = res.data.records || []
      total.value = res.data.total || 0
    } else {
      ElMessage.error(res.message)
    }
  } catch (error) {
    console.error('获取文章失败', error)
  } finally {
    loading.value = false
  }
}

// 分页条数改变触发
const handleSizeChange = (val) => {
  pageParams.pageSize = val
  fetchArticleList()
}

// 页码改变触发
const handleCurrentChange = (val) => {
  pageParams.pageNum = val
  fetchArticleList()
}

// 真实的删除操作
const handleDelete = (id) => {
  ElMessageBox.confirm('确认要永久删除这篇文章吗？此操作不可逆！', '危险操作', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    // 1. 调用昨晚封装的 axios 发送 DELETE 请求
    try {
      const res = await request.delete(`/api/articles/${id}`)
      if (res.code === 200) {
        ElMessage.success('删除成功')
        // 2. 删除成功后，自动重新拉取一次当前页的数据，刷新表格
        fetchArticleList()
      } else {
        ElMessage.error(res.message)
      }
    } catch (error) {
      console.error('删除请求出错', error)
    }
  }).catch(() => {
    ElMessage.info('已取消删除')
  })
}


// 组件挂载时立刻请求一次数据
onMounted(() => {
  fetchArticleList()
})
</script>

<style lang="scss" scoped>
.header-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  color: #334155;
}
.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>