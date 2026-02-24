'use client'

import { useEffect, useMemo, useState } from "react";

const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
} as const;

type MediaQueryResult = {
  sm: boolean;
  md: boolean;
  lg: boolean;
  xl: boolean;
  xxl: boolean;
};

export function useMediaQuery(): MediaQueryResult {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onChange = () => setWidth(window.innerWidth);
    onChange();
    window.addEventListener("resize", onChange);
    return () => window.removeEventListener("resize", onChange);
  }, []);

  return useMemo(
    () => ({
      sm: width >= BREAKPOINTS.sm,
      md: width >= BREAKPOINTS.md,
      lg: width >= BREAKPOINTS.lg,
      xl: width >= BREAKPOINTS.xl,
      xxl: width >= BREAKPOINTS.xxl,
    }),
    [width]
  );
}
