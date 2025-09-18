// 财务相关组合式函数
import { ref } from 'vue'
import { supabase } from '../services/supabase'

// 货币符号
const currencySymbol = ref('U')

export function useFinance() {
  // 格式化货币
  const formatCurrency = (amount: number) => {
    return `${amount.toFixed(2)} ${currencySymbol.value}`
  }

  // 转账功能
  const transfer = async (toUser: string, amount: number, type: 'U' | 'POWER' = 'U') => {
    try {
      // 验证转账金额
      const minAmount = type === 'U' ? 10 : 100
      const stepAmount = type === 'U' ? 10 : 100
      
      if (amount < minAmount) {
        throw new Error(`转账金额不能低于${minAmount}${type}`)
      }
      
      if (amount % stepAmount !== 0) {
        throw new Error(`转账金额必须为${stepAmount}的整数倍`)
      }
      
      // 调用后端转账函数
      const { data, error } = await supabase.functions.invoke('transfer', {
        body: { toUser, amount, type }
      })
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 获取转账历史
  const getTransferHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('transfers')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20)
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  return {
    currencySymbol,
    formatCurrency,
    transfer,
    getTransferHistory
  }
}