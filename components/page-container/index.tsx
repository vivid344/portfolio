import { PropsWithChildren } from "react";

import { cn } from "@/lib/utils/shadcn";

type PageContainerProps = PropsWithChildren<{
  className?: string;
  centered?: boolean;
}>;

export const PageContainer = ({
  children,
  className,
  centered = false,
}: PageContainerProps) => {
  return (
    <main
      className={cn(
        "screen relative flex min-h-[calc(100vh_-_theme(spacing.16))] items-start justify-between break-words bg-background px-40 pb-4 pt-12 max-md:p-8",
        centered && "md:items-center",
        className,
      )}
    >
      {children}
    </main>
  );
};
