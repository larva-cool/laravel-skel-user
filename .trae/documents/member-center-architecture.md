# 会员中心前端项目技术架构

## 1. 架构设计

```mermaid
flowchart TD
  A["Vue 3 应用入口"] --> B["Vue Router 路由层"]
  A --> C["Pinia 状态管理"]
  A --> D["Element Plus UI 层"]
  B --> E["页面视图 Views"]
  E --> F["业务组件 Components"]
  E --> G["API 服务层 src/api"]
  G --> H["Axios 请求实例"]
  H --> I["后端会员 API"]
  J["Apifox MCP API 文档"] --> G
  C --> K["认证 Token 与用户资料"]
  H --> K
```

架构采用前端单页应用模式，API 按业务域拆分封装。Apifox MCP 作为接口文档来源，前端通过 `src/api` 维护与后端接口的类型、路径和调用方法。

## 2. 技术说明
- 前端框架：Vue 3
- 构建工具：Vite
- 开发语言：TypeScript
- UI 组件库：Element Plus
- 网络请求：axios
- 路由管理：Vue Router
- 状态管理：Pinia
- 样式方案：SCSS
- 包管理：优先使用 npm，后续可按团队习惯替换 pnpm/yarn
- 环境配置：`.env.development`、`.env.test`、`.env.production`
- 协作说明：`AGENTS.md` 记录项目结构、命令、约定和 Agent 工作规则

## 3. 推荐目录结构

```text
src/
  api/
    http.ts
    auth.ts
    user.ts
    security.ts
    address.ts
    checkin.ts
    notice.ts
    history.ts
    invite.ts
    points.ts
    feedback.ts
  assets/
  components/
    layout/
    common/
  layouts/
    MemberLayout.vue
  router/
    index.ts
  stores/
    auth.ts
    user.ts
  styles/
    variables.scss
    global.scss
  types/
    api.ts
    user.ts
  views/
    LoginView.vue
    DashboardView.vue
    ProfileView.vue
    SecurityView.vue
    AddressView.vue
    CheckinView.vue
    NoticesView.vue
    LoginHistoryView.vue
    InviteRecordsView.vue
    PointsView.vue
    FeedbackView.vue
  App.vue
  main.ts
```

## 4. 路由定义
| 路由 | 页面 | 权限 | 用途 |
|------|------|------|------|
| `/login` | 登录页 | 公开 | 用户登录 |
| `/` | 会员首页 | 登录 | 会员数据概览与快捷入口 |
| `/profile` | 个人资料 | 登录 | 查看与编辑个人资料 |
| `/security` | 账户安全 | 登录 | 管理密码、手机号、邮箱等安全项 |
| `/addresses` | 收货地址 | 登录 | 管理收货地址 |
| `/checkin` | 签到中心 | 登录 | 签到与查看签到记录 |
| `/notices` | 通知公告 | 登录 | 查看通知和公告 |
| `/login-history` | 登录历史 | 登录 | 查看账号登录记录 |
| `/invites` | 邀请记录 | 登录 | 查看邀请码、邀请链接和邀请奖励 |
| `/points` | 积分记录 | 登录 | 查看积分余额和流水 |
| `/feedback` | 反馈中心 | 登录 | 提交反馈和查看处理状态 |

## 5. API 定义
接口以 Apifox MCP 读取结果为准。当前前端骨架先按业务域预留服务模块，路径使用环境变量 `VITE_API_BASE_URL` 作为基础地址。

### 5.1 通用响应类型
```ts
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}
```

### 5.2 业务接口分组
| 分组 | 文件 | 主要接口 |
|------|------|----------|
| 认证 | `src/api/auth.ts` | 登录、退出、获取当前用户 |
| 用户资料 | `src/api/user.ts` | 获取资料、更新资料 |
| 账户安全 | `src/api/security.ts` | 修改密码、绑定手机号/邮箱 |
| 收货地址 | `src/api/address.ts` | 列表、新增、编辑、删除、默认地址 |
| 签到 | `src/api/checkin.ts` | 签到、签到记录 |
| 通知公告 | `src/api/notice.ts` | 通知列表、公告列表、详情、标记已读 |
| 登录历史 | `src/api/history.ts` | 登录历史分页 |
| 邀请记录 | `src/api/invite.ts` | 邀请信息、邀请记录 |
| 积分记录 | `src/api/points.ts` | 积分概览、积分流水 |
| 反馈 | `src/api/feedback.ts` | 提交反馈、反馈列表 |

## 6. 状态管理设计
| Store | 状态 | 行为 |
|-------|------|------|
| `auth` | `token`、`isAuthenticated` | 登录、退出、恢复登录态、设置 token |
| `user` | `profile` | 获取当前用户、更新用户资料 |

Token 默认存储在 `localStorage`，axios 请求拦截器统一注入 `Authorization: Bearer <token>`；响应拦截器处理未授权状态并跳转登录页。

## 7. 环境变量设计
| 文件 | 用途 | 关键变量 |
|------|------|----------|
| `.env.development` | 本地开发 | `VITE_APP_ENV=development`、`VITE_API_BASE_URL` |
| `.env.test` | 测试环境 | `VITE_APP_ENV=test`、`VITE_API_BASE_URL` |
| `.env.production` | 生产环境 | `VITE_APP_ENV=production`、`VITE_API_BASE_URL` |

建议变量：
```env
VITE_APP_NAME=会员中心
VITE_APP_ENV=development
VITE_API_BASE_URL=http://localhost:8000/api
VITE_API_TIMEOUT=15000
```

## 8. 构建与质量策略
- 使用 TypeScript 保持模块边界清晰。
- API、类型、状态、页面分层维护，避免在页面中直接拼接请求。
- 路由统一配置鉴权元信息。
- 样式以全局变量 + 页面局部样式为主，避免复杂主题系统。
- 初始化后需配置并运行 lint、typecheck、build 验证工程可用性。
