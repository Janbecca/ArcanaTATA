# 夜色灵视 · ArcanaTATA

神秘风格的塔罗占卜 Web App 原型，包含完整的抽牌流程与 AI Mock 解牌体验。

## ✨ 核心特性

- 仪式感十足的抽牌流程：洗牌 → 摊牌 → 抽牌 → 牌阵展示
- 多个牌阵配置（单张 / 三张 / 五张），支持随机正逆位
- Framer Motion 加持的沉浸式动效与黑金视觉
- Mock AI 接口，输出结构化的中文解牌报告
- 历史记录存储与详情查看

## 🛠️ 技术栈

- Vite + React + TypeScript
- Tailwind CSS（自定义神秘配色与光影效果）
- Framer Motion（洗牌、翻牌、飞牌动画）
- Zustand（全局状态 / 历史记录）

## 📦 本地开发

```bash
npm install
npm run dev
```

开发服务器默认运行在 `http://localhost:5173`。

## 📁 目录结构

```
src/
├── api/              # Mock AI 接口
├── components/       # Button、TarotCard 等基础组件
├── data/             # 牌阵配置 & 塔罗牌数据
├── features/         # （预留）按功能拆分
├── pages/            # 首页、抽牌房、AI 解牌、历史记录等
├── store/            # Zustand 状态管理
├── types/            # TypeScript 类型定义
└── utils/            # 洗牌 / 抽牌等工具方法
```

## 📜 许可证

MIT
