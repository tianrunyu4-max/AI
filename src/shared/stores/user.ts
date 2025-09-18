// 用户状态存储
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 用户信息
  const userInfo = ref<any>(null)
  const isAuthenticated = ref(false)
  
  // 财务信息
  const balance = ref(0)
  const aiPower = ref(0)
  const totalEarnings = ref(0)
  
  // 网络信息
  const memberLevel = ref('normal')
  const directReferrals = ref(0)
  const inviteCode = ref('')
  
  // 设置用户信息
  const setUserInfo = (user: any) => {
    userInfo.value = user
    isAuthenticated.value = !!user
  }
  
  // 设置财务信息
  const setFinanceInfo = (finance: { balance: number; aiPower: number; totalEarnings: number }) => {
    balance.value = finance.balance
    aiPower.value = finance.aiPower
    totalEarnings.value = finance.totalEarnings
  }
  
  // 设置网络信息
  const setNetworkInfo = (network: { memberLevel: string; directReferrals: number; inviteCode: string }) => {
    memberLevel.value = network.memberLevel
    directReferrals.value = network.directReferrals
    inviteCode.value = network.inviteCode
  }
  
  // 重置用户状态
  const resetUser = () => {
    userInfo.value = null
    isAuthenticated.value = false
    balance.value = 0
    aiPower.value = 0
    totalEarnings.value = 0
    memberLevel.value = 'normal'
    directReferrals.value = 0
    inviteCode.value = ''
  }
  
  return {
    userInfo,
    isAuthenticated,
    balance,
    aiPower,
    totalEarnings,
    memberLevel,
    directReferrals,
    inviteCode,
    setUserInfo,
    setFinanceInfo,
    setNetworkInfo,
    resetUser
  }
})