import React from 'react';
import { Line, Text } from 'react-konva';
import { Route } from '../types';

interface RouteLineProps {
  route: Route;
}

const RouteLine: React.FC<RouteLineProps> = ({ route }) => {
  // 将路线点转换为 Konva Line 需要的数组格式 [x1, y1, x2, y2, ...]
  const points = route.points.flatMap(p => [p.x, p.y]);
  
  // 计算路线中点用于显示标签
  const midIndex = Math.floor(route.points.length / 2);
  const midPoint = route.points[midIndex];

  return (
    <>
      {/* 路线线条 */}
      <Line
        points={points}
        stroke={route.color || '#0066ff'}
        strokeWidth={route.width || 3}
        lineCap="round"
        lineJoin="round"
        dash={[10, 5]}
      />
      
      {/* 起点标记 */}
      <Line
        points={[route.points[0].x - 5, route.points[0].y, route.points[0].x + 5, route.points[0].y]}
        stroke={route.color || '#0066ff'}
        strokeWidth={2}
      />
      <Line
        points={[route.points[0].x, route.points[0].y - 5, route.points[0].x, route.points[0].y + 5]}
        stroke={route.color || '#0066ff'}
        strokeWidth={2}
      />
      
      {/* 终点标记 */}
      <Line
        points={[route.points[route.points.length - 1].x - 5, route.points[route.points.length - 1].y, route.points[route.points.length - 1].x + 5, route.points[route.points.length - 1].y]}
        stroke={route.color || '#0066ff'}
        strokeWidth={2}
      />
      <Line
        points={[route.points[route.points.length - 1].x, route.points[route.points.length - 1].y - 5, route.points[route.points.length - 1].x, route.points[route.points.length - 1].y + 5]}
        stroke={route.color || '#0066ff'}
        strokeWidth={2}
      />
      
      {/* 路线名称标签 */}
      <Text
        x={midPoint.x}
        y={midPoint.y - 15}
        text={route.name}
        fontSize={12}
        fontFamily="Arial"
        fill={route.color || '#0066ff'}
        align="center"
      />
    </>
  );
};

export default RouteLine;
