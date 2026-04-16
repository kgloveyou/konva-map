// 机器人状态枚举
export enum RobotStatus {
  Normal = 'normal',   // 正常 - 绿色
  Error = 'error'      // 异常 - 红色
}

// 机器人控制模式
export enum ControlMode {
  Manual = 'manual',     // 手动控制
  Auto = 'auto'          // 自动调度
}

// 机器人告警
export interface RobotAlarm {
  code: string;
  level: string;    // 异常类型
  message: string;
}

// 机器人任务
export interface RobotTask {
  name: string;
  currentNode: string;
  status: string;
  progress?: string;
}

// 机器人信息
export interface Robot {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;    // 旋转角度
  status: RobotStatus;
  battery: number;     // 电量百分比
  
  // 详细信息
  position?: string;           // 点位
  angle?: number;              // 角度
  type?: string;               // 类型
  ip?: string;                 // IP地址
  coordinates?: string;        // 坐标
  speed?: string;              // 速度
  robotType?: string;          // 机器人类型
  group?: string;              // 分组
  controlMode?: ControlMode;   // 控制模式
  located?: boolean;           // 是否已定位
  paused?: boolean;            // 是否暂停
  alarms?: RobotAlarm[];       // 告警列表
  task?: RobotTask;            // 当前任务
}

// 路线点
export interface RoutePoint {
  x: number;
  y: number;
}

// 路线
export interface Route {
  id: string;
  name: string;
  points: RoutePoint[];
  color?: string;
  width?: number;
}

// 设备区
export interface EquipmentZone {
  id: string;
  name: string;
  points: RoutePoint[];
  color?: string;
  opacity?: number;
}

// 地图配置
export interface MapConfig {
  imageUrl: string;
  width: number;
  height: number;
  resolution: number;  // 米/像素
}

// 右键菜单项
export interface MenuItem {
  key: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

// 右键菜单配置
export interface ContextMenuConfig {
  x: number;
  y: number;
  robot: Robot;
  visible: boolean;
}
