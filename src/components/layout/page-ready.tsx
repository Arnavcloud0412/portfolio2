"use client";

import { createContext, useContext } from "react";

/** True once the boot cover starts to lift and the page can play its entrance. */
export const PageReadyContext = createContext(false);

export function usePageReady() {
  return useContext(PageReadyContext);
}
