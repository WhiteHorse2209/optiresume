"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, Sparkles } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/builder", label: "Resume Builder" },
    { href: "/ats-checker", label: "ATS Checker" },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-card-strong px-6 py-3 flex items-center justify-between shadow-lg shadow-black/[0.03]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald to-emerald-dark flex items-center justify-center shadow-md">
                <FileText className="w-4.5 h-4.5 text-white" size={18} />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gold flex items-center justify-center">
                <Sparkles className="w-2 h-2 text-white" size={8} />
              </div>
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-primary">
              Opti<span className="text-emerald">Resume</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active"
                      className="absolute inset-0 bg-emerald/10 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive ? "text-emerald-dark font-semibold" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <Link
            href="/builder"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald to-emerald-dark text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg hover:shadow-emerald/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles size={14} />
            Get Started
          </Link>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-xl hover:bg-black/5 transition-colors" id="mobile-menu-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
