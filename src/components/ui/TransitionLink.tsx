"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "@/context/TransitionContext";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * Drop-in replacement for next/link that plays the FIRESTRAW page
 * transition. Keeps Next's prefetching, and falls back to normal
 * behaviour for new-tab clicks, external links, mailto: and tel:.
 */
export function TLink({ href, onClick, target, ...rest }: Props) {
  const { navigate } = usePageTransition();
  return (
    <Link
      href={href}
      target={target}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || target === "_blank") return;
        if (/^(https?:|mailto:|tel:)/.test(href)) return;
        e.preventDefault();
        navigate(href);
      }}
    />
  );
}
