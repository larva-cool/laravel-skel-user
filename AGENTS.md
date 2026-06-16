# AGENTS.md

## 项目概述
这是一个基于 Vue 3 + Vite + TypeScript 的会员中心前端项目骨架，面向用户登录、个人资料、账户安全、收货地址、签到、通知公告、登录历史、邀请记录、积分记录、反馈等功能。

## 技术栈
- Vue 3
- Vite
- TypeScript
- Element Plus
- axios
- Vue Router
- Pinia
- SCSS

## 常用命令
```bash
npm run dev
npm run check
npm run lint
npm run build
npm run preview
```

## 目录约定
- `src/api`：按业务域封装接口请求，接口路径以 Apifox MCP/API 文档为准。
- `src/types`：公共 TypeScript 类型。
- `src/stores`：Pinia 状态管理。
- `src/router`：路由定义和鉴权守卫。
- `src/layouts`：页面布局。
- `src/components`：通用组件。
- `src/views`：路由页面。
- `src/styles`：全局样式和变量。

## 环境文件
- `.env.development`：开发环境。
- `.env.test`：测试环境。
- `.env.production`：生产环境。

关键变量：
```env
VITE_APP_NAME=会员中心
VITE_APP_ENV=development
VITE_API_BASE_URL=http://localhost:8000/api
VITE_API_TIMEOUT=15000
```

## API 接入规则
1. 优先读取 `.trae/mcp.json` 中配置的 Apifox MCP/API 文档。
2. API 方法统一放在 `src/api`，页面不直接拼接请求地址。
3. 请求统一经过 `src/api/http.ts`，由 axios 拦截器注入 Token 和处理 401。
4. 业务响应类型统一使用 `src/types/api.ts` 中的 `ApiResponse<T>` 和 `PageResult<T>`。

## 开发规则
- Vue 组件使用 `<script setup lang="ts">`。
- 新页面需同步配置路由和侧边菜单。
- 新接口需补充类型定义并放入对应业务 API 文件。
- 保持组件单一职责，避免在页面中堆积复杂逻辑。
- 提交前运行 `npm run check`、`npm run lint`、`npm run build`。
