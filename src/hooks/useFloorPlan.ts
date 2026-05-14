import { useState, useCallback } from 'react';
import type { FloorPlan, Room, Wall, BuildingLocation, ScanProgress } from '../types';

const mockFloorPlan: FloorPlan = {
  rooms: [
    {
      id: 'room-1',
      name: '客厅',
      width: 5.2,
      length: 4.8,
      area: 24.96,
      corners: [
        { x: 0, y: 0 },
        { x: 5.2, y: 0 },
        { x: 5.2, y: 4.8 },
        { x: 0, y: 4.8 },
      ],
    },
    {
      id: 'room-2',
      name: '主卧',
      width: 4.0,
      length: 3.5,
      area: 14.0,
      corners: [
        { x: 5.2, y: 0 },
        { x: 9.2, y: 0 },
        { x: 9.2, y: 3.5 },
        { x: 5.2, y: 3.5 },
      ],
    },
  ],
  walls: [
    { start: { x: 0, y: 0 }, end: { x: 9.2, y: 0 } },
    { start: { x: 9.2, y: 0 }, end: { x: 9.2, y: 3.5 } },
  ],
  windows: [
    { position: { x: 2.0, y: 0 }, width: 1.5 },
  ],
  doors: [
    { position: { x: 4.0, y: 4.8 }, width: 0.9 },
  ],
};

const mockLocation: BuildingLocation = {
  latitude: 39.924544,
  longitude: 116.519009,
  address: '北京市朝阳区',
};

export function useFloorPlan() {
  const [floorPlan, setFloorPlan] = useState<FloorPlan | null>(null);
  const [location, setLocation] = useState<BuildingLocation | null>(null);
  const [scanProgress, setScanProgress] = useState<ScanProgress>({
    percentage: 0,
    status: 'idle',
    message: '准备扫描',
  });

  const startScan = useCallback(() => {
    setScanProgress({ percentage: 0, status: 'scanning', message: '正在扫描房间...' });
    
    const progressSteps = [20, 40, 60, 80, 100];
    const messages = [
      '正在检测墙面...',
      '正在识别房间边界...',
      '正在测量尺寸...',
      '正在生成户型图...',
      '扫描完成',
    ];

    progressSteps.forEach((step, index) => {
      setTimeout(() => {
        setScanProgress({
          percentage: step,
          status: step === 100 ? 'complete' : 'scanning',
          message: messages[index],
        });
        
        if (step === 100) {
          setFloorPlan(mockFloorPlan);
          setLocation(mockLocation);
        }
      }, (index + 1) * 600);
    });
  }, []);

  const resetScan = useCallback(() => {
    setFloorPlan(null);
    setLocation(null);
    setScanProgress({ percentage: 0, status: 'idle', message: '准备扫描' });
  }, []);

  return {
    floorPlan,
    location,
    scanProgress,
    startScan,
    resetScan,
  };
}
