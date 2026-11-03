"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Header />
      <main className="min-h-screen">{children}</main>
    </MotionConfig>
  );
}
