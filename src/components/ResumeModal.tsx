import { motion, useReducedMotion } from 'motion/react';
import { personalInfo, educationInfo, experiences, projects, skillsData, initialLeetCodeData } from '../data/portfolioData';
import { Printer, MapPin, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { ModalShell } from './modal/ModalShell';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();

  const handlePrint = () => {
    window.print();
  };

  const headerActions = (
    <button
      onClick={handlePrint}
      className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg text-[#5F5F5F] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
      title="Print"
      aria-label="Print"
    >
      <Printer size={20} className="stroke-[1.75]" />
    </button>
  );

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      categoryLabel="RESUME"
      titleId="resume-modal-title"
      headerActions={headerActions}
      maxWidthClass="max-w-[840px]"
    >
      <div className="px-6 sm:px-10 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-10 space-y-8">
        {/* Staged Section 1: Typeset Identity & Contact Strip */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="space-y-2 pb-6 border-b border-[#E6E4DE] dark:border-[#1e2026]"
        >
          <h1
            id="resume-modal-title"
            className="font-display text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6] leading-tight"
          >
            {personalInfo.name}
          </h1>

          <p className="font-sans text-sm font-medium text-[#5F5F5F] dark:text-[#9CA3AF]">
            {personalInfo.role} · {personalInfo.secondaryRole}
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-xs text-[#77746F] dark:text-[#8F8D89] font-mono">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-[#858585]" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1">
              <Mail size={12} className="text-[#858585]" />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-[#111111] dark:hover:text-white underline-offset-2 hover:underline">
                {personalInfo.email}
              </a>
            </span>
            <span className="flex items-center gap-1">
              <Github size={12} className="text-[#858585]" />
              <a href="https://github.com/raigenlabs" target="_blank" rel="noopener noreferrer" className="hover:text-[#111111] dark:hover:text-white underline-offset-2 hover:underline">
                github.com/raigenlabs
              </a>
            </span>
            <span className="flex items-center gap-1">
              <Linkedin size={12} className="text-[#858585]" />
              <a href="https://linkedin.com/in/raghvendrasahu100" target="_blank" rel="noopener noreferrer" className="hover:text-[#111111] dark:hover:text-white underline-offset-2 hover:underline">
                in/raghvendrasahu100
              </a>
            </span>
          </div>
        </motion.div>

        {/* Staged Section 2: Education & Experience */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="space-y-8"
        >
          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] border-b border-[#E6E4DE] dark:border-[#1e2026] pb-1.5">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
              <div>
                <h3 className="font-semibold text-sm text-[#111111] dark:text-[#F3F4F6]">
                  {educationInfo.institution}
                </h3>
                <p className="text-[#5F5F5F] dark:text-[#9CA3AF] text-xs pt-0.5">
                  {educationInfo.degree} in {educationInfo.field}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#77746F] dark:text-[#8F8D89] shrink-0">
                {educationInfo.startDate} — {educationInfo.endDate}
              </span>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] border-b border-[#E6E4DE] dark:border-[#1e2026] pb-1.5">
              Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-semibold text-sm text-[#111111] dark:text-[#F3F4F6]">
                      {exp.role} <span className="font-normal text-[#858585]">|</span> {exp.organization}
                    </h3>
                    <span className="font-mono text-[11px] text-[#77746F] dark:text-[#8F8D89] shrink-0">
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>

                  <p className="text-[11px] font-mono text-[#77746F] dark:text-[#8F8D89]">
                    {exp.location} · {exp.type}
                  </p>

                  <p className="text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed pt-0.5">
                    {exp.description}
                  </p>

                  <ul className="space-y-1 text-[#5F5F5F] dark:text-[#9CA3AF] pt-1">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                        <span className="leading-relaxed">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Staged Section 3: Selected Projects, Skills & Achievements */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.18 }}
          className="space-y-8"
        >
          {/* Selected Projects */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] border-b border-[#E6E4DE] dark:border-[#1e2026] pb-1.5">
              Selected Projects
            </h2>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.id} className="space-y-1 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                      {p.title} <span className="font-normal text-[#77746F] dark:text-[#8F8D89]">({p.technologies.join(', ')})</span>
                    </h3>
                    <span className="font-mono text-[10px] uppercase text-[#77746F] dark:text-[#8F8D89]">
                      {p.status}
                    </span>
                  </div>
                  <p className="text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed">
                    {p.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] border-b border-[#E6E4DE] dark:border-[#1e2026] pb-1.5">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillsData.map((cat) => (
                <div key={cat.title} className="space-y-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#77746F] dark:text-[#8F8D89] block">
                    {cat.title}
                  </span>
                  <span className="text-[#111111] dark:text-[#F3F4F6] font-medium leading-relaxed">
                    {cat.skills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements & Metrics */}
          <div className="space-y-3">
            <h2 className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89] border-b border-[#E6E4DE] dark:border-[#1e2026] pb-1.5">
              Achievements &amp; Proof of Work
            </h2>
            <div className="space-y-2 text-xs text-[#5F5F5F] dark:text-[#9CA3AF]">
              <p className="flex items-start gap-2">
                <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                <span>
                  <strong className="text-[#111111] dark:text-[#F3F4F6] font-medium">LeetCode:</strong> {initialLeetCodeData.totalSolved} Problems Solved · Global Rank {initialLeetCodeData.globalRank} · {initialLeetCodeData.acceptanceRate} Acceptance Rate.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                <span>
                  <strong className="text-[#111111] dark:text-[#F3F4F6] font-medium">GitHub:</strong> 965+ Contributions across 18 public repositories and open source developer tools.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                <span>
                  <strong className="text-[#111111] dark:text-[#F3F4F6] font-medium">Google Student Ambassador (2026):</strong> Selected for technical community leadership, student engagement, and software mentoring.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </ModalShell>
  );
}
