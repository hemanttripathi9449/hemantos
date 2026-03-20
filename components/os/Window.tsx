"use client";

import { useCallback } from "react";
import type { WindowState, AppId } from "@/types";
import { APP_META } from "@/components/os/appMeta";
import { useDrag } from "@/hooks/useDrag";

interface WindowChromeProps {
  win: WindowState;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  children: React.ReactNode;
}

export default function WindowChrome({
  win,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  children,
}: WindowChromeProps) {
  const { id, x, y, w, h, z, minimized, maximized } = win;
  const meta = APP_META[id] ?? { title: id, icon: "◆" };

  const { onMouseDown } = useDrag(x, y, {
    onDragStart: () => onFocus(id),
    onDragMove: (nx, ny) => onMove(id, nx, ny),
  });

  if (minimized) return null;

  const posStyle = maximized
    ? { left: 0, top: 0, width: "100%", height: "calc(100% - 52px)", borderRadius: 0, border: "none" }
    : { left: x, top: y, width: w, height: h, borderRadius: 12, border: "1px solid rgba(0,255,163,0.15)" };

  return (
    <div
      onMouseDown={() => onFocus(id)}
      style={{
        position: "absolute",
        ...posStyle,
        zIndex: z,
        background: "rgba(10,12,16,0.92)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,255,163,0.05)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: maximized ? "all 0.2s ease" : "none",
      }}
    >
      {/* Title Bar */}
      <div
        onMouseDown={onMouseDown}
        style={{
          height: 40,
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          background: "rgba(0,0,0,0.3)",
          borderBottom: "1px solid rgba(0,255,163,0.08)",
          cursor: "grab",
          flexShrink: 0,
          userSelect: "none",
        }}
      >
        {/* Traffic Lights */}
        <div style={{ display: "flex", gap: 6, marginRight: 16 }}>
          {(
            [
              { color: "#ff5f57", action: () => onClose(id) },
              { color: "#ffbd2e", action: () => onMinimize(id) },
              { color: "#28c941", action: () => onMaximize(id) },
            ] as const
          ).map(({ color, action }) => (
            <button
              key={color}
              onClick={(e) => { e.stopPropagation(); action(); }}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: color,
                border: "none",
                cursor: "pointer",
                padding: 0,
                opacity: 0.85,
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "1")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "0.85")}
            />
          ))}
        </div>

        {/* Title */}
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.05em",
          }}
        >
          {meta.icon} {meta.title}
        </span>
      </div>

      {/* App Content */}
      <div style={{ flex: 1, overflow: "hidden" }}>{children}</div>
    </div>
  );
}
