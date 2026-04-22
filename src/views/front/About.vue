<template>
  <div class="about-container">
    <header class="profile-header">
      <div class="avatar-box">
        <img src="https://i.pinimg.com/736x/75/fe/74/75fe74f1c6e140319032b8258417e019.jpg" alt="徐锐" class="avatar" />
      </div>
      <h1 class="name">徐锐 (Rui)</h1>
      <p class="bio">Code & Create | 用技术探索无限可能</p>
      <div class="tags">
        <el-tag effect="dark" round color="#1e293b" style="border: none;">👨‍💻 27届软工</el-tag>
        <el-tag effect="dark" round color="#3a8ee6" style="border: none;">🤖 AI 热爱者</el-tag>
        <el-tag effect="dark" round color="#10b981" style="border: none;">🐧 Linux 玩家</el-tag>
      </div>
    </header>

    <main class="content-main">
      <el-row :gutter="40">

        <el-col :xs="24" :md="12">
          <el-card shadow="hover" class="card-section">
            <template #header>
              <div class="card-title"><el-icon><DataLine /></el-icon> 技能雷达</div>
            </template>
            <div ref="radarChartRef" class="radar-chart"></div>
          </el-card>

          <el-card shadow="hover" class="card-section contact-card">
            <template #header>
              <div class="card-title"><el-icon><Connection /></el-icon> 联系我</div>
            </template>
            <p><strong>Email:</strong> xurui4304@gmail.com</p>
            <p><strong>GitHub:</strong> github.com/xurui-dev</p>
            <p><strong>目标城市:</strong> 深圳</p>
          </el-card>
        </el-col>

        <el-col :xs="24" :md="12">
          <el-card shadow="hover" class="card-section timeline-card">
            <template #header>
              <div class="card-title"><el-icon><Promotion /></el-icon> 折腾史 (Timeline)</div>
            </template>

            <el-timeline>
              <el-timeline-item timestamp="2026年4月" placement="top" type="primary" size="large">
                <el-card shadow="never" class="timeline-content">
                  <h4>从零手写全栈博客并接入 DeepSeek</h4>
                  <p>打通 Vue3 + SpringBoot 前后端，实现 Markdown 文章管理，并深度嵌入 AI 工作流与常驻悬浮助手。</p>
                </el-card>
              </el-timeline-item>

              <el-timeline-item timestamp="2026年3月" placement="top" type="success">
                <el-card shadow="never" class="timeline-content">
                  <h4>部署 AI Agent 框架 OpenClaw</h4>
                  <p>在 Linux (Ubuntu/WSL) 环境下，完成 AI Agent 部署，探索大模型的本地化与工程化应用。</p>
                </el-card>
              </el-timeline-item>


            </el-timeline>
          </el-card>
        </el-col>

      </el-row>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue' // 注意：改为 from 'vue'
import * as echarts from 'echarts'
import { DataLine, Promotion, Connection } from '@element-plus/icons-vue'

// 获取 DOM 节点的引用
const radarChartRef = ref(null)
let chartInstance = null

// 初始化 ECharts 雷达图
const initChart = () => {
  chartInstance = echarts.init(radarChartRef.value)

  const option = {
    tooltip: { trigger: 'item' },
    radar: {
      indicator: [
        { name: 'Java/Spring Boot', max: 100 },
        { name: 'Vue 3/前端', max: 100 },
        { name: 'Linux/部署', max: 100 },
        { name: '大模型/AI接入', max: 100 },
        { name: 'MySQL/数据库', max: 100 },
        { name: '架构/工程化', max: 100 }
      ],
      shape: 'polygon',
      axisName: { color: '#64748b', fontWeight: 'bold' },
      splitArea: { areaStyle: { color: ['rgba(64, 158, 255, 0.05)', 'rgba(64, 158, 255, 0.1)'] } },
      axisLine: { lineStyle: { color: 'rgba(211, 220, 230, 0.5)' } },
      splitLine: { lineStyle: { color: 'rgba(211, 220, 230, 0.5)' } }
    },
    series: [
      {
        name: '技能熟练度',
        type: 'radar',
        data: [
          {
            value: [85, 75, 80, 90, 70, 75],
            name: '徐锐 (Rui)',
            itemStyle: { color: '#409eff' },
            areaStyle: { color: 'rgba(64, 158, 255, 0.4)' } // 填充蓝色透明
          }
        ]
      }
    ]
  }
  chartInstance.setOption(option)
}

// 监听窗口大小变化，让图表自适应缩放
const handleResize = () => {
  if (chartInstance) chartInstance.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  if (chartInstance) chartInstance.dispose()
})
</script>

<style lang="scss" scoped>
.about-container {
  min-height: 100vh;
  background-color: #f8fafc;
  padding-bottom: 50px;

  .profile-header {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: white;
    padding: 60px 20px;
    text-align: center;
    margin-bottom: 40px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);

    .avatar-box {
      width: 120px;
      height: 120px;
      margin: 0 auto 20px;
      border-radius: 50%;
      padding: 4px;
      background: white;
      box-shadow: 0 8px 16px rgba(0,0,0,0.2);

      .avatar {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
      }
    }

    .name { font-size: 32px; margin: 0 0 10px; letter-spacing: 2px; }
    .bio { font-size: 16px; color: #94a3b8; margin-bottom: 20px; }
    .tags { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
  }

  .content-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;

    .card-section {
      border-radius: 12px;
      border: none;
      margin-bottom: 25px;

      .card-title {
        font-size: 18px;
        font-weight: bold;
        color: #1e293b;
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .radar-chart {
      width: 100%;
      height: 350px;
    }

    .contact-card p {
      margin: 10px 0;
      color: #475569;
      strong { color: #1e293b; display: inline-block; width: 80px; }
    }

    .timeline-card {
      height: 100%; // 让右侧卡片占满
      .timeline-content {
        background-color: #f8fafc;
        border: 1px solid #e2e8f0;
        h4 { margin: 0 0 10px; color: #1e293b; font-size: 16px; }
        p { margin: 0; color: #64748b; font-size: 14px; line-height: 1.6; }
      }
    }
  }
}
</style>