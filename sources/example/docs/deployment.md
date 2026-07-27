# 部署运维文档 — 智能农业监测系统

## Docker 部署

### 前提条件

- Docker >= 24.0
- Docker Compose >= 2.0

### 快速部署

```bash
# 1. 克隆代码
git clone https://github.com/binbatlab/26-class-weekly.git
cd 26-class-weekly/sources/example

# 2. 构建并启动
docker compose up -d

# 3. 查看运行状态
docker compose ps

# 4. 查看日志
docker compose logs -f
```

### 服务端口

| 服务 | 端口 | 说明 |
|------|------|------|
| 后端 API | 3000 | Express.js 服务 |
| 前端 | 80 | Nginx 静态托管 |
| MQTT Broker | 1883 | Mosquitto |
| MySQL | 3306 | 业务数据库 |
| Redis | 6379 | 缓存服务 |

### 环境变量

后端服务通过 `.env` 文件配置：

```bash
# .env
PORT=3000
MQTT_BROKER=mqtt://mosquitto:1883
DB_HOST=mysql
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart_agriculture
REDIS_URL=redis://redis:6379
```

### 更新部署

```bash
# 拉取最新代码
git pull origin main

# 重新构建并启动
docker compose up -d --build
```

## 手动部署

### 后端

```bash
cd src/backend
npm install
npm run build
npm start
```

### 前端

```bash
cd src/frontend
npm install
npm run build
# 将 dist/ 目录托管到 Nginx
```

### MQTT Broker

```bash
# macOS
brew install mosquitto
brew services start mosquitto

# Linux
sudo apt install mosquitto
sudo systemctl start mosquitto
```

## 监控

- 后端健康检查: `GET /health`
- MQTT 连接状态: 查看后端日志 `docker compose logs backend`
- 数据库状态: `docker compose exec mysql mysqladmin ping`
