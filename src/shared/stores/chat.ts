// 聊天状态存储
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChatStore = defineStore('chat', () => {
  // 群组列表
  const groups = ref<any[]>([])
  
  // 当前群组
  const currentGroup = ref<any>(null)
  
  // 消息列表
  const messages = ref<any[]>([])
  
  // 未读消息数
  const unreadCount = ref(0)
  
  // 设置群组列表
  const setGroups = (newGroups: any[]) => {
    groups.value = newGroups
  }
  
  // 添加群组
  const addGroup = (group: any) => {
    groups.value.push(group)
  }
  
  // 设置当前群组
  const setCurrentGroup = (group: any) => {
    currentGroup.value = group
  }
  
  // 设置消息列表
  const setMessages = (newMessages: any[]) => {
    messages.value = newMessages
  }
  
  // 添加消息
  const addMessage = (message: any) => {
    messages.value.push(message)
  }
  
  // 更新未读消息数
  const updateUnreadCount = (count: number) => {
    unreadCount.value = count
  }
  
  // 增加未读消息数
  const incrementUnreadCount = () => {
    unreadCount.value++
  }
  
  // 重置聊天状态
  const resetChat = () => {
    groups.value = []
    currentGroup.value = null
    messages.value = []
    unreadCount.value = 0
  }
  
  return {
    groups,
    currentGroup,
    messages,
    unreadCount,
    setGroups,
    addGroup,
    setCurrentGroup,
    setMessages,
    addMessage,
    updateUnreadCount,
    incrementUnreadCount,
    resetChat
  }
})