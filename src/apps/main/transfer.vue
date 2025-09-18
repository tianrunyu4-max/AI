<template>
  <div class="transfer-page">
    <div class="page-header">
      <h2>互转</h2>
      <p class="page-desc">站内记账，10U=100Power，无手续费</p>
    </div>

    <!-- 资产类型切换 -->
    <div class="asset-tabs">
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'U' }"
        @click="activeTab = 'U'"
      >
        订阅额度 (U)
      </div>
      <div 
        class="tab-item" 
        :class="{ active: activeTab === 'POWER' }"
        @click="activeTab = 'POWER'"
      >
        AI算力 (Power)
      </div>
    </div>

    <!-- 转账表单 -->
    <div class="transfer-form">
      <div class="form-group">
        <label>收款人用户名</label>
        <input 
          type="text" 
          v-model="transferForm.toUser"
          placeholder="请输入收款人用户名"
          class="form-input"
        />
      </div>

      <div class="form-group">
        <label>转账金额</label>
        <input 
          type="number" 
          v-model="transferForm.amount"
          :placeholder="`请输入转账金额（最低${minAmount}）`"
          class="form-input"
        />
        <div class="amount-hint">
          起转{{ minAmount }}，仅整数倍
        </div>
      </div>

      <div class="balance-info">
        <span>可用余额：</span>
        <span class="balance-amount">{{ availableBalance }} {{ activeTab === 'U' ? 'U' : 'Power' }}</span>
      </div>

      <button 
        class="transfer-btn" 
        :disabled="!canTransfer"
        @click="handleTransfer"
      >
        确认转账
      </button>
    </div>

    <!-- 转账说明 -->
    <div class="transfer-info">
      <h3>转账说明</h3>
      <ul>
        <li>10U = 100Power</li>
        <li>无手续费，仅记账</li>
        <li>起转金额：{{ minAmount }}{{ activeTab === 'U' ? 'U' : 'Power' }}</li>
        <li>转账金额必须为{{ stepAmount }}的整数倍</li>
      </ul>
    </div>

    <!-- 转账记录 -->
    <div class="transfer-history">
      <div class="section-header">
        <h3>转账记录</h3>
      </div>
      <div class="history-list">
        <div 
          class="history-item" 
          v-for="record in transferHistory" 
          :key="record.id"
        >
          <div class="history-main">
            <div class="history-user">
              <span v-if="record.type === 'out'">转给 {{ record.toUser }}</span>
              <span v-else>来自 {{ record.fromUser }}</span>
            </div>
            <div class="history-amount" :class="record.type">
              {{ record.type === 'out' ? '-' : '+' }}{{ record.amount }} {{ record.assetType }}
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

// 当前选中的资产类型
const activeTab = ref<'U' | 'POWER'>('U')

// 转账表单数据
const transferForm = ref({
  toUser: '',
  amount: 0
})

// 用户资产数据
const userBalances = ref({
  U: 1250,
  POWER: 5600
})

// 转账记录
const transferHistory = ref([
  { id: 1, type: 'out', toUser: '用户456', fromUser: '', assetType: 'U', amount: 50, time: '2023-05-14 10:15' },
  { id: 2, type: 'in', toUser: '', fromUser: '用户789', assetType: 'U', amount: 100, time: '2023-05-12 16:45' },
  { id: 3, type: 'out', toUser: '用户123', fromUser: '', assetType: 'POWER', amount: 200, time: '2023-05-10 09:30' },
  { id: 4, type: 'in', toUser: '', fromUser: '用户999', assetType: 'POWER', amount: 500, time: '2023-05-08 14:20' }
])

// 计算最小转账金额
const minAmount = computed(() => {
  return activeTab.value === 'U' ? 10 : 100
})

// 计算步长金额
const stepAmount = computed(() => {
  return activeTab.value === 'U' ? 10 : 100
})

// 计算可用余额
const availableBalance = computed(() => {
  return userBalances.value[activeTab.value]
})

// 是否可以转账
const canTransfer = computed(() => {
  return transferForm.value.toUser.trim() !== '' && 
         transferForm.value.amount >= minAmount.value && 
         transferForm.value.amount <= availableBalance.value &&
         transferForm.value.amount % stepAmount.value === 0
})

// 格式化时间
const formatTime = (time: string) => {
  return time
}

// 处理转账
const handleTransfer = () => {
  if (!canTransfer.value) return
  
  // 实际实现中需要调用后端API
  alert(`转账成功：${transferForm.value.amount} ${activeTab.value} 给 ${transferForm.value.toUser}`)
  
  // 重置表单
  transferForm.value.toUser = ''
  transferForm.value.amount = 0
}
</script>

<style scoped>
.transfer-page {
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

.asset-tabs {
  display: flex;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 16px 0;
  font-size: 14px;
  color: #999;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.transfer-form {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
}

.amount-hint {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.balance-info {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 20px;
}

.balance-amount {
  font-weight: bold;
  color: #667eea;
}

.transfer-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
}

.transfer-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.transfer-info {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
}

.transfer-info h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 12px;
}

.transfer-info ul {
  padding-left: 20px;
}

.transfer-info li {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.transfer-history {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-header {
  margin-bottom: 16px;
}

.section-header h3 {
  font-size: 16px;
  color: #333;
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

.history-user {
  font-size: 14px;
  color: #333;
}

.history-amount {
  font-weight: bold;
}

.history-amount.out {
  color: #f44336;
}

.history-amount.in {
  color: #4caf50;
}

.history-time {
  font-size: 12px;
  color: #999;
}
</style>