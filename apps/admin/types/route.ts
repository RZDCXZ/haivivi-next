import type { ReactNode } from "react";

export type RouteItem = {
  title: string;
  icon?: ReactNode;
  href?: string;
  children?: RouteItem[];
};
