# Vue3 Mobile H5 Starter

一个面向移动 H5 业务的 `Vue 3 + Vite + TypeScript` 初始化模板，默认集成路由、状态管理、统一请求层、常用工具函数、`vw` 适配方案和基础工程规范。

## 技术栈

- Vue 3
- Vite
- TypeScript
- Vue Router
- Pinia
- Axios
- ESLint + Prettier
- `postcss-px-to-viewport`

## 快速开始

```bash
npm install
npm run dev
```

## 常用命令

```bash
npm run dev
npm run type-check
npm run lint
npm run build
```

## 目录说明

```text
src
├─ api          接口模块
├─ assets       静态资源
├─ components   通用组件
├─ constants    常量与错误码
├─ hooks        组合式函数
├─ layout       布局组件
├─ router       路由配置
├─ stores       Pinia 状态
├─ styles       全局样式
├─ types        公共类型
├─ utils        工具与请求封装
└─ views        页面
```

## 请求层约定

- 统一从 `src/utils/request` 导出 `request/get/post/put/delete`
- 默认注入 token
- 统一处理业务状态码和 HTTP 异常
- 接口模块统一放在 `src/api`

## 样式适配约定

- 业务样式继续写 `px`
- 构建阶段自动转换为 `vw`
- 默认以 `375` 设计稿宽度为基准
- 边框类属性和 `ignore-` 前缀选择器不会被转换，便于处理 hairline 和第三方样式覆盖

## 环境变量

```bash
VITE_APP_TITLE=Vue3 Mobile H5 Starter
VITE_APP_BASE_API=/api
VITE_APP_REQUEST_TIMEOUT=10000
```
