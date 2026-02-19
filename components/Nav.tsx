"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: "/library", label: "Library" },
    { href: "/upload", label: "Upload" },
  ];

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6"
      style={{
        height: "60px",
        borderBottom: "1px solid var(--dust)",
        backgroundColor: "var(--ivory)",
      }}
    >
      <Logo />
      <div className="flex items-center gap-6">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="no-underline transition-colors duration-200"
              style={{
                fontFamily: "var(--font-source-serif), 'Source Serif 4', Georgia, serif",
                fontSize: "0.85rem",
                color: isActive ? "var(--terracotta)" : "var(--ink2)",
                borderBottom: isActive ? "1.5px solid var(--terracotta)" : "1.5px solid transparent",
                paddingBottom: "2px",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
