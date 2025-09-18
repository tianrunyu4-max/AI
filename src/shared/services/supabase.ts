import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

let supabase: SupabaseClient

try {
  if (!url || !anon) {
    console.error('[Supabase] Missing env: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY')
    // 创建一个指向无效URL的受控客户端，避免直接引用报 undefined
    supabase = createClient('https://invalid.local', 'invalid-key')
  } else {
    supabase = createClient(url, anon)
  }
} catch (e) {
  console.error('[Supabase] Failed to init client:', e)
  // 兜底：尽量返回一个占位客户端，避免导入处崩溃
  supabase = createClient('https://invalid.local', 'invalid-key')
}

export { supabase }