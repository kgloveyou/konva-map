import React from 'react';
import { Line, Text } from 'react-konva';
import type { EquipmentZone } from '../types';

interface EquipmentZoneProps {
  zone: EquipmentZone;
}

const EquipmentZone: React.FC<EquipmentZoneProps> = ({ zone }) => {
  // 将设备区点转换为 Konva Line 需要的数组格式
  const points = zone.points.flatMap(p => [p.x, p.y]);
  
  // 计算设备区中心点用于显示标签
  const centerX = zone.points.reduce((sum, p) => sum + p.x, 0) / zone.points.length;
  const centerY = zone.points.reduce((sum, p) => sum + p.y, 0) / zone.points.length;

  return (
    <>
      {/* 设备区填充 */}
      <Line
        points={points}
        closed
        fill={zone.color || '#00ff00'}
        opacity={zone.opacity || 0.3}
      />
      
      {/* 设备区边框 */}
      <Line
        points={points}
        closed
        stroke={zone.color || '#00ff00'}
        strokeWidth={2}
        dash={[5, 5]}
      />
      
      {/* 设备区名称标签 */}
      <Text
        x={centerX}
        y={centerY}
        text={zone.name}
        fontSize={14}
        fontFamily="Arial"
        fill={zone.color || '#00ff00'}
        align="center"
        offsetX={50}
        offsetY={10}
        width={100}
      />
    </>
  );
};

export default EquipmentZone;
