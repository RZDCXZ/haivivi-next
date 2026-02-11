import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function MemoryDetailLayout({ children }: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/memory/" zIndex={42}>
      {children}
    </InterceptedWrapper>
  );
}
