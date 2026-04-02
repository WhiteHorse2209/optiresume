"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Briefcase, GraduationCap, Wrench, ChevronDown, Plus, Trash2,
  Download, Palette, Eye, FileText, Mail, Phone, MapPin, Globe, Sparkles,
} from "lucide-react";

// ──────────── Types ────────────
interface PersonalInfo { fullName: string; email: string; phone: string; location: string; website: string; summary: string; }
interface Experience { id: string; title: string; company: string; location: string; startDate: string; endDate: string; description: string; }
interface Education { id: string; degree: string; school: string; location: string; startDate: string; endDate: string; gpa: string; }
interface ResumeData { personal: PersonalInfo; experiences: Experience[]; education: Education[]; skills: string[]; }

const colorThemes = [
  { name: "Midnight", primary: "#0F172A", accent: "#8B5CF6" },
  { name: "Ocean", primary: "#1E3A5F", accent: "#38BDF8" },
  { name: "Crimson", primary: "#7F1D1D", accent: "#FB7185" },
  { name: "Forest", primary: "#14532D", accent: "#06D6A0" },
  { name: "Royal", primary: "#312E81", accent: "#A78BFA" },
  { name: "Rose", primary: "#831843", accent: "#EC4899" },
];

const uuid = () => Math.random().toString(36).slice(2, 10);

const defaultData: ResumeData = {
  personal: { fullName: "Alex Thompson", email: "alex@example.com", phone: "+1 (555) 987-6543", location: "San Francisco, CA", website: "alexthompson.dev", summary: "Creative and results-driven software engineer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and modern technologies." },
  experiences: [
    { id: uuid(), title: "Senior Frontend Engineer", company: "TechCorp Inc.", location: "San Francisco, CA", startDate: "Jan 2022", endDate: "Present", description: "Led a team of 5 engineers to rebuild the main product dashboard, improving page load by 40%. Implemented design system used across 12 products. Mentored 3 junior developers." },
    { id: uuid(), title: "Frontend Developer", company: "StartupXYZ", location: "New York, NY", startDate: "Jun 2019", endDate: "Dec 2021", description: "Built and maintained customer-facing React applications serving 100K+ users. Reduced bundle size by 35% through code splitting and lazy loading strategies." },
  ],
  education: [{ id: uuid(), degree: "B.S. Computer Science", school: "Stanford University", location: "Stanford, CA", startDate: "2015", endDate: "2019", gpa: "3.8" }],
  skills: ["React", "TypeScript", "Next.js", "Node.js", "Python", "GraphQL", "AWS", "Docker", "Figma", "Git"],
};

// ──────────── Accordion ────────────
function AccordionSection({ title, icon: Icon, isOpen, onToggle, children, badge, accentColor }: {
  title: string; icon: React.ComponentType<{ size?: number; className?: string }>; isOpen: boolean;
  onToggle: () => void; children: React.ReactNode; badge?: number; accentColor: string;
}) {
  return (
    <div className="border border-white/[0.06] rounded-2xl overflow-hidden bg-surface/80 backdrop-blur-sm hover:border-white/10 transition-colors duration-300">
      <button onClick={onToggle}
        className="w-full flex items-center justify-between p-5 hover:bg-white/[0.02] transition-colors duration-200"
        id={`accordion-${title.toLowerCase().replace(/\s/g, "-")}`}>
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentColor} flex items-center justify-center shadow-lg`}>
            <Icon size={16} className="text-white" />
          </div>
          <span className="font-display font-semibold text-sm text-foreground">{title}</span>
          {badge !== undefined && badge > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-white/[0.06] text-muted-light rounded-full">{badge}</span>
          )}
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-muted" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden">
            <div className="px-5 pb-5 space-y-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, icon: Icon }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
      <div className="relative">
        {Icon && <div className="absolute left-3 top-1/2 -translate-y-1/2"><Icon size={14} className="text-muted/60" /></div>}
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className={`w-full px-3 py-2.5 text-sm rounded-xl border border-white/[0.06] bg-surface text-foreground placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-violet/30 focus:border-violet/40 transition-all duration-200 ${Icon ? "pl-9" : ""}`} />
      </div>
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted mb-1.5">{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
        className="w-full px-3 py-2.5 text-sm rounded-xl border border-white/[0.06] bg-surface text-foreground placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-violet/30 focus:border-violet/40 transition-all duration-200 resize-none" />
    </div>
  );
}

function ResumePreview({ data, theme }: { data: ResumeData; theme: { primary: string; accent: string } }) {
  return (
    <div className="a4-paper w-full max-w-[650px] mx-auto p-8 md:p-10 text-[11px] leading-relaxed overflow-hidden">
      <div className="mb-5 pb-4" style={{ borderBottom: `2px solid ${theme.primary}` }}>
        <h1 className="text-2xl font-bold tracking-tight mb-1" style={{ color: theme.primary }}>{data.personal.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500 mt-2">
          {data.personal.email && <span className="flex items-center gap-1"><Mail size={10} /> {data.personal.email}</span>}
          {data.personal.phone && <span className="flex items-center gap-1"><Phone size={10} /> {data.personal.phone}</span>}
          {data.personal.location && <span className="flex items-center gap-1"><MapPin size={10} /> {data.personal.location}</span>}
          {data.personal.website && <span className="flex items-center gap-1"><Globe size={10} /> {data.personal.website}</span>}
        </div>
      </div>
      {data.personal.summary && <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Professional Summary</h2><p className="text-gray-600 leading-relaxed">{data.personal.summary}</p></div>}
      {data.experiences.length > 0 && <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: theme.primary }}>Experience</h2><div className="space-y-3">{data.experiences.map((exp) => (<div key={exp.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-gray-800">{exp.title}</h3><span className="text-[9px] text-gray-400 whitespace-nowrap ml-2">{exp.startDate} — {exp.endDate}</span></div><p className="text-gray-500 text-[10px] mb-1">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p><p className="text-gray-600 leading-relaxed">{exp.description}</p></div>))}</div></div>}
      {data.education.length > 0 && <div className="mb-5"><h2 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: theme.primary }}>Education</h2>{data.education.map((edu) => (<div key={edu.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-gray-800">{edu.degree}</h3><span className="text-[9px] text-gray-400 ml-2">{edu.startDate} — {edu.endDate}</span></div><p className="text-gray-500 text-[10px]">{edu.school}{edu.location ? ` · ${edu.location}` : ""}{edu.gpa ? ` · GPA: ${edu.gpa}` : ""}</p></div>))}</div>}
      {data.skills.length > 0 && <div><h2 className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Skills</h2><div className="flex flex-wrap gap-1.5">{data.skills.map((s, i) => (<span key={i} className="px-2.5 py-1 text-[10px] font-medium rounded-full" style={{ backgroundColor: `${theme.accent}18`, color: theme.primary }}>{s}</span>))}</div></div>}
    </div>
  );
}

// ──────────── Main ────────────
export default function BuilderPage() {
  const [data, setData] = useState<ResumeData>(defaultData);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ personal: true, experience: false, education: false, skills: false });
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [showThemes, setShowThemes] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const toggleSection = (k: string) => setOpenSections((p) => ({ ...p, [k]: !p[k] }));
  const updatePersonal = useCallback((f: keyof PersonalInfo, v: string) => setData((p) => ({ ...p, personal: { ...p.personal, [f]: v } })), []);
  const addExperience = () => setData((p) => ({ ...p, experiences: [...p.experiences, { id: uuid(), title: "", company: "", location: "", startDate: "", endDate: "", description: "" }] }));
  const updateExperience = (id: string, f: keyof Experience, v: string) => setData((p) => ({ ...p, experiences: p.experiences.map((e) => e.id === id ? { ...e, [f]: v } : e) }));
  const removeExperience = (id: string) => setData((p) => ({ ...p, experiences: p.experiences.filter((e) => e.id !== id) }));
  const addEducation = () => setData((p) => ({ ...p, education: [...p.education, { id: uuid(), degree: "", school: "", location: "", startDate: "", endDate: "", gpa: "" }] }));
  const updateEducation = (id: string, f: keyof Education, v: string) => setData((p) => ({ ...p, education: p.education.map((e) => e.id === id ? { ...e, [f]: v } : e) }));
  const removeEducation = (id: string) => setData((p) => ({ ...p, education: p.education.filter((e) => e.id !== id) }));
  const addSkill = () => { if (newSkill.trim()) { setData((p) => ({ ...p, skills: [...p.skills, newSkill.trim()] })); setNewSkill(""); } };
  const removeSkill = (i: number) => setData((p) => ({ ...p, skills: p.skills.filter((_, idx) => idx !== i) }));
  const theme = colorThemes[selectedTheme];

  return (
    <div className="min-h-screen bg-background gradient-mesh-dark pt-20">
      {/* Top Bar */}
      <div className="sticky top-[68px] z-40 no-print">
        <div className="max-w-[1600px] mx-auto px-4 py-3">
          <div className="relative bg-surface/80 backdrop-blur-2xl border border-white/[0.06] rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl shadow-black/20">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/20 to-transparent rounded-t-2xl" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky to-cyan flex items-center justify-center"><FileText size={14} className="text-white" /></div>
              <span className="font-display font-semibold text-sm text-foreground hidden sm:inline">Resume Builder</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <button onClick={() => setShowThemes(!showThemes)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.06] hover:bg-white/[0.03] transition-all text-sm"
                  id="theme-toggle-btn">
                  <Palette size={14} className="text-muted" />
                  <div className="w-4 h-4 rounded-full shadow-sm border border-white/20" style={{ backgroundColor: theme.accent }} />
                  <span className="text-muted text-xs hidden sm:inline">{theme.name}</span>
                </button>
                <AnimatePresence>
                  {showThemes && (
                    <motion.div initial={{ opacity: 0, y: -5, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -5, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 bg-surface border border-white/[0.08] rounded-2xl p-3 shadow-2xl min-w-[200px] backdrop-blur-xl">
                      <div className="grid grid-cols-3 gap-2">
                        {colorThemes.map((ct, i) => (
                          <button key={ct.name} onClick={() => { setSelectedTheme(i); setShowThemes(false); }}
                            className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all ${i === selectedTheme ? "bg-violet/10 ring-1 ring-violet/30" : "hover:bg-white/[0.04]"}`}>
                            <div className="flex gap-1">
                              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: ct.primary }} />
                              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: ct.accent }} />
                            </div>
                            <span className="text-[10px] font-medium text-muted">{ct.name}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button onClick={() => window.print()} id="download-pdf-btn"
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky to-cyan text-white text-sm font-semibold rounded-xl shadow-lg shadow-sky/25 hover:shadow-xl hover:shadow-sky/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                <Download size={14} /><span className="hidden sm:inline">Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content — Golden Ratio */}
      <div className="max-w-[1600px] mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left 38.2% */}
          <div className="w-full lg:w-[38.2%] no-print">
            <div className="space-y-4 sticky top-[140px] max-h-[calc(100vh-160px)] overflow-y-auto hide-scrollbar pb-8">
              <AccordionSection title="Personal Information" icon={User} isOpen={openSections.personal}
                onToggle={() => toggleSection("personal")} accentColor="from-violet to-violet-dark">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2"><InputField label="Full Name" value={data.personal.fullName} onChange={(v) => updatePersonal("fullName", v)} placeholder="John Doe" icon={User} /></div>
                  <InputField label="Email" value={data.personal.email} onChange={(v) => updatePersonal("email", v)} placeholder="john@example.com" icon={Mail} />
                  <InputField label="Phone" value={data.personal.phone} onChange={(v) => updatePersonal("phone", v)} placeholder="+1 (555) 123-4567" icon={Phone} />
                  <InputField label="Location" value={data.personal.location} onChange={(v) => updatePersonal("location", v)} placeholder="City, State" icon={MapPin} />
                  <InputField label="Website" value={data.personal.website} onChange={(v) => updatePersonal("website", v)} placeholder="yoursite.com" icon={Globe} />
                </div>
                <TextAreaField label="Professional Summary" value={data.personal.summary} onChange={(v) => updatePersonal("summary", v)} placeholder="Brief overview..." rows={4} />
              </AccordionSection>

              <AccordionSection title="Work Experience" icon={Briefcase} isOpen={openSections.experience}
                onToggle={() => toggleSection("experience")} badge={data.experiences.length} accentColor="from-sky to-cyan">
                <div className="space-y-4">
                  {data.experiences.map((exp, i) => (
                    <motion.div key={exp.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted">Position {i + 1}</span>
                        <button onClick={() => removeExperience(exp.id)} className="p-1 rounded-lg hover:bg-rose/10 text-muted hover:text-rose transition-colors"><Trash2 size={14} /></button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <InputField label="Job Title" value={exp.title} onChange={(v) => updateExperience(exp.id, "title", v)} placeholder="Software Engineer" />
                        <InputField label="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, "company", v)} placeholder="Company Inc." />
                        <InputField label="Start Date" value={exp.startDate} onChange={(v) => updateExperience(exp.id, "startDate", v)} placeholder="Jan 2022" />
                        <InputField label="End Date" value={exp.endDate} onChange={(v) => updateExperience(exp.id, "endDate", v)} placeholder="Present" />
                        <div className="col-span-2"><InputField label="Location" value={exp.location} onChange={(v) => updateExperience(exp.id, "location", v)} placeholder="City, State" /></div>
                      </div>
                      <TextAreaField label="Description" value={exp.description} onChange={(v) => updateExperience(exp.id, "description", v)} placeholder="Describe responsibilities..." rows={3} />
                    </motion.div>
                  ))}
                  <button onClick={addExperience} id="add-experience-btn"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-sky/20 text-sky text-sm font-medium hover:bg-sky/5 hover:border-sky/40 transition-all">
                    <Plus size={16} />Add Experience
                  </button>
                </div>
              </AccordionSection>

              <AccordionSection title="Education" icon={GraduationCap} isOpen={openSections.education}
                onToggle={() => toggleSection("education")} badge={data.education.length} accentColor="from-amber to-amber-dark">
                <div className="space-y-4">
                  {data.education.map((edu, i) => (
                    <motion.div key={edu.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted">Education {i + 1}</span>
                        <button onClick={() => removeEducation(edu.id)} className="p-1 rounded-lg hover:bg-rose/10 text-muted hover:text-rose transition-colors"><Trash2 size={14} /></button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2"><InputField label="Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, "degree", v)} placeholder="B.S. Computer Science" /></div>
                        <InputField label="School" value={edu.school} onChange={(v) => updateEducation(edu.id, "school", v)} placeholder="University" />
                        <InputField label="Location" value={edu.location} onChange={(v) => updateEducation(edu.id, "location", v)} placeholder="City, State" />
                        <InputField label="Start" value={edu.startDate} onChange={(v) => updateEducation(edu.id, "startDate", v)} placeholder="2015" />
                        <InputField label="End" value={edu.endDate} onChange={(v) => updateEducation(edu.id, "endDate", v)} placeholder="2019" />
                        <InputField label="GPA" value={edu.gpa} onChange={(v) => updateEducation(edu.id, "gpa", v)} placeholder="3.8" />
                      </div>
                    </motion.div>
                  ))}
                  <button onClick={addEducation} id="add-education-btn"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-amber/20 text-amber text-sm font-medium hover:bg-amber/5 hover:border-amber/40 transition-all">
                    <Plus size={16} />Add Education
                  </button>
                </div>
              </AccordionSection>

              <AccordionSection title="Skills" icon={Wrench} isOpen={openSections.skills}
                onToggle={() => toggleSection("skills")} badge={data.skills.length} accentColor="from-pink to-pink-dark">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((s, i) => (
                      <motion.span key={`${s}-${i}`} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-pink/10 text-pink rounded-full group border border-pink/15">
                        {s}
                        <button onClick={() => removeSkill(i)} className="opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={10} /></button>
                      </motion.span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addSkill()}
                      placeholder="Add a skill..." className="flex-1 px-3 py-2.5 text-sm rounded-xl border border-white/[0.06] bg-surface text-foreground placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-pink/30 transition-all" />
                    <button onClick={addSkill} id="add-skill-btn"
                      className="px-4 py-2.5 bg-pink/10 text-pink rounded-xl text-sm font-medium hover:bg-pink/20 transition-colors"><Plus size={16} /></button>
                  </div>
                </div>
              </AccordionSection>
            </div>
          </div>

          {/* Right 61.8% */}
          <div className="w-full lg:w-[61.8%]">
            <div className="sticky top-[140px]">
              <div className="flex items-center gap-2 mb-4 no-print">
                <Eye size={14} className="text-muted" />
                <span className="text-xs font-medium text-muted uppercase tracking-wider">Live Preview</span>
              </div>
              <motion.div layout className="bg-surface-light/40 rounded-2xl p-4 md:p-8 flex justify-center border border-white/[0.04]"
                style={{ minHeight: "calc(100vh - 200px)" }}>
                <ResumePreview data={data} theme={theme} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
