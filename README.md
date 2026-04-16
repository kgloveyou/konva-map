# ROS Map Viewer

基于 Konva 的 ROS map_server 数据展示系统,使用 React + TypeScript 构建。

## 功能特性

- ✅ PNG/SVG 图片作为地图底图
- ✅ 显示机器人路线 (Line)
- ✅ 显示设备区 (Polygon)
- ✅ 显示机器人 (矩形,根据状态显示不同颜色)
  - 正常状态: 绿色
  - 异常状态: 红色
- ✅ 右键菜单功能
  - 详情
  - 执行任务
  - 重定位
  - 开启充电
- ✅ 地图缩放和拖拽

## 技术栈

- React 18
- TypeScript
- Konva & React-Konva
- Vite

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

## 项目结构

```
D:\temp\konva\
├── public/assets/
│   └── map.svg              # 示例地图
├── src/
│   ├── components/
│   │   ├── MapCanvas.tsx    # 主画布组件
│   │   ├── Robot.tsx        # 机器人组件
│   │   ├── RouteLine.tsx    # 路线组件
│   │   ├── EquipmentZone.tsx # 设备区组件
│   │   └── ContextMenu.tsx  # 右键菜单
│   ├── types/
│   │   └── index.ts         # 类型定义
│   ├── data/
│   │   └── mockData.ts      # 模拟数据
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
└── 配置文件...
```

## 使用说明

1. **地图操作**:
   - 鼠标滚轮: 缩放地图
   - 鼠标拖拽: 平移地图

2. **机器人操作**:
   - 右键点击机器人打开菜单
   - 菜单选项:
     - 📋 详情: 查看机器人详细信息
     - ▶️ 执行任务: 下发任务指令
     - 📍 重定位: 重新定位机器人
     - 🔋 开启充电: 启动充电功能

3. **自定义数据**:
   - 修改 `src/data/mockData.ts` 来使用你自己的数据
   - 替换 `public/assets/map.svg` 为你的地图图片

## 自定义配置

### 修改地图

在 `src/data/mockData.ts` 中修改:

```typescript
export const mapConfig: MapConfig = {
  imageUrl: '/assets/your-map.png',
  width: 1000,
  height: 800,
  resolution: 0.05,
};
```

### 添加机器人

```typescript
{
  id: 'robot-004',
  name: 'AGV-004',
  x: 300,
  y: 400,
  width: 40,
  height: 20,
  rotation: 45,
  status: RobotStatus.Normal,
  battery: 90,
}
```

## 开发

- 修改代码后会自动热重载
- 所有组件都是 TypeScript 类型安全的
- 可以根据需要连接真实的 ROS map_server 数据

## License

MIT
