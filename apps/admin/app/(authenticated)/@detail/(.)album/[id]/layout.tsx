import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function AlbumDetailLayout({ children }: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/album/" zIndex={41}>
      {children}
    </InterceptedWrapper>
  );
}
