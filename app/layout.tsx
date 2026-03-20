import type { Metadata } from "next";
import { userConfig } from "@/config/user.config";
import "./globals.css";

export const metadata: Metadata = {
  title: `${userConfig.user.name} — ${userConfig.os.name}`,
  description: userConfig.user.bio,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
