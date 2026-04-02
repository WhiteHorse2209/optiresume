"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, Wand2 } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", color: "text-violet" },
  { href: "/ai-generator", label: "AI Generator", color: "text-cyan" },
  { href: "/builder", label: "Resume Builder", color: "text-sky" },
  { href: "/ats-checker", label: "ATS Checker", color: "text-amber" },
];

const activeColors: Record<string, string> = {
  "/": "bg-violet/10 text-violet",
  "/ai-generator": "bg-cyan/10 text-cyan",
  "/builder": "bg-sky/10 text-sky",
  "/ats-checker": "bg-amber/10 text-amber",
};

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-surface/80 backdrop-blur-2xl border border-border-light rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl shadow-black/20">
          {/* Subtle top border glow */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent rounded-t-2xl" />

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet to-cyan flex items-center justify-center shadow-lg shadow-violet/20"
              >
                <FileText className="w-4 h-4 text-white" size={16} />
              </motion.div>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan animate-pulse-glow" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight">
              <span className="text-gradient-cyber">Opti</span>
              <span className="text-foreground">Resume</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium transition-all duration-300"
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-pill"
                      className={`absolute inset-0 rounded-xl ${activeColors[link.href]?.split(" ")[0] || "bg-violet/10"}`}
                      style={{ opacity: 0.15 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive
                        ? activeColors[link.href]?.split(" ")[1] || "text-violet"
                        : "text-muted-light hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <Link
            href="/ai-generator"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet via-violet-dark to-cyan text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet/25 hover:shadow-xl hover:shadow-violet/35 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] animate-gradient"
          >
            <Wand2 size={14} />
            Generate with AI
          </Link>

          {/* Mobile */}
          <button className="md:hidden p-2 rounded-xl hover:bg-white/5 transition-colors" id="mobile-menu-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
