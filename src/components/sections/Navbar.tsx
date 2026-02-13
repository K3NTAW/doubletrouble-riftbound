"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Swords, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Rules", href: "/rules" },
  { label: "Philosophy", href: "/philosophy" },
  { label: "Get Started", href: "/get-started" },
  { label: "Interested?", href: "/interest" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`animate-navbar-enter fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Swords className="h-5 w-5 text-rift-orange" />
          <span className="text-sm font-bold">
            <span className="text-gradient-orange">Double</span>{" "}
            <span className="text-foreground">Trouble</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-rift-orange/10 font-medium text-rift-orange"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/interest"
          className="hidden rounded-full bg-rift-orange px-5 py-2 text-xs font-semibold text-white transition-all hover:scale-105 hover:bg-rift-orange-light hover:shadow-md hover:shadow-rift-orange/20 md:inline-flex"
        >
          I&apos;m In
        </Link>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-rift-orange/10 font-medium text-rift-orange"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/interest"
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-rift-orange px-5 text-sm font-semibold text-white transition-all hover:bg-rift-orange-light"
            >
              I&apos;m In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
