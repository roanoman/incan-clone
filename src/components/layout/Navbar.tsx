"use client";

import { useEffect, useState } from "react";
import { Building2, ChevronDown } from "lucide-react";
import { navItems } from "@/data/content";
import { cn } from "@/lib/utils";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white transition-shadow duration-200",
        isScrolled ? "border-line shadow-card" : "border-transparent",
      )}
    >
      <div className="container-brand flex h-20 items-center justify-between gap-6">
        <AppLink
          href="#top"
          className="inline-flex items-center gap-3 rounded-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-brand bg-teal text-white">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xl font-extrabold leading-none tracking-[0.14em] text-ocean">
              INCAN
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase leading-none tracking-[0.24em] text-teal">
              PROJECT GROUP
            </span>
          </span>
        </AppLink>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.label;

              if (!hasChildren) {
                return (
                  <li key={item.label}>
                    <AppLink
                      href={item.href}
                      className="rounded-sm py-2 text-sm font-semibold text-ocean transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
                    >
                      {item.label}
                    </AppLink>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(item.label)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      // Return focus to the parent link before hiding the
                      // panel, so keyboard users don't lose their place.
                      // (The focus event re-opens the menu; the close below
                      // runs after it and wins.)
                      event.currentTarget
                        .querySelector<HTMLAnchorElement>(":scope > a")
                        ?.focus();
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <AppLink
                    href={item.href}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className="inline-flex items-center gap-1 rounded-sm py-2 text-sm font-semibold text-ocean transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-teal transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </AppLink>

                  <div
                    className={cn(
                      "absolute left-0 top-full pt-2 transition-all duration-150",
                      isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0",
                    )}
                  >
                    <ul className="w-64 rounded-brand border border-line bg-white p-2 shadow-card-lg">
                      {item.children?.map((child) => (
                        <li key={child.label}>
                          <AppLink
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-brand px-3.5 py-2.5 text-sm font-medium text-text transition-colors hover:bg-cloud hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                          >
                            {child.label}
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button href="#contact" variant="primary" className="px-5 py-3" showArrow>
              Discuss Your Project
            </Button>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
