import type { AppId, AppMeta } from "@/types";

export const APP_META: Record<AppId, AppMeta> = {
  about:    { title: "About Me",  icon: "◈" },
  projects: { title: "Projects",  icon: "◉" },
  skills:   { title: "Skills",    icon: "◎" },
  contact:  { title: "Contact",   icon: "◷" },
  terminal: { title: "Terminal",  icon: ">" },
};
