"use client";

import { userConfig } from "@/config/user.config";

export default function AboutApp() {
  const u = userConfig.user;

  return (
    <div
      style={{
        padding: 32,
        height: "100%",
        overflow: "auto",
        fontFamily: "'JetBrains Mono', monospace",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start", marginBottom: 32 }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(0,255,163,0.3), rgba(167,139,250,0.3))",
            border: "2px solid rgba(0,255,163,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            color: "#00ffa3",
            flexShrink: 0,
          }}
        >
          {u.avatar}
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: "#fff", fontWeight: 700 }}>{u.name}</h1>
          <p style={{ margin: "4px 0 0", color: "#00ffa3", fontSize: 13 }}>{u.title}</p>
          <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{u.location}</p>
        </div>
      </div>

      {/* Bio */}
      <div style={{ borderTop: "1px solid rgba(0,255,163,0.15)", paddingTop: 24, marginBottom: 24 }}>
        <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8, fontSize: 13, margin: 0 }}>
          {u.bio}
        </p>
      </div>

      {/* Contact Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {(
          [
            ["Email", u.email],
            ["GitHub", u.github],
            ["LinkedIn", u.linkedin],
            ["Location", u.location],
          ] as [string, string][]
        ).map(([key, value]) => (
          <div
            key={key}
            style={{
              padding: "12px 16px",
              borderRadius: 8,
              background: "rgba(0,255,163,0.05)",
              border: "1px solid rgba(0,255,163,0.1)",
            }}
          >
            <div
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 10,
                marginBottom: 4,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {key}
            </div>
            <div style={{ color: "#00ffa3", fontSize: 12 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
