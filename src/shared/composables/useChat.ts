// 聊天相关组合式函数
import { ref } from 'vue'
import { supabase } from '../services/supabase'

// 聊天数据
const chatData = ref({
  groups: [] as any[],
  currentGroup: null as any,
  messages: [] as any[]
})

export function useChat() {
  // 获取群组列表
  const listGroups = async () => {
    try {
      const { data, error } = await supabase
        .from('chat_groups')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      
      if (data) {
        chatData.value.groups = data
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 加入群组
  const joinGroup = async (groupId: string) => {
    try {
      const { data, error } = await supabase
        .from('chat_members')
        .insert([
          {
            group_id: groupId,
            user_id: supabase.auth.user()?.id,
            role: 'member'
          }
        ])
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 发送文字消息
  const sendText = async (groupId: string, content: string) => {
    try {
      // 计算过期时间（5分钟后）
      const expireAt = new Date(Date.now() + 5 * 60 * 1000).toISOString()
      
      const { data, error } = await supabase
        .from('chat_messages')
        .insert([
          {
            group_id: groupId,
            user_id: supabase.auth.user()?.id,
            type: 'text',
            content,
            expire_at: expireAt
          }
        ])
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 发送图片消息
  const sendImage = async (groupId: string, imageUrl: string) => {
    try {
      // 计算过期时间（5分钟后）
      const expireAt = new Date(Date.now() + 5 * 60 * 1000).toISOString()
      
      const { data, error } = await supabase
        .from('chat_messages')
        .insert([
          {
            group_id: groupId,
            user_id: supabase.auth.user()?.id,
            type: 'image',
            content: imageUrl,
            expire_at: expireAt
          }
        ])
      
      if (error) throw error
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  // 获取消息列表
  const getMessages = async (groupId: string) => {
    try {
      const { data, error } = await supabase
        .from('chat_messages')
        .select(`
          *,
          profiles(username)
        `)
        .eq('group_id', groupId)
        .order('created_at', { ascending: true })
      
      if (error) throw error
      
      if (data) {
        chatData.value.messages = data
      }
      
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    }
  }

  return {
    chatData,
    listGroups,
    joinGroup,
    sendText,
    sendImage,
    getMessages
  }
}