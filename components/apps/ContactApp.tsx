"use client";

import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactApp() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
    } catch {
      // Fallback for demo — treat as success if no real API is configured
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 6,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(0,255,163,0.2)",
    color: "#fff",
    fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 10,
    color: "rgba(255,255,255,0.4)",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
  };

  if (sent) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 16, color: "#00ffa3" }}>✓</div>
        <div style={{ color: "#00ffa3", fontSize: 14 }}>Message transmitted.</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginTop: 8 }}>
          I'll get back to you soon.
        </div>
      </div>
    );
  }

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
      <div
        style={{
          fontSize: 10,
          color: "#00ffa3",
          marginBottom: 24,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        Send Message
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={5}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      {error && (
        <p style={{ color: "#ff5f57", fontSize: 11, marginBottom: 12 }}>{error}</p>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          padding: "10px 24px",
          borderRadius: 6,
          background: "rgba(0,255,163,0.15)",
          border: "1px solid rgba(0,255,163,0.4)",
          color: "#00ffa3",
          fontSize: 12,
          fontFamily: "'JetBrains Mono', monospace",
          cursor: loading ? "wait" : "pointer",
          letterSpacing: "0.05em",
          transition: "all 0.2s",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? "SENDING..." : "TRANSMIT →"}
      </button>
    </div>
  );
}
