"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, buildWhatsappUrl } from "@/lib/constants";
import { useEnrollment } from "@/components/enrollment-provider";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openEnrollment } = useEnrollment();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-brand-black/90 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link href="#top" className="font-heading text-2xl tracking-wider text-white">
          STATION<span className="text-brand-yellow">FIT</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wide text-white/70 transition-colors hover:text-brand-yellow"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsappUrl("Olá! Vim pelo site e quero mais informações da StationFit.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-brand-yellow"
          >
            WhatsApp
          </a>
          <Button
            onClick={() => openEnrollment()}
            className="bg-brand-yellow font-semibold uppercase tracking-wide text-brand-black hover:bg-brand-yellow/90"
          >
            Aula Experimental
          </Button>
        </div>

        <button
          aria-label="Abrir menu"
          className="text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-brand-black px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium uppercase tracking-wide text-white/80 hover:bg-white/5 hover:text-brand-yellow"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            onClick={() => {
              setMobileOpen(false);
              openEnrollment();
            }}
            className="mt-3 w-full bg-brand-yellow font-semibold uppercase tracking-wide text-brand-black hover:bg-brand-yellow/90"
          >
            Aula Experimental
          </Button>
        </div>
      )}
    </header>
  );
}
