import { Router, Request, Response } from 'express';

export const apiRouter = Router();

// 模拟数据存储（生产环境应使用数据库）
const sensorData: SensorRecord[] = [];

interface SensorRecord {
  nodeId: string;
  temperature: number;
  humidity: number;
  light: number;
  soilMoisture: number;
  timestamp: string;
}

/**
 * GET /api/sensors/latest
 * 获取最新传感器数据
 */
apiRouter.get('/sensors/latest', (_req: Request, res: Response) => {
  // 每个节点返回最新一条
  const latest: Record<string, SensorRecord> = {};
  for (const record of sensorData) {
    if (
      !latest[record.nodeId] ||
      record.timestamp > latest[record.nodeId].timestamp
    ) {
      latest[record.nodeId] = record;
    }
  }
  res.json({ data: Object.values(latest) });
});

/**
 * GET /api/sensors/history?nodeId=xxx&start=xxx&end=xxx
 * 查询历史数据
 */
apiRouter.get('/sensors/history', (req: Request, res: Response) => {
  const { nodeId, start, end } = req.query;

  let filtered = sensorData;
  if (nodeId) {
    filtered = filtered.filter((r) => r.nodeId === nodeId);
  }
  if (start) {
    filtered = filtered.filter((r) => r.timestamp >= (start as string));
  }
  if (end) {
    filtered = filtered.filter((r) => r.timestamp <= (end as string));
  }

  res.json({ data: filtered.slice(-1000) }); // 最多返回1000条
});

/**
 * POST /api/sensors/data
 * 接收传感器上报数据（由 MQTT subscriber 调用写入）
 */
apiRouter.post('/sensors/data', (req: Request, res: Response) => {
  const record: SensorRecord = {
    nodeId: req.body.nodeId,
    temperature: req.body.temperature,
    humidity: req.body.humidity,
    light: req.body.light,
    soilMoisture: req.body.soilMoisture,
    timestamp: req.body.timestamp || new Date().toISOString(),
  };
  sensorData.push(record);
  res.status(201).json({ success: true });
});

/**
 * GET /api/alerts
 * 获取告警配置和记录
 */
apiRouter.get('/alerts', (_req: Request, res: Response) => {
  res.json({
    thresholds: {
      temperature: { min: 10, max: 40 },
      humidity: { min: 20, max: 90 },
      soilMoisture: { min: 30, max: 80 },
    },
    recentAlerts: [],
  });
});
