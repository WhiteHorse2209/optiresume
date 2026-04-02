// ──────────────────────────────────────────────────────────
// AI Resume Generation Engine
// Generates ATS-optimized resume content from minimal input
// ──────────────────────────────────────────────────────────

export interface AIInput {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  targetRole: string;
  yearsExperience: number;
  skills: string[];
  education: {
    degree: string;
    school: string;
    year: string;
  };
  previousRoles: {
    title: string;
    company: string;
    duration: string;
  }[];
  industry: string;
}

export interface GeneratedResume {
  personal: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
  };
  experiences: {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    bullets: string[];
  }[];
  education: {
    id: string;
    degree: string;
    school: string;
    location: string;
    startDate: string;
    endDate: string;
    gpa: string;
  }[];
  skills: string[];
  atsScore: number;
  atsTips: string[];
}

// ── Action verb banks (strong ATS verbs) ──
const leadershipVerbs = [
  "Spearheaded", "Orchestrated", "Directed", "Championed", "Pioneered",
  "Led", "Managed", "Oversaw", "Supervised", "Coordinated",
];

const achievementVerbs = [
  "Achieved", "Delivered", "Accelerated", "Exceeded", "Surpassed",
  "Boosted", "Maximized", "Elevated", "Amplified", "Optimized",
];

const technicalVerbs = [
  "Engineered", "Architected", "Developed", "Implemented", "Designed",
  "Built", "Deployed", "Automated", "Integrated", "Configured",
];

const analyticalVerbs = [
  "Analyzed", "Evaluated", "Assessed", "Identified", "Streamlined",
  "Reduced", "Improved", "Enhanced", "Transformed", "Refined",
];

const collaborationVerbs = [
  "Collaborated", "Partnered", "Facilitated", "Mentored", "Trained",
  "Presented", "Communicated", "Negotiated", "Aligned", "Engaged",
];

// ── Role-specific bullet templates ──
const roleBulletTemplates: Record<string, string[][]> = {
  "software": [
    [
      "{verb} scalable microservice architecture serving {metric}+ concurrent users, reducing system latency by {percent}%",
      "{verb} CI/CD pipelines using {tool}, cutting deployment time from hours to under {time} minutes",
      "{verb} front-end components with {framework}, improving page load performance by {percent}%",
      "{verb} RESTful APIs and integrated third-party services, enabling seamless data exchange across {count} platforms",
      "{verb} comprehensive unit and integration test suites, achieving {percent}% code coverage",
    ],
    [
      "{verb} cross-functional team of {count} engineers to deliver features ahead of schedule",
      "{verb} code review practices and documentation standards adopted by {count}+ team members",
      "{verb} database queries and schema design, reducing average query response time by {percent}%",
      "{verb} automated monitoring and alerting systems, reducing incident response time by {percent}%",
      "{verb} with product and design teams to translate user requirements into technical specifications",
    ],
  ],
  "marketing": [
    [
      "{verb} multi-channel marketing campaigns generating ${metric}K+ in pipeline revenue",
      "{verb} SEO strategy that increased organic traffic by {percent}% within {time} months",
      "{verb} content marketing program producing {count}+ articles per month, driving {metric}K monthly page views",
      "{verb} A/B testing framework for email campaigns, improving open rates by {percent}%",
      "{verb} social media presence across {count} platforms, growing follower base by {percent}%",
    ],
    [
      "{verb} marketing automation workflows using {tool}, nurturing {metric}+ leads monthly",
      "{verb} brand positioning strategy resulting in {percent}% increase in brand awareness",
      "{verb} cross-functional GTM launches for {count}+ product releases",
      "{verb} paid advertising budgets of ${metric}K+, maintaining {percent}% ROAS",
      "{verb} with sales team to develop targeted collateral, shortening sales cycle by {percent}%",
    ],
  ],
  "design": [
    [
      "{verb} end-to-end UX for {count}+ features, increasing user engagement by {percent}%",
      "{verb} comprehensive design system with {count}+ reusable components used across all products",
      "{verb} user research studies with {metric}+ participants, translating insights into actionable design improvements",
      "{verb} prototypes and wireframes in Figma, reducing design-to-development handoff time by {percent}%",
      "{verb} responsive layouts optimized for {count}+ device breakpoints and accessibility standards",
    ],
    [
      "{verb} with engineering teams to ensure pixel-perfect implementation of designs",
      "{verb} usability testing sessions that identified {count}+ critical UX issues before launch",
      "{verb} information architecture for a {metric}+ page platform, improving navigation efficiency by {percent}%",
      "{verb} visual brand identity guidelines adopted across {count}+ departments",
      "{verb} onboarding flows that reduced user drop-off by {percent}% and increased activation by {percent}%",
    ],
  ],
  "data": [
    [
      "{verb} machine learning models achieving {percent}% accuracy for predictive analytics use cases",
      "{verb} ETL pipelines processing {metric}M+ records daily using {tool} and cloud infrastructure",
      "{verb} interactive dashboards and reports for {count}+ stakeholders, enabling data-driven decision making",
      "{verb} A/B testing framework that drove {percent}% improvement in key business metrics",
      "{verb} data warehouse architecture supporting {metric}TB+ of structured and unstructured data",
    ],
    [
      "{verb} statistical analyses and presented findings to C-suite, influencing ${metric}M+ budget decisions",
      "{verb} data quality monitoring systems, reducing data anomalies by {percent}%",
      "{verb} with cross-functional teams to define KPIs and measurement frameworks",
      "{verb} real-time analytics platform serving {count}+ internal users across the organization",
      "{verb} predictive models that reduced customer churn by {percent}% quarter-over-quarter",
    ],
  ],
  "management": [
    [
      "{verb} cross-functional team of {count}+ members to deliver ${metric}M+ portfolio of projects on time and under budget",
      "{verb} strategic roadmap and OKRs resulting in {percent}% increase in team productivity",
      "{verb} stakeholder relationships across {count}+ departments, ensuring alignment on priorities",
      "{verb} agile transformation initiative reducing sprint cycle time by {percent}%",
      "{verb} resource allocation and budget planning for ${metric}M+ annual operating budget",
    ],
    [
      "{verb} team of {count} direct reports, maintaining {percent}%+ employee retention rate",
      "{verb} quarterly business reviews and presented results to executive leadership",
      "{verb} process improvements that saved ${metric}K+ annually in operational costs",
      "{verb} vendor relationships and contract negotiations, achieving {percent}% cost reduction",
      "{verb} with HR to develop training programs, upskilling {count}+ team members",
    ],
  ],
  "sales": [
    [
      "{verb} ${metric}M+ in annual revenue, consistently exceeding quota by {percent}%",
      "{verb} new business development pipeline with {count}+ qualified opportunities per quarter",
      "{verb} enterprise accounts with deal sizes averaging ${metric}K+, shortening sales cycles by {percent}%",
      "{verb} sales playbooks and objection-handling frameworks adopted by {count}+ team members",
      "{verb} CRM workflows in {tool}, improving lead response time by {percent}%",
    ],
    [
      "{verb} key client relationships resulting in {percent}% upsell and cross-sell revenue growth",
      "{verb} with marketing to align campaigns, generating {count}+ SQLs per month",
      "{verb} territory expansion strategy growing market presence across {count}+ new regions",
      "{verb} sales presentations and product demos to C-level stakeholders at Fortune {metric} companies",
      "{verb} onboarding program for new reps that reduced ramp-up time by {percent}%",
    ],
  ],
  "generic": [
    [
      "{verb} key initiatives resulting in {percent}% improvement in operational efficiency",
      "{verb} cross-functional projects with teams of {count}+ members across multiple departments",
      "{verb} process improvements that reduced turnaround time by {percent}% and saved ${metric}K annually",
      "{verb} comprehensive reports and presentations for senior leadership and stakeholders",
      "{verb} new procedures and best practices adopted across the organization",
    ],
    [
      "{verb} with internal and external partners to deliver high-impact results ahead of deadlines",
      "{verb} team of {count} professionals, fostering a culture of continuous improvement",
      "{verb} budget tracking and resource allocation for ${metric}K+ in annual spend",
      "{verb} client relationships resulting in {percent}% satisfaction scores and {percent}% retention rates",
      "{verb} training sessions for {count}+ employees on new tools, processes, and compliance requirements",
    ],
  ],
};

// ── Summary templates ──
const summaryTemplates = [
  "Results-driven {role} with {years}+ years of experience in {industry}. Proven track record of {achievement1} and {achievement2}. Skilled in {skills_short}, with a passion for delivering measurable impact and driving organizational growth.",
  "Accomplished {role} bringing {years}+ years of expertise in {industry}. Adept at {achievement1} and {achievement2}. Combines strong {skills_short} capabilities with strategic thinking to consistently exceed performance targets.",
  "Dynamic {role} with {years}+ years of hands-on experience in {industry}. Demonstrated success in {achievement1} while {achievement2}. Proficient in {skills_short}, committed to innovation and continuous improvement.",
];

// ── Skill enrichment by industry ──
const industrySkillsMap: Record<string, string[]> = {
  "software": ["Agile/Scrum", "CI/CD", "Cloud Architecture", "System Design", "Code Review", "Technical Documentation", "Performance Optimization", "API Design"],
  "marketing": ["Google Analytics", "HubSpot", "SEO/SEM", "Content Strategy", "Marketing Automation", "Brand Management", "Campaign Optimization", "CRM"],
  "design": ["Figma", "Adobe Creative Suite", "User Research", "Wireframing", "Prototyping", "Design Systems", "Accessibility (WCAG)", "Interaction Design"],
  "data": ["Python", "SQL", "Tableau", "Machine Learning", "ETL Pipelines", "Statistical Analysis", "Data Visualization", "Big Data"],
  "management": ["Strategic Planning", "P&L Management", "Stakeholder Management", "Agile Methodology", "Risk Management", "Change Management", "KPI Development", "Team Building"],
  "sales": ["Salesforce", "Pipeline Management", "Negotiation", "Territory Planning", "Account Management", "Cold Outreach", "Revenue Forecasting", "Consultative Selling"],
  "generic": ["Project Management", "Data Analysis", "Strategic Planning", "Team Leadership", "Process Improvement", "Stakeholder Communication", "Problem Solving", "Cross-functional Collaboration"],
};

const achievementPhrases: Record<string, string[]> = {
  "software": ["building scalable systems", "improving application performance", "leading engineering teams", "implementing best practices"],
  "marketing": ["driving revenue growth through campaigns", "building brand awareness", "optimizing conversion funnels", "scaling content operations"],
  "design": ["creating user-centered designs", "improving user engagement", "building design systems", "conducting impactful research"],
  "data": ["deriving actionable insights from data", "building predictive models", "optimizing data infrastructure", "enabling data-driven decisions"],
  "management": ["leading high-performing teams", "driving operational excellence", "managing multi-million dollar budgets", "executing strategic initiatives"],
  "sales": ["exceeding revenue targets", "building enterprise relationships", "scaling sales operations", "developing high-performing teams"],
  "generic": ["delivering impactful results", "leading cross-functional initiatives", "improving operational efficiency", "driving organizational growth"],
};

// ── Helpers ──
function uuid() {
  return Math.random().toString(36).slice(2, 10);
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function detectIndustry(role: string, skills: string[]): string {
  const text = `${role} ${skills.join(" ")}`.toLowerCase();
  if (/software|developer|engineer|frontend|backend|fullstack|devops|sre|web dev|programmer|coding/.test(text)) return "software";
  if (/marketing|seo|content|brand|growth|social media|digital marketing|campaign/.test(text)) return "marketing";
  if (/design|ux|ui|product design|graphic|visual|creative/.test(text)) return "design";
  if (/data|analyst|scientist|machine learning|ai|analytics|bi |business intelligence|ml/.test(text)) return "data";
  if (/manager|director|vp|head of|lead|chief|cto|ceo|coo|president/.test(text)) return "management";
  if (/sales|account|bdm|business development|revenue|enterprise/.test(text)) return "sales";
  return "generic";
}

function fillTemplate(template: string, vars: Record<string, string | number>): string {
  let result = template;
  for (const [key, val] of Object.entries(vars)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), String(val));
  }
  return result;
}

function generateBullets(industry: string, yearsExp: number, skills: string[], index: number): string[] {
  const templates = roleBulletTemplates[industry] || roleBulletTemplates["generic"];
  const templateSet = templates[Math.min(index, templates.length - 1)] || templates[0];
  const selectedTemplates = pickN(templateSet, randomBetween(3, 5));

  const allVerbs = [...leadershipVerbs, ...achievementVerbs, ...technicalVerbs, ...analyticalVerbs, ...collaborationVerbs];

  const tools = skills.length > 0 ? skills : ["industry-standard tools"];

  return selectedTemplates.map((tmpl) => {
    const vars: Record<string, string | number> = {
      verb: pick(index === 0 ? [...leadershipVerbs, ...achievementVerbs] : [...technicalVerbs, ...analyticalVerbs, ...collaborationVerbs]),
      metric: randomBetween(yearsExp > 5 ? 5 : 1, yearsExp > 5 ? 50 : 10),
      percent: randomBetween(15, 65),
      count: randomBetween(yearsExp > 3 ? 5 : 2, yearsExp > 5 ? 20 : 10),
      time: randomBetween(5, 30),
      tool: pick(tools),
      framework: pick(tools),
    };
    return fillTemplate(tmpl, vars);
  });
}

function generateSummary(input: AIInput, industry: string): string {
  const achievements = achievementPhrases[industry] || achievementPhrases["generic"];
  const skillsShort = input.skills.slice(0, 3).join(", ");

  const vars: Record<string, string | number> = {
    role: input.targetRole,
    years: input.yearsExperience,
    industry: input.industry || industry,
    achievement1: pick(achievements),
    achievement2: pick(achievements.filter((a) => a !== achievements[0])),
    skills_short: skillsShort || "technical and analytical",
  };

  return fillTemplate(pick(summaryTemplates), vars);
}

function enrichSkills(userSkills: string[], industry: string): string[] {
  const industryExtras = industrySkillsMap[industry] || industrySkillsMap["generic"];
  const combined = [...new Set([...userSkills, ...pickN(industryExtras, Math.max(4, 10 - userSkills.length))])];
  return combined.slice(0, 14);
}

function calculateATSScore(resume: GeneratedResume): { score: number; tips: string[] } {
  let score = 60; // base
  const tips: string[] = [];

  // Summary present
  if (resume.personal.summary.length > 50) {
    score += 8;
  } else {
    tips.push("Add a more detailed professional summary (50+ words) for better ATS parsing.");
  }

  // Skills count
  if (resume.skills.length >= 8) {
    score += 8;
  } else {
    tips.push("Include at least 8 relevant skills to improve keyword matching.");
  }

  // Experience with bullets
  if (resume.experiences.length >= 2) {
    score += 6;
  }
  if (resume.experiences.every((e) => e.bullets.length >= 3)) {
    score += 6;
  } else {
    tips.push("Each experience should have at least 3 bullet points.");
  }

  // Action verbs check
  const allBullets = resume.experiences.flatMap((e) => e.bullets).join(" ");
  const strongVerbs = [...leadershipVerbs, ...achievementVerbs, ...technicalVerbs];
  const verbCount = strongVerbs.filter((v) => allBullets.includes(v)).length;
  if (verbCount >= 5) {
    score += 6;
  } else {
    tips.push("Use more strong action verbs like 'Spearheaded', 'Engineered', 'Optimized'.");
  }

  // Metrics in bullets
  const hasMetrics = /\d+%|\$\d+|\d+\+/.test(allBullets);
  if (hasMetrics) {
    score += 6;
  } else {
    tips.push("Include measurable metrics (percentages, dollar amounts) in your bullet points.");
  }

  // Education
  if (resume.education.length > 0) score += 4;

  // Contact info
  if (resume.personal.email && resume.personal.phone && resume.personal.location) score += 4;

  // Cap at 98 max
  score = Math.min(score, randomBetween(88, 96));

  if (tips.length === 0) {
    tips.push("Your resume is well-optimized for ATS systems!");
  }

  return { score, tips };
}

// ── Main Generator ──
export function generateResume(input: AIInput): GeneratedResume {
  const industry = input.industry || detectIndustry(input.targetRole, input.skills);

  // Generate experiences
  const experiences = input.previousRoles.map((role, i) => {
    const bullets = generateBullets(industry, input.yearsExperience, input.skills, i);
    return {
      id: uuid(),
      title: role.title || input.targetRole,
      company: role.company || `Company ${i + 1}`,
      location: input.location,
      startDate: role.duration.split("–")[0]?.trim() || `20${20 - i * 2}`,
      endDate: i === 0 ? "Present" : (role.duration.split("–")[1]?.trim() || `20${22 - i * 2}`),
      bullets,
    };
  });

  // If no roles provided, generate 2 default ones
  if (experiences.length === 0) {
    const currentYear = new Date().getFullYear();
    experiences.push(
      {
        id: uuid(),
        title: `Senior ${input.targetRole}`,
        company: "Current Company",
        location: input.location,
        startDate: `${currentYear - Math.floor(input.yearsExperience / 2)}`,
        endDate: "Present",
        bullets: generateBullets(industry, input.yearsExperience, input.skills, 0),
      },
      {
        id: uuid(),
        title: input.targetRole,
        company: "Previous Company",
        location: input.location,
        startDate: `${currentYear - input.yearsExperience}`,
        endDate: `${currentYear - Math.floor(input.yearsExperience / 2)}`,
        bullets: generateBullets(industry, input.yearsExperience, input.skills, 1),
      }
    );
  }

  const enrichedSkills = enrichSkills(input.skills, industry);
  const summary = generateSummary(input, industry);

  const resume: GeneratedResume = {
    personal: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      location: input.location,
      website: "",
      summary,
    },
    experiences,
    education: input.education.degree
      ? [
          {
            id: uuid(),
            degree: input.education.degree,
            school: input.education.school,
            location: "",
            startDate: "",
            endDate: input.education.year,
            gpa: "",
          },
        ]
      : [],
    skills: enrichedSkills,
    atsScore: 0,
    atsTips: [],
  };

  const { score, tips } = calculateATSScore(resume);
  resume.atsScore = score;
  resume.atsTips = tips;

  return resume;
}
