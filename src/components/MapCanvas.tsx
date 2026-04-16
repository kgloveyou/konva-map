import React, { useState } from 'react';
import { Stage, Layer, Image as KonvaImage } from 'react-konva';
import type { KonvaEventObject } from 'konva/lib/Node';
import RobotComponent from './Robot';
import RouteLine from './RouteLine';
import EquipmentZone from './EquipmentZone';
import AntdContextMenu from './AntdContextMenu';
import RobotDetail from './RobotDetail';
import { Robot, Route, EquipmentZone as EquipmentZoneType, MapConfig } from '../types';

interface MapCanvasProps {
  mapConfig: MapConfig;
  robots: Robot[];
  routes: Route[];
  equipmentZones: EquipmentZoneType[];
  onRobotAction: (action: string, robot: Robot) => void;
}

const MapCanvas: React.FC<MapCanvasProps> = ({
  mapConfig,
  robots,
  routes,
  equipmentZones,
  onRobotAction,
}) => {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    robot: Robot | null;
    visible: boolean;
  }>({ x: 0, y: 0, robot: null, visible: false });

  const [detailModal, setDetailModal] = useState<{
    robot: Robot | null;
    visible: boolean;
  }>({ robot: null, visible: false });

  const [mapImage, setMapImage] = useState<HTMLImageElement | null>(null);

  // 加载底图
  React.useEffect(() => {
    const img = new Image();
    img.src = mapConfig.imageUrl;
    img.onload = () => setMapImage(img);
  }, [mapConfig.imageUrl]);

  const handleRobotContextMenu = (e: KonvaEventObject<MouseEvent>, robot: Robot) => {
    e.evt.preventDefault();
    setContextMenu({
      x: e.evt.clientX,
      y: e.evt.clientY,
      robot,
      visible: true,
    });
  };

  const handleMenuClose = () => {
    setContextMenu(prev => ({ ...prev, visible: false }));
  };

  const handleMenuItemClick = (key: string, robot: Robot) => {
    if (key === 'detail') {
      setDetailModal({ robot, visible: true });
    } else {
      onRobotAction(key, robot);
    }
  };

  const handleDetailModalClose = () => {
    setDetailModal({ robot: null, visible: false });
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Stage
        width={mapConfig.width}
        height={mapConfig.height}
        draggable
        onContextMenu={(e) => {
          e.evt.preventDefault();
        }}
        onDragEnd={() => {
          // 拖拽结束处理
        }}
        onWheel={(e) => {
          e.evt.preventDefault();
          const scaleBy = 1.05;
          const stage = e.target.getStage()!;
          const oldScale = stage.scaleX();
          const pointer = stage.getPointerPosition()!;

          const mousePointTo = {
            x: (pointer.x - stage.x()) / oldScale,
            y: (pointer.y - stage.y()) / oldScale,
          };

          const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;

          stage.scale({ x: newScale, y: newScale });

          const newPos = {
            x: pointer.x - mousePointTo.x * newScale,
            y: pointer.y - mousePointTo.y * newScale,
          };

          stage.position(newPos);
        }}
      >
        <Layer>
          {/* 底图 */}
          {mapImage && (
            <KonvaImage
              image={mapImage}
              width={mapConfig.width}
              height={mapConfig.height}
            />
          )}

          {/* 设备区 */}
          {equipmentZones.map((zone) => (
            <EquipmentZone key={zone.id} zone={zone} />
          ))}

          {/* 路线 */}
          {routes.map((route) => (
            <RouteLine key={route.id} route={route} />
          ))}

          {/* 机器人 */}
          {robots.map((robot) => (
            <RobotComponent
              key={robot.id}
              robot={robot}
              onContextMenu={handleRobotContextMenu}
            />
          ))}
        </Layer>
      </Stage>

      {/* 右键菜单 */}
      {contextMenu.visible && contextMenu.robot && (
        <AntdContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          robot={contextMenu.robot}
          visible={contextMenu.visible}
          onMenuItemClick={handleMenuItemClick}
          onClose={handleMenuClose}
        />
      )}

      {/* 机器人详情 Modal */}
      <RobotDetail
        robot={detailModal.robot}
        visible={detailModal.visible}
        onClose={handleDetailModalClose}
      />

      {/* 操作提示 */}
      <div style={{
        position: 'absolute',
        top: 10,
        left: 10,
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '10px 15px',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#666',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div>🖱️ 滚轮缩放 | 拖拽移动</div>
        <div>🤖 右键点击机器人显示菜单</div>
      </div>
    </div>
  );
};

export default MapCanvas;
