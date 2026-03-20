"use client";

import { useState, useEffect } from "react";
import { userConfig } from "@/config/user.config";

interface BootScreenProps {
  onDone: () => void;
}

const BOOT_LINES = [
  `Initializing ${userConfig.os.name} v${userConfig.os.version}...`,
  "Loading config layer...",
  "Mounting 3D engine...",
  "Starting window manager...",
  "✓ System ready",
];

export default function BootScreen({ onDone }: BootScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < BOOT_LINES.length) {
      const delay = step === BOOT_LINES.length - 1 ? 400 : 300;
      const t = setTimeout(() => setStep((s) => s + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(onDone, 600);
      return () => clearTimeout(t);
    }
  }, [step, onDone]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#080a0e",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
      }}
    >
      <div
        style={{
          marginBottom: 32,
          fontSize: 32,
          color: "#00ffa3",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.1em",
        }}
      >
        {userConfig.os.name.split(" ")[0]}
      </div>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          color: "rgba(255,255,255,0.4)",
          width: 360,
        }}
      >
        {BOOT_LINES.slice(0, step).map((line, i) => (
          <div
            key={i}
            style={{
              marginBottom: 6,
              color: i === step - 1 ? "#00ffa3" : "rgba(255,255,255,0.3)",
            }}
          >
            {line}
          </div>
        ))}
        {step < BOOT_LINES.length && (
          <span style={{ color: "#00ffa3" }}>▋</span>
        )}
      </div>
    </div>
  );
}
