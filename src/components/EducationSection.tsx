import { educationInfo, skillsData } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          EDUCATION &amp; SKILLS
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          05 / EDUCATION
        </span>
      </div>

      {/* Education Info Card */}
      <div className="p-4 sm:p-5 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-2">
          <div>
            <h3 className="font-display text-[22px] sm:text-[26px] md:text-[27px] font-semibold text-[#111111] dark:text-white leading-[1.18] tracking-tight">
              {educationInfo.degree}
              <span className="block text-[#111111] dark:text-white font-semibold">
                in {educationInfo.field}
              </span>
            </h3>
            <p className="text-xs sm:text-[13px] text-[#858585] dark:text-[#6B7280] mt-1.5">
              {educationInfo.institution} · {educationInfo.location}
            </p>
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2.5 sm:gap-1 shrink-0 pt-0.5">
            <span className="text-xs font-mono text-[#858585] dark:text-[#6B7280]">
              {educationInfo.startDate} — {educationInfo.endDate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#16803C] dark:text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
              {educationInfo.status}
            </span>
          </div>
        </div>

        {/* Academic Focus coursework tags */}
        <div className="pt-3 mt-3 border-t border-[#E6E4DE] dark:border-[#1e2026]">
          <span className="block text-[10px] font-semibold tracking-wider text-[#858585] dark:text-[#6B7280] uppercase mb-2">
            ACADEMIC FOCUS
          </span>
          <div className="flex flex-wrap gap-1.5">
            {educationInfo.focus.map((course) => (
              <span
                key={course}
                className="text-[11px] px-2 py-0.5 rounded bg-[#F1F0EC] dark:bg-[#181b22] text-[#5F5F5F] dark:text-[#9CA3AF] border border-[#E6E4DE] dark:border-[#2a2d36]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Matrix by Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillsData.map((cat) => (
          <div
            key={cat.title}
            className="p-3.5 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] shadow-[0_1px_3px_rgba(0,0,0,0.02)] dark:shadow-none"
          >
            <span className="block text-[10px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase mb-2">
              {cat.title}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-1 rounded-md bg-[#F1F0EC] dark:bg-[#181b22] text-[#111111] dark:text-[#f3f4f6] border border-[#E6E4DE] dark:border-[#2a2d36] font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
