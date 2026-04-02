"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText, Target, ArrowRight, Sparkles, CheckCircle2,
  Zap, Shield, TrendingUp, Star, Wand2, BarChart3,
  Palette, Layers,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const features = [
  {
    icon: Wand2, title: "AI-Powered", color: "from-violet to-pink",
    glow: "shadow-violet/20", textColor: "text-violet",
    desc: "Our AI generates ATS-optimized resumes with metrics and action verbs automatically.",
  },
  {
    icon: Shield, title: "ATS Optimized", color: "from-cyan to-sky",
    glow: "shadow-cyan/20", textColor: "text-cyan",
    desc: "Every template passes through Applicant Tracking Systems with flying colors.",
  },
  {
    icon: Zap, title: "Lightning Fast", color: "from-amber to-rose",
    glow: "shadow-amber/20", textColor: "text-amber",
    desc: "Generate a complete resume in under 60 seconds. Edit in real-time with live preview.",
  },
  {
    icon: TrendingUp, title: "Score & Improve", color: "from-pink to-violet",
    glow: "shadow-pink/20", textColor: "text-pink",
    desc: "Get instant feedback on your resume's compatibility and readability scores.",
  },
];

const testimonials = [
  {
    name: "Sarah Chen", role: "UX Designer at Google",
    text: "OptiResume helped me land interviews at 3 FAANG companies. The ATS checker was a game-changer!",
    rating: 5, color: "border-violet/20",
  },
  {
    name: "Marcus Johnson", role: "Software Engineer",
    text: "I went from getting zero callbacks to 5 interview requests in a week. The AI generator is magic.",
    rating: 5, color: "border-cyan/20",
  },
  {
    name: "Emily Rodriguez", role: "Product Manager at Stripe",
    text: "The real-time preview and ATS scoring gave me the confidence to apply boldly. 10/10!",
    rating: 5, color: "border-pink/20",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background gradient-mesh-dark relative noise-overlay">
      {/* ═══════ HERO ═══════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-20 overflow-hidden">
        {/* Animated Orbs */}
        <div className="absolute top-10 left-[10%] w-[500px] h-[500px] bg-violet/[0.07] rounded-full blur-[120px] orb-1" />
        <div className="absolute bottom-10 right-[10%] w-[400px] h-[400px] bg-cyan/[0.06] rounded-full blur-[100px] orb-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink/[0.04] rounded-full blur-[150px] orb-3" />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-sm font-medium backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse-glow" />
            <span className="text-gradient-ocean font-semibold">Trusted by 50,000+ professionals</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={0} variants={fadeUp} initial="hidden" animate="visible"
          className="golden-text-h1 font-display text-center max-w-5xl relative z-10"
        >
          Build to{" "}
          <span className="text-gradient-cyber">Impress.</span>
          <br />
          Optimize to{" "}
          <span className="text-gradient-sunset">Win.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={1} variants={fadeUp} initial="hidden" animate="visible"
          className="golden-text-body text-muted-light text-center max-w-2xl mt-6 text-lg relative z-10"
        >
          Create stunning, ATS-optimized resumes powered by AI. Build, score, and perfect your career story in minutes.
        </motion.p>

        {/* ─── Feature Cards (3 unique) ─── */}
        <motion.div
          custom={2} variants={fadeUp} initial="hidden" animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 w-full max-w-5xl relative z-10"
        >
          {/* Card 1: AI Generator — Violet/Cyan full-width */}
          <Link href="/ai-generator" className="group md:col-span-3" id="hero-card-ai">
            <motion.div
              whileHover={{ y: -6, scale: 1.005 }}
              whileTap={{ scale: 0.995 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative glass-card p-8 md:p-10 cursor-pointer overflow-hidden transition-all duration-500 card-hover-violet"
            >
              {/* Animated gradient border top */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

              {/* Glow orb */}
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-violet/15 to-cyan/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-pink/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
                <motion.div
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-violet via-violet-dark to-cyan flex items-center justify-center shadow-2xl shadow-violet/30 shrink-0"
                >
                  <Wand2 className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="golden-text-h3 font-display text-foreground">
                      Generate with AI
                    </h2>
                    <span className="px-3 py-1 text-[10px] font-bold bg-gradient-to-r from-violet to-cyan text-white rounded-full uppercase tracking-wider animate-shimmer">
                      ✨ New
                    </span>
                  </div>
                  <p className="golden-text-body text-muted-light mb-4 max-w-2xl">
                    Enter your name, role, and basic details — our AI generates a complete resume with professional
                    bullet points, metrics, and action verbs. Score 90+ instantly.
                  </p>
                  <div className="flex items-center gap-2 text-violet font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    <Sparkles size={16} />
                    <span>Generate My Resume</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Card 2: Resume Builder — Sky/Cyan */}
          <Link href="/builder" className="group" id="hero-card-builder">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative glass-card p-7 cursor-pointer overflow-hidden h-full transition-all duration-500 card-hover-sky"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/30 to-transparent" />
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-sky/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky to-cyan flex items-center justify-center shadow-lg shadow-sky/25 mb-5">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h2 className="golden-text-h4 font-display mb-2 text-foreground">Manual Builder</h2>
                <p className="text-muted text-sm mb-5 leading-relaxed">
                  Craft your resume with our live-preview editor. Six color themes and instant PDF.
                </p>
                <div className="flex items-center gap-2 text-sky font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>Start Building</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Card 3: ATS Checker — Amber/Rose */}
          <Link href="/ats-checker" className="group" id="hero-card-ats">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative glass-card p-7 cursor-pointer overflow-hidden h-full transition-all duration-500 card-hover-amber"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-amber/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber to-rose flex items-center justify-center shadow-lg shadow-amber/25 mb-5">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h2 className="golden-text-h4 font-display mb-2 text-foreground">ATS Score Checker</h2>
                <p className="text-muted text-sm mb-5 leading-relaxed">
                  Upload your resume and get an instant ATS score with detailed feedback.
                </p>
                <div className="flex items-center gap-2 text-amber font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>Check Score</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute bottom-8 flex flex-col items-center gap-2 z-10"
        >
          <span className="text-xs text-muted font-medium tracking-widest uppercase">Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-violet/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section className="py-28 px-4 relative">
        <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-16"
          >
            <h2 className="golden-text-h2 font-display text-foreground mb-4">
              Why <span className="text-gradient-cyber">OptiResume</span>?
            </h2>
            <p className="golden-text-body text-muted max-w-2xl mx-auto text-lg">
              Everything you need to land your dream job, all in one place.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="glass-card p-7 group transition-all duration-500 hover:border-white/10"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg ${f.glow} group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className={`golden-text-h4 font-display mb-2 ${f.textColor}`}>{f.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section className="py-28 px-4 relative">
        <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-[400px] -translate-y-1/2 bg-gradient-to-r from-violet/[0.02] via-cyan/[0.03] to-pink/[0.02] blur-3xl" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="golden-text-h2 font-display text-foreground mb-4">
              How It <span className="text-gradient-sunset">Works</span>
            </h2>
            <p className="golden-text-body text-muted max-w-2xl mx-auto text-lg">Three simple steps to your dream job.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-14 left-[15%] right-[15%] h-px bg-gradient-to-r from-violet/30 via-cyan/30 to-pink/30" />
            {[
              { step: "01", title: "Enter Details", desc: "Input your name, role, and experience. Our AI does the rest.", icon: Layers, color: "from-violet to-violet-dark", glow: "shadow-violet/30" },
              { step: "02", title: "AI Generates", desc: "Get a complete resume with metrics, action verbs, and ATS keywords.", icon: Wand2, color: "from-cyan to-sky", glow: "shadow-cyan/30" },
              { step: "03", title: "Download & Apply", desc: "Export your polished, ATS-optimized resume as a professional PDF.", icon: CheckCircle2, color: "from-pink to-rose", glow: "shadow-pink/30" },
            ].map((item, i) => (
              <motion.div key={item.step}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.2 }}
                className="relative text-center"
              >
                <motion.div whileHover={{ scale: 1.1 }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 shadow-xl ${item.glow} relative z-10`}>
                  <span className="text-white font-bold text-sm">{item.step}</span>
                </motion.div>
                <h3 className="golden-text-h4 font-display text-foreground mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="py-28 px-4 relative">
        <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="golden-text-h2 font-display text-foreground mb-4">
              Loved by <span className="text-gradient-ocean">Professionals</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                whileHover={{ y: -4 }}
                className={`glass-card p-7 border ${t.color} transition-all duration-300`}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-amber text-amber" />
                  ))}
                </div>
                <p className="text-muted-light mb-6 text-sm italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-muted text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-28 px-4 relative">
        <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-card-strong p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-violet/10 rounded-full blur-3xl orb-1" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-cyan/10 rounded-full blur-3xl orb-2" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />

            <div className="relative z-10">
              <h2 className="golden-text-h2 font-display text-foreground mb-4">
                Ready to <span className="text-gradient-cyber">Stand Out</span>?
              </h2>
              <p className="golden-text-body text-muted max-w-xl mx-auto mb-8 text-lg">
                Join thousands who landed their dream jobs with OptiResume.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/ai-generator"
                  className="px-8 py-3.5 bg-gradient-to-r from-violet to-cyan text-white font-semibold rounded-xl shadow-xl shadow-violet/25 hover:shadow-2xl hover:shadow-violet/35 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] flex items-center gap-2">
                  <Wand2 size={16} />Generate with AI
                </Link>
                <Link href="/builder"
                  className="px-8 py-3.5 glass-card font-semibold rounded-xl hover:bg-white/[0.06] transition-all duration-300 flex items-center gap-2 text-foreground border border-white/10">
                  Manual Builder<ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="py-12 px-4 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet to-cyan flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-sm">
              <span className="text-gradient-cyber">Opti</span>
              <span className="text-foreground">Resume</span>
            </span>
          </div>
          <p className="text-sm text-muted">© {new Date().getFullYear()} OptiResume. Crafted with precision.</p>
        </div>
      </footer>
    </div>
  );
}
