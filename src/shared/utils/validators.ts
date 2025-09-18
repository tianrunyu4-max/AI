// 验证工具函数

// 验证邮箱
export const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// 验证用户名
export const validateUsername = (username: string) => {
  // 用户名长度为3-20个字符，只能包含字母、数字、下划线
  const re = /^[a-zA-Z0-9_]{3,20}$/
  return re.test(username)
}

// 验证密码
export const validatePassword = (password: string) => {
  // 密码长度至少8位，包含字母和数字
  return password.length >= 8 && /[a-zA-Z]/.test(password) && /\d/.test(password)
}

// 验证邀请码
export const validateInviteCode = (inviteCode: string) => {
  // 邀请码为6-10位字母数字组合
  const re = /^[a-zA-Z0-9]{6,10}$/
  return re.test(inviteCode)
}

// 验证转账金额
export const validateTransferAmount = (amount: number, type: 'U' | 'POWER' = 'U') => {
  const minAmount = type === 'U' ? 10 : 100
  const stepAmount = type === 'U' ? 10 : 100
  
  if (amount < minAmount) {
    return {
      valid: false,
      message: `转账金额不能低于${minAmount}${type}`
    }
  }
  
  if (amount % stepAmount !== 0) {
    return {
      valid: false,
      message: `转账金额必须为${stepAmount}的整数倍`
    }
  }
  
  return {
    valid: true,
    message: '金额验证通过'
  }
}

// 验证手机号（中国）
export const validatePhone = (phone: string) => {
  const re = /^1[3-9]\d{9}$/
  return re.test(phone)
}