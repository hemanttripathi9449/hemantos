"use client";

import { userConfig } from "@/config/user.config";

export default function SkillsApp() {
  return (
    <div
      style={{
        padding: 24,
        overflow: "auto",
        height: "100%",
        fontFamily: "'JetBrains Mono', monospace",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontSize: 10,
          color: "#00ffa3",
          marginBottom: 20,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        Skill Matrix
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {Object.entries(userConfig.skills).map(([category, skills]) => (
          <div
            key={category}
            style={{
              padding: 20,
              borderRadius: 10,
              background: "rgba(0,255,163,0.03)",
              border: "1px solid rgba(0,255,163,0.1)",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#00ffa3",
                marginBottom: 14,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {category}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {skills.map((skill, i) => (
                <span
                  key={skill}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 4,
                    fontSize: 11,
                    background: i === 0 ? "rgba(0,255,163,0.12)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${i === 0 ? "rgba(0,255,163,0.3)" : "rgba(255,255,255,0.08)"}`,
                    color: i === 0 ? "#00ffa3" : "rgba(255,255,255,0.6)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
