import { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Spin } from 'antd';
import { DashboardOutlined, CloudOutlined, SunOutlined, ExperimentOutlined } from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';

interface SensorData {
  nodeId: string;
  temperature: number;
  humidity: number;
  light: number;
  soilMoisture: number;
  timestamp: string;
}

export default function Dashboard() {
  const [data, setData] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟数据（实际项目应从 API 拉取）
    const mockData: SensorData[] = [
      { nodeId: 'node-01', temperature: 28.5, humidity: 65, light: 1200, soilMoisture: 45, timestamp: new Date().toISOString() },
      { nodeId: 'node-02', temperature: 27.8, humidity: 70, light: 980, soilMoisture: 52, timestamp: new Date().toISOString() },
      { nodeId: 'node-03', temperature: 29.1, humidity: 62, light: 1350, soilMoisture: 38, timestamp: new Date().toISOString() },
    ];
    setData(mockData);
    setLoading(false);
  }, []);

  if (loading) return <Spin size="large" />;

  // 温度趋势图配置
  const tempOption = {
    title: { text: '温度趋势 (°C)' },
    xAxis: { type: 'category', data: data.map((d) => d.nodeId) },
    yAxis: { type: 'value' },
    series: [{ data: data.map((d) => d.temperature), type: 'line', smooth: true, areaStyle: {} }],
  };

  // 湿度柱状图配置
  const humidityOption = {
    title: { text: '空气湿度 (%)' },
    xAxis: { type: 'category', data: data.map((d) => d.nodeId) },
    yAxis: { type: 'value', min: 0, max: 100 },
    series: [{ data: data.map((d) => d.humidity), type: 'bar', itemStyle: { color: '#36CFC9' } }],
  };

  return (
    <div>
      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均温度"
              value={data.reduce((s, d) => s + d.temperature, 0) / data.length}
              precision={1}
              suffix="°C"
              prefix={<DashboardOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均湿度"
              value={data.reduce((s, d) => s + d.humidity, 0) / data.length}
              precision={1}
              suffix="%"
              prefix={<CloudOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均光照"
              value={data.reduce((s, d) => s + d.light, 0) / data.length}
              precision={0}
              suffix="lux"
              prefix={<SunOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均土壤湿度"
              value={data.reduce((s, d) => s + d.soilMoisture, 0) / data.length}
              precision={1}
              suffix="%"
              prefix={<ExperimentOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* 图表 */}
      <Row gutter={16}>
        <Col span={12}>
          <Card>
            <ReactECharts option={tempOption} />
          </Card>
        </Col>
        <Col span={12}>
          <Card>
            <ReactECharts option={humidityOption} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
