import { Robot, Route, EquipmentZone, MapConfig, RobotStatus, ControlMode } from '../types';

// 地图配置
export const mapConfig: MapConfig = {
  imageUrl: '/assets/map5.png',
  width: 598,
  height: 755,
  resolution: 0.05, // 5cm/像素
};

// 机器人数据 - 生成 30 个机器人
const generateRobots = (): Robot[] => {
  return Array.from({ length: 30 }, (_, i) => ({
    id: `robot-${String(i + 1).padStart(3, '0')}`,
    name: `机器人${i + 1}`,
    x: 50 + (i % 10) * 50,
    y: 50 + Math.floor(i / 10) * 200,
    width: 40,
    height: 20,
    rotation: (i * 30) % 360,
    status: i < 10 ? RobotStatus.Normal : RobotStatus.Error,
    battery: 80 - (i * 2) % 60,
    position: `mapname_p_${12 + i}`,
    angle: parseFloat((Math.random() * 360).toFixed(2)),
    coordinates: `${(Math.random() * 20).toFixed(3)}, ${(Math.random() * 20).toFixed(3)}`,
    speed: i < 10 ? `${(Math.random() * 2).toFixed(2)} m/s` : '0 m/s',
    robotType: i % 3 === 0 ? '搬运型' : i % 3 === 1 ? '巡检型' : 'AGV',
    group: i < 15 ? 'A组' : 'B组',
    ip: `192.168.10.${200 + i}`,
    controlMode: i < 10 ? ControlMode.Manual : ControlMode.Auto,
    located: i < 10,
    paused: i >= 10,
    alarms: i >= 10 ? [{ code: '100023', level: '异常类型', message: '机器人执行二维码对接异常' }] : [],
    task: i < 10 ? {
      name: '机器人取放货任务',
      currentNode: `执行节点 ${i + 1} - 机器人移动`,
      status: '运行中',
      progress: `00:${String(13 + i).padStart(2, '0')}:${String(25 + i).padStart(2, '0')}`,
    } : undefined,
  }));
};

export const robots: Robot[] = generateRobots();

// 路线数据
export const routes: Route[] = [
  {
    id: 'route-001',
    name: '主路线A',
    points: [
      { x: 80, y: 80 },
      { x: 200, y: 150 },
      { x: 350, y: 250 },
      { x: 480, y: 200 },
      { x: 550, y: 400 },
    ],
    color: '#0066ff',
    width: 3,
  },
  {
    id: 'route-002',
    name: '主路线B',
    points: [
      { x: 100, y: 500 },
      { x: 250, y: 400 },
      { x: 400, y: 350 },
      { x: 500, y: 500 },
      { x: 550, y: 650 },
    ],
    color: '#ff6600',
    width: 3,
  },
];

// 设备区数据
export const equipmentZones: EquipmentZone[] = [
  {
    id: 'zone-001',
    name: '充电区',
    points: [
      { x: 30, y: 30 },
      { x: 180, y: 30 },
      { x: 180, y: 150 },
      { x: 30, y: 150 },
    ],
    color: '#00ff00',
    opacity: 0.3,
  },
  {
    id: 'zone-002',
    name: '装卸区',
    points: [
      { x: 400, y: 500 },
      { x: 550, y: 480 },
      { x: 570, y: 600 },
      { x: 420, y: 650 },
    ],
    color: '#ff00ff',
    opacity: 0.3,
  },
  {
    id: 'zone-003',
    name: '等待区',
    points: [
      { x: 280, y: 80 },
      { x: 400, y: 100 },
      { x: 380, y: 200 },
      { x: 260, y: 180 },
    ],
    color: '#ffff00',
    opacity: 0.3,
  },
];
