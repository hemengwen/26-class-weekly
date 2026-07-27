# API 接口文档 — 智能农业监测系统

## 基础信息

- Base URL: `http://localhost:3000/api`
- 请求格式: JSON
- 响应格式: JSON

## 接口列表

### 1. 获取最新传感器数据

```http
GET /api/sensors/latest
```

**响应示例：**

```json
{
  "data": [
    {
      "nodeId": "node-01",
      "temperature": 28.5,
      "humidity": 65,
      "light": 1200,
      "soilMoisture": 45,
      "timestamp": "2026-07-27T08:00:00.000Z"
    }
  ]
}
```

### 2. 查询历史数据

```http
GET /api/sensors/history?nodeId=node-01&start=2026-07-01&end=2026-07-27
```

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| nodeId | string | 否 | 节点编号 |
| start | string | 否 | 开始时间 (ISO 8601) |
| end | string | 否 | 结束时间 (ISO 8601) |

### 3. 上报传感器数据

```http
POST /api/sensors/data
Content-Type: application/json

{
  "nodeId": "node-01",
  "temperature": 28.5,
  "humidity": 65,
  "light": 1200,
  "soilMoisture": 45,
  "timestamp": "2026-07-27T08:00:00.000Z"
}
```

**响应：**

```json
{ "success": true }
```

### 4. 获取告警配置

```http
GET /api/alerts
```

**响应示例：**

```json
{
  "thresholds": {
    "temperature": { "min": 10, "max": 40 },
    "humidity": { "min": 20, "max": 90 },
    "soilMoisture": { "min": 30, "max": 80 }
  },
  "recentAlerts": []
}
```

### 5. 健康检查

```http
GET /health
```

**响应：**

```json
{ "status": "ok", "timestamp": "2026-07-27T08:00:00.000Z" }
```

## 错误码

| 状态码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
