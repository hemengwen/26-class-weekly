import mqtt from 'mqtt';

const MQTT_BROKER = process.env.MQTT_BROKER || 'mqtt://localhost:1883';
let client: mqtt.MqttClient;

/**
 * 连接 MQTT Broker
 */
export async function connectMQTT(): Promise<void> {
  return new Promise((resolve, reject) => {
    client = mqtt.connect(MQTT_BROKER);

    client.on('connect', () => {
      console.log('✅ MQTT Broker 已连接');
      resolve();
    });

    client.on('error', (err) => {
      console.error('❌ MQTT 连接失败:', err.message);
      reject(err);
    });
  });
}

/**
 * 订阅传感器主题
 */
export function subscribeToTopics(): void {
  // 订阅所有传感器节点的数据主题
  client.subscribe('sensors/+/data', (err) => {
    if (err) {
      console.error('订阅失败:', err.message);
    } else {
      console.log('📡 已订阅传感器数据主题');
    }
  });
}

/**
 * 获取 MQTT 客户端实例
 */
export function getMQTTClient(): mqtt.MqttClient {
  return client;
}
