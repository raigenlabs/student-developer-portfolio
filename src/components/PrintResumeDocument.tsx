import { personalInfo, educationInfo, experiences, projects, skillsData, initialLeetCodeData } from '../data/portfolioData';
import { MapPin, Mail, Github, Linkedin } from 'lucide-react';

export function PrintResumeDocument() {
  return (
    <div id="print-resume-root" className="print-only-document" aria-hidden="true">
      {/* Header: Name, Title & Contact Meta */}
      <header className="pb-4 mb-5 border-b border-[#D8D6D0] print-avoid-break">
        <div className="flex flex-col space-y-1">
          <h1 className="font-display text-[26px] font-bold tracking-tight text-[#111111] leading-tight">
            {personalInfo.name}
          </h1>
          <p className="font-sans text-[13px] font-medium text-[#444444]">
            {personalInfo.role} · {personalInfo.secondaryRole}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-[#555555] font-mono">
            <span className="flex items-center gap-1">
              <MapPin size={11} className="text-[#666666] shrink-0" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1">
              <Mail size={11} className="text-[#666666] shrink-0" />
              <a href={`mailto:${personalInfo.email}`} className="text-[#333333]">
                {personalInfo.email}
              </a>
            </span>
            <span className="flex items-center gap-1">
              <Github size={11} className="text-[#666666] shrink-0" />
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#333333]">
                github.com/raigenlabs
              </a>
            </span>
            <span className="flex items-center gap-1">
              <Linkedin size={11} className="text-[#666666] shrink-0" />
              <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#333333]">
                in/raghvendrasahu100
              </a>
            </span>
          </div>
        </div>
      </header>

      {/* Main Resume Sections Stack */}
      <div className="space-y-5">
        {/* Education Section */}
        <section className="space-y-2">
          <h2 className="print-heading font-mono text-[10px] font-bold tracking-widest uppercase text-[#555555] border-b border-[#D8D6D0] pb-1">
            Education
          </h2>
          <div className="print-avoid-break flex items-baseline justify-between gap-2 text-[11.5px]">
            <div>
              <h3 className="font-display font-semibold text-[13px] text-[#111111]">
                {educationInfo.institution}
              </h3>
              <p className="text-[#444444] text-[11.5px] pt-0.5">
                {educationInfo.degree} in {educationInfo.field}
              </p>
            </div>
            <span className="font-mono text-[10.5px] text-[#666666] shrink-0">
              {educationInfo.startDate} — {educationInfo.endDate}
            </span>
          </div>
        </section>

        {/* Experience Section */}
        <section className="space-y-2.5">
          <h2 className="print-heading font-mono text-[10px] font-bold tracking-widest uppercase text-[#555555] border-b border-[#D8D6D0] pb-1">
            Experience
          </h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="print-avoid-break space-y-1 text-[11.5px]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-semibold text-[13px] text-[#111111]">
                    {exp.role} <span className="font-normal text-[#888888]">|</span> {exp.organization}
                  </h3>
                  <span className="font-mono text-[10.5px] text-[#666666] shrink-0">
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>

                <p className="font-mono text-[10px] text-[#666666]">
                  {exp.location} · {exp.type}
                </p>

                {exp.description && (
                  <p className="text-[#444444] leading-relaxed pt-0.5">
                    {exp.description}
                  </p>
                )}

                <ul className="space-y-0.5 text-[#333333] pt-0.5">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="font-mono text-[#555555] select-none text-[11px] leading-tight">›</span>
                      <span className="leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects Section */}
        <section className="space-y-2.5">
          <h2 className="print-heading font-mono text-[10px] font-bold tracking-widest uppercase text-[#555555] border-b border-[#D8D6D0] pb-1">
            Selected Projects
          </h2>
          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="print-avoid-break space-y-0.5 text-[11.5px]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-semibold text-[12.5px] text-[#111111]">
                    {p.title} <span className="font-normal font-sans text-[11px] text-[#666666]">({p.technologies.join(', ')})</span>
                  </h3>
                  <span className="font-mono text-[9.5px] uppercase text-[#666666]">
                    {p.status}
                  </span>
                </div>
                <p className="text-[#444444] leading-relaxed">
                  {p.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section className="space-y-2">
          <h2 className="print-heading font-mono text-[10px] font-bold tracking-widest uppercase text-[#555555] border-b border-[#D8D6D0] pb-1">
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11.5px]">
            {skillsData.map((cat) => (
              <div key={cat.title} className="print-avoid-break space-y-0.5">
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#555555] block font-semibold">
                  {cat.title}
                </span>
                <span className="text-[#111111] font-medium leading-relaxed">
                  {cat.skills.join(', ')}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Proof of Work Section */}
        <section className="space-y-2">
          <h2 className="print-heading font-mono text-[10px] font-bold tracking-widest uppercase text-[#555555] border-b border-[#D8D6D0] pb-1">
            Achievements &amp; Proof of Work
          </h2>
          <div className="space-y-1.5 text-[11.5px] text-[#444444]">
            <p className="print-avoid-break flex items-start gap-1.5">
              <span className="font-mono text-[#555555] select-none text-[11px] leading-tight">›</span>
              <span>
                <strong className="text-[#111111] font-semibold">LeetCode:</strong> {initialLeetCodeData.totalSolved} Problems Solved · Global Rank {initialLeetCodeData.globalRank} · {initialLeetCodeData.acceptanceRate} Acceptance Rate.
              </span>
            </p>
            <p className="print-avoid-break flex items-start gap-1.5">
              <span className="font-mono text-[#555555] select-none text-[11px] leading-tight">›</span>
              <span>
                <strong className="text-[#111111] font-semibold">GitHub:</strong> 965+ Contributions across 18 public repositories and open source developer tools.
              </span>
            </p>
            <p className="print-avoid-break flex items-start gap-1.5">
              <span className="font-mono text-[#555555] select-none text-[11px] leading-tight">›</span>
              <span>
                <strong className="text-[#111111] font-semibold">Google Student Ambassador (2026):</strong> Selected for technical community leadership, student engagement, and software mentoring.
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
