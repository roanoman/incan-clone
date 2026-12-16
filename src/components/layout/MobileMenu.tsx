"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { navItems, siteInfo } from "@/data/content";
import { cn } from "@/lib/utils";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const closeMenu = () => {
    setIsOpen(false);
    setOpenGroup(null);
  };

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleGroup = (label: string) => {
    setOpenGroup((prev) => (prev === label ? null : label));
  };

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="inline-flex h-10 w-10 items-center justify-center rounded-brand text-ocean transition-colors hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
      >
        {isOpen ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6" aria-hidden="true" />
        )}
      </button>

      <div
        className={cn(
          "fixed inset-0 z-50 transition-opacity duration-200",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        inert={!isOpen}
      >
        <div
          className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
          onClick={closeMenu}
        />

        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={cn(
            "fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-card-lg transition-transform duration-300 ease-out",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-20 items-center justify-between border-b border-line px-6">
            <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-ocean">
              Menu
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-brand text-ocean transition-colors hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-6 py-6"
          >
            <ul className="space-y-2">
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isGroupOpen = openGroup === item.label;

                if (!hasChildren) {
                  return (
                    <li key={item.label} className="border-b border-line/70 pb-2">
                      <AppLink
                        href={item.href}
                        onClick={closeMenu}
                        className="block rounded-brand px-2 py-2.5 text-base font-bold text-ocean transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                      >
                        {item.label}
                      </AppLink>
                    </li>
                  );
                }

                return (
                  <li key={item.label} className="border-b border-line/70 pb-2">
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.label)}
                      aria-expanded={isGroupOpen}
                      className="flex w-full items-center justify-between rounded-brand px-2 py-2.5 text-left text-base font-bold text-ocean transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-teal transition-transform duration-200",
                          isGroupOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {isGroupOpen && item.children ? (
                      <ul className="mt-1 space-y-1 pl-4 pb-2">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <AppLink
                              href={child.href}
                              onClick={closeMenu}
                              className="block rounded-brand px-2 py-2 text-sm font-medium text-text transition-colors hover:bg-cloud hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                            >
                              {child.label}
                            </AppLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-4">
              <Button
                href="#contact"
                variant="primary"
                onClick={closeMenu}
                className="w-full"
                showArrow
              >
                Discuss Your Project
              </Button>

              <div className="space-y-2 border-t border-line pt-4 text-sm text-muted">
                <a
                  href={siteInfo.phoneHref}
                  onClick={closeMenu}
                  className="flex items-center gap-2 py-1 transition-colors hover:text-teal focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{siteInfo.phone}</span>
                </a>
                <a
                  href={siteInfo.emailHref}
                  onClick={closeMenu}
                  className="flex items-center gap-2 py-1 transition-colors hover:text-teal focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{siteInfo.email}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
