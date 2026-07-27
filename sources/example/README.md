# 智能农业监测系统 — Smart Agriculture Monitor

> 岭创之夏 2026 样例项目 · IoT / 全栈开发

## 项目简介

基于 ESP32 + MQTT + React 的智能农业环境监测平台。实时采集农田温湿度、光照、土壤湿度数据，通过 Web 仪表盘可视化展示，支持阈值告警。

## 快速开始

### 环境要求

- Node.js >= 18
- Arduino IDE 或 PlatformIO（硬件端）
- Mosquitto MQTT Broker

### 安装运行

```bash
# 后端
cd src/backend
npm install
npm run dev

# 前端
cd src/frontend
npm install
npm run dev

# 硬件端
# 使用 Arduino IDE 打开 src/esp32/sensor-node.ino
# 配置 WiFi 和 MQTT 参数后烧录到 ESP32
```

## 项目结构

```
sources/example/
├── README.md                # 本文件
├── src/
│   ├── backend/             # Node.js 后端服务
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── index.ts     # 入口文件
│   │   │   ├── mqtt.ts      # MQTT 客户端
│   │   │   └── routes/
│   │   │       └── api.ts   # API 路由
│   │   └── tsconfig.json
│   ├── frontend/            # React 前端
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── App.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   └── main.tsx
│   │   └── vite.config.ts
│   └── esp32/               # 硬件固件
│       └── sensor-node.ino  # ESP32 传感器节点
├── docs/
│   ├── requirements.md      # 需求分析文档
│   ├── design.md            # 系统设计文档
│   ├── api.md               # API 接口文档
│   └── deployment.md        # 部署运维文档
├── assets/
│   └── .gitkeep
└── .gitignore
```

## 技术栈

| 层级 | 技术 |
|------|------|
| 硬件 | ESP32, DHT11, BH1750, 土壤湿度传感器 |
| 通信 | MQTT (Mosquitto Broker) |
| 后端 | Node.js, TypeScript, Express |
| 数据库 | MySQL, Redis |
| 前端 | React 18, TypeScript, Ant Design, ECharts |
| 部署 | Docker, Nginx |
