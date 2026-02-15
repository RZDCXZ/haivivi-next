import "./styles.css";

import { DesignSystemProvider } from "@repo/ui";
import { fonts } from "@repo/ui/lib/fonts";
import type { ReactNode } from "react";

import { ZodLocaleInit } from "@/components/zod-locale-init";

type RootLayoutProperties = {
  readonly children: ReactNode;
};

const RootLayout = ({ children }: RootLayoutProperties) => (
  <html className={fonts} lang="zh-CN" suppressHydrationWarning>
    <body>
      <ZodLocaleInit />
      <DesignSystemProvider>{children}</DesignSystemProvider>
    </body>
  </html>
);

export default RootLayout;
