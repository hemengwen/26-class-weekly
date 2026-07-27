import { Layout, Menu, Typography } from 'antd';
import { EnvironmentOutlined, AlertOutlined, HistoryOutlined } from '@ant-design/icons';
import { useState } from 'react';
import Dashboard from './Dashboard';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const menuItems = [
  { key: 'dashboard', icon: <EnvironmentOutlined />, label: '实时监测' },
  { key: 'history', icon: <HistoryOutlined />, label: '历史数据' },
  { key: 'alerts', icon: <AlertOutlined />, label: '告警管理' },
];

export default function App() {
  const [current, setCurrent] = useState('dashboard');

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <Title level={4} style={{ color: '#fff', margin: 0 }}>
          🌱 智能农业监测系统
        </Title>
      </Header>
      <Layout>
        <Sider width={200}>
          <Menu
            mode="inline"
            selectedKeys={[current]}
            items={menuItems}
            onClick={({ key }) => setCurrent(key)}
            style={{ height: '100%' }}
          />
        </Sider>
        <Content style={{ padding: 24 }}>
          {current === 'dashboard' && <Dashboard />}
          {current === 'history' && <div>历史数据页面（开发中）</div>}
          {current === 'alerts' && <div>告警管理页面（开发中）</div>}
        </Content>
      </Layout>
    </Layout>
  );
}
