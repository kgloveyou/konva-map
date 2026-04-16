import React from 'react';
import { Modal, Descriptions, Tag, Button, Space, Divider } from 'antd';
import { Robot, RobotStatus, ControlMode } from '../types';
import './RobotDetail.css';

interface RobotDetailProps {
  robot: Robot | null;
  visible: boolean;
  onClose: () => void;
}

const RobotDetail: React.FC<RobotDetailProps> = ({ robot, visible, onClose }) => {
  if (!robot) return null;

  // 状态标签颜色
  const getStatusColor = (status: RobotStatus) => {
    return status === RobotStatus.Normal ? 'success' : 'error';
  };

  // 控制模式标签
  const getControlModeTag = (mode?: ControlMode) => {
    if (mode === ControlMode.Manual) {
      return <Tag color="orange">手动控制</Tag>;
    }
    return <Tag color="blue">自动调度</Tag>;
  };

  // 定位状态
  const getLocatedTag = (located?: boolean) => {
    return located ? <Tag color="blue">已定位</Tag> : <Tag color="default">未定位</Tag>;
  };

  return (
    <Modal
      title={
        <div className="robot-detail-title">
          <span>{robot.name}</span>
          <Tag color={robot.battery > 20 ? 'green' : 'red'}>{robot.battery}%</Tag>
          <Tag color={getStatusColor(robot.status)}>
            {robot.status === RobotStatus.Normal ? '在线' : '离线'}
          </Tag>
          <Tag>忙碌</Tag>
          <Tag>离场</Tag>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={520}
      className="robot-detail-modal"
    >
      {/* 基本信息 */}
      <Descriptions column={2} size="small" className="robot-detail-descriptions">
        <Descriptions.Item label="点位">{robot.position || '-'}</Descriptions.Item>
        <Descriptions.Item label="坐标">{robot.coordinates || '-'}</Descriptions.Item>
        <Descriptions.Item label="角度">{robot.angle ?? '-'}</Descriptions.Item>
        <Descriptions.Item label="速度">{robot.speed || '-'}</Descriptions.Item>
        <Descriptions.Item label="类型">{robot.robotType || '-'}</Descriptions.Item>
        <Descriptions.Item label="分组">{robot.group || '-'}</Descriptions.Item>
        <Descriptions.Item label="IP">{robot.ip || '-'}</Descriptions.Item>
      </Descriptions>

      <Divider style={{ margin: '12px 0' }} />

      {/* 控制信息 */}
      <Descriptions column={2} size="small" className="robot-detail-descriptions">
        <Descriptions.Item label="控制">{getControlModeTag(robot.controlMode)}</Descriptions.Item>
        <Descriptions.Item label="定位">{getLocatedTag(robot.located)}</Descriptions.Item>
        <Descriptions.Item label="调度">
          <Tag color="blue">自动调度</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="暂停">
          <Tag color={robot.paused ? 'orange' : 'default'}>
            {robot.paused ? '暂停' : '运行'}
          </Tag>
        </Descriptions.Item>
      </Descriptions>

      <Divider style={{ margin: '12px 0' }} />

      {/* 告警信息 */}
      {robot.alarms && robot.alarms.length > 0 && (
        <div className="robot-alarms">
          {robot.alarms.map((alarm, index) => (
            <div key={index} className="robot-alarm-item">
              <Tag color="red">{alarm.code}</Tag>
              <Tag color="orange">{alarm.level}</Tag>
              <span className="alarm-message">{alarm.message}</span>
            </div>
          ))}
        </div>
      )}

      <Divider style={{ margin: '12px 0' }} />

      {/* 任务信息 */}
      {robot.task && (
        <div className="robot-task">
          <div className="task-header">
            <span className="task-title">{robot.task.name}</span>
            <Space>
              <Button size="small">取消</Button>
              <Button size="small" type="primary">详情</Button>
            </Space>
          </div>
          <div className="task-content">
            <span>{robot.task.currentNode}</span>
            <span className="task-progress">{robot.task.progress || ''}</span>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default RobotDetail;
