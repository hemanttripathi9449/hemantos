"use client";

import { useState, useRef, useEffect } from "react";
import { userConfig } from "@/config/user.config";
import type { AppId } from "@/types";

interface HistoryEntry {
  type: "motd" | "cmd" | "out";
  text: string;
}

interface TerminalAppProps {
  openApp: (id: AppId) => void;
}

const VALID_APPS: AppId[] = ["about", "projects", "skills", "contact", "terminal"];

function executeCommand(raw: string, openApp: (id: AppId) => void): string | null {
  const parts = raw.trim().split(" ");
  const cmd = parts[0].toLowerCase();

  switch (cmd) {
    case "whoami":
      return `${userConfig.user.name}\n${userConfig.user.title}\n${userConfig.user.location}`;

    case "help":
      return [
        "Available commands:",
        "  whoami       — display user info",
        "  projects     — list all projects",
        "  skills       — list all skills",
        "  open [app]   — open an app window",
        "  clear        — clear terminal",
        "  help         — show this help",
      ].join("\n");

    case "projects":
      return userConfig.projects
        .map((p) => `  ${p.name.padEnd(16)} [${p.status}]  ${p.desc}`)
        .join("\n");

    case "skills":
      return Object.entries(userConfig.skills)
        .map(([cat, s]) => `  ${cat}:\n    ${s.join(", ")}`)
        .join("\n");

    case "open": {
      const target = parts[1]?.toLowerCase() as AppId;
      if (target && VALID_APPS.includes(target)) {
        openApp(target);
        return `Opening ${target}...`;
      }
      return `Usage: open [${VALID_APPS.join("|")}]`;
    }

    case "":
      return null;

    default:
      return `command not found: ${cmd}\nType 'help' for available commands.`;
  }
}

export default function TerminalApp({ openApp }: TerminalAppProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([
    { type: "motd", text: userConfig.terminal.motd },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    const output = executeCommand(trimmed, openApp);
    const newEntries: HistoryEntry[] = [{ type: "cmd", text: `$ ${trimmed}` }];
    if (output !== null) newEntries.push({ type: "out", text: output });
    setHistory((h) => [...h, ...newEntries]);
  };

  return (
    <div
      style={{
        height: "100%",
        padding: "16px 20px",
        overflow: "auto",
        cursor: "text",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        lineHeight: 1.7,
        color: "rgba(255,255,255,0.85)",
        boxSizing: "border-box",
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((entry, i) => (
        <pre
          key={i}
          style={{
            margin: 0,
            whiteSpace: "pre-wrap",
            wordBreak: "break-all",
            color:
              entry.type === "cmd"
                ? "#00ffa3"
                : entry.type === "motd"
                ? "rgba(255,255,255,0.4)"
                : "rgba(255,255,255,0.8)",
          }}
        >
          {entry.text}
        </pre>
      ))}

      {/* Input line */}
      <div style={{ display: "flex", alignItems: "center", marginTop: 4 }}>
        <span style={{ color: "#00ffa3", marginRight: 8 }}>$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleCommand(input);
              setInput("");
            }
          }}
          autoFocus
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            color: "rgba(255,255,255,0.9)",
            fontSize: 12,
            fontFamily: "'JetBrains Mono', monospace",
            caretColor: "#00ffa3",
          }}
        />
      </div>

      <div ref={endRef} />
    </div>
  );
}
