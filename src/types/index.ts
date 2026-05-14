export interface Point {
  x: number;
  y: number;
}

export interface Wall {
  start: Point;
  end: Point;
}

export interface Room {
  id: string;
  name: string;
  width: number;
  length: number;
  area: number;
  corners: Point[];
}

export interface Window {
  position: Point;
  width: number;
}

export interface Door {
  position: Point;
  width: number;
}

export interface FloorPlan {
  rooms: Room[];
  walls: Wall[];
  windows: Window[];
  doors: Door[];
}

export interface BuildingLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface ScanProgress {
  percentage: number;
  status: 'idle' | 'scanning' | 'processing' | 'complete';
  message: string;
}
