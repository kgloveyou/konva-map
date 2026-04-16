import React from 'react';
import { Rect, Group, Text } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import { Robot, RobotStatus } from '../types';

interface RobotProps {
  robot: Robot;
  onContextMenu: (e: KonvaEventObject<MouseEvent>, robot: Robot) => void;
}

const RobotComponent: React.FC<RobotProps> = ({ robot, onContextMenu }) => {
  const fillColor = robot.status === RobotStatus.Normal ? '#4caf50' : '#f44336';

  const handleContextMenu = (e: KonvaEventObject<MouseEvent>) => {
    e.evt.preventDefault();
    e.evt.stopPropagation();
    onContextMenu(e, robot);
  };

  return (
    <Group
      x={robot.x}
      y={robot.y}
      rotation={robot.rotation}
      draggable={false}
      onContextMenu={handleContextMenu}
    >
      {/* 机器人主体矩形 */}
      <Rect
        x={-robot.width / 2}
        y={-robot.height / 2}
        width={robot.width}
        height={robot.height}
        fill={fillColor}
        cornerRadius={3}
        stroke="#333"
        strokeWidth={2}
        shadowColor="black"
        shadowBlur={5}
        shadowOpacity={0.3}
      />
      
      {/* 机器人名称标签 */}
      <Text
        x={-robot.width / 2}
        y={-robot.height / 2 - 18}
        text={robot.name}
        fontSize={12}
        fontFamily="Arial"
        fill="#333"
        width={robot.width}
        align="center"
      />
      
      {/* 电量指示 */}
      <Text
        x={-robot.width / 2}
        y={robot.height / 2 + 4}
        text={`${robot.battery}%`}
        fontSize={10}
        fontFamily="Arial"
        fill="#666"
        width={robot.width}
        align="center"
      />
    </Group>
  );
};

export default RobotComponent;
