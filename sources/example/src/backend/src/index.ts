import express from 'express';
import cors from 'cors';
import { connectMQTT, subscribeToTopics } from './mqtt.js';
import { apiRouter } from './routes/api.js';

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// API 路由
app.use('/api', apiRouter);

// 健康检查
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务
async function start() {
  // 连接 MQTT Broker
  await connectMQTT();
  subscribeToTopics();

  app.listen(PORT, () => {
    console.log(`🌱 智能农业监测后端服务启动，端口: ${PORT}`);
  });
}

start().catch(console.error);
