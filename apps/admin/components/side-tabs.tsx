"use client";

import { cn, Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui";
import type { ComponentProps, ReactNode } from "react";

function SideTabs(props: ComponentProps<typeof Tabs>) {
  return <Tabs orientation="vertical" {...props} />;
}

function SideTabsList(props: ComponentProps<typeof TabsList>) {
  return <TabsList variant="line" {...props} />;
}

function SideTabsTrigger(props: ComponentProps<typeof TabsTrigger>) {
  return <TabsTrigger {...props} />;
}

function SideTabsContent({
  className,
  ...props
}: ComponentProps<typeof TabsContent>) {
  return <TabsContent className={cn("p-6", className)} {...props} />;
}

type SideTabsNavProps = {
  children: ReactNode;
  className?: string;
  width?: number | string;
};

function SideTabsNav({ children, className, width = 200 }: SideTabsNavProps) {
  const widthStyle = typeof width === "number" ? `${width}px` : width;
  return (
    <div className={cn("shrink-0", className)} style={{ width: widthStyle }}>
      {children}
    </div>
  );
}

export {
  SideTabs,
  SideTabsContent,
  SideTabsList,
  SideTabsNav,
  SideTabsTrigger,
};
