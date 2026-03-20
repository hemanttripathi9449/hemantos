import { create } from "zustand";
import type { OSState, WindowAction, AppId, WindowState } from "@/types";
import { userConfig } from "@/config/user.config";

// ─── Initial State ─────────────────────────────────────────────────────────

const INITIAL_STATE: OSState = {
  windows: {},
  zOrder: [],
  topZ: 100,
  taskbarApps: userConfig.taskbarApps,
};

// ─── Reducer ───────────────────────────────────────────────────────────────

function applyAction(state: OSState, action: WindowAction): OSState {
  switch (action.type) {
    case "OPEN_APP": {
      const { id } = action;
      if (state.windows[id]) {
        return {
          ...state,
          topZ: state.topZ + 1,
          windows: {
            ...state.windows,
            [id]: { ...state.windows[id], z: state.topZ + 1, minimized: false },
          },
          zOrder: [...state.zOrder.filter((z) => z !== id), id],
        };
      }
      const newZ = state.topZ + 1;
      const offset = Object.keys(state.windows).length * 24;
      const newWin: WindowState = {
        id,
        z: newZ,
        minimized: false,
        maximized: false,
        x: 80 + offset,
        y: 60 + offset,
        w: 720,
        h: 500,
      };
      return {
        ...state,
        topZ: newZ,
        windows: { ...state.windows, [id]: newWin },
        zOrder: [...state.zOrder, id],
      };
    }

    case "CLOSE_APP": {
      const { [action.id]: _removed, ...rest } = state.windows;
      return {
        ...state,
        windows: rest,
        zOrder: state.zOrder.filter((z) => z !== action.id),
      };
    }

    case "FOCUS_APP":
      return {
        ...state,
        topZ: state.topZ + 1,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], z: state.topZ + 1 },
        },
        zOrder: [...state.zOrder.filter((z) => z !== action.id), action.id],
      };

    case "MINIMIZE_APP":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], minimized: true },
        },
      };

    case "MAXIMIZE_APP":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...state.windows[action.id],
            maximized: !state.windows[action.id].maximized,
          },
        },
      };

    case "MOVE_APP":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], x: action.x, y: action.y },
        },
      };

    case "RESIZE_APP":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...state.windows[action.id], w: action.w, h: action.h },
        },
      };

    default:
      return state;
  }
}

// ─── Zustand Store ─────────────────────────────────────────────────────────

interface OSStore extends OSState {
  dispatch: (action: WindowAction) => void;
  openApp: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  maximizeApp: (id: AppId) => void;
  moveApp: (id: AppId, x: number, y: number) => void;
}

export const useOSStore = create<OSStore>((set) => ({
  ...INITIAL_STATE,

  dispatch: (action) =>
    set((state) => applyAction(state as OSState, action)),

  openApp: (id) =>
    set((state) => applyAction(state as OSState, { type: "OPEN_APP", id })),

  closeApp: (id) =>
    set((state) => applyAction(state as OSState, { type: "CLOSE_APP", id })),

  focusApp: (id) =>
    set((state) => applyAction(state as OSState, { type: "FOCUS_APP", id })),

  minimizeApp: (id) =>
    set((state) => applyAction(state as OSState, { type: "MINIMIZE_APP", id })),

  maximizeApp: (id) =>
    set((state) => applyAction(state as OSState, { type: "MAXIMIZE_APP", id })),

  moveApp: (id, x, y) =>
    set((state) => applyAction(state as OSState, { type: "MOVE_APP", id, x, y })),
}));
