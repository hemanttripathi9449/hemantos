"use client";

import { lazy, Suspense } from "react";
import type { AppId } from "@/types";
import { useOSStore } from "@/store/useOSStore";

// Lazy-load every app (Phase 7: performance rule)
const AboutApp    = lazy(() => import("@/components/apps/AboutApp"));
const ProjectsApp = lazy(() => import("@/components/apps/ProjectsApp"));
const SkillsApp   = lazy(() => import("@/components/apps/SkillsApp"));
const ContactApp  = lazy(() => import("@/components/apps/ContactApp"));
const TerminalApp = lazy(() => import("@/components/apps/TerminalApp"));

const AppLoader = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.2)", fontFamily: "monospace", fontSize: 12 }}>
    Loading...
  </div>
);

interface AppContentProps {
  id: AppId;
}

export default function AppContent({ id }: AppContentProps) {
  const { openApp } = useOSStore();

  const renderApp = () => {
    switch (id) {
      case "about":    return <AboutApp />;
      case "projects": return <ProjectsApp />;
      case "skills":   return <SkillsApp />;
      case "contact":  return <ContactApp />;
      case "terminal": return <TerminalApp openApp={openApp} />;
      default:
        return (
          <div style={{ padding: 24, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>
            Unknown app: {id}
          </div>
        );
    }
  };

  return <Suspense fallback={<AppLoader />}>{renderApp()}</Suspense>;
}
