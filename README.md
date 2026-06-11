# A股市场信息汇总平台 · 盘前 / 盘中 / 盘后

一个基于 **React 18 + TypeScript + Vite + Tailwind CSS + Node.js + Express** 的全栈股票行情演示平台。包含主要指数、个股排行、K线/分时图、自选股管理，以及针对 A 股交易时段的三时段（盘前/盘中/盘后）数据汇总。

> ⚠️ 本项目默认使用 **Mock 数据**，用于演示前后端架构与 UI 交互。数据来源（Akshare / Tushare / Polygon 等）的接入方式见下文。

---

## 功能特性

- 🏠 **市场总览**：上证指数、深证成指、创业板指、沪深 300 等主要指数卡片
- 📈 **涨幅榜 / 跌幅榜 / 成交额榜**：热门股快速定位
- 📊 **股票列表**：支持按涨跌幅、成交量、成交额、换手率、振幅排序，支持代码/名称搜索
- 📉 **股票详情页**：
  - **盘前**（集合竞价 09:15-09:25）：撮合参考价、撮合量、买卖力度分布、竞价异动
  - **盘中**（连续竞价 09:30-11:30 / 13:00-15:00）：五档盘口、主力/散户资金流、涨跌停标识
  - **盘后**（复盘 15:00-15:30）：当日关键指标、大宗交易、龙虎榜席位
  - 交互式 **K线图**（日/周/月 + MA5/MA20 + 成交量柱）
  - **分时图**（价格 + 均价 + 涨跌幅双坐标）
- ⭐ **自选股管理**：基于 `localStorage`，支持一键添加/移除，自动刷新行情
- ⏱️ **30 秒自动刷新**：前端页面自动轮询后端 API

---

## 目录结构

```
.
├── package.json               # 根 package (workspaces)
├── backend/
│   ├── package.json
│   └── src/
│       ├── index.js           # Express 服务器（默认端口 3001）
│       └── data.js            # Mock 数据层（在此处替换为真实数据源）
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── api.ts             # axios 封装
        ├── types.ts           # 类型定义
        ├── utils.ts           # 格式化工具
        ├── context/
        │   └── WatchlistContext.tsx
        ├── components/
        │   └── Header.tsx
        └── pages/
            ├── Home.tsx
            ├── StockList.tsx
            ├── StockDetail.tsx
            └── Watchlist.tsx
```

---

## 快速启动

### 方式 1：一键启动前后端（推荐）

```bash
# 1. 安装依赖（根目录会同时安装前后端）
npm install

# 2. 同时启动后端 (:3001) 和前端 (:5173)
npm run dev
```

然后打开 <http://localhost:5173>。

### 方式 2：分别启动

```bash
# 终端 1：启动后端
npm run dev --workspace=backend

# 终端 2：启动前端
npm run dev --workspace=frontend
```

---

## 接入真实数据源

后端所有行情数据集中在 `backend/src/data.js`，你只需把对应的函数（`getIndices` / `getStockList` / `getStockDetail` / `getStockKline` / `getStockTick`）替换为真实 API 调用即可。

### 选项 A：Python Akshare（国内 A 股免费数据）

1. 安装 Python 3.9+ 并 `pip install akshare`
2. 写一个独立的 Python HTTP 服务（FastAPI / Flask），把 `data.js` 改为向它请求

### 选项 B：Tushare Pro（免费 + 付费，需 token）

1. 在 <https://tushare.pro> 注册拿到 token
2. 通过 Python `tushare.pro_bar` / `daily_basic` 等接口获取数据，然后在 Node.js 端 HTTP 调用

### 选项 C：Polygon / Finnhub（美股为主，有免费套餐）

直接在 Node.js 里用 axios 调用 REST API 即可。

> 提示：替换 `backend/src/data.js` 中函数时，保持返回 JSON 结构与前端 `frontend/src/types.ts` 中定义一致，无需改动前端。

---

## 技术栈

| 模块 | 技术 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS 3 |
| 图表 | ECharts (echarts-for-react) |
| 路由 | React Router v6 |
| 状态管理 | React Context + localStorage |
| 后端 | Node.js (ESM) + Express 4 + CORS |
| HTTP 客户端 | Axios |

---

## A 股交易时段参考（用于"盘前/盘中/盘后"划分）

| 时段 | 时间 | 主要数据 |
|------|------|---------|
| 盘前 | 09:15 – 09:25 | 集合竞价，撮合价、撮合量、买卖比、撤单量 |
| 盘中 | 09:30 – 11:30 / 13:00 – 15:00 | 连续竞价，五档盘口、分时走势、资金流向 |
| 盘后 | 15:00 – 15:30+ | 收盘价、成交总量、龙虎榜、大宗交易 |

---

## 免责声明

本项目为教学与架构演示用途，**所有行情数据为模拟生成**，**不可作为投资建议**。接入真实数据源后请遵守对应平台的使用协议与本地金融信息服务相关法律法规。
