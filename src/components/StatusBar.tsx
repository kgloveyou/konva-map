import React from 'react';
import './StatusBar.css';

interface StatusBarProps {
  onlineRobots?: number;
  offlineRobots?: number;
  abnormalRobots?: number;
  lowBatteryRobots?: number;
  runningTasks?: number;
  abnormalTasks?: number;
}

const StatusBar: React.FC<StatusBarProps> = ({
  onlineRobots = 10,
  offlineRobots = 10,
  abnormalRobots = 5,
  lowBatteryRobots = 5,
  runningTasks = 200,
  abnormalTasks = 30,
}) => {
  return (
    <div className="status-bar">
      <div className="status-left">
        <span className="status-item">
          机器人{' '}
          <span className="status-label">在线{onlineRobots}</span>
          <span className="status-label">离线{offlineRobots}</span>
          <span className="status-label status-error">异常{abnormalRobots}</span>
          <span className="status-label status-warning">低电量{lowBatteryRobots}</span>
        </span>
      </div>
      <div className="status-right">
        <span className="status-item">
          任务{' '}
          <span className="status-label">执行中{runningTasks}</span>
          <span className="status-label status-error">异常{abnormalTasks}</span>
        </span>
      </div>
    </div>
  );
};

export default StatusBar;
