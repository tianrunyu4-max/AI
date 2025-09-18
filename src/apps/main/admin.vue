<template>
  <div class="admin-page">
    <div class="admin-card">
      <h2 class="title">管理后台（占位页）</h2>
      <p class="desc">当前项目内置的后台入口页面。你可以：</p>
      <ul class="list">
        <li>1. 使用内置路由 /admin 搭建简单管理功能；</li>
        <li>2. 或配置外部后台地址 VITE_ADMIN_URL，让“管理后台”按钮直达你的独立后台。</li>
      </ul>

      <div class="actions">
        <button class="btn" @click="$router.push('/my')">返回我的</button>
        <a class="btn outline" :href="adminUrl" target="_blank" rel="noopener" v-if="isExternal">打开外部后台</a>
      </div>

      <p class="tip" v-if="!isExternal">未配置 VITE_ADMIN_URL，当前使用内置占位页。</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const adminUrl = import.meta.env.VITE_ADMIN_URL || ''
const isExternal = !!adminUrl && /^https?:\/\//.test(adminUrl)
</script>

<style scoped>
.admin-page{
  min-height: 100vh;
  padding: 24px 16px 80px;
  background: linear-gradient(180deg, #FFF9E8 0%, #FFF3CF 100%);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "PingFang SC","Microsoft YaHei", sans-serif;
}
*{ animation:none !important; transition:none !important; text-shadow:none !important; filter:none !important; }
.admin-card{
  max-width: 960px; margin: 0 auto; background:#fff; border:1px solid rgba(0,0,0,0.08);
  box-shadow:0 8px 20px rgba(0,0,0,0.06); border-radius:12px; padding:20px;
}
.title{ font-size:20px; font-weight:700; color:#2b2b2b; margin:0 0 8px; }
.desc{ color:#555; margin:0 0 8px; }
.list{ margin:0 0 16px 16px; color:#555; }
.actions{ display:flex; gap:12px; }
.btn{
  background:#FFC940; color:#1f1f1f; border:1px solid rgba(0,0,0,0.12); border-radius:8px;
  padding:10px 16px; font-weight:600; cursor:pointer; text-decoration:none; display:inline-block;
}
.btn.outline{ background:#fff; }
.tip{ margin-top:12px; color:#888; }
</style>