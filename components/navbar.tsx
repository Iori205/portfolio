"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/", hash: "#hero" },
  { name: "Projects", href: "/", hash: "#projects" },
  { name: "Skills", href: "/", hash: "#skills" },
  { name: "Contact", href: "/", hash: "#contact" },
];

const scrollSections: { id: string; activeName: string }[] = [
  { id: "projects", activeName: "Projects" },
  { id: "skills", activeName: "Skills" },
  { id: "contact", activeName: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("Home");
  const [isNearContact, setIsNearContact] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname === "/projects") setActiveSection("Projects");
      else if (pathname === "/skills") setActiveSection("Skills");
      else if (pathname === "/contact") setActiveSection("Contact");
      else setActiveSection("Home");
      setIsNearContact(pathname === "/contact");
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      const contactEl = document.getElementById("contact");
      if (contactEl) {
        const contactTop = contactEl.offsetTop;
        setIsNearContact(
          window.scrollY + window.innerHeight * 0.55 > contactTop,
        );
      }

      for (let i = scrollSections.length - 1; i >= 0; i--) {
        const { id, activeName } = scrollSections[i];
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop } = element;
          if (scrollPosition >= offsetTop) {
            setActiveSection(activeName);
            return;
          }
        }
      }

      if (window.scrollY < 300) {
        setActiveSection("Home");
        setIsNearContact(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="
nav-dock fixed left-1/2 z-50 w-full max-w-[calc(100vw-1.5rem)] -translate-x-1/2 px-3 sm:max-w-none sm:px-0
"
      aria-label="Main navigation"
    >
      <div
        className="
    relative
    mx-auto
    flex
    w-fit
    max-w-full
    items-center
    gap-1
    overflow-x-auto
    border
    border-[var(--void-border)]
    bg-black/70
    px-2
    py-2
    backdrop-blur-sm
    scrollbar-hide
  "
      >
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
                "relative shrink-0 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.12em] transition-all duration-300",
                isActive
                  ? "border border-white bg-white text-black"
                  : "border border-transparent text-zinc-500 hover:text-white",
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 -z-10 bg-white"
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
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
