"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/feedback", label: "Feedback" },
  { href: "/slideshow", label: "Slideshow" },
  { href: "/todo", label: "Todo" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="w-full border-b bg-white/60 backdrop-blur sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center gap-6 px-6 h-14">
        <Link href="/" className="font-semibold text-lg">
          MiniApps
        </Link>
        <ul className="flex items-center gap-4 text-sm">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "px-3 py-1 rounded-md transition-colors hover:bg-gray-100",
                    active && "bg-gray-900 text-white hover:bg-gray-900"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
