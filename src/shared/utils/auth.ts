export const usernameToEmail = (username: string) => {
  const clean = (username || '').trim().toLowerCase()
  // 防止非法字符，替换为空格与@等
  const safe = clean.replace(/[^a-z0-9._-]/g, '')
  return `${safe}@local.invalid`
}