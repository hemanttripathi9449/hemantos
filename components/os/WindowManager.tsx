"use client";

import { useOSStore } from "@/store/useOSStore";
import Window from "@/components/os/Window";
import AppContent from "@/components/apps/AppContent";
import type { AppId } from "@/types";

export default function WindowManager() {
  const { windows, closeApp, minimizeApp, maximizeApp, focusApp, moveApp } = useOSStore();

  return (
    <>
      {Object.values(windows).map((win) => (
        <Window
          key={win.id}
          win={win}
          onClose={(id: AppId) => closeApp(id)}
          onMinimize={(id: AppId) => minimizeApp(id)}
          onMaximize={(id: AppId) => maximizeApp(id)}
          onFocus={(id: AppId) => focusApp(id)}
          onMove={(id: AppId, x: number, y: number) => moveApp(id, x, y)}
        >
          <AppContent id={win.id} />
        </Window>
      ))}
    </>
  );
}
