# 10ETC 快速赚币系统

一个基于 Vue 3 + Netlify + Supabase 的快速赚币系统。

## 技术栈

- **前端框架**: Vue 3 + Vite + TypeScript + Pinia + Vue Router
- **后端服务**: Supabase (Auth + DB + Edge Functions)
- **部署平台**: Netlify (静态托管)

## 项目结构

```
src/
├── apps/
│   ├── main/           # 主要页面
│   │   ├── my.vue      # 我的页面
│   │   ├── transfer.vue # 互转页面
│   │   ├── mining.vue  # AI矿机页面
│   │   ├── rules.vue   # 奖金制度页面
│   │   ├── login.vue   # 登录页面
│   │   ├── register.vue # 注册页面
│   │   ├── subscribe.vue # 订阅会员页面
│   │   └── welcome.vue # 欢迎页面
│   └── chat/           # 聊天相关
│       ├── group-chat.vue    # 群聊列表
│       └── group-chat-id.vue # 群聊房间
├── shared/
│   ├── components/     # 公共组件
│   ├── composables/    # 组合式函数
│   ├── services/       # 服务层
│   ├── stores/         # 状态存储
│   ├── styles/         # 样式文件
│   └── utils/          # 工具函数
├── router/             # 路由配置
└── main.ts             # 入口文件

functions/
├── auth/               # 认证相关函数
│   ├── login.ts        # 用户登录
│   ├── register.ts     # 用户注册
│   └── subscribe.ts    # 订阅会员
├── chat/               # 聊天相关函数
│   └── expire-clean.ts # 消息清理
├── earnings/           # 收益相关函数
│   └── settle.ts       # 收益结算
├── rewards/            # 奖励相关函数
│   └── calc.ts         # 奖励计算
├── transfer/           # 转账相关函数
│   └── index.ts        # 转账处理
└── _shared/            # 共享工具
    └── cors.ts         # CORS配置
```

## 开发环境搭建

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

## 环境变量配置

在项目根目录创建 `.env` 文件，配置以下环境变量：

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_MESSAGE_TTL_MINUTES=5
```

## 功能模块

### 底部导航
- 社群（群聊入口）
- 明细（钱包/收益）
- AI（矿机/产出）
- 会员（订阅入口）
- 我的（个人主页）

### 核心功能
1. **欢迎页面** - 系统介绍和入口引导
2. **登录/注册** - 用户认证系统，需要邀请码注册
3. **我的页面** - 个人中心，显示账户信息和快捷入口
4. **订阅会员** - 付费升级功能，30U一次性付费
5. **互转页面** - U和AI算力的站内转账功能
6. **AI矿机页面** - 算力收益展示和领取
7. **奖金制度页面** - 各种奖励机制说明
8. **群聊页面** - 社区交流功能，支持文字和图片消息

### 后端功能
1. **用户认证** - 注册、登录、会话管理
2. **订阅系统** - 会员升级和邀请码生成
3. **转账功能** - U和AI算力的站内互转
4. **收益结算** - AI矿机每日收益计算
5. **奖励计算** - 见点奖、平级见点奖等复杂奖励机制
6. **聊天系统** - 消息发送和自动清理

## 部署

1. 推送代码到 Git 仓库
2. 在 Netlify 上配置自动部署
3. 设置环境变量
4. 部署后需手动访问 `/setup-db` 函数初始化数据库

## 注意事项

- 消息5分钟自毁机制
- 转账金额必须为指定步长的整数倍
- 奖金计算基于复杂的网络关系
- 所有敏感操作需要身份验证
- 订阅会员需支付30U，获得邀请码后可邀请好友