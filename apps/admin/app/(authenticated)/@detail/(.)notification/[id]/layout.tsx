import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function NotificationDetailLayout({ children }: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/notification/" zIndex={41}>
      {children}
    </InterceptedWrapper>
  );
}
