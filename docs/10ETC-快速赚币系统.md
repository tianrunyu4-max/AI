# 10个ETC 快速赚币系统（Vue 3 + Netlify + Supabase）

## 目标

用最少功能、最快体验上线，聚焦"奖金制度 + AI矿机"两大核心
群聊极简：仿微信，仅文字/图片，消息5分钟自毁；后端建群与转让；前端仅管理设置
前后端一体化：前端 Vue 3 + Netlify；后端与数据用 Supabase（Auth + DB + Edge Functions）

## 一、产品概览

单位：U（不出现USDT文案）；无充值/提现，场外兑付；站内仅互转与记账

### 账户与等级：
- 普通用户：仅浏览
- 订阅会员（Member）：支付订阅后激活，获得邀请码
- VIP：直推≥3个付费会员自动升VIP（也可由管理员调级）

### 邀请与关系：
注册需"用户名+密码+邀请码"；仅付费会员拥有邀请码；树状网体自动形成

### 互转（站内记账）：
- 两种资产：订阅额度（U）与AI算力（Power）
- 汇率与阈值：10 U = 100 Power；起转10U/100Power；仅整数倍；无手续费

### AI矿机：
- 算力产出基础释放率0.5%/天，直推人数提升释放率，最高2.0%/天（例：每多直推1人+0.3%直到上限）
- 每日定时结算至"可领收益"；用户手动"领取收益"入账
- 复购机制：每累计总收益≥350U，自动扣30U计入复购，重启收益周期（可配置）

### 奖金制度（简化、易懂、可落地）：
- 见点奖：在"你的网体"新增付费会员时，向上5级，每级2U（持有网体者才能拿见点）
- 平级见点：你有网体，且你的直推也拥有网体时，你对其网体新增同样拿向上5级每级2U
- 分红奖：直推人数达到门槛（1人/2人），参与当日新增业绩池的分红（比例可配）

### 群聊：
- 后端建群，容量上限50000人，群可转让
- 前端仅群管理设置（改名、头像、公告、禁言开关、管理员设置）
- 消息类型仅文字与图片；每条消息5分钟自毁（前端倒计时 + 后端到期清理）
- 群类型：大厅/会员/VIP/网体/系统公告（仅控制可见与加入门槛）

## 二、页面与信息架构（布局与美感指引）

### 顶部统一：
浅色背景 + 白色卡片 + 12–16px圆角 + 轻阴影；主色建议 #667eea

### 底部导航（4–5项）：
- 社群（群聊入口）
- 明细（或钱包/收益）
- AI（矿机/产出）
- 我的（个人主页）

### 核心页面

#### 我的（/my）
- 胶囊余额（U）+ 头像
- KPI三卡：账户余额(U)/AI算力/总收益(U)
- 快捷入口（四宫格）：互转、群聊、制度、邀请/推广
- 我的邀请码（复制）
- 最近活动（领取、互转、奖励）

#### 互转（/transfer）
- Tab：订阅额度U / AI算力
- 表单：收款人用户名、金额校验（整倍、起点）
- 说明：10U=100Power，无手续费，仅记账
- 本地/服务端写入转账记录（用于演示/统计）

#### AI矿机（/mining）
- 今日释放率、可领收益、累计收益
- 提升释放率提示（"直推X人，提升到Y%/天，上限2%"）
- 领取收益按钮（成功后入"账户余额"）

#### 网络/团队（/network）
- 直推列表 + 统计
- 网体概览（你的网体/团队业绩）

#### 奖金制度（/rules）
- 以卡片化图文说明上面的"见点/平级见点/分红/复购/释放率"规则，强调可配置参数

#### 群聊（/group-chat）
- 群列表：卡片式，显示头像、名称、简介、在线人数、未读徽标
- 进入房间：消息气泡（左灰右主色），输入框 + 相册图标上传图片
- 每条消息右上角小倒计时（5分钟），到点淡出 + 删除

## 三、业务规则（可配置参数）

### 单位与阈值：
- currency = U
- powerRate = 10U:100Power
- minU = 10；minPower = 100；stepU = 10；stepPower = 100

### 会员：
- subscribeFee = 30U（默认）
- vipThreshold = 3 直推付费人数

### 释放率：
- baseRate = 0.5%/day；incPerReferral = 0.3%/day；maxRate = 2.0%/day

### 奖金：
- seeingLevels = 5；seeingPerLevel = 2U
- peerSeeingLevels = 5；peerSeeingPerLevel = 2U
- dividend: { threshold1=1, threshold2=2, poolRate=可配 }

### 复购：
- recycleTrigger = 每累计350U收益扣30U复购；触发后清零累计、重启周期

### 群聊：
- maxMembers = 50000
- messageTTL = 5分钟（前端倒计时 + 后端到期清理）
- media = ['text','image']

## 四、数据模型（Supabase Schema 概览）

```
profiles
id(uuid), username, member_level('normal'|'member'|'vip'), balance_u numeric, ai_power numeric, invite_code, direct_referrals int, created_at

transfers
id, from_user, to_user, type('U'|'POWER'), amount numeric, created_at

earnings
id, user_id, type('release'|'reward'|'transfer_in'), amount numeric, created_at

network_relations
id, user_id, parent_id, depth int, created_at

chat_groups
id, name, type('global'|'member'|'vip'|'network'|'system'), owner_id, capacity int, transferable bool, created_at

chat_members
group_id, user_id, role('owner'|'admin'|'member'), joined_at

chat_messages
id, group_id, user_id, type('text'|'image'), content(text|url), created_at, expire_at
```

## 五、后端逻辑（Supabase Edge Functions）

### transfer
校验用户与额度、支持 U 与 POWER 两种类型的互转；写转账与余额/算力变更记录（演示环境可直接放行）

### earnings/settle
每日批量计算释放：rate = min(baseRate + directReferrals*incPerReferral, maxRate)
生成待领取收益记录；用户点击"领取"转入余额

### rewards/calc
见点/平级见点/分红逻辑；基于 network_relations 与当日订单/新增业绩

### chat/expire-clean
定时清理 chat_messages 中 expire_at < now() 的消息（与前端倒计时一致）

## 六、前端实现（Vue 3）

### 技术
Vue 3 + Vite + TypeScript + Pinia + Vue Router
部署：Netlify（静态）+ Supabase（Auth/DB/Edge）

### 目录建议
- src/apps/main：/my /transfer /mining /network /rules
- src/apps/chat：/group-chat /group-chat/:id
- src/shared：components、composables（格式化、auth、api）、services（supabase）、styles

### 关键组合函数
- useAuth：currentUser、login/register/logout、membershipLevel
- useFinance：formatCurrency/currencySymbol、transfer、history
- useMining：rate计算、settle/claim
- useRewards：见点/平级见点/分红的前端读表与展示
- useChat：listGroups/join/sendText/sendImage；前端倒计时隐藏；服务失败使用本地 mock

### UI 风格
浅色背景、白卡片、圆角12–16px、轻阴影；主色 #667eea、强调紫 #764ba2
列表卡信息层级：标题-描述-元信息（人数/未读/时间）
动效：消息自毁前2秒轻微渐隐

## 七、上线流程（Netlify + Supabase）

### 本地
- npm ci
- npm run build（Vite）
- dist 目录即发布资源；单页重写：_redirects -> "/* /index.html 200"

### Supabase
- 创建项目，开启 Auth（Email/Password），导入上面 Schema（migrations）
- 配置 Edge Functions：transfer、earnings/settle、rewards/calc、chat/expire-clean（定时器）

### 环境变量（Netlify）
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY
- VITE_MESSAGE_TTL_MINUTES=5

### 验收清单
- /my 指标渲染、复制邀请码
- /transfer 校验与记录
- /mining 领取流程
- /rules 文案
- /group-chat 文字/图片发送与5分钟自毁可见
- Edge Functions 定时任务运行正常（或先本地 mock）

## 八、未来增强（不影响当前上线）

- 群聊图片走 Supabase Storage（签名URL，5分钟后自动失效）
- WebSocket 实时消息（Supabase Realtime 或自建WS）
- 多语言（中/英）
- 管理后台（额度调整、群转让审核、公告发布）