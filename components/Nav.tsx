"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/professional", label: "Professional" },
  { href: "/projects", label: "Projects" },
  { href: "/interests", label: "Interests" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 px-4 pt-4">
      <div className="max-w-5xl mx-auto px-6 py-3 rounded-full glass flex items-center justify-between">
        <Link href="/" className="font-semibold text-mahogany text-lg tracking-tight hover:text-accent transition-colors">
          Samuel DiSorbo
        </Link>
        <div className="hidden md:flex items-center gap-1 text-sm">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3.5 py-1.5 rounded-full transition-all hover:text-accent ${
                pathname === l.href ? "glass-btn text-accent font-medium" : "text-mahogany/70 hover:bg-white/30"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
