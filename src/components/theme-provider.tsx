
"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ThemeProviderProps } from "next-themes/dist/types"
import { useUIState } from "@/hooks/use-ui-state"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const { isGlassTheme } = useUIState();

  React.useEffect(() => {
    document.body.classList.toggle('glass-theme', isGlassTheme);
  }, [isGlassTheme]);

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
