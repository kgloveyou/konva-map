import React from 'react';
import { Table, Tag, Badge } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Robot, RobotStatus, ControlMode } from '../types';

interface RobotTableProps {
  robots: Robot[];
}

const RobotTable: React.FC<RobotTableProps> = ({ robots }) => {
  const columns: ColumnsType<Robot> = [
    {
      title: '编码',
      dataIndex: 'name',
      key: 'name',
      width: 70,
      render: (_, record) => {
        const num = record.id.split('-')[1] || record.id;
        return <span>{num}</span>;
      },
    },
    {
      title: '连接',
      dataIndex: 'status',
      key: 'status',
      width: 70,
      render: (status: RobotStatus) => (
        <Tag color={status === RobotStatus.Normal ? 'default' : 'error'}>
          {status === RobotStatus.Normal ? '已连接' : '未连接'}
        </Tag>
      ),
    },
    {
      title: '工作',
      dataIndex: 'battery',
      key: 'work',
      width: 60,
      render: () => <span style={{ color: '#999' }}>空闲</span>,
    },
    {
      title: '异常',
      dataIndex: 'alarms',
      key: 'alarms',
      width: 60,
      render: (alarms?: Robot['alarms']) => {
        if (!alarms || alarms.length === 0) {
          return <Tag color="success">正常</Tag>;
        }
        return (
          <Badge count={alarms.length} style={{ backgroundColor: '#ff4d4f' }}>
            <span style={{ color: '#ff4d4f' }}>异常</span>
          </Badge>
        );
      },
    },
    {
      title: '定位',
      dataIndex: 'located',
      key: 'located',
      width: 60,
      render: (located?: boolean) => (
        <span style={{ color: located ? '#52c41a' : '#ff4d4f' }}>
          {located ? '已定位' : '未定位'}
        </span>
      ),
    },
    {
      title: '控制',
      dataIndex: 'controlMode',
      key: 'controlMode',
      width: 80,
      render: (mode?: ControlMode) => (
        <span style={{ color: mode === ControlMode.Manual ? '#ff9800' : '#1890ff' }}>
          {mode === ControlMode.Manual ? '手动控制' : '自动调度'}
        </span>
      ),
    },
    {
      title: '电量',
      dataIndex: 'battery',
      key: 'battery',
      width: 60,
      render: (battery: number) => (
        <span style={{ color: battery > 20 ? '#52c41a' : '#ff4d4f' }}>
          {battery}%
        </span>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={robots}
      rowKey="id"
      size="small"
      pagination={false}
      bordered
      className="robot-table"
    />
  );
};

export default RobotTable;
