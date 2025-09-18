// AI矿机相关组合式函数
import { ref } from 'vue'
import { supabase } from '../services/supabase'

// 矿机数据
const miningData = ref({
  releaseRate: 0.5, // 基础释放率
  claimableEarnings: 0, // 可领取收益
  totalEarnings: 0, // 累计收益
  directReferrals: 0 // 直推人数
})

export function useMining() {
  // 计算当前释放率
  const calculateRate = (directReferrals: number) => {
    const baseRate = 0.5 // 基础释放率
    const incPerReferral = 0.3 // 每个直推增加的释放率
    const maxRate = 2.0 // 最大释放率
    
    return Math.min(baseRate + directReferrals * incPerReferral, maxRate)
  }

  // 结算收益
  const settleEarnings = async () => {
    try {
      // 调用后端结算函数
      const { data, error } = await supabase.functions.invoke('earnings/settle')
      
      if (error) throw error
      
      // 更新本地数据
      if (data?.claimableEarnings) {
        miningData.value.claimableEarnings = data.claimableEarnings
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 领取收益
  const claimEarnings = async () => {
    try {
      // 调用后端领取收益函数
      const { data, error } = await supabase.functions.invoke('earnings/claim')
      
      if (error) throw error
      
      // 更新本地数据
      if (data?.claimedAmount) {
        miningData.value.claimableEarnings -= data.claimedAmount
        miningData.value.totalEarnings += data.claimedAmount
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 获取矿机数据
  const getMiningData = async () => {
    try {
      // 从数据库获取用户矿机数据
      const { data, error } = await supabase
        .from('profiles')
        .select('ai_power, direct_referrals')
        .single()
      
      if (error) throw error
      
      if (data) {
        miningData.value.directReferrals = data.direct_referrals || 0
        miningData.value.releaseRate = calculateRate(data.direct_referrals || 0)
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  return {
    miningData,
    calculateRate,
    settleEarnings,
    claimEarnings,
    getMiningData
  }
}