"use client";

import { Avatar, AvatarFallback, AvatarImage, DetailLink } from "@repo/ui";
import type { ComponentProps, ReactNode } from "react";

type ResourceLinkProps = {
  href: ComponentProps<typeof DetailLink>["href"];
  image?: string | null;
  children: ReactNode;
};

/** 表格中带头像的资源链接 */
export function ResourceLink({ href, image, children }: ResourceLinkProps) {
  return (
    <DetailLink
      className="inline-flex min-w-0 items-center gap-2 no-underline"
      href={href}
    >
      <Avatar className="h-6 w-6 shrink-0">
        <AvatarImage src={image ?? undefined} />
        <AvatarFallback />
      </Avatar>
      {children}
    </DetailLink>
  );
}
