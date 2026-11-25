"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/**
 * Leaf client component that marks the current page with aria-current.
 * Always render inside <Suspense> (see NavList): with Cache Components,
 * usePathname suspends while prerendering routes with dynamic params.
 */
export function NavLink({ href, className, children }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
