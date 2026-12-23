import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontClassName } from "../fonts";
import { siteConfig } from "@/config/site";
import "../globals.css";

export const metadata: Metadata = {
  ...(siteConfig.publicOrigin ? { metadataBase: new URL(siteConfig.publicOrigin) } : {}),
  title: "SHOL — Simplice House of Languages",
  description: "Languages Open New Opportunities.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fontClassName} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
