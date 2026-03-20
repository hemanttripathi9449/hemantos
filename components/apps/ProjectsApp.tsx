"use client";

import { useState } from "react";
import { userConfig } from "@/config/user.config";
import type { Project } from "@/config/user.config";

export default function ProjectsApp() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected: Project | undefined = userConfig.projects.find((p) => p.id === selectedId);

  return (
    <div style={{ display: "flex", height: "100%", fontFamily: "'JetBrains Mono', monospace" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 200,
          borderRight: "1px solid rgba(0,255,163,0.1)",
          padding: 16,
          overflow: "auto",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: 10,
            color: "rgba(255,255,255,0.3)",
            marginBottom: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Projects
        </div>

        {userConfig.projects.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedId(p.id)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "10px 12px",
              borderRadius: 6,
              background: selectedId === p.id ? "rgba(0,255,163,0.1)" : "none",
              border: `1px solid ${selectedId === p.id ? "rgba(0,255,163,0.3)" : "transparent"}`,
              cursor: "pointer",
              marginBottom: 4,
              transition: "all 0.15s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: p.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: selectedId === p.id ? "#00ffa3" : "rgba(255,255,255,0.7)",
                  fontSize: 12,
                }}
              >
                {p.name}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Detail Panel */}
      <div style={{ flex: 1, padding: 24, overflow: "auto" }}>
        {selected ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: selected.color }} />
              <h2 style={{ margin: 0, color: "#fff", fontSize: 22 }}>{selected.name}</h2>
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 10,
                  background:
                    selected.status === "Live"
                      ? "rgba(0,255,163,0.15)"
                      : "rgba(245,158,11,0.15)",
                  color: selected.status === "Live" ? "#00ffa3" : "#f59e0b",
                  border: `1px solid ${selected.status === "Live" ? "rgba(0,255,163,0.3)" : "rgba(245,158,11,0.3)"}`,
                }}
              >
                {selected.status}
              </span>
            </div>

            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: 13,
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              {selected.desc}
            </p>

            <div>
              <div
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Tech Stack
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "4px 10px",
                      borderRadius: 4,
                      fontSize: 11,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "rgba(255,255,255,0.6)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: "rgba(255,255,255,0.2)",
              fontSize: 13,
            }}
          >
            ← Select a project
          </div>
        )}
      </div>
    </div>
  );
}
