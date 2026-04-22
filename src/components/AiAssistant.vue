<template>
  <div class="ai-assistant-container">
    <div class="floating-btn" @click="toggleChat" v-show="!isChatOpen">
      <el-icon size="24" color="#fff"><ChatDotRound /></el-icon>
    </div>

    <transition name="el-zoom-in-bottom">
      <el-card class="chat-window" v-show="isChatOpen" shadow="always" :body-style="{ padding: '0px' }">

        <div class="chat-header">
          <div class="header-left">
            <el-icon size="20"><Service /></el-icon>
            <span>Rui's AI 助理</span>
          </div>
          <el-icon class="close-btn" @click="toggleChat"><Close /></el-icon>
        </div>

        <div class="chat-messages" ref="messagesContainer">
          <div
              v-for="(msg, index) in messageList"
              :key="index"
              :class="['message-wrapper', msg.role === 'user' ? 'is-user' : 'is-ai']"
          >
            <div class="avatar">{{ msg.role === 'user' ? '我' : 'AI' }}</div>
            <div class="message-bubble">{{ msg.content }}</div>
          </div>

          <div class="message-wrapper is-ai" v-if="isLoading">
            <div class="avatar">AI</div>
            <div class="message-bubble typing-indicator">
              <span>.</span><span>.</span><span>.</span>
            </div>
          </div>
        </div>

        <div class="chat-input-area">
          <el-input
              v-model="userInput"
              type="textarea"
              :rows="2"
              placeholder="问我任何问题..."
              @keyup.enter.exact="sendMessage"
              resize="none"
          />
          <div class="action-bar">
            <span class="tip">Enter 发送</span>
            <el-button type="primary" size="small" :loading="isLoading" @click="sendMessage">
              发送 <el-icon class="el-icon--right"><Position /></el-icon>
            </el-button>
          </div>
        </div>
      </el-card>
    </transition>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { ChatDotRound, Service, Close, Position } from '@element-plus/icons-vue'
import request from '@/utils/request'
import { ElMessage } from 'element-plus'

const isChatOpen = ref(false)
const isLoading = ref(false)
const userInput = ref('')
const messagesContainer = ref(null)

const messageList = ref([
  { role: 'assistant', content: '你好，我是徐锐的专属 AI 助理。有什么我可以帮你的吗？' }
])

const toggleChat = () => {
  isChatOpen.value = !isChatOpen.value
  if (isChatOpen.value) {
    scrollToBottom()
  }
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const sendMessage = async (e) => {
  if (e) e.preventDefault()

  const text = userInput.value.trim()
  if (!text || isLoading.value) return

  messageList.value.push({ role: 'user', content: text })
  userInput.value = ''
  isLoading.value = true
  scrollToBottom()

  try {
    const res = await request.post('/api/ai/chat', { message: text })
    if (res.code === 200) {
      messageList.value.push({ role: 'assistant', content: res.data })
    } else {
      ElMessage.error(res.message || 'AI 思考时睡着了')
      messageList.value.push({ role: 'assistant', content: '抱歉，我的大脑暂时有点短路（接口报错了）。' })
    }
  } catch (error) {
    ElMessage.error('网络请求失败')
  } finally {
    isLoading.value = false
    scrollToBottom()
  }
}
</script>

<style lang="scss" scoped>
.ai-assistant-container {
  position: fixed;
  bottom: 40px;
  right: 40px;
  z-index: 9999;

  .floating-btn {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #409eff 0%, #3a8ee6 100%);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(64, 158, 255, 0.4);
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);

    &:hover { transform: scale(1.1); }
  }

  .chat-window {
    width: 380px;
    height: 550px;
    display: flex;
    flex-direction: column;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);

    .chat-header {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: white;
      padding: 15px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .header-left { display: flex; align-items: center; gap: 10px; font-weight: bold; font-size: 16px; }
      .close-btn { cursor: pointer; opacity: 0.8; &:hover { opacity: 1; } }
    }

    .chat-messages {
      height: 350px;
      overflow-y: auto;
      padding: 20px;
      background-color: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 20px;

      .message-wrapper {
        display: flex;
        gap: 10px;
        align-items: flex-start;

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
          flex-shrink: 0;
        }

        .message-bubble {
          max-width: 75%;
          padding: 10px 14px;
          border-radius: 12px;
          font-size: 14px;
          line-height: 1.5;
          word-wrap: break-word;
          white-space: pre-wrap;
        }

        &.is-ai {
          .avatar { background-color: #e2e8f0; color: #475569; }
          .message-bubble { background-color: white; color: #1e293b; border-top-left-radius: 4px; box-shadow: 0 2px 5px rgba(0,0,0,0.02); }
        }

        &.is-user {
          flex-direction: row-reverse;
          .avatar { background-color: #409eff; color: white; }
          .message-bubble { background-color: #409eff; color: white; border-top-right-radius: 4px; box-shadow: 0 2px 5px rgba(64,158,255,0.2); }
        }
      }

      .typing-indicator span {
        animation: typing 1.4s infinite both;
        font-weight: bold;
        font-size: 18px;
        &:nth-child(1) { animation-delay: 0s; }
        &:nth-child(2) { animation-delay: 0.2s; }
        &:nth-child(3) { animation-delay: 0.4s; }
      }
    }

    .chat-input-area {
      padding: 15px;
      background-color: white;
      border-top: 1px solid #f1f5f9;
      .action-bar { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; .tip { font-size: 12px; color: #94a3b8; } }
    }
  }
}

@keyframes typing {
  0%, 80%, 100% { opacity: 0; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1.2); }
}
</style>