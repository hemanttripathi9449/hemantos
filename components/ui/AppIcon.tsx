"use client";

import type { AppId } from "@/types";

interface AppIconProps {
  appId: AppId;
  label: string;
  icon: string;
  active: boolean;
  onOpen: (id: AppId) => void;
}

export default function AppIcon({ appId, label, icon, active, onOpen }: AppIconProps) {
  return (
    <button
      onClick={() => onOpen(appId)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "12px 16px",
        borderRadius: 12,
        transition: "all 0.2s",
        color: active ? "#00ffa3" : "rgba(255,255,255,0.7)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(0,255,163,0.08)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "none";
        e.currentTarget.style.transform = "none";
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: active ? "rgba(0,255,163,0.15)" : "rgba(255,255,255,0.06)",
          border: `1px solid ${active ? "rgba(0,255,163,0.4)" : "rgba(255,255,255,0.1)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          backdropFilter: "blur(4px)",
          boxShadow: active ? "0 0 20px rgba(0,255,163,0.2)" : "none",
          transition: "all 0.2s",
        }}
      >
        {icon}
      </div>
      <span
        style={{
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </span>
    </button>
  );
}
