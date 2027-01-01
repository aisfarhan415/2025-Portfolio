"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useThemeStore } from "./utils/themeStore";
import "./globals.css";
import CustomCursor from "./components/customcursor";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useThemeStore();

  useEffect(() => {
    if (theme === "glass") {
      document.body.classList.add("theme-glass");
      document.body.classList.remove("theme-tactile");
    } else {
      document.body.classList.add("theme-tactile");
      document.body.classList.remove("theme-glass");
    }
  }, [theme]);

  return (
    <html lang="en">
      <head>
        <title>Ais Farhan | Frontend Engineer · Design-to-code</title>
        <meta name="description" content="Frontend engineer Ais Farhan: React, Next.js, TypeScript, product design, and public-sector digital workflows. Explore selected case studies." />
        <link rel="icon" href="/assets/favicon.svg" />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <CustomCursor />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}

