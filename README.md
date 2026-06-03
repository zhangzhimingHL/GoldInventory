# 黄金库存管理系统

## 项目概述

一个面向黄金珠宝行业的库存与交易管理 Web App，基于 Vue 3 + Vant 4 构建。

---

## 技术栈

| 技术 | 用途 |
|------|------|
| Vue 3.5 | 前端框架（组合式 API + `<script setup>`） |
| Vite 8 | 构建工具 |
| Vue Router 5 | 前端路由 |
| Pinia 3 | 状态管理 |
| Axios 1.14 | HTTP 请求 |
| Vant 4 | 移动端 UI 组件库 |
| TypeScript 6 | 类型系统 |

---

## 项目结构

```
src/
├── main.ts                # 入口：挂载 App、注册插件
├── App.vue                # 根组件：全局样式 + iOS 弹性滚动拦截
├── config/
│   └── api.ts             # API 接口地址集中管理
├── router/
│   └── index.ts           # 路由配置（共 9 个页面）
├── stores/
│   └── counter.ts         # Pinia 示例 store（未使用，可删除）
├── utils/
│   └── request.ts         # Axios 封装（get / post / del）
└── views/
    ├── Home/              # 主页：欢迎卡片 + 统计 + 快捷入口
    ├── Inventory/         # 库存管理：列表 + 新增/编辑/删除弹窗
    ├── Trade/             # 交易管理：列表 + 管理模式 + 详情跳转
    ├── TradeAdd/          # 新增/编辑交易表单
    ├── TradeDetail/       # 交易详情页
    ├── Spec/              # 产品列表 + 删除
    ├── SpecAdd/           # 新增/编辑产品表单
    ├── Customer/          # 客户列表 + 删除
    └── CustomerAdd/       # 新增/编辑客户表单
```

---

## 路由一览

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 主页 |
| `/inventory` | Inventory | 库存管理 |
| `/trade` | Trade | 交易管理 |
| `/trade-add` | TradeAdd | 新增/编辑交易（?id= 为编辑） |
| `/trade-detail` | TradeDetail | 交易详情（?id=） |
| `/spec` | Spec | 产品列表 |
| `/spec-add` | SpecAdd | 新增/编辑产品（?id= 为编辑） |
| `/customer` | Customer | 客户列表 |
| `/customer-add` | CustomerAdd | 新增/编辑客户（?id= 为编辑） |

---

## 页面功能详解

### 1. 主页 (Home)
- 显示欢迎信息、当前日期、操作员姓名
- 统计数据：库存种类数、产品数量
- 4 个快捷入口：新增交易、新增产品、客户管理、交易记录

### 2. 库存管理 (Inventory)
- 列表展示：产品名称、类型、纯度、市场价、总重量、总件数、最后交易时间
- 编辑模式：点击"编辑"按钮进入，可新增、修改、删除库存行项
- 新增库存弹窗：选择物料、输入重量和件数
- 编辑库存弹窗：调整重量和件数
- 删除确认弹窗

### 3. 交易管理 (Trade)
- 列表展示：产品名称、业务类型（进货/卖出/损耗）、时间、金额、重量
- 管理模式：点击"管理"按钮进入，支持勾选批量删除或单独删除
- 点击卡片进入交易详情页

### 4. 新增/编辑交易 (TradeAdd)
- 表单字段：物料选择、业务类型、重量、件数、进货单价、卖出单价、客户选择、备注
- 选择物料后自动填充单价
- `?id=` 参数进入编辑模式

### 5. 交易详情 (TradeDetail)
- 展示交易完整信息
- 通过路由参数 `flowId` 加载数据
- 关联显示客户名称、产品类型

### 6. 产品管理 (Spec)
- 产品列表展示
- 支持删除

### 7. 客户管理 (Customer)
- 客户列表展示
- 支持删除

---

## 核心数据流

```
页面组件 → utils/request.ts → Axios → /api/* (后端) → response → 页面更新
```

- **get(url, params)**：发起 GET 请求
- **post(url, data)**：发起 POST 请求
- API 地址统一在 `config/api.ts` 中管理
- Axios 拦截器自动提取 `response.data`

---

## 可以优化的点

### 🎯 优先级高

1. **Pinia 示例 store 未使用**
   - `src/stores/counter.ts` 是脚手架生成的示例，没有业务用途
   - 建议直接删除

2. **没有统一的类型定义**
   - 各页面大量使用 `any` 类型，失去了 TypeScript 的优势
   - 建议为后端返回的数据结构定义接口，如 `GoldSpec`、`TradeRecord`、`InventoryItem` 等

3. **没有分页和搜索**
   - 列表页（交易、库存、产品、客户）都是全量加载
   - 数据量增大后性能会下降，应加分页参数

4. **删除后没有成功提示**
   - Spec、Customer 页面的删除操作没有 Toast 反馈
   - 建议统一用 `showToast`

### 🎯 优先级中

5. **重复的 UI 模式**
   - 每个页面都有类似的 header + back-button + content-wrapper 结构
   - 可抽成一个布局组件减少重复代码

6. **没有 loading 骨架屏**
   - 只在 Inventory 和 Trade 页面有 loading 状态
   - 统一加载体验的改进空间

7. **编辑模式复用逻辑**
   - SpecAdd、CustomerAdd 等编辑模式下用了假数据填充
   - 缺少拉取单条记录的 API

8. **批量删除性能**
   - Trade 页面批量删除是逐个调 DELETE 接口
   - 如果后端支持，应改为一次性传 ID 数组

### 🎯 优先级低

9. **iOS 适配是运行时 JS 方案**
   - 弹性滚动拦截使用了 touch 事件监听
   - 如果目标 iOS 版本 ≥ 16，可只用 `overscroll-behavior: none`

10. **没有图表可视化**
    - 主页目前只有数字统计，没有趋势图

11. **所有的样式都在单文件组件内**
    - 样式基本都写在每个 Vue 文件的 `<style scoped>` 中
    - 全局样式（App.vue）和页面样式职责清晰，当前阶段够用，不需要额外抽出

---

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建
npm run build
```

后端接口通过 `/api/*` 访问，需确保在 `vite.config.ts` 中配置了代理转发到实际后端服务。