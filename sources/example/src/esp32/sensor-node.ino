/**
 * 智能农业监测系统 — ESP32 传感器节点
 *
 * 硬件连接：
 * - DHT11 数据引脚 → GPIO 4
 * - BH1750 SDA → GPIO 21, SCL → GPIO 22
 * - 土壤湿度传感器 AO → GPIO 34
 *
 * 使用前请修改 WiFi 和 MQTT 配置
 */

#include <WiFi.h>
#include <PubSubClient.h>
#include <DHT.h>

// ========== 配置区（请修改为实际值） ==========
const char* WIFI_SSID     = "YourWiFiSSID";
const char* WIFI_PASSWORD = "YourWiFiPassword";
const char* MQTT_BROKER   = "192.168.1.100";
const int   MQTT_PORT     = 1883;
const char* NODE_ID       = "node-01";  // 每个节点使用不同的 ID
// ============================================

// 传感器引脚
#define DHTPIN    4
#define SOIL_PIN  34

DHT dht(DHTPIN, DHT11);

WiFiClient espClient;
PubSubClient client(espClient);

unsigned long lastReport = 0;
const unsigned long REPORT_INTERVAL = 60000; // 60秒上报一次

void setup_wifi() {
  Serial.print("连接 WiFi");
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi 已连接");
}

void reconnect_mqtt() {
  while (!client.connected()) {
    Serial.print("连接 MQTT...");
    if (client.connect(NODE_ID)) {
      Serial.println("已连接");
    } else {
      Serial.print("失败, rc=");
      Serial.println(client.state());
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  dht.begin();

  setup_wifi();
  client.setServer(MQTT_BROKER, MQTT_PORT);
}

void loop() {
  if (!client.connected()) {
    reconnect_mqtt();
  }
  client.loop();

  // 定时上报数据
  unsigned long now = millis();
  if (now - lastReport >= REPORT_INTERVAL) {
    lastReport = now;

    float temperature = dht.readTemperature();
    float humidity    = dht.readHumidity();
    int   soilMoisture = analogRead(SOIL_PIN);
    // BH1750 光照读取略，此处使用模拟值演示
    float light = random(500, 1500);

    // 构造 JSON 数据
    char payload[256];
    snprintf(payload, sizeof(payload),
      "{\"nodeId\":\"%s\",\"temperature\":%.1f,\"humidity\":%.1f,\"light\":%.0f,\"soilMoisture\":%d}",
      NODE_ID, temperature, humidity, light, soilMoisture);

    // 通过 MQTT 发布
    char topic[64];
    snprintf(topic, sizeof(topic), "sensors/%s/data", NODE_ID);
    client.publish(topic, payload);

    Serial.print("📤 已上报: ");
    Serial.println(payload);
  }
}
