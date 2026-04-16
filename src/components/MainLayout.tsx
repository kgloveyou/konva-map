import React, { useState } from 'react';
import { Layout, Select, Input, Button, Tabs } from 'antd';
import { SearchOutlined, PauseCircleOutlined, BellOutlined, HomeOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import MapCanvas from './MapCanvas';
import RobotTable from './RobotTable';
import StatusBar from './StatusBar';
import { robots, routes, equipmentZones, mapConfig } from '../data/mockData';
import { Robot } from '../types';
import './MainLayout.css';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  const handleRobotAction = (action: string, robot: Robot) => {
    console.log(`Robot: ${robot.name}, Action: ${action}`);
  };

  return (
    <Layout className="main-layout">
      {/* 左侧边栏 */}
      <Sider
        width={500}
        collapsedWidth={0}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        className="main-sider"
        trigger={null}
        style={{ borderRight: collapsed ? 'none' : '1px solid #e8e8e8', background: '#fff', overflow: 'hidden' }}
      >
        {!collapsed && (
          <>
            <div className="sider-header">
              <Tabs
                defaultActiveKey="all"
                size="small"
                items={[
                  { key: 'all', label: `全部 ${robots.length}` },
                  { key: 'disconnected', label: '未连接 10' },
                  { key: 'offline', label: '离线 10' },
                  { key: 'abnormal', label: '异常 10' },
                  { key: 'low-battery', label: '低电量 11' },
                ]}
              />
            </div>
            <div className="sider-content">
              <RobotTable robots={robots} />
            </div>
          </>
        )}
      </Sider>

      {/* 折叠按钮 */}
      <div
        className="sider-toggle"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <RightOutlined /> : <LeftOutlined />}
      </div>

      {/* 右侧区域 */}
      <Layout className="right-panel">
        {/* 顶部 Header */}
        <Header className="main-header">
          <div className="header-left">
            {/* <div className="header-logo">
              <HomeOutlined style={{ fontSize: 22, color: '#1890ff' }} />
            </div> */}
            <div className="header-map-select">
              <span className="header-label">地图</span>
              <Select defaultValue="地图01" style={{ width: 100 }}>
                <Select.Option value="地图01">地图01</Select.Option>
                <Select.Option value="地图02">地图02</Select.Option>
              </Select>
            </div>
            <Select defaultValue={10} style={{ width: 60, marginLeft: 16 }}>
              <Select.Option value={10}>10</Select.Option>
              <Select.Option value={20}>20</Select.Option>
            </Select>
            <Input
              placeholder="搜索..."
              prefix={<SearchOutlined />}
              style={{ width: 200, marginLeft: 16 }}
            />
          </div>
          <div className="header-right">
            <Button type="link" icon={<PauseCircleOutlined />}>
              暂停
            </Button>
            {/* <BellOutlined style={{ fontSize: 18, marginLeft: 16, cursor: 'pointer', color: '#666' }} /> */}
          </div>
        </Header>

        {/* 中间画布区域 */}
        <Content className="main-content">
          <div className="canvas-wrapper">
            <MapCanvas
              mapConfig={mapConfig}
              robots={robots}
              routes={routes}
              equipmentZones={equipmentZones}
              onRobotAction={handleRobotAction}
            />
          </div>
        </Content>

        {/* 底部状态栏 */}
        <StatusBar />
      </Layout>
    </Layout>
  );
};

export default MainLayout;
