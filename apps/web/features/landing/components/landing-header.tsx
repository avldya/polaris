"use client";

import Link from "next/link";
import { PolarisIcon } from "@polaris/ui/components/common/polaris-icon";
import { cn } from "@polaris/ui/lib/utils";
import { useAuthStore } from "@polaris/core/auth";
import { useLocale } from "../i18n";
import { headerButtonClassName } from "./shared";

export function LandingHeader({
  variant = "dark",
  hideLogo = false,
}: {
  variant?: "dark" | "light";
  hideLogo?: boolean;
}) {
  const { t } = useLocale();
  const user = useAuthStore((s) => s.user);
  const ctaHref = user ? "/" : "/login";
  const ctaLabel = user ? t.header.dashboard : t.header.cta;

  return (
    <header
      className={cn(
        "relative inset-x-0 top-0 z-30",
        variant === "dark"
          ? "absolute bg-transparent"
          : "border-b border-[#0a0d12]/8 bg-white",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-[76px] max-w-[1320px] items-center px-4 sm:px-6 lg:px-8",
          hideLogo ? "justify-end" : "justify-between",
        )}
      >
        {!hideLogo && (
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <PolarisIcon
              className={cn(
                "size-5",
                variant === "dark" ? "text-white" : "text-[#0a0d12]",
              )}
              noSpin
            />
            <span
              className={cn(
                "text-[18px] font-semibold tracking-[0.04em] lowercase sm:text-[20px]",
                variant === "dark" ? "text-white/92" : "text-[#0a0d12]",
              )}
            >
              polaris
            </span>
          </Link>
        )}

        <Link href={ctaHref} className={headerButtonClassName("solid", variant)}>
          {ctaLabel}
        </Link>
      </div>
    </header>
  );
}
