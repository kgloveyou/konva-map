import React, { useEffect, useCallback } from 'react';
import { Menu, MenuProps } from 'antd';
import type { MenuInfo } from 'rc-menu/lib/interface';
import { Robot } from '../types';

interface AntdContextMenuProps {
  x: number;
  y: number;
  robot: Robot | null;
  visible: boolean;
  onMenuItemClick: (key: string, robot: Robot) => void;
  onClose: () => void;
}

const AntdContextMenu: React.FC<AntdContextMenuProps> = ({ x, y, robot, visible, onMenuItemClick, onClose }) => {
  const menuItems: MenuProps['items'] = [
    { key: 'detail', label: '详情', icon: <span>📋</span> },
    { key: 'execute-task', label: '执行任务', icon: <span>▶️</span> },
    { key: 'relocate', label: '重定位', icon: <span>📍</span> },
    { key: 'start-charging', label: '开启充电', icon: <span>🔋</span> },
  ];

  const handleMenuClick = useCallback((info: MenuInfo) => {
    if (robot) {
      onMenuItemClick(info.key, robot);
    }
    onClose();
  }, [robot, onMenuItemClick, onClose]);

  useEffect(() => {
    if (!visible) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.ros-context-menu')) {
        onClose();
      }
    };

    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div
      className="ros-context-menu"
      style={{
        position: 'fixed',
        left: x,
        top: y,
        zIndex: 1050,
        minWidth: 160,
        background: '#fff',
        borderRadius: 8,
        boxShadow: '0 6px 16px rgba(0,0,0,0.12), 0 3px 6px rgba(0,0,0,0.08)',
        overflow: 'hidden',
      }}
    >
      {robot && (
        <div style={{ padding: '8px 16px', fontWeight: 600, borderBottom: '1px solid #f0f0f0', fontSize: 14 }}>
          {robot.name}
        </div>
      )}
      <Menu
        items={menuItems}
        onClick={handleMenuClick}
        style={{ border: 'none', boxShadow: 'none' }}
      />
    </div>
  );
};

export default AntdContextMenu;
