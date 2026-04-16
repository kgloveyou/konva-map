# ROS Map Viewer - Agent Guide

## 项目概述

`ros-map-viewer` 是一个基于 Konva 的 ROS map_server 数据可视化系统，使用 React + TypeScript 构建。该项目用于在 Web 浏览器中展示机器人运行地图，包括地图底图、机器人运行路线、设备区以及机器人的实时位置和状态。

### 核心功能

- 使用 PNG/SVG 图片作为地图底图
- 显示机器人路线（Line）
- 显示设备区（Polygon）
- 显示机器人（矩形，根据状态显示不同颜色）
  - 正常状态：绿色
  - 异常状态：红色
- 右键菜单功能：详情、执行任务、重定位、开启充电
- 地图缩放（滚轮）和拖拽（鼠标拖拽）
- 左侧边栏展示机器人列表表格
- 机器人详情弹窗

## 技术栈

- **前端框架**：React 18
- **类型系统**：TypeScript 5.3+
- **构建工具**：Vite 5
- **UI 组件库**：Ant Design 5
- **Canvas 渲染**：Konva 9 + React-Konva 18

## 项目结构

```
D:\temp\konva\
├── public/
│   ├── assets/
│   │   ├── map.svg              # 示例地图（SVG）
│   │   └── map5.png             # 示例地图（PNG，当前使用）
├── src/
│   ├── components/
│   │   ├── MainLayout.tsx       # 主布局（Ant Design Layout：侧边栏 + Header + 内容区 + 状态栏）
│   │   ├── MainLayout.css
│   │   ├── MapCanvas.tsx        # Konva 画布主组件，负责地图渲染、缩放、拖拽、事件处理
│   │   ├── Robot.tsx            # 机器人 Konva 组件（矩形主体 + 名称 + 电量）
│   │   ├── RouteLine.tsx        # 路线 Konva 组件（虚线 + 起终点标记 + 名称标签）
│   │   ├── EquipmentZone.tsx    # 设备区 Konva 组件（填充多边形 + 边框 + 名称标签）
│   │   ├── AntdContextMenu.tsx  # 机器人右键菜单（Ant Design Menu）
│   │   ├── RobotDetail.tsx      # 机器人详情 Modal
│   │   ├── RobotDetail.css
│   │   ├── RobotTable.tsx       # 左侧机器人列表表格
│   │   └── StatusBar.tsx        # 底部状态栏
│   │   └── StatusBar.css
│   ├── types/
│   │   └── index.ts             # TypeScript 类型定义（Robot、Route、EquipmentZone、MapConfig 等）
│   ├── data/
│   │   └── mockData.ts          # 模拟数据（30 个机器人、2 条路线、3 个设备区、地图配置）
│   ├── App.tsx                  # 根组件，直接渲染 MainLayout
│   ├── App.css                  # 全局基础样式
│   ├── main.tsx                 # 应用入口（ReactDOM.createRoot）
│   └── vite-env.d.ts            # Vite 客户端类型声明
├── index.html                   # HTML 模板
├── package.json
├── tsconfig.json                # TypeScript 主配置（include: src）
├── tsconfig.node.json           # Vite 配置文件的 TypeScript 配置
└── vite.config.ts               # Vite 配置（React 插件，端口 3000，自动打开浏览器）
```

## 构建和运行命令

所有命令均通过 `npm` 执行：

```bash
# 安装依赖
npm install

# 启动开发服务器（端口 3000，自动打开浏览器）
npm run dev

# 构建生产版本（输出到 dist/ 目录）
npm run build

# 预览生产版本
npm run preview
```

### 构建说明

- `npm run build` 会先执行 `tsc` 进行类型检查，再通过 `vite build` 打包。
- 生产构建产物输出到 `dist/` 目录，是一个标准的静态前端资源包，可直接部署到任意静态文件服务器。
- 项目没有配置测试框架、CI/CD 脚本或 Dockerfile。

## 代码组织与模块划分

### 1. 类型系统 (`src/types/index.ts`)

所有核心数据类型集中定义，主要包括：

- `RobotStatus`：机器人状态枚举（`normal` / `error`）
- `ControlMode`：控制模式枚举（`manual` / `auto`）
- `Robot`：机器人完整信息（位置、尺寸、旋转角度、状态、电量、告警、任务等）
- `Route` / `RoutePoint`：路线信息
- `EquipmentZone`：设备区信息
- `MapConfig`：地图配置（图片 URL、宽高、分辨率）
- `ContextMenuConfig` / `MenuItem`：右键菜单相关类型

### 2. 数据层 (`src/data/mockData.ts`)

当前项目完全使用模拟数据，未接入真实后端。数据包括：

- `mapConfig`：当前使用的地图为 `/assets/map5.png`，尺寸 598x755，分辨率 0.05（5cm/像素）
- `robots`：通过 `generateRobots()` 生成 30 个机器人（前 10 个正常，后 20 个异常）
- `routes`：2 条示例路线
- `equipmentZones`：3 个示例设备区（充电区、装卸区、等待区）

### 3. 组件层 (`src/components/`)

- **布局组件**：`MainLayout` 负责整体页面布局，使用 Ant Design 的 `Layout`，包含可折叠的左侧边栏。
- **画布组件**：`MapCanvas` 是核心组件，使用 `react-konva` 的 `Stage` 和 `Layer`，负责底图加载、元素渲染、缩放/拖拽交互、右键菜单和详情弹窗的状态管理。
- **Konva 子组件**：`Robot`、`RouteLine`、`EquipmentZone` 分别负责各自图形的渲染。
- **UI 组件**：`RobotTable`、`RobotDetail`、`AntdContextMenu`、`StatusBar` 负责非画布区域的 UI 展示。

### 4. 交互逻辑

- **地图操作**：在 `MapCanvas` 的 `Stage` 上通过 `onWheel` 实现以鼠标指针为中心的缩放，通过 `draggable` 实现画布拖拽。
- **机器人右键菜单**：`Robot` 组件拦截 `onContextMenu` 事件，传递给 `MapCanvas`，`MapCanvas` 控制 `AntdContextMenu` 的显示位置和状态。
- **详情弹窗**：右键菜单点击“详情”后，`MapCanvas` 打开 `RobotDetail` Modal。

## 代码风格指南

- **语言**：项目使用 TypeScript，注释和 UI 文本主要使用中文。
- **命名**：
  - 组件文件使用 PascalCase（如 `MapCanvas.tsx`）
  - 类型/接口使用 PascalCase（如 `Robot`、`MapConfig`）
  - 枚举使用 PascalCase，枚举值使用 camelCase（如 `RobotStatus.Normal`）
- **导入**：使用 ES Modules（`type: "module"`），优先使用命名导入。
- **样式**：
  - 全局基础样式在 `App.css`
  - 组件级样式使用同名的 `.css` 文件（如 `MainLayout.css`）
  - 部分内联样式直接写在 JSX 中（如 `MapCanvas` 中的操作提示浮层）
- **严格模式**：`tsconfig.json` 开启了 `strict: true`、`noUnusedLocals: true`、`noUnusedParameters: true`、`noFallthroughCasesInSwitch: true`。

## 测试说明

- **当前项目没有配置任何测试框架**（如 Jest、Vitest、React Testing Library 等）。
- **当前没有任何测试文件**。
- 如果需要添加测试，建议安装 `vitest` + `@testing-library/react`，因为项目已经使用 Vite 作为构建工具。

## 部署说明

- 运行 `npm run build` 后，静态资源会输出到 `dist/` 目录。
- `dist/` 目录可直接部署到 Nginx、Apache、Vercel、Netlify 或任何支持静态资源托管的服务器上。
- 注意：项目当前没有配置路由、没有服务端渲染（SSR），是纯前端单页应用（SPA）。

## 开发注意事项

- **模拟数据替换**：如需接入真实 ROS map_server 数据，替换 `src/data/mockData.ts` 中的导出即可。
- **地图替换**：将新地图文件放入 `public/assets/`，并修改 `src/data/mockData.ts` 中的 `mapConfig.imageUrl`。
- **热重载**：Vite 开发服务器支持 HMR，修改代码后页面会自动更新。
- **依赖管理**：项目依赖较少，核心依赖只有 `react`、`react-dom`、`konva`、`react-konva`、`antd`。

## 安全注意事项

- 项目没有配置任何身份验证或授权机制。
- 如果部署到生产环境并接入真实 ROS 数据，需要额外考虑：
  - WebSocket / API 的身份验证
  - 防止 XSS（当前使用 React 默认转义，相对安全）
  - 静态资源的 CORS 配置
