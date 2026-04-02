"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, FileText, Target, BookOpen, Zap, CheckCircle2,
  AlertTriangle, XCircle, ArrowRight, Sparkles, BarChart3,
  RefreshCw, Wand2,
} from "lucide-react";

// ──────────── Animated Circular Progress ────────────
function CircularProgress({ score, size = 200, strokeWidth = 12 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  const getColor = () => {
    if (score >= 80) return { stroke: "#06D6A0", bg: "rgba(6,214,160,0.1)", shadow: "0 0 60px rgba(6,214,160,0.2)" };
    if (score >= 60) return { stroke: "#F59E0B", bg: "rgba(245,158,11,0.1)", shadow: "0 0 60px rgba(245,158,11,0.2)" };
    return { stroke: "#FB7185", bg: "rgba(251,113,133,0.1)", shadow: "0 0 60px rgba(251,113,133,0.2)" };
  };
  const color = getColor();
  return (
    <div className="relative inline-flex items-center justify-center" style={{ filter: `drop-shadow(${color.shadow})` }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color.bg} strokeWidth={strokeWidth} />
        <motion.circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color.stroke}
          strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-5xl font-display font-bold" style={{ color: color.stroke }}>
          {score}
        </motion.span>
        <span className="text-sm text-muted font-medium">out of 100</span>
      </div>
    </div>
  );
}

// ──────────── Progress Bar ────────────
function ProgressBar({ label, value, icon: Icon, delay = 0, color }: {
  label: string; value: number; icon: React.ComponentType<{ size?: number; className?: string }>;
  delay?: number; color: string;
}) {
  const getBarColor = () => {
    if (value >= 80) return "from-cyan to-cyan-dark";
    if (value >= 60) return "from-amber to-amber-dark";
    return "from-rose to-rose-dark";
  };
  const getTextColor = () => { if (value >= 80) return "text-cyan"; if (value >= 60) return "text-amber"; return "text-rose"; };
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.5 }} className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={14} className={color} />
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
        <span className={`text-sm font-bold ${getTextColor()}`}>{value}%</span>
      </div>
      <div className="h-2.5 bg-white/[0.04] rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }}
          transition={{ delay: delay + 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
          className={`h-full rounded-full bg-gradient-to-r ${getBarColor()}`} />
      </div>
    </motion.div>
  );
}

// ──────────── Feedback Item ────────────
function FeedbackItem({ type, text, delay }: { type: "success" | "warning" | "error"; text: string; delay: number }) {
  const config = {
    success: { icon: CheckCircle2, bg: "bg-cyan/5", border: "border-cyan/15", iconColor: "text-cyan" },
    warning: { icon: AlertTriangle, bg: "bg-amber/5", border: "border-amber/15", iconColor: "text-amber" },
    error: { icon: XCircle, bg: "bg-rose/5", border: "border-rose/15", iconColor: "text-rose" },
  }[type];
  const IconComp = config.icon;
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.4 }}
      className={`flex items-start gap-3 p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <IconComp size={16} className={`${config.iconColor} mt-0.5 shrink-0`} />
      <span className="text-sm text-muted-light">{text}</span>
    </motion.div>
  );
}

// ──────────── Mock Data ────────────
const mockAnalysis = {
  score: 72, keywordDensity: 65, formatReadability: 82, actionVerbs: 58,
  feedback: [
    { type: "success" as const, text: "Resume uses a clean, single-column format easily parsed by ATS systems." },
    { type: "success" as const, text: "Contact information is clearly presented at the top." },
    { type: "warning" as const, text: "Consider adding more industry-specific keywords related to your target role." },
    { type: "warning" as const, text: "Some bullet points lack measurable achievements. Add metrics where possible." },
    { type: "error" as const, text: "Missing a dedicated 'Skills' section. ATS systems rely on this for keyword matching." },
    { type: "warning" as const, text: "Use stronger action verbs like 'spearheaded', 'architected', 'orchestrated'." },
  ],
};

// ──────────── Main Page ────────────
export default function ATSCheckerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFile = useCallback((f: File) => { setFile(f); setAnalyzing(true); setShowResults(false); setTimeout(() => { setAnalyzing(false); setShowResults(true); }, 2500); }, []);
  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }, [handleFile]);
  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files?.[0]; if (f) handleFile(f); }, [handleFile]);
  const reset = () => { setFile(null); setAnalyzing(false); setShowResults(false); };

  return (
    <div className="min-h-screen bg-background gradient-mesh-dark pt-24 px-4 pb-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber/[0.06] border border-amber/15 text-amber text-sm font-medium mb-6">
            <Target size={14} />
            ATS Score Checker
          </div>
          <h1 className="golden-text-h2 font-display text-foreground mb-4">
            How ATS-Ready is <span className="text-gradient-sunset">Your Resume</span>?
          </h1>
          <p className="golden-text-body text-muted max-w-xl mx-auto">
            Upload your resume and get instant feedback on ATS compatibility, keyword optimization, and formatting.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Upload Zone */}
          {!file && !showResults && (
            <motion.div key="upload" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl mx-auto">
              <div onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}
                className={`relative glass-card p-16 flex flex-col items-center justify-center cursor-pointer transition-all duration-500 group ${isDragging ? "border-amber bg-amber/[0.03] scale-[1.02]" : "hover:bg-white/[0.03] hover:border-white/10"}`}
                style={{ borderStyle: "dashed", borderWidth: "2px", borderColor: isDragging ? "#F59E0B" : "rgba(255,255,255,0.06)" }} id="upload-zone">
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFileInput} className="hidden" />
                <motion.div animate={{ y: isDragging ? -5 : 0 }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber/20 to-rose/10 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-amber/10 transition-all duration-300">
                  <Upload size={32} className={isDragging ? "text-amber" : "text-amber/70"} />
                </motion.div>
                <h3 className="golden-text-h4 font-display text-foreground mb-2">Drop your resume here</h3>
                <p className="text-sm text-muted mb-4">or click to browse your files</p>
                <p className="text-xs text-muted/50">Supports PDF, DOC, DOCX, and TXT files</p>
              </div>
            </motion.div>
          )}

          {/* Analyzing */}
          {analyzing && (
            <motion.div key="analyzing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }} className="max-w-2xl mx-auto">
              <div className="glass-card-strong p-16 flex flex-col items-center justify-center text-center">
                <div className="relative mb-8">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-full border-4 border-amber/20 border-t-amber" />
                  <div className="absolute inset-0 flex items-center justify-center"><Target size={20} className="text-amber" /></div>
                </div>
                <h3 className="golden-text-h4 font-display text-foreground mb-2">Analyzing Your Resume</h3>
                <p className="text-sm text-muted">Scanning for ATS compatibility, keywords, and formatting...</p>
                {file && (
                  <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-amber/[0.06] border border-amber/10 rounded-full">
                    <FileText size={14} className="text-amber" />
                    <span className="text-xs font-medium text-amber">{file.name}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Results */}
          {showResults && (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} className="space-y-6">
              {/* File info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center"><FileText size={18} className="text-amber" /></div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{file?.name}</p>
                    <p className="text-xs text-muted">{file && (file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button onClick={reset} id="reset-btn"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.06] text-sm text-muted hover:text-foreground hover:bg-white/[0.03] transition-all">
                  <RefreshCw size={14} />New Scan
                </button>
              </div>

              {/* Score + Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
                  className="glass-card-strong p-8 flex flex-col items-center justify-center">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-6">ATS Compatibility Score</h3>
                  <CircularProgress score={mockAnalysis.score} />
                  <div className="mt-4 flex items-center gap-2">
                    <AlertTriangle size={14} className="text-amber" />
                    <span className="text-sm font-medium text-amber">Needs Improvement</span>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
                  className="glass-card-strong p-8 space-y-6">
                  <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">Score Breakdown</h3>
                  <ProgressBar label="Keyword Density" value={mockAnalysis.keywordDensity} icon={BarChart3} delay={0.4} color="text-violet" />
                  <ProgressBar label="Format Readability" value={mockAnalysis.formatReadability} icon={BookOpen} delay={0.6} color="text-cyan" />
                  <ProgressBar label="Action Verbs" value={mockAnalysis.actionVerbs} icon={Zap} delay={0.8} color="text-amber" />
                </motion.div>
              </div>

              {/* Feedback */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="glass-card-strong p-8">
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-5">Detailed Feedback</h3>
                <div className="space-y-3">
                  {mockAnalysis.feedback.map((item, i) => (
                    <FeedbackItem key={i} type={item.type} text={item.text} delay={0.6 + i * 0.1} />
                  ))}
                </div>
              </motion.div>

              {/* Bridge CTA */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
                <Link href="/ai-generator" className="block group" id="bridge-cta">
                  <div className="relative glass-card-strong p-8 md:p-10 text-center overflow-hidden hover:border-violet/15 transition-all duration-500">
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-violet/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent" />
                    <div className="relative z-10">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet/10 to-cyan/10 border border-violet/15 text-violet text-sm font-medium mb-4">
                        <Wand2 size={14} />AI-Powered Solution
                      </div>
                      <h2 className="golden-text-h3 font-display text-foreground mb-3">
                        Score too low? Let <span className="text-gradient-cyber">AI Generate</span> a Perfect Resume
                      </h2>
                      <p className="golden-text-body text-muted max-w-lg mx-auto mb-6">
                        Just enter your name, role, and basic details — our AI auto-generates an ATS-optimized resume scoring 90+
                        with strong action verbs, metrics, and industry keywords.
                      </p>
                      <div className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet to-cyan text-white font-semibold rounded-xl shadow-xl shadow-violet/25 group-hover:shadow-2xl group-hover:shadow-violet/35 transition-all duration-300 group-hover:scale-[1.03]">
                        <Wand2 size={16} />Generate with AI
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
