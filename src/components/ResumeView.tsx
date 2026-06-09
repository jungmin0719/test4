import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Globe, 
  Linkedin, 
  ExternalLink, 
  Briefcase, 
  Code2, 
  Sparkles,
  Terminal,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
  Compass
} from "lucide-react";
import { ResumeData } from "../types";
import { motion } from "motion/react";

interface ResumeViewProps {
  data: ResumeData;
  activeAccent: {
    primary: string;
    badge: string;
    bar: string;
    border: string;
    hoverBg: string;
    bulletDot: string;
    ring: string;
    glow: string;
  };
}

export const ResumeView: React.FC<ResumeViewProps> = ({ data, activeAccent }) => {
  const { profile, skills, experiences, projects } = data;
  const [localCopied, setLocalCopied] = useState<string | null>(null);

  const triggerCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setLocalCopied(label);
    setTimeout(() => setLocalCopied(null), 1500);
  };

  const getInitials = (name: string) => {
    if (!name) return "Me";
    return name.slice(0, 2);
  };

  // Group skills by category
  const categorizedSkills = {
    Frontend: skills.filter(s => s.category === "Frontend"),
    Backend: skills.filter(s => s.category === "Backend"),
    Design: skills.filter(s => s.category === "Design"),
    "Tools & Others": skills.filter(s => s.category === "Tools & Others"),
  };

  const getActiveGlowGradient = () => {
    // Generate an absolute styling depending on active accent
    if (activeAccent.bar.includes("emerald")) return "from-emerald-500/20 to-teal-500/10";
    if (activeAccent.bar.includes("indigo")) return "from-indigo-500/20 to-blue-500/10";
    if (activeAccent.bar.includes("amber")) return "from-amber-500/20 to-orange-500/10";
    if (activeAccent.bar.includes("violet")) return "from-violet-500/20 to-fuchsia-500/10";
    return "from-rose-500/20 to-pink-500/10";
  };

  const getAccentGradient = () => {
    if (activeAccent.bar.includes("emerald")) return "from-emerald-600 to-teal-700";
    if (activeAccent.bar.includes("indigo")) return "from-indigo-600 to-blue-750";
    if (activeAccent.bar.includes("amber")) return "from-amber-600 to-orange-700";
    if (activeAccent.bar.includes("violet")) return "from-violet-600 to-fuchsia-750";
    return "from-rose-600 to-pink-700";
  };

  return (
    <div id="portfolio-root" className="space-y-6 pt-2">
      
      {/* 4-Column Desktop Bento Grid Wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        
        {/* TILE 1: PREMIUM HERO CARD (Dynamic Spans: 2 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="col-span-1 md:col-span-2 bg-zinc-900 text-white rounded-[2rem] p-8 relative overflow-hidden flex flex-col justify-between min-h-[220px] group shadow-inner"
        >
          {/* Subtle Dynamic Ambient Background Glow */}
          <div className="absolute right-0 top-0 w-56 h-56 bg-radial from-white/[0.08] to-transparent pointer-events-none rounded-full" />
          <div className={`absolute -right-12 -bottom-12 w-48 h-48 rounded-full opacity-35 bg-gradient-to-tr ${getActiveGlowGradient()} blur-2xl group-hover:scale-110 transition-transform duration-700`} />
          
          <div className="z-10 space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 font-mono">Creative Portfolio</span>
            <p className="text-zinc-300 text-lg leading-snug">안녕하세요,</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mt-1 text-white">
              사용자 중심의 가치를 그리는<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400 font-display">
                {profile.role}
              </span> 
              <br />
              <span className="text-white">{profile.name}입니다.</span>
            </h2>
          </div>

          <div className="mt-6 z-10 flex flex-wrap items-center gap-2">
            {profile.tagline && (
              <span className="text-2xs text-zinc-400 font-medium font-sans">
                {profile.tagline}
              </span>
            )}
          </div>
        </motion.div>

        {/* TILE 2: AVATAR / INITIALS PROFILE BOX (Col Span: 1) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="col-span-1 bg-white border border-zinc-150/80 rounded-[2rem] p-6 flex flex-col items-center justify-center min-h-[220px] shadow-2xs hover:shadow-md transition-all duration-300 relative group"
        >
          {profile.avatarUrl ? (
            <div className="relative">
              <div className={`absolute -inset-1.5 rounded-full opacity-0 group-hover:opacity-40 blur-xs transition-opacity duration-300 bg-gradient-to-r ${getAccentGradient()}`} />
              <img 
                src={profile.avatarUrl} 
                alt={profile.name} 
                className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-md bg-zinc-50"
              />
            </div>
          ) : (
            <div className={`relative w-28 h-28 rounded-full flex items-center justify-center font-display font-extrabold text-3xl text-white shadow-md bg-gradient-to-tr ${getAccentGradient()} select-none border-2 border-white group-hover:scale-105 transition-transform duration-300`}>
              {getInitials(profile.name)}
            </div>
          )}
          <span className="text-[10px] text-zinc-400 font-mono tracking-wider mt-4 block">{profile.englishName || "PORTFOLIO"}</span>
        </motion.div>

        {/* TILE 3: STATUS & LOCATION BOX (Col Span: 1) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="col-span-1 bg-zinc-950 text-white rounded-[2rem] p-6 flex flex-col justify-between min-h-[220px] shadow-sm relative overflow-hidden group"
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Availability</span>
            <span className="relative flex h-3 w-3 mt-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-2xs text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-zinc-400 animate-spin" style={{ animationDuration: '10s' }} />
              {profile.location || "Seoul, KR"}
            </span>
            <p className="text-lg font-extrabold tracking-tight text-white font-sans mt-1 leading-tight">
              {profile.status ? profile.status.replace(/[😊😊]/g, '').trim() : "협업 및 제안 대기 중"}
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-3">
            <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1.5 justify-start">
              <Clock className="w-3 h-3 text-zinc-500 animate-pulse" />
              GMT +9:00 (Korea)
            </span>
          </div>
        </motion.div>

        {/* TILE 4: MOTTO SLOGAN BANNER (Spans: 2 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 bg-zinc-100/80 rounded-[2rem] p-8 flex flex-col justify-center items-center border border-zinc-200/60 min-h-[140px] text-center shadow-3xs relative"
        >
          <div className="absolute top-3 left-4 text-zinc-200 font-serif text-5xl font-extrabold select-none">“</div>
          <p className="text-zinc-700 font-serif italic text-base md:text-lg text-center leading-relaxed max-w-[500px]">
            {profile.motto || "단순함은 궁극의 정교함이다."}
          </p>
          <div className="absolute bottom-1 right-4 text-zinc-200 font-serif text-5xl font-extrabold select-none">”</div>
        </motion.div>

        {/* TILE 5: CHANNELS & SOCIAL ACTIONS (Spans: 2 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 bg-white border border-zinc-150/80 rounded-[2rem] p-6 lg:p-8 flex flex-col justify-between gap-4 shadow-2xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 font-mono">Connect Platform</span>
            <span className="text-2xs text-zinc-400 font-mono">Click to copy/visit</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Email copying row */}
            <div 
              onClick={() => triggerCopy(profile.email, "email")}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 hover:border-zinc-350 transition-all duration-300 cursor-pointer select-none group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700" />
                <span className="text-xs font-semibold text-zinc-700 truncate">{profile.email}</span>
              </div>
              <div className="shrink-0">
                {localCopied === "email" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-650" />
                )}
              </div>
            </div>

            {/* Phone copying row */}
            <div 
              onClick={() => triggerCopy(profile.phone, "phone")}
              className="flex items-center justify-between gap-3 p-3 rounded-xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 hover:border-zinc-350 transition-all duration-300 cursor-pointer select-none group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Phone className="w-4 h-4 text-zinc-400 group-hover:text-zinc-700" />
                <span className="text-xs font-semibold text-zinc-700 truncate">{profile.phone}</span>
              </div>
              <div className="shrink-0">
                {localCopied === "phone" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-650" />
                )}
              </div>
            </div>
          </div>

          {/* External Social Profiles links */}
          <div className="flex flex-wrap gap-2 pt-1 border-t border-zinc-100 mt-1.5">
            {profile.github && (
              <a 
                href={profile.github} 
                target="_blank" 
                rel="noopener referrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 rounded-xl text-xs text-zinc-600 hover:text-zinc-900 transition-colors hover:bg-zinc-200/70 font-semibold"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
            )}
            {profile.blog && (
              <a 
                href={profile.blog} 
                target="_blank" 
                rel="noopener referrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 rounded-xl text-xs text-zinc-600 hover:text-zinc-900 transition-colors hover:bg-zinc-200/70 font-semibold"
              >
                <Globe className="w-3.5 h-3.5" />
                Blog
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
            )}
            {profile.linkedin && (
              <a 
                href={profile.linkedin} 
                target="_blank" 
                rel="noopener referrer"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 rounded-xl text-xs text-zinc-600 hover:text-zinc-900 transition-colors hover:bg-zinc-200/70 font-semibold"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
                <ArrowUpRight className="w-3 h-3 text-zinc-400" />
              </a>
            )}
          </div>
        </motion.div>

        {/* TILE 6: BIOGRAPHY NARRATIVE (Spans: 2 Cols, Height: 2 Rows equivalent) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 bg-white border border-zinc-150/80 rounded-[2rem] p-8 flex flex-col justify-between gap-6 shadow-2xs hover:shadow-xs transition-shadow duration-300"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-100 pb-3">
              <span className={`w-1.5 h-4.5 rounded ${activeAccent.bar}`}></span>
              <h3 className="font-extrabold text-zinc-900 tracking-tight text-base sm:text-lg">
                Introduce Story
              </h3>
            </div>
            
            <div className="space-y-4 text-zinc-600 text-xs sm:text-sm leading-relaxed tracking-wide font-sans">
              {profile.bio && profile.bio.length > 0 ? (
                profile.bio.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-zinc-400 italic">자기소개 스토리가 입력되지 않았습니다.</p>
              )}
            </div>
          </div>

          <div className="pt-2 text-3xs font-mono text-zinc-400">
            * {profile.name} • {profile.role}
          </div>
        </motion.div>

        {/* TILE 7: SKILLS MATRIX (Spans: 2 Cols, Height: 2 Rows equivalent) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 bg-white border border-zinc-150/80 rounded-[2rem] p-8 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow duration-300"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <div className="flex items-center gap-2">
                <span className={`w-1.5 h-4.5 rounded ${activeAccent.bar}`}></span>
                <h3 className="font-extrabold text-zinc-900 tracking-tight text-base sm:text-lg">
                  Tech Skill Matrix
                </h3>
              </div>
              <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest font-semibold">{skills.length} skills total</span>
            </div>

            {skills.length === 0 ? (
              <p className="text-zinc-400 italic text-center py-6 text-xs">보유 스킬 정보가 존재하지 않습니다.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {(Object.keys(categorizedSkills) as Array<keyof typeof categorizedSkills>).map((category) => {
                  const chunk = categorizedSkills[category];
                  if (chunk.length === 0) return null;

                  return (
                    <div key={category} className="space-y-2.5">
                      <span className="text-[9.5px] uppercase font-bold tracking-widest text-zinc-400/80 border-b border-zinc-50 pb-1.5 block">
                        {category}
                      </span>
                      <div className="space-y-2.5">
                        {chunk.map((item) => (
                          <div key={item.id} className="group/sk">
                            <div className="flex justify-between text-2xs font-semibold mb-1 text-zinc-700 group-hover/sk:text-zinc-900 transition-colors">
                              <span>{item.name}</span>
                              <span className="font-mono text-zinc-400">{item.proficiency}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.proficiency}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className={`h-full rounded-full ${activeAccent.bar}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-100/60">
            <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono">
              <span className="uppercase tracking-widest font-bold">State Engine: React</span>
              <span>Learning: WebGL & AI Embedding</span>
            </div>
          </div>
        </motion.div>

        {/* TILE 8: DETAILED EXPERIENCE TIMELINE (Spans: 4 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 lg:col-span-4 bg-white border border-zinc-150/80 rounded-[2rem] p-8 shadow-2xs hover:shadow-xs transition-shadow duration-300"
        >
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-4 mb-6">
            <span className={`w-1.5 h-4.5 rounded ${activeAccent.bar}`}></span>
            <h3 className="font-extrabold text-zinc-900 tracking-tight text-lg">
              Work Experience Timeline
            </h3>
          </div>

          {experiences.length === 0 ? (
            <p className="text-zinc-400 italic text-center py-6 text-xs">경력 정보가 존재하지 않습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              {experiences.map((exp, expIdx) => (
                <div key={exp.id} className="relative p-5 border border-zinc-100 bg-zinc-50/50 rounded-2xl flex flex-col justify-between gap-4 hover:bg-white hover:border-zinc-200 transition-all duration-300 group/timeline">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-mono text-[10px] text-zinc-400 font-bold tracking-wider uppercase bg-zinc-100 px-2 py-0.5 rounded">
                        {exp.period}
                      </span>
                      {exp.location && (
                        <span className="text-[10px] text-zinc-400 flex items-center gap-1 font-mono">
                          <MapPin className="w-3 h-3 text-zinc-400" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-extrabold text-zinc-900 group-hover/timeline:text-zinc-950">
                      {exp.company}
                    </h4>
                    <p className="text-xs font-semibold text-zinc-500 font-mono">
                      {exp.role}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-zinc-100/80">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="text-xs text-zinc-600 flex items-start gap-1.5 leading-relaxed">
                          <span className={`w-1 h-1 rounded-full shrink-0 mt-1.5 ${activeAccent.bar}`} />
                          <span className="tracking-wide select-text">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* TILE 9: PORTFOLIO FEATURED PROJECTS (Spans: 4 Cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-1 md:col-span-2 lg:col-span-4 bg-white border border-zinc-150/80 rounded-[2rem] p-8 shadow-2xs hover:shadow-xs transition-shadow duration-300"
        >
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-4 mb-6">
            <span className={`w-1.5 h-4.5 rounded ${activeAccent.bar}`}></span>
            <h3 className="font-extrabold text-zinc-900 tracking-tight text-lg">
              Featured Interactive Projects
            </h3>
          </div>

          {projects.length === 0 ? (
            <p className="text-zinc-400 italic text-center py-6 text-xs">포트폴리오 프로젝트가 등록되지 않았습니다.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj, projIdx) => (
                <div 
                  key={proj.id} 
                  className="p-6 border border-zinc-150/80 bg-zinc-50/50 hover:bg-white rounded-2xl h-full hover:border-zinc-300 transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col justify-between group/proj"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      {/* Sequential beautiful Monospace design-indices like 01, 02 */}
                      <span className="w-8 h-8 bg-zinc-900 text-white font-mono text-xs font-bold rounded-lg flex items-center justify-center">
                        {`0${projIdx + 1}`}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">{proj.period}</span>
                    </div>

                    <h4 className="text-base font-extrabold text-zinc-800 group-hover/proj:text-zinc-950">
                      {proj.title}
                    </h4>

                    {proj.roleInProject && (
                      <span className="inline-block text-[9px] font-bold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded uppercase">
                        Role: {proj.roleInProject}
                      </span>
                    )}

                    <p className="text-xs text-zinc-650 leading-relaxed font-sans font-light">
                      {proj.shortDesc}
                    </p>

                    {proj.longDesc && (
                      <p className="text-3xs text-zinc-400 bg-zinc-50/70 p-2.5 rounded-lg leading-relaxed border-l-2 border-zinc-300 font-sans">
                        {proj.longDesc}
                      </p>
                    )}
                  </div>

                  {/* Badges footer */}
                  <div className="mt-4 pt-3.5 border-t border-zinc-100/80 flex flex-col gap-3">
                    {/* Tags row */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {proj.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className={`text-[9px] font-semibold font-mono px-2 py-0.5 rounded-md border ${activeAccent.badge}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Visit Actions row */}
                    {(proj.githubUrl || proj.demoUrl) && (
                      <div className="flex items-center gap-3 pt-1">
                        {proj.demoUrl && (
                          <a 
                            href={proj.demoUrl} 
                            target="_blank" 
                            rel="noopener referrer"
                            className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 flex items-center gap-1 transition-colors"
                          >
                            Live Demo 
                            <ExternalLink className="w-3 h-3 text-zinc-400" />
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a 
                            href={proj.githubUrl} 
                            target="_blank" 
                            rel="noopener referrer"
                            className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 flex items-center gap-1 transition-colors"
                          >
                            GitHub Repository
                            <Github className="w-3.5 h-3.5 text-zinc-400" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
};
