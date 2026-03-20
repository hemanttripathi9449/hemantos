// ─── Window System Types ───────────────────────────────────────────────────

export type AppId = "about" | "projects" | "skills" | "contact" | "terminal";

export interface WindowState {
  id: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
}

export interface WindowsMap {
  [key: string]: WindowState;
}

export interface OSState {
  windows: WindowsMap;
  zOrder: string[];
  topZ: number;
  taskbarApps: string[];
}

// ─── Window Store Action Types ─────────────────────────────────────────────

export type WindowAction =
  | { type: "OPEN_APP";     id: AppId }
  | { type: "CLOSE_APP";    id: AppId }
  | { type: "FOCUS_APP";    id: AppId }
  | { type: "MINIMIZE_APP"; id: AppId }
  | { type: "MAXIMIZE_APP"; id: AppId }
  | { type: "MOVE_APP";     id: AppId; x: number; y: number }
  | { type: "RESIZE_APP";   id: AppId; w: number; h: number };

// ─── App Meta ─────────────────────────────────────────────────────────────

export interface AppMeta {
  title: string;
  icon: string;
}
