import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function DeviceDetailLayout({ children }: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/device/" zIndex={41}>
      {children}
    </InterceptedWrapper>
  );
}
