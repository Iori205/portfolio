"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/", hash: "#hero" },
  { name: "Projects", href: "/", hash: "#projects" },
  { name: "About", href: "/about", hash: "" },
  { name: "Contact", href: "/", hash: "#contact" },
];

const scrollSections: { id: string; activeName: string }[] = [
  { id: "projects", activeName: "Projects" },
  { id: "skills", activeName: "Projects" },
  { id: "contact", activeName: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("Home");
  const [isNearContact, setIsNearContact] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      const current = navLinks.find((link) => link.href === pathname);
      if (current) {
        setActiveSection(current.name);
      }
      setIsNearContact(pathname === "/contact");
      return;
    }

    const sectionIds = scrollSections.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          const match = scrollSections.find((s) => s.id === id);
          if (match) {
            setActiveSection(match.activeName);
            setIsNearContact(id === "contact");
          }
        } else if (window.scrollY < 300) {
          setActiveSection("Home");
          setIsNearContact(false);
        }
      },
      { threshold: [0.15, 0.4, 0.7], rootMargin: "-20% 0px -35% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // Reset to Home when scrolled to the very top.
    const handleTop = () => {
      if (window.scrollY < 300) {
        setActiveSection("Home");
        setIsNearContact(false);
      }
    };
    window.addEventListener("scroll", handleTop, { passive: true });
    handleTop();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTop);
    };
  }, [pathname]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className={cn(
        "nav-dock fixed left-1/2 z-50 w-full max-w-[calc(100vw-1.5rem)] -translate-x-1/2 px-3 transition-opacity duration-300 sm:max-w-none sm:px-0",
        isNearContact ? "opacity-55 hover:opacity-100" : "opacity-100",
      )}
      aria-label="Main navigation"
    >
      <div className="relative mx-auto flex w-fit max-w-full items-center gap-0.5 overflow-x-auto border border-[var(--void-border)] bg-black/80 p-1 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur-xl scrollbar-hide sm:gap-1 sm:px-2 sm:py-2">
        <div className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-white/40" />
        <div className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-white/40" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/40" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/40" />

        {navLinks.map((link) => {
          const isActive = activeSection === link.name;
          const href =
            pathname === "/" || link.href !== "/"
              ? `${link.href}${link.hash}`
              : link.hash || link.href;

          return (
            <Link
              key={link.name}
              href={href}
              onClick={() => setActiveSection(link.name)}
              className={cn(
                "relative shrink-0 px-3 py-2 text-[10px] uppercase tracking-[0.16em] transition-all duration-300 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.10em]",
                isActive
                  ? "bg-[#00ffc6] text-black shadow-[0_0_25px_rgba(255,255,255,0.18)]"
                  : "nav-underline text-zinc-100 hover:text-[#00ffc6]",
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 -z-10 bg-[#00ffc6]"
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 24,
                  }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
