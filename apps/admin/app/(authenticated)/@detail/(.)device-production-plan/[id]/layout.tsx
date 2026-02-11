import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function DeviceProductionPlanDetailLayout({
  children,
}: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/device-production-plan/" zIndex={41}>
      {children}
    </InterceptedWrapper>
  );
}
