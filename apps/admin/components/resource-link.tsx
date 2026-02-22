"use client";

import { Avatar, AvatarFallback, AvatarImage, cn, DetailLink } from "@repo/ui";
import type { ComponentProps, ReactNode } from "react";

type ResourceLinkProps = {
  href: ComponentProps<typeof DetailLink>["href"];
  image?: string | null;
  muted?: boolean;
  children: ReactNode;
};

/** 表格中带头像的资源链接 */
export function ResourceLink({
  href,
  image,
  muted = false,
  children,
}: ResourceLinkProps) {
  return (
    <DetailLink
      className={cn(
        "inline-flex min-w-0 items-center gap-2 no-underline",
        muted && "text-muted-foreground"
      )}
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
