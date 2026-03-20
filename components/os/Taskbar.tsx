"use client";

import { useClock } from "@/hooks/useClock";
import { useOSStore } from "@/store/useOSStore";
import { userConfig } from "@/config/user.config";
import { APP_META } from "@/components/os/appMeta";
import type { AppId } from "@/types";

export default function Taskbar() {
  const { windows, openApp, minimizeApp } = useOSStore();
  const time = useClock();

  const handleTaskbarClick = (appId: AppId) => {
    const win = windows[appId];
    if (win && !win.minimized) {
      minimizeApp(appId);
    } else {
      openApp(appId);
    }
  };

  return (
    <div
      style={{
        height: 52,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(8,10,14,0.95)",
        borderTop: "1px solid rgba(0,255,163,0.1)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        gap: 4,
        zIndex: 9999,
      }}
    >
      {/* OS Brand */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: "#00ffa3",
          marginRight: 12,
          letterSpacing: "0.05em",
        }}
      >
        {userConfig.os.name.split(" ")[0]}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 20, background: "rgba(0,255,163,0.15)", marginRight: 12 }} />

      {/* App Buttons */}
      <div style={{ display: "flex", gap: 4 }}>
        {userConfig.taskbarApps.map((appId) => {
          const id = appId as AppId;
          const meta = APP_META[id];
          const isOpen = !!windows[id];
          const isMin = windows[id]?.minimized;

          return (
            <button
              key={id}
              onClick={() => handleTaskbarClick(id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 12px",
                borderRadius: 6,
                background: isOpen ? "rgba(0,255,163,0.1)" : "none",
                border: `1px solid ${isOpen ? "rgba(0,255,163,0.25)" : "transparent"}`,
                cursor: "pointer",
                transition: "all 0.15s",
                color: isOpen ? "#00ffa3" : "rgba(255,255,255,0.5)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
              }}
            >
              <span>{meta.icon}</span>
              <span>{meta.title}</span>
              {isOpen && !isMin && (
                <div
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#00ffa3",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Clock */}
      <div
        style={{
          marginLeft: "auto",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: "rgba(255,255,255,0.5)",
        }}
      >
        {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </div>
    </div>
  );
}
