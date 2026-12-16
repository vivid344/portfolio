"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils/shadcn";

export const Navigation = () => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <nav
      className="flex items-center gap-3 text-xs font-medium sm:gap-5 sm:text-sm lg:gap-7"
      aria-label="メインナビゲーション"
    >
      {NAV_LINKS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-2 transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-[var(--portfolio-accent)] after:transition-transform hover:text-[var(--portfolio-ink)] hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4",
              active
                ? "text-[var(--portfolio-ink)] after:scale-x-100"
                : "text-[var(--portfolio-muted)]",
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
};
