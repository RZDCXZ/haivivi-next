"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui";
import type { ReactNode } from "react";

export type TabItem = {
  value: string;
  label: string;
  content: ReactNode;
};

type DetailTabsProps = {
  tabs: TabItem[];
  defaultValue?: string;
};

export function DetailTabs({ tabs, defaultValue }: DetailTabsProps) {
  const defaultTab = defaultValue || tabs[0]?.value;

  return (
    <Tabs className="w-full" defaultValue={defaultTab}>
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent className="mt-4" key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
