/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  readonly VITE_SENTRY_DSN?: string
  readonly VITE_BASE_PATH?: string
  // 这里可继续添加你的其他 VITE_ 前缀变量
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}