"use client";

import { useState, useCallback, lazy, Suspense } from "react";
import { useOSStore } from "@/store/useOSStore";
import AppIcon from "@/components/ui/AppIcon";
import Taskbar from "@/components/os/Taskbar";
import WindowManager from "@/components/os/WindowManager";
import BootScreen from "@/components/os/BootScreen";
import { userConfig } from "@/config/user.config";
import type { AppId } from "@/types";

// Lazy-load 3D layer (Phase 5 rule: lazy load all 3D)
const ParticleBackground = lazy(() => import("@/components/3d/ParticleBackground"));

const DESKTOP_ICONS: { id: AppId; icon: string; label: string }[] = [
  { id: "about",    icon: "◈", label: "About" },
  { id: "projects", icon: "◉", label: "Projects" },
  { id: "skills",   icon: "◎", label: "Skills" },
  { id: "contact",  icon: "◷", label: "Contact" },
  { id: "terminal", icon: ">", label: "Terminal" },
];

export default function Desktop() {
  const { windows, openApp } = useOSStore();
  const [booted, setBooted] = useState(false);
  const [showBoot, setShowBoot] = useState(true);

  const handleBoot = useCallback(() => {
    setBooted(true);
    setTimeout(() => setShowBoot(false), 500);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        background: "#080a0e",
        overflow: "hidden",
      }}
    >
      {/* Boot screen */}
      {showBoot && (
        <div
          style={{
            transition: "opacity 0.5s",
            opacity: booted ? 0 : 1,
            pointerEvents: booted ? "none" : "all",
          }}
        >
          <BootScreen onDone={handleBoot} />
        </div>
      )}

      {/* 3D Background — lazy loaded */}
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>

      {/* Vignette overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Desktop Icons */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {DESKTOP_ICONS.map((ic) => (
          <AppIcon
            key={ic.id}
            appId={ic.id}
            label={ic.label}
            icon={ic.icon}
            active={!!windows[ic.id]}
            onOpen={openApp}
          />
        ))}
      </div>

      {/* OS Brand (top right) */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          textAlign: "right",
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <div style={{ fontSize: 11, color: "rgba(0,255,163,0.5)", letterSpacing: "0.15em" }}>
          {userConfig.os.name.toUpperCase()}
        </div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", marginTop: 2 }}>
          v{userConfig.os.version} · {userConfig.user.name}
        </div>
      </div>

      {/* Window Manager */}
      <WindowManager />

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
}
