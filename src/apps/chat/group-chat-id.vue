<template>
  <div class="group-chat-room">
    <!-- 群组头部 -->
    <div class="chat-header">
      <div class="header-left" @click="$router.back()">
        <i class="back-icon">←</i>
      </div>
      <div class="header-center">
        <div class="group-name">{{ currentGroup.name }}</div>
        <div class="group-members">{{ currentGroup.onlineCount }}人在线</div>
      </div>
      <div class="header-right">
        <i class="menu-icon">⋯</i>
      </div>
    </div>

    <!-- 消息列表 -->
    <div class="message-list" ref="messageListRef">
      <div 
        class="message-item" 
        v-for="message in messages" 
        :key="message.id"
        :class="{ 'self': message.isSelf }"
      >
        <div class="message-avatar">
          <img :src="message.avatar" alt="头像" v-if="message.avatar" />
          <div class="default-avatar" v-else>{{ message.username.charAt(0) }}</div>
        </div>
        <div class="message-content">
          <div class="message-user">{{ message.username }}</div>
          <div class="message-bubble">
            <div class="message-text" v-if="message.type === 'text'">
              {{ message.content }}
            </div>
            <div class="message-image" v-else-if="message.type === 'image'">
              <img :src="message.content" alt="图片" />
            </div>
          </div>
          <div class="message-time">
            {{ formatTime(message.time) }}
            <span class="countdown" v-if="message.expireTime">
              {{ formatCountdown(message.expireTime) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="chat-input">
      <div class="input-tools">
        <i class="tool-icon" @click="showImagePicker = !showImagePicker">📷</i>
      </div>
      <div class="input-container">
        <input 
          type="text" 
          v-model="messageInput"
          placeholder="输入消息..."
          class="message-input"
          @keyup.enter="sendMessage"
        />
        <button class="send-btn" @click="sendMessage" :disabled="!messageInput.trim()">发送</button>
      </div>
    </div>

    <!-- 图片选择器 -->
    <div class="image-picker" v-if="showImagePicker">
      <div class="picker-header">
        <span>选择图片</span>
        <i class="close-icon" @click="showImagePicker = false">✕</i>
      </div>
      <div class="image-grid">
        <div class="image-item" v-for="i in 6" :key="i">
          <div class="image-placeholder">图片{{ i }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 消息输入
const messageInput = ref('')
const showImagePicker = ref(false)

// 消息列表引用
const messageListRef = ref<HTMLElement | null>(null)

// 当前群组信息
const currentGroup = ref({
  id: 1,
  name: '大厅',
  onlineCount: 1245
})

// 消息列表
const messages = ref([
  {
    id: 1,
    username: '用户123',
    avatar: '',
    content: '大家好，欢迎来到大厅！',
    type: 'text',
    time: '14:30',
    expireTime: Date.now() + 5 * 60 * 1000, // 5分钟后过期
    isSelf: true
  },
  {
    id: 2,
    username: '用户456',
    avatar: '',
    content: '你好，很高兴加入这个社区！',
    type: 'text',
    time: '14:32',
    expireTime: Date.now() + 5 * 60 * 1000,
    isSelf: false
  },
  {
    id: 3,
    username: '用户789',
    avatar: '',
    content: '这是AI矿机的收益图表示例',
    type: 'image',
    time: '14:35',
    expireTime: Date.now() + 5 * 60 * 1000,
    isSelf: false
  },
  {
    id: 4,
    username: '用户123',
    avatar: '',
    content: '看起来收益不错啊！',
    type: 'text',
    time: '14:36',
    expireTime: Date.now() + 5 * 60 * 1000,
    isSelf: true
  }
])

// 倒计时定时器
let countdownTimer: number | null = null

// 格式化时间
const formatTime = (time: string) => {
  return time
}

// 格式化倒计时
const formatCountdown = (expireTime: number) => {
  const now = Date.now()
  const diff = expireTime - now
  if (diff <= 0) return '已过期'
  
  const minutes = Math.floor(diff / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

// 发送消息
const sendMessage = () => {
  if (!messageInput.value.trim()) return
  
  const newMessage = {
    id: messages.value.length + 1,
    username: '用户123',
    avatar: '',
    content: messageInput.value,
    type: 'text',
    time: new Date().toTimeString().substring(0, 5),
    expireTime: Date.now() + 5 * 60 * 1000,
    isSelf: true
  }
  
  messages.value.push(newMessage)
  messageInput.value = ''
  
  // 滚动到底部
  scrollToBottom()
}

// 滚动到底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (messageListRef.value) {
      messageListRef.value.scrollTop = messageListRef.value.scrollHeight
    }
  }, 100)
}

// 开始倒计时
const startCountdown = () => {
  countdownTimer = window.setInterval(() => {
    // 在实际实现中，这里会检查消息是否过期并删除
    // 为了演示，我们只更新倒计时显示
  }, 1000) as unknown as number
}

// 清理定时器
onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})

// 组件挂载时
onMounted(() => {
  scrollToBottom()
  startCountdown()
})
</script>

<style scoped>
.group-chat-room {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.header-left {
  cursor: pointer;
}

.back-icon {
  font-size: 20px;
  color: #666;
}

.header-center {
  text-align: center;
  flex: 1;
  margin: 0 16px;
}

.group-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.group-members {
  font-size: 12px;
  color: #999;
}

.header-right {
  cursor: pointer;
}

.menu-icon {
  font-size: 20px;
  color: #666;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.message-item {
  display: flex;
  margin-bottom: 16px;
  max-width: 80%;
}

.message-item.self {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message-avatar {
  width: 36px;
  height: 36px;
  margin: 0 8px;
}

.message-avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.default-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.message-content {
  display: flex;
  flex-direction: column;
}

.message-item:not(.self) .message-content {
  align-items: flex-start;
}

.message-item.self .message-content {
  align-items: flex-end;
}

.message-user {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.message-bubble {
  background: white;
  border-radius: 12px;
  padding: 10px 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  max-width: 100%;
}

.message-item.self .message-bubble {
  background: #667eea;
  color: white;
}

.message-text {
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;
}

.message-image img {
  max-width: 200px;
  max-height: 200px;
  border-radius: 8px;
}

.message-time {
  font-size: 10px;
  color: #999;
  margin-top: 4px;
  display: flex;
  align-items: center;
}

.countdown {
  background: #ffeb3b;
  color: #333;
  border-radius: 8px;
  padding: 2px 6px;
  margin-left: 6px;
  font-weight: bold;
}

.chat-input {
  background: white;
  padding: 12px 16px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

.input-tools {
  display: flex;
  margin-bottom: 8px;
}

.tool-icon {
  font-size: 20px;
  color: #666;
  cursor: pointer;
  margin-right: 12px;
}

.input-container {
  display: flex;
  align-items: center;
}

.message-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  font-size: 14px;
  margin-right: 8px;
  box-sizing: border-box;
}

.send-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 20px;
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
}

.send-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.image-picker {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.close-icon {
  font-size: 20px;
  color: #999;
  cursor: pointer;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 16px;
}

.image-item {
  aspect-ratio: 1;
}

.image-placeholder {
  background: #f0f0f0;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
  font-size: 12px;
}
</style>