"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, User, Briefcase, GraduationCap, Wrench, ArrowRight, ArrowLeft,
  CheckCircle2, Plus, Trash2, Target, Wand2, Download, FileText, Mail,
  Phone, MapPin, Trophy, Zap, BarChart3, BookOpen,
} from "lucide-react";
import { generateResume, type AIInput, type GeneratedResume } from "@/lib/ai-engine";

// ──────────── Step Indicator ────────────
function StepIndicator({ current }: { current: number }) {
  const steps = [
    { label: "Your Info", color: "from-violet to-violet-dark" },
    { label: "Experience", color: "from-sky to-cyan" },
    { label: "Education & Skills", color: "from-amber to-amber-dark" },
    { label: "Generate", color: "from-pink to-rose" },
  ];
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{ scale: i === current ? 1.15 : 1 }}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shadow-lg ${
                i < current
                  ? "bg-gradient-to-br from-cyan to-cyan-dark shadow-cyan/25"
                  : i === current
                  ? `bg-gradient-to-br ${s.color} shadow-violet/25`
                  : "bg-surface border border-white/[0.06]"
              }`}
            >
              {i < current ? <CheckCircle2 size={16} className="text-white" /> : (
                <span className={i === current ? "text-white" : "text-muted"}>{i + 1}</span>
              )}
            </motion.div>
            <span className={`text-[10px] font-medium hidden sm:block ${i === current ? "text-foreground" : "text-muted"}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-8 md:w-16 h-px mt-[-16px] ${i < current ? "bg-gradient-to-r from-cyan to-cyan/30" : "bg-white/[0.06]"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ──────────── Input Field ────────────
function InputField({ label, value, onChange, placeholder, icon: Icon, required }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted mb-1.5">
        {label} {required && <span className="text-rose">*</span>}
      </label>
      <div className="relative">
        {Icon && <div className="absolute left-3 top-1/2 -translate-y-1/2"><Icon size={14} className="text-muted/50" /></div>}
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className={`w-full px-3 py-3 text-sm rounded-xl border border-white/[0.06] bg-surface text-foreground placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-violet/30 focus:border-violet/30 transition-all duration-200 ${Icon ? "pl-9" : ""}`} />
      </div>
    </div>
  );
}

// ──────────── Industries ────────────
const industries = [
  { value: "software", label: "Software", emoji: "💻", color: "border-violet/30 bg-violet/[0.06] text-violet" },
  { value: "marketing", label: "Marketing", emoji: "📈", color: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
  { value: "design", label: "Design", emoji: "🎨", color: "border-pink/30 bg-pink/[0.06] text-pink" },
  { value: "data", label: "Data", emoji: "📊", color: "border-sky/30 bg-sky/[0.06] text-sky" },
  { value: "management", label: "Management", emoji: "👔", color: "border-amber/30 bg-amber/[0.06] text-amber" },
  { value: "sales", label: "Sales", emoji: "🤝", color: "border-rose/30 bg-rose/[0.06] text-rose" },
  { value: "generic", label: "Other", emoji: "🌐", color: "border-muted/30 bg-white/[0.03] text-muted-light" },
];

// ──────────── Resume Preview ────────────
function GeneratedResumePreview({ resume }: { resume: GeneratedResume }) {
  return (
    <div className="a4-paper w-full max-w-[700px] mx-auto p-8 md:p-10 text-[11px] leading-relaxed">
      <div className="mb-5 pb-4 border-b-2 border-[#0F172A]">
        <h1 className="text-2xl font-bold tracking-tight mb-1 text-[#0F172A]">{resume.personal.fullName}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500 mt-2">
          {resume.personal.email && <span className="flex items-center gap-1"><Mail size={10} /> {resume.personal.email}</span>}
          {resume.personal.phone && <span className="flex items-center gap-1"><Phone size={10} /> {resume.personal.phone}</span>}
          {resume.personal.location && <span className="flex items-center gap-1"><MapPin size={10} /> {resume.personal.location}</span>}
        </div>
      </div>
      {resume.personal.summary && (
        <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-2 text-[#0F172A]">Professional Summary</h2>
          <p className="text-gray-600 leading-relaxed">{resume.personal.summary}</p></div>
      )}
      {resume.experiences.length > 0 && (
        <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-3 text-[#0F172A]">Professional Experience</h2>
          <div className="space-y-3.5">{resume.experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline"><h3 className="font-bold text-gray-800">{exp.title}</h3>
                <span className="text-[9px] text-gray-400 whitespace-nowrap ml-2">{exp.startDate} — {exp.endDate}</span></div>
              <p className="text-gray-500 text-[10px] mb-1.5">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
              <ul className="space-y-1">{exp.bullets.map((bullet, j) => (
                <li key={j} className="text-gray-600 leading-relaxed pl-3 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400">{bullet}</li>
              ))}</ul>
            </div>
          ))}</div></div>
      )}
      {resume.education.length > 0 && (
        <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-3 text-[#0F172A]">Education</h2>
          {resume.education.map((edu) => (
            <div key={edu.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-gray-800">{edu.degree}</h3>
              {edu.endDate && <span className="text-[9px] text-gray-400">{edu.endDate}</span>}</div>
              <p className="text-gray-500 text-[10px]">{edu.school}</p></div>
          ))}</div>
      )}
      {resume.skills.length > 0 && (
        <div><h2 className="text-[11px] font-bold uppercase tracking-widest mb-2 text-[#0F172A]">Core Competencies</h2>
          <div className="flex flex-wrap gap-1.5">{resume.skills.map((skill, i) => (
            <span key={i} className="px-2.5 py-1 text-[10px] font-medium rounded-full bg-gray-50 text-gray-700 border border-gray-100">{skill}</span>
          ))}</div></div>
      )}
    </div>
  );
}

// ──────────── ATS Score Card ────────────
function ATSScoreCard({ score, tips }: { score: number; tips: string[] }) {
  const radius = 70;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 85 ? "#06D6A0" : score >= 70 ? "#F59E0B" : "#FB7185";
  return (
    <div className="glass-card-strong p-8 flex flex-col items-center">
      <div className="flex items-center gap-2 mb-6">
        <Trophy size={16} className="text-amber" />
        <span className="text-xs font-semibold text-muted uppercase tracking-wider">ATS Score</span>
      </div>
      <div className="relative inline-flex items-center justify-center mb-6" style={{ filter: `drop-shadow(0 0 40px ${color}33)` }}>
        <svg width={160} height={160} className="-rotate-90">
          <circle cx={80} cy={80} r={radius} fill="none" stroke={`${color}20`} strokeWidth={10} />
          <motion.circle cx={80} cy={80} r={radius} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round"
            strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] as const, delay: 0.5 }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }} className="text-4xl font-display font-bold" style={{ color }}>
            {score}
          </motion.span>
          <span className="text-xs text-muted">/ 100</span>
        </div>
      </div>
      <div className={`px-4 py-1.5 rounded-full text-xs font-semibold mb-4 ${
        score >= 85 ? "bg-cyan/10 text-cyan" : score >= 70 ? "bg-amber/10 text-amber" : "bg-rose/10 text-rose"
      }`}>
        {score >= 85 ? "🎉 Excellent!" : score >= 70 ? "👍 Good" : "⚠️ Needs work"}
      </div>
      <div className="w-full space-y-2 mt-2">
        {tips.map((tip, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 + i * 0.15 }} className="flex items-start gap-2 text-xs text-muted">
            <CheckCircle2 size={12} className="text-cyan mt-0.5 shrink-0" /><span>{tip}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ──────────── Main ────────────
export default function AIGeneratorPage() {
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedResume | null>(null);
  const [input, setInput] = useState<AIInput>({
    fullName: "", email: "", phone: "", location: "", targetRole: "",
    yearsExperience: 3, skills: [],
    education: { degree: "", school: "", year: "" },
    previousRoles: [{ title: "", company: "", duration: "" }],
    industry: "",
  });
  const [newSkill, setNewSkill] = useState("");
  const updateField = <K extends keyof AIInput>(key: K, value: AIInput[K]) => setInput((p) => ({ ...p, [key]: value }));
  const addRole = () => setInput((p) => ({ ...p, previousRoles: [...p.previousRoles, { title: "", company: "", duration: "" }] }));
  const updateRole = (i: number, field: string, value: string) => setInput((p) => ({ ...p, previousRoles: p.previousRoles.map((r, idx) => idx === i ? { ...r, [field]: value } : r) }));
  const removeRole = (i: number) => setInput((p) => ({ ...p, previousRoles: p.previousRoles.filter((_, idx) => idx !== i) }));
  const addSkill = () => { if (newSkill.trim() && !input.skills.includes(newSkill.trim())) { updateField("skills", [...input.skills, newSkill.trim()]); setNewSkill(""); } };
  const removeSkill = (i: number) => updateField("skills", input.skills.filter((_, idx) => idx !== i));
  const handleGenerate = () => { setGenerating(true); setTimeout(() => { setResult(generateResume(input)); setGenerating(false); }, 3000); };
  const canProceed = () => { if (step === 0) return input.fullName.trim() && input.targetRole.trim(); return true; };

  // ──────── Result View ────────
  if (result) {
    return (
      <div className="min-h-screen bg-background gradient-mesh-dark pt-20">
        <div className="sticky top-[68px] z-40 no-print">
          <div className="max-w-[1400px] mx-auto px-4 py-3">
            <div className="relative bg-surface/80 backdrop-blur-2xl border border-white/[0.06] rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl shadow-black/20">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent rounded-t-2xl" />
              <div className="flex items-center gap-3">
                <Wand2 size={18} className="text-violet" />
                <span className="font-display font-semibold text-sm text-foreground">AI Generated Resume</span>
                <span className="px-3 py-1 text-xs font-semibold bg-cyan/10 text-cyan rounded-full">ATS: {result.atsScore}/100</span>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/builder" className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.06] text-sm font-medium text-muted hover:text-foreground hover:bg-white/[0.03] transition-all">
                  <FileText size={14} /><span className="hidden sm:inline">Edit in Builder</span>
                </Link>
                <button onClick={() => window.print()} id="ai-download-btn"
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet to-cyan text-white text-sm font-semibold rounded-xl shadow-lg shadow-violet/25 hover:shadow-xl hover:shadow-violet/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                  <Download size={14} /><span className="hidden sm:inline">Download PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="bg-surface-light/30 rounded-2xl p-4 md:p-8 flex justify-center border border-white/[0.04]">
                <GeneratedResumePreview resume={result} />
              </motion.div>
            </div>
            <div className="w-full lg:w-[320px] no-print">
              <div className="sticky top-[140px] space-y-4">
                <ATSScoreCard score={result.atsScore} tips={result.atsTips} />
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  className="glass-card p-6 space-y-4">
                  <h4 className="text-xs font-semibold text-muted uppercase tracking-wider">Resume Stats</h4>
                  <div className="space-y-3">
                    {[
                      { label: "Action Verbs", value: result.experiences.flatMap(e => e.bullets).length + "+", icon: Zap, color: "text-violet" },
                      { label: "Skills Listed", value: result.skills.length, icon: Wrench, color: "text-cyan" },
                      { label: "Bullet Points", value: result.experiences.flatMap(e => e.bullets).length, icon: BarChart3, color: "text-amber" },
                      { label: "ATS Keywords", value: Math.floor(result.skills.length * 1.5), icon: BookOpen, color: "text-pink" },
                    ].map((stat) => (
                      <div key={stat.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-2"><stat.icon size={14} className={stat.color} /><span className="text-xs text-muted">{stat.label}</span></div>
                        <span className="text-xs font-bold text-foreground">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <button onClick={() => { setResult(null); setStep(3); }} id="regenerate-btn"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-violet/20 text-violet text-sm font-medium hover:bg-violet/5 hover:border-violet/40 transition-all duration-200">
                  <Wand2 size={16} />Regenerate Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ──────── Wizard View ────────
  return (
    <div className="min-h-screen bg-background gradient-mesh-dark pt-24 px-4 pb-16 relative">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-[5%] w-[400px] h-[400px] bg-violet/[0.05] rounded-full blur-[120px] orb-1" />
      <div className="absolute bottom-20 right-[5%] w-[300px] h-[300px] bg-cyan/[0.04] rounded-full blur-[100px] orb-2" />

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet/[0.06] to-cyan/[0.06] border border-violet/15 text-sm font-medium mb-6">
            <Wand2 size={14} className="text-violet" />
            <span className="text-gradient-cyber font-semibold">AI-Powered Resume Generator</span>
          </div>
          <h1 className="golden-text-h2 font-display text-foreground mb-3">
            Generate Your <span className="text-gradient-cyber">Perfect Resume</span>
          </h1>
          <p className="golden-text-body text-muted max-w-lg mx-auto">Enter your details and let our AI craft a professional, ATS-optimized resume in seconds.</p>
        </motion.div>

        <StepIndicator current={step} />

        <AnimatePresence mode="wait">
          {/* STEP 0 — Personal Info */}
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }} className="glass-card-strong p-8 space-y-6">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet to-violet-dark flex items-center justify-center shadow-lg shadow-violet/25"><User size={20} className="text-white" /></div>
                <div><h2 className="font-display font-semibold text-foreground">Tell Us About Yourself</h2><p className="text-xs text-muted">Basic information for your resume</p></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><InputField label="Full Name" value={input.fullName} onChange={(v) => updateField("fullName", v)} placeholder="Alex Thompson" icon={User} required /></div>
                <InputField label="Email" value={input.email} onChange={(v) => updateField("email", v)} placeholder="alex@example.com" icon={Mail} />
                <InputField label="Phone" value={input.phone} onChange={(v) => updateField("phone", v)} placeholder="+1 (555) 123-4567" icon={Phone} />
                <InputField label="Location" value={input.location} onChange={(v) => updateField("location", v)} placeholder="San Francisco, CA" icon={MapPin} />
                <InputField label="Target Role" value={input.targetRole} onChange={(v) => updateField("targetRole", v)} placeholder="Software Engineer" icon={Target} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-2">Industry</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {industries.map((ind) => (
                    <button key={ind.value} onClick={() => updateField("industry", ind.value)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 border ${
                        input.industry === ind.value ? ind.color : "border-white/[0.06] text-muted hover:bg-white/[0.03]"
                      }`}>
                      <span>{ind.emoji}</span><span className="truncate">{ind.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-2">
                  Experience: <span className="text-cyan font-bold">{input.yearsExperience} years</span>
                </label>
                <input type="range" min={0} max={20} value={input.yearsExperience}
                  onChange={(e) => updateField("yearsExperience", Number(e.target.value))}
                  className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-violet" />
                <div className="flex justify-between text-[10px] text-muted mt-1"><span>0 years</span><span>20+ years</span></div>
              </div>
            </motion.div>
          )}

          {/* STEP 1 — Experience */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }} className="glass-card-strong p-8 space-y-6">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/30 to-transparent rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky to-cyan flex items-center justify-center shadow-lg shadow-sky/25"><Briefcase size={20} className="text-white" /></div>
                <div><h2 className="font-display font-semibold text-foreground">Previous Roles</h2><p className="text-xs text-muted">AI will generate professional bullet points</p></div>
              </div>
              <div className="space-y-4">
                {input.previousRoles.map((role, i) => (
                  <motion.div key={i} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted">Role {i + 1}</span>
                      {input.previousRoles.length > 1 && (
                        <button onClick={() => removeRole(i)} className="p-1 rounded-lg hover:bg-rose/10 text-muted hover:text-rose transition-colors"><Trash2 size={14} /></button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputField label="Job Title" value={role.title} onChange={(v) => updateRole(i, "title", v)} placeholder="Software Engineer" />
                      <InputField label="Company" value={role.company} onChange={(v) => updateRole(i, "company", v)} placeholder="Google" />
                      <div className="sm:col-span-2"><InputField label="Duration" value={role.duration} onChange={(v) => updateRole(i, "duration", v)} placeholder="Jan 2022 - Present" /></div>
                    </div>
                  </motion.div>
                ))}
                <button onClick={addRole} id="add-role-btn"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-sky/20 text-sky text-sm font-medium hover:bg-sky/5 hover:border-sky/40 transition-all">
                  <Plus size={16} />Add Another Role
                </button>
              </div>
              <div className="flex items-start gap-2 p-4 rounded-xl bg-cyan/[0.04] border border-cyan/10">
                <Sparkles size={16} className="text-cyan mt-0.5 shrink-0" />
                <p className="text-xs text-muted-light"><strong className="text-cyan">Pro tip:</strong> Just provide the job title and company — our AI will generate impactful, metrics-driven bullet points automatically.</p>
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Education & Skills */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }} className="glass-card-strong p-8 space-y-6">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent rounded-t-3xl" />
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber to-amber-dark flex items-center justify-center shadow-lg shadow-amber/25"><GraduationCap size={20} className="text-white" /></div>
                  <div><h2 className="font-display font-semibold text-foreground">Education</h2><p className="text-xs text-muted">Your highest degree</p></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2"><InputField label="Degree" value={input.education.degree} onChange={(v) => updateField("education", { ...input.education, degree: v })} placeholder="B.S. Computer Science" /></div>
                  <InputField label="School" value={input.education.school} onChange={(v) => updateField("education", { ...input.education, school: v })} placeholder="Stanford University" />
                  <InputField label="Year" value={input.education.year} onChange={(v) => updateField("education", { ...input.education, year: v })} placeholder="2020" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink to-pink-dark flex items-center justify-center shadow-lg shadow-pink/25"><Wrench size={20} className="text-white" /></div>
                  <div><h2 className="font-display font-semibold text-foreground">Key Skills</h2><p className="text-xs text-muted">AI will enrich with industry keywords</p></div>
                </div>
                <div className="flex flex-wrap gap-2 mb-3 min-h-[40px]">
                  <AnimatePresence>
                    {input.skills.map((skill, i) => (
                      <motion.span key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-pink/10 text-pink rounded-full group border border-pink/15">
                        {skill}
                        <button onClick={() => removeSkill(i)} className="opacity-50 hover:opacity-100 transition-opacity"><Trash2 size={10} /></button>
                      </motion.span>
                    ))}
                  </AnimatePresence>
                  {input.skills.length === 0 && <span className="text-xs text-muted/40 italic py-1.5">No skills added yet...</span>}
                </div>
                <div className="flex gap-2">
                  <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addSkill()}
                    placeholder="Type a skill and press Enter..."
                    className="flex-1 px-3 py-3 text-sm rounded-xl border border-white/[0.06] bg-surface text-foreground placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-pink/30 transition-all" />
                  <button onClick={addSkill} id="add-skill-ai-btn"
                    className="px-4 py-3 bg-pink/10 text-pink rounded-xl text-sm font-medium hover:bg-pink/20 transition-colors"><Plus size={16} /></button>
                </div>
                <div className="flex items-start gap-2 p-4 rounded-xl bg-amber/[0.04] border border-amber/10 mt-3">
                  <Sparkles size={16} className="text-amber mt-0.5 shrink-0" />
                  <p className="text-xs text-muted-light"><strong className="text-amber">AI will add</strong> relevant industry keywords and technical skills to maximize your ATS score.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3 — Generate */}
          {step === 3 && !generating && (
            <motion.div key="s3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }} className="glass-card-strong p-8 space-y-6">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink/30 to-transparent rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink via-violet to-cyan flex items-center justify-center shadow-lg shadow-violet/25"><Wand2 size={20} className="text-white" /></div>
                <div><h2 className="font-display font-semibold text-foreground">Ready to Generate</h2><p className="text-xs text-muted">Review and let AI create your resume</p></div>
              </div>
              <div className="space-y-3">
                {[
                  { icon: User, label: input.fullName || "Not provided", sub: input.targetRole || "No role", color: "text-violet", bg: "bg-violet/[0.06]" },
                  { icon: Briefcase, label: `${input.previousRoles.filter(r => r.title).length} role(s)`, sub: `${input.yearsExperience} years`, color: "text-sky", bg: "bg-sky/[0.06]" },
                  { icon: Wrench, label: `${input.skills.length} skill(s)`, sub: industries.find(i => i.value === input.industry)?.label || "Auto", color: "text-pink", bg: "bg-pink/[0.06]" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <div className="flex items-center gap-2"><item.icon size={14} className={item.color} /><span className="text-sm font-medium text-foreground">{item.label}</span></div>
                    <span className="text-xs text-muted">{item.sub}</span>
                  </div>
                ))}
              </div>
              <div className="p-5 rounded-xl bg-gradient-to-br from-violet/[0.04] to-cyan/[0.04] border border-violet/10">
                <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Sparkles size={14} className="text-violet" />AI Will Generate:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {["Professional Summary", "Metrics-driven Bullets", "Strong Action Verbs", "ATS Keywords", "Enriched Skills", "ATS Score"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-muted"><CheckCircle2 size={12} className="text-cyan shrink-0" /><span>{item}</span></div>
                  ))}
                </div>
              </div>
              <button onClick={handleGenerate} id="generate-resume-btn"
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-violet via-violet-dark to-cyan text-white text-base font-bold rounded-2xl shadow-2xl shadow-violet/30 hover:shadow-violet/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] animate-gradient">
                <Wand2 size={20} />Generate My Resume with AI<Sparkles size={16} />
              </button>
            </motion.div>
          )}

          {/* Generating */}
          {generating && (
            <motion.div key="gen" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="glass-card-strong p-16 flex flex-col items-center justify-center text-center">
              <div className="relative mb-8">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 rounded-full border-4 border-violet/20 border-t-violet" />
                <div className="absolute inset-0 flex items-center justify-center"><Wand2 size={24} className="text-violet" /></div>
              </div>
              <h3 className="golden-text-h4 font-display text-foreground mb-2">AI is Crafting Your Resume</h3>
              <div className="space-y-2 text-sm text-muted">
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>✍️ Writing professional summary...</motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>📊 Generating metrics-driven bullets...</motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>🎯 Optimizing for ATS...</motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Nav Buttons */}
        {!generating && !result && (
          <div className="flex items-center justify-between mt-8">
            <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                step === 0 ? "text-muted/30 cursor-not-allowed" : "text-muted hover:text-foreground hover:bg-white/[0.03] border border-white/[0.06]"
              }`}><ArrowLeft size={16} />Back</button>
            {step < 3 && (
              <button onClick={() => setStep(step + 1)} disabled={!canProceed()}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  canProceed()
                    ? "bg-gradient-to-r from-violet to-cyan text-white shadow-lg shadow-violet/25 hover:shadow-xl hover:shadow-violet/30 hover:scale-[1.02] active:scale-[0.98]"
                    : "bg-surface text-muted/30 cursor-not-allowed"
                }`}>Continue<ArrowRight size={16} /></button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
