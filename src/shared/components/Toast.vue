<template>
  <div class="toast-container">
    <div 
      v-for="toast in toasts" 
      :key="toast.id"
      class="toast"
      :class="toast.type"
      @click="removeToast(toast.id)"
    >
      <div class="toast-content">
        <i class="toast-icon" v-if="toast.type === 'success'">✓</i>
        <i class="toast-icon" v-else-if="toast.type === 'error'">✕</i>
        <i class="toast-icon" v-else-if="toast.type === 'warning'">⚠</i>
        <i class="toast-icon" v-else>ℹ</i>
        <span class="toast-message">{{ toast.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

const toasts = ref<Toast[]>([])

// 显示提示
const showToast = (message: string, type: Toast['type'] = 'info', duration = 3000) => {
  const id = Date.now()
  const toast: Toast = { id, message, type, duration }
  
  toasts.value.push(toast)
  
  // 自动移除
  if (duration > 0) {
    setTimeout(() => {
      removeToast(id)
    }, duration)
  }
}

// 移除提示
const removeToast = (id: number) => {
  const index = toasts.value.findIndex(toast => toast.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

// 成功提示
const showSuccess = (message: string, duration = 3000) => {
  showToast(message, 'success', duration)
}

// 错误提示
const showError = (message: string, duration = 3000) => {
  showToast(message, 'error', duration)
}

// 警告提示
const showWarning = (message: string, duration = 3000) => {
  showToast(message, 'warning', duration)
}

// 信息提示
const showInfo = (message: string, duration = 3000) => {
  showToast(message, 'info', duration)
}

defineExpose({
  showToast,
  showSuccess,
  showError,
  showWarning,
  showInfo
})
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toast {
  padding: 12px 16px;
  border-radius: 8px;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  animation: slideIn 0.3s ease;
  max-width: 300px;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast.success {
  background: linear-gradient(135deg, #4caf50, #81c784);
}

.toast.error {
  background: linear-gradient(135deg, #f44336, #e57373);
}

.toast.warning {
  background: linear-gradient(135deg, #ff9800, #ffb74d);
}

.toast.info {
  background: linear-gradient(135deg, #2196f3, #64b5f6);
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toast-icon {
  font-size: 16px;
  font-weight: bold;
}

.toast-message {
  font-size: 14px;
  flex: 1;
}
</style>