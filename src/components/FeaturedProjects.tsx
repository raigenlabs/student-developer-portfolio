import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';
import { TechIcon } from './TechIcons';

interface FeaturedProjectsProps {
  onOpenAllProjects: () => void;
  onSelectProject: (project: Project) => void;
}

export function FeaturedProjects({ onOpenAllProjects, onSelectProject }: FeaturedProjectsProps) {
  return (
    <section id="work" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header matching design system */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          FEATURED PROJECTS
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          01 / WORK
        </span>
      </div>

      {/* 2-Column Grid of Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#D8D6D0] dark:hover:border-[#2f333e] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none cursor-pointer"
          >
            {/* Top Mockup Banner */}
            <ProjectMockup type={project.mockupType} title={project.title} />

            {/* Bottom Content Area */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                {/* Title & Actions Row */}
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="font-display text-sm font-semibold text-[#111111] dark:text-white group-hover:text-[#333333] dark:group-hover:text-neutral-300 transition-colors flex items-center gap-1.5">
                    {project.title}
                    {project.status === 'LIVE' && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400" title="Live"></span>
                    )}
                    {project.status === 'EXPERIMENTAL' && (
                      <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                        EXP
                      </span>
                    )}
                  </h3>

                  <div className="flex items-center gap-2 text-[#858585] dark:text-[#6B7280]" onClick={(e) => e.stopPropagation()}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#111111] dark:hover:text-white transition-colors p-1"
                        aria-label={`Live Demo for ${project.title}`}
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#111111] dark:hover:text-white transition-colors p-1"
                        aria-label={`GitHub Repo for ${project.title}`}
                        title="GitHub Repository"
                      >
                        <Github size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed mb-4 line-clamp-2">
                  {project.shortDescription}
                </p>
              </div>

              {/* Bottom Tech Icon Chips */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-[#E6E4DE] dark:border-[#1e2026]">
                {project.technologies.slice(0, 4).map((tech) => (
                  <div
                    key={tech}
                    className="w-5 h-5 rounded flex items-center justify-center bg-[#F1F0EC] dark:bg-[#181b22] border border-[#E6E4DE] dark:border-[#2a2d36]"
                    title={tech}
                  >
                    <TechIcon name={tech} size={13} />
                  </div>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-[10px] font-mono text-[#858585] dark:text-[#6B7280] pl-1">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* "View all projects →" button */}
      <div className="mt-5">
        <button
          onClick={onOpenAllProjects}
          className="inline-flex items-center gap-1.5 text-xs text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white font-medium transition-colors cursor-pointer group"
        >
          <span>View all projects</span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
}
