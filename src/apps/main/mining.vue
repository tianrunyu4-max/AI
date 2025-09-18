<template>
  <div class="mining-page">
    <div class="page-header">
      <h2>AI矿机</h2>
      <p class="page-desc">算力产出，每日定时结算</p>
    </div>

    <!-- 今日收益信息 -->
    <div class="mining-stats">
      <div class="stats-card">
        <div class="stats-label">今日释放率</div>
        <div class="stats-value">{{ releaseRate }}%</div>
        <div class="stats-desc">基础0.5% + 直推加成</div>
      </div>
      
      <div class="stats-card">
        <div class="stats-label">可领收益</div>
        <div class="stats-value">{{ claimableEarnings }} U</div>
        <div class="stats-desc">待领取收益</div>
      </div>
      
      <div class="stats-card">
        <div class="stats-label">累计收益</div>
        <div class="stats-value">{{ totalEarnings }} U</div>
        <div class="stats-desc">历史总收益</div>
      </div>
    </div>

    <!-- 提升释放率提示 -->
    <div class="rate-improvement">
      <div class="improvement-header">
        <i class="icon">📈</i>
        <span class="title">提升释放率</span>
      </div>
      <div class="improvement-content">
        <p>直推{{ directReferrals }}人，提升到{{ nextRate }}%/天，上限2%</p>
        <div class="progress-container">
          <div class="progress-bar">
            <div 
              class="progress-fill" 
              :style="{ width: progressWidth }"
            ></div>
          </div>
          <div class="progress-info">
            <span>当前: {{ releaseRate }}%</span>
            <span>上限: 2.0%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 领取收益按钮 -->
    <div class="claim-section">
      <button 
        class="claim-btn" 
        :disabled="claimableEarnings <= 0"
        @click="handleClaimEarnings"
      >
        领取收益 {{ claimableEarnings }} U
      </button>
      <div class="claim-info">
        领取后收益将入账到您的账户余额
      </div>
    </div>

    <!-- 复购机制 -->
    <div class="recycle-section">
      <div class="section-header">
        <h3>复购机制</h3>
      </div>
      <div class="recycle-info">
        <p>每累计总收益≥350U，自动扣30U计入复购，重启收益周期</p>
        <div class="recycle-progress">
          <div class="progress-text">
            累计收益: {{ totalEarnings }} U / 350 U
          </div>
          <div class="progress-bar">
            <div 
              class="progress-fill" 
              :style="{ width: recycleProgressWidth }"
            ></div>
          </div>
        </div>
        <div class="recycle-status" v-if="willRecycle">
          达到复购条件，下次收益将自动复购
        </div>
      </div>
    </div>

    <!-- 收益记录 -->
    <div class="earnings-history">
      <div class="section-header">
        <h3>收益记录</h3>
      </div>
      <div class="history-list">
        <div 
          class="history-item" 
          v-for="record in earningsHistory" 
          :key="record.id"
        >
          <div class="history-main">
            <div class="history-type">
              <i class="type-icon">{{ getEarningIcon(record.type) }}</i>
              <span>{{ getEarningTypeName(record.type) }}</span>
            </div>
            <div class="history-amount" :class="record.type">
              +{{ record.amount }} U
            </div>
          </div>
          <div class="history-time">
            {{ formatTime(record.time) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// 用户数据
const directReferrals = ref(3) // 直推人数
const releaseRate = ref(1.4) // 当前释放率
const claimableEarnings = ref(28.5) // 可领收益
const totalEarnings = ref(1250.8) // 累计收益

// 收益记录
const earningsHistory = ref([
  { id: 1, type: 'release', amount: 28.5, time: '2023-05-15 00:00' },
  { id: 2, type: 'reward', amount: 10, time: '2023-05-14 14:30' },
  { id: 3, type: 'release', amount: 27.8, time: '2023-05-14 00:00' },
  { id: 4, type: 'release', amount: 27.1, time: '2023-05-13 00:00' },
  { id: 5, type: 'transfer_in', amount: 100, time: '2023-05-12 16:45' }
])

// 计算下一个释放率
const nextRate = computed(() => {
  const next = Math.min(0.5 + (directReferrals.value + 1) * 0.3, 2.0)
  return next.toFixed(1)
})

// 计算进度条宽度
const progressWidth = computed(() => {
  return `${(releaseRate.value / 2.0) * 100}%`
})

// 计算复购进度条宽度
const recycleProgressWidth = computed(() => {
  return `${Math.min((totalEarnings.value / 350) * 100, 100)}%`
})

// 是否将复购
const willRecycle = computed(() => {
  return totalEarnings.value >= 350
})

// 获取收益类型图标
const getEarningIcon = (type: string) => {
  const icons: Record<string, string> = {
    release: '⛏️',
    reward: '🎁',
    transfer_in: '📥'
  }
  return icons[type] || '💰'
}

// 获取收益类型名称
const getEarningTypeName = (type: string) => {
  const names: Record<string, string> = {
    release: '释放收益',
    reward: '奖励收益',
    transfer_in: '转账收入'
  }
  return names[type] || '其他收益'
}

// 格式化时间
const formatTime = (time: string) => {
  return time
}

// 处理领取收益
const handleClaimEarnings = () => {
  if (claimableEarnings.value <= 0) return
  
  // 实际实现中需要调用后端API
  alert(`成功领取 ${claimableEarnings.value} U 收益`)
  
  // 更新数据
  totalEarnings.value += claimableEarnings.value
  claimableEarnings.value = 0
}
</script>

<style scoped>
.mining-page {
  padding: 20px 16px 80px;
  background-color: #f5f7fa;
  min-height: calc(100vh - 60px);
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 20px;
  color: #333;
  margin-bottom: 8px;
}

.page-desc {
  font-size: 14px;
  color: #999;
}

.mining-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stats-card {
  background: white;
  border-radius: 12px;
  padding: 16px 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stats-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.stats-value {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stats-desc {
  font-size: 10px;
  color: #999;
}

.rate-improvement {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
}

.improvement-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.icon {
  font-size: 20px;
  margin-right: 8px;
}

.title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.improvement-content p {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
}

.progress-container {
  margin-top: 12px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
}

.claim-section {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
  text-align: center;
}

.claim-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 12px;
}

.claim-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.claim-info {
  font-size: 12px;
  color: #999;
}

.recycle-section {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
}

.section-header {
  margin-bottom: 16px;
}

.section-header h3 {
  font-size: 16px;
  color: #333;
}

.recycle-info p {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
  line-height: 1.5;
}

.recycle-progress {
  margin-bottom: 12px;
}

.progress-text {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.recycle-status {
  font-size: 12px;
  color: #4caf50;
  font-weight: bold;
  text-align: center;
  margin-top: 8px;
}

.earnings-history {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.history-item {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.history-item:last-child {
  border-bottom: none;
}

.history-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.history-type {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #333;
}

.type-icon {
  font-size: 16px;
  margin-right: 8px;
}

.history-amount {
  font-weight: bold;
}

.history-amount.release {
  color: #2196f3;
}

.history-amount.reward {
  color: #4caf50;
}

.history-amount.transfer_in {
  color: #ff9800;
}

.history-time {
  font-size: 12px;
  color: #999;
}
</style>