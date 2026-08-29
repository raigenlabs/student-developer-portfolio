import { motion, useReducedMotion } from 'motion/react';
import { Project } from '../types';
import { ProjectMockup } from './ProjectMockup';
import { TechIcon } from './TechIcons';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { ModalShell } from './modal/ModalShell';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <ModalShell
      isOpen={Boolean(project)}
      onClose={onClose}
      categoryLabel={project ? `PROJECT / ${project.number}` : 'PROJECT'}
      titleId="project-modal-title"
      maxWidthClass="max-w-[840px]"
    >
      {project && (
        <div className="px-6 sm:px-10 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-10 space-y-8">
          {/* Staged Section 1: Project Identity & Header */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#77746F] dark:text-[#8F8D89] tracking-wider">
              <span>{project.number} / PROJECT</span>
              <span>·</span>
              <span className="text-[#111111] dark:text-[#F3F4F6] font-medium">{project.category}</span>
            </div>

            <h1
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-[36px] font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6] leading-tight"
            >
              {project.title}
            </h1>

            <p className="text-sm sm:text-base text-[#5F5F5F] dark:text-[#9CA3AF] max-w-2xl">
              {project.shortDescription}
            </p>
          </motion.div>

          {/* Staged Section 2: Visual Preview */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] overflow-hidden bg-[#FAFAF7] dark:bg-[#121419]"
          >
            <ProjectMockup type={project.mockupType} title={project.title} />
          </motion.div>

          {/* Staged Section 3: Typographic Technical Metadata */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.14 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E6E4DE] dark:border-[#1e2026] text-xs"
          >
            <div>
              <span className="block text-[10px] font-mono tracking-widest text-[#77746F] dark:text-[#8F8D89] uppercase mb-1">
                ROLE
              </span>
              <span className="font-medium text-[#111111] dark:text-[#F3F4F6]">
                {project.role}
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-mono tracking-widest text-[#77746F] dark:text-[#8F8D89] uppercase mb-1">
                YEAR
              </span>
              <span className="font-medium text-[#111111] dark:text-[#F3F4F6]">
                {project.year}
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-mono tracking-widest text-[#77746F] dark:text-[#8F8D89] uppercase mb-1">
                CATEGORY
              </span>
              <span className="font-medium text-[#111111] dark:text-[#F3F4F6]">
                {project.category}
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-mono tracking-widest text-[#77746F] dark:text-[#8F8D89] uppercase mb-1">
                STATUS
              </span>
              <span className="font-medium text-[#111111] dark:text-[#F3F4F6]">
                {project.status}
              </span>
            </div>
          </motion.div>

          {/* Staged Section 4: Deep Dive & Capabilities */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="space-y-6 text-xs sm:text-sm"
          >
            {/* About */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89]">
                About
              </h2>
              <p className="text-[#5F5F5F] dark:text-[#9CA3AF] leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            {/* Key Capabilities */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89]">
                Key Capabilities
              </h2>
              <ul className="space-y-1.5 text-[#5F5F5F] dark:text-[#9CA3AF]">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#111111] dark:text-[#F3F4F6] font-mono select-none">›</span>
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-[#77746F] dark:text-[#8F8D89]">
                Technologies
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F1F0EC] dark:bg-[#14171d] border border-[#E6E4DE] dark:border-[#2a2d36] text-[11px] font-medium text-[#111111] dark:text-[#F3F4F6]"
                  >
                    <TechIcon name={tech} size={13} />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Staged Section 5: Intentional Actions */}
          {(project.liveUrl || project.githubUrl) && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.22 }}
              className="pt-6 border-t border-[#E6E4DE] dark:border-[#1e2026] flex items-center gap-3"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-xs font-medium hover:bg-[#262626] dark:hover:bg-neutral-200 transition-colors shadow-xs"
                >
                  <span>Open Project</span>
                  <ArrowUpRight size={14} className="stroke-[2]" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E6E4DE] dark:border-[#2a2d36] bg-white dark:bg-[#14171d] text-[#111111] dark:text-[#F3F4F6] text-xs font-medium hover:bg-[#F1F0EC] dark:hover:bg-[#1c2028] transition-colors"
                >
                  <Github size={14} />
                  <span>Repository</span>
                  <ExternalLink size={12} className="text-[#77746F] dark:text-[#8F8D89]" />
                </a>
              )}
            </motion.div>
          )}
        </div>
      )}
    </ModalShell>
  );
}
