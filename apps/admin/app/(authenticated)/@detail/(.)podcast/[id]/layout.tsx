import { InterceptedWrapper } from "@repo/ui";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function PodcastDetailLayout({ children }: LayoutProps) {
  return (
    <InterceptedWrapper pathPrefix="/podcast/">{children}</InterceptedWrapper>
  );
}
