// 奖金相关组合式函数
import { ref } from 'vue'
import { supabase } from '../services/supabase'

// 奖金数据
const rewardsData = ref({
  totalRewards: 0, // 总奖金
  recentRewards: [] as any[] // 最近奖金记录
})

export function useRewards() {
  // 计算见点奖
  const calculateSeeingReward = async () => {
    try {
      // 调用后端奖金计算函数
      const { data, error } = await supabase.functions.invoke('rewards/calc')
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 获取奖金历史
  const getRewardsHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('earnings')
        .select('*')
        .eq('type', 'reward')
        .order('created_at', { ascending: false })
        .limit(20)
      
      if (error) throw error
      
      if (data) {
        rewardsData.value.recentRewards = data
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 获取总奖金
  const getTotalRewards = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('balance_u')
        .single()
      
      if (error) throw error
      
      if (data) {
        rewardsData.value.totalRewards = data.balance_u || 0
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  return {
    rewardsData,
    calculateSeeingReward,
    getRewardsHistory,
    getTotalRewards
  }
}