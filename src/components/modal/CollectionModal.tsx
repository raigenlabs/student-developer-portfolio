import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Search, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Project, Experience, Article } from '../../types';
import { projects, experiences, articles } from '../../data/portfolioData';
import { ModalShell } from './ModalShell';

export type CollectionType = 'projects' | 'experience' | 'articles';

export interface CollectionModalProps {
  isOpen: boolean;
  type: CollectionType | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  onSelectArticle?: (article: Article) => void;
}

export function CollectionModal({
  isOpen,
  type,
  onClose,
  onSelectProject,
  onSelectArticle,
}: CollectionModalProps) {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const shouldReduceMotion = useReducedMotion();

  // Reset search and filter whenever modal opens or active collection type changes
  useEffect(() => {
    if (isOpen) {
      setFilterCategory('ALL');
      setSearchQuery('');
    }
  }, [isOpen, type]);

  if (!type) return null;

  // Configurations for each collection type
  const config = {
    projects: {
      eyebrow: 'ALL PROJECTS',
      title: 'All Projects & Experiments',
      description:
        'A comprehensive directory of software products, developer utilities, and experiments.',
      searchPlaceholder: 'Search projects, technologies, or keywords...',
      categories: [
        'ALL',
        'DEVELOPER TOOL',
        'AI APPLICATION',
        'WEB APPLICATION',
        'AI & BLOCKCHAIN',
      ],
      titleId: 'all-projects-modal-title',
    },
    experience: {
      eyebrow: 'ALL EXPERIENCE',
      title: 'Experience',
      description:
        'A complete overview of my professional roles, development work, and engineering experience.',
      searchPlaceholder: 'Search experience, roles, or companies...',
      categories: [] as string[], // Experience uses search without forced fake filter chips
      titleId: 'all-experience-modal-title',
    },
    articles: {
      eyebrow: 'ALL ARTICLES',
      title: 'Articles',
      description:
        'A collection of writing, notes, and reflections on building software and design systems.',
      searchPlaceholder: 'Search articles, topics, or keywords...',
      // Derive unique categories dynamically from the existing article dataset
      categories: [
        'ALL',
        ...Array.from(new Set(articles.map((a) => a.category.toUpperCase()))),
      ],
      titleId: 'all-articles-modal-title',
    },
  }[type];

  // Filtering Logic
  const filteredProjects =
    type === 'projects'
      ? projects.filter((p) => {
          const matchesCat =
            filterCategory === 'ALL' || p.category === filterCategory;
          const query = searchQuery.toLowerCase().trim();
          const matchesSearch =
            !query ||
            p.title.toLowerCase().includes(query) ||
            p.shortDescription.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.technologies.some((t) => t.toLowerCase().includes(query));
          return matchesCat && matchesSearch;
        })
      : [];

  const filteredExperience =
    type === 'experience'
      ? experiences.filter((exp) => {
          const query = searchQuery.toLowerCase().trim();
          if (!query) return true;
          return (
            exp.role.toLowerCase().includes(query) ||
            exp.organization.toLowerCase().includes(query) ||
            exp.type.toLowerCase().includes(query) ||
            exp.location.toLowerCase().includes(query) ||
            exp.description.toLowerCase().includes(query) ||
            exp.technologies.some((t) => t.toLowerCase().includes(query)) ||
            exp.responsibilities.some((r) => r.toLowerCase().includes(query))
          );
        })
      : [];

  const filteredArticles =
    type === 'articles'
      ? articles.filter((art) => {
          const matchesCat =
            filterCategory === 'ALL' ||
            art.category.toUpperCase() === filterCategory;
          const query = searchQuery.toLowerCase().trim();
          const matchesSearch =
            !query ||
            art.title.toLowerCase().includes(query) ||
            art.excerpt.toLowerCase().includes(query) ||
            art.category.toLowerCase().includes(query) ||
            art.content.toLowerCase().includes(query);
          return matchesCat && matchesSearch;
        })
      : [];

  const hasItems =
    (type === 'projects' && filteredProjects.length > 0) ||
    (type === 'experience' && filteredExperience.length > 0) ||
    (type === 'articles' && filteredArticles.length > 0);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      categoryLabel={config.eyebrow}
      titleId={config.titleId}
      maxWidthClass="max-w-[840px]"
    >
      <div className="px-6 sm:px-10 md:px-12 pt-4 sm:pt-6 pb-8 sm:pb-10 space-y-6">
        {/* Header Summary */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="space-y-1"
        >
          <h1
            id={config.titleId}
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6]"
          >
            {config.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#5F5F5F] dark:text-[#9CA3AF]">
            {config.description}
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="space-y-3 pb-4 border-b border-[#E6E4DE] dark:border-[#1e2026]"
        >
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77746F] dark:text-[#8F8D89]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={config.searchPlaceholder}
              className="w-full text-xs pl-9 pr-4 py-2.5 rounded-lg border border-[#E6E4DE] dark:border-[#2a2d36] bg-[#FAFAF7] dark:bg-[#121419] text-[#111111] dark:text-[#F3F4F6] placeholder:text-[#858585] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#111111] dark:focus:border-[#525252] transition-colors"
            />
          </div>

          {/* Filter Chips (Rendered only when meaningful categories exist) */}
          {config.categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {config.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    filterCategory === cat
                      ? 'bg-[#111111] dark:bg-white text-white dark:text-[#111111] font-medium'
                      : 'bg-[#F1F0EC] dark:bg-[#14171d] text-[#5F5F5F] dark:text-[#9CA3AF] hover:bg-[#ECEAE5] dark:hover:bg-[#1c2028]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Collection List Container */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="space-y-3"
        >
          {!hasItems ? (
            <div className="py-12 text-center text-xs text-[#77746F] dark:text-[#8F8D89] font-mono">
              No {type} found matching "{searchQuery}".
            </div>
          ) : (
            <>
              {/* PROJECTS LIST */}
              {type === 'projects' &&
                filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => {
                      onClose();
                      onSelectProject?.(project);
                    }}
                    className="p-4 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#121419] hover:border-[#D8D6D0] dark:hover:border-[#2f333e] hover:bg-[#F4F3EE] dark:hover:bg-[#171a21] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="text-[10px] font-mono text-[#77746F] dark:text-[#8F8D89] uppercase">
                          {project.number}
                        </span>
                        <h3 className="font-display text-xs sm:text-[13px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                          {project.title}
                        </h3>
                        <span className="text-[10px] font-mono text-[#77746F] dark:text-[#8F8D89]">
                          · {project.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] line-clamp-1">
                        {project.shortDescription}
                      </p>
                      <div className="flex items-center gap-1 text-[10px] text-[#77746F] dark:text-[#8F8D89] font-mono pt-0.5">
                        <span>{project.technologies.join(' · ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center text-xs text-[#77746F] group-hover:text-[#111111] dark:group-hover:text-[#F3F4F6] font-medium">
                      <span>View Details</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                ))}

              {/* EXPERIENCE LIST */}
              {type === 'experience' &&
                filteredExperience.map((exp, index) => {
                  const number = String(index + 1).padStart(2, '0');
                  const primaryDescription =
                    exp.description ||
                    (exp.responsibilities && exp.responsibilities.length > 0
                      ? exp.responsibilities[0]
                      : '');

                  return (
                    <div
                      key={exp.id}
                      onClick={() => {
                        if (exp.url) {
                          window.open(exp.url, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className={`p-4 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#121419] hover:border-[#D8D6D0] dark:hover:border-[#2f333e] hover:bg-[#F4F3EE] dark:hover:bg-[#171a21] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group ${
                        exp.url ? 'cursor-pointer' : ''
                      }`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-[10px] font-mono text-[#77746F] dark:text-[#8F8D89] uppercase">
                            {number}
                          </span>
                          <h3 className="font-display text-xs sm:text-[13px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                            {exp.role} <span className="font-normal text-[#77746F] dark:text-[#8F8D89]">·</span> {exp.organization}
                          </h3>
                          {exp.isCurrent && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-medium">
                              CURRENT
                            </span>
                          )}
                        </div>

                        {primaryDescription && (
                          <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] line-clamp-2 leading-relaxed">
                            {primaryDescription}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-[#77746F] dark:text-[#8F8D89] font-mono pt-0.5">
                          <span>
                            {exp.startDate.toUpperCase()} — {exp.endDate.toUpperCase()}
                          </span>
                          <span>·</span>
                          <span>{exp.location.toUpperCase()}</span>
                          <span>·</span>
                          <span>{exp.type.toUpperCase()}</span>
                        </div>

                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex items-center gap-1 text-[10px] text-[#77746F] dark:text-[#8F8D89] font-mono">
                            <span>{exp.technologies.join(' · ')}</span>
                          </div>
                        )}
                      </div>

                      {exp.url ? (
                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center text-xs text-[#77746F] group-hover:text-[#111111] dark:group-hover:text-[#F3F4F6] font-medium">
                          <span>Visit Website</span>
                          <ArrowUpRight
                            size={13}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center text-xs text-[#77746F] font-mono">
                          <span className="text-[11px]">Verified</span>
                        </div>
                      )}
                    </div>
                  );
                })}

              {/* ARTICLES LIST */}
              {type === 'articles' &&
                filteredArticles.map((art, index) => {
                  const number = String(index + 1).padStart(2, '0');

                  return (
                    <div
                      key={art.id}
                      onClick={() => {
                        onClose();
                        onSelectArticle?.(art);
                      }}
                      className="p-4 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#121419] hover:border-[#D8D6D0] dark:hover:border-[#2f333e] hover:bg-[#F4F3EE] dark:hover:bg-[#171a21] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-[10px] font-mono text-[#77746F] dark:text-[#8F8D89] uppercase">
                            {number}
                          </span>
                          <h3 className="font-display text-xs sm:text-[13px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                            {art.title}
                          </h3>
                          <span className="text-[10px] font-mono text-[#77746F] dark:text-[#8F8D89]">
                            · {art.category.toUpperCase()}
                          </span>
                        </div>

                        <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] line-clamp-1">
                          {art.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-[10px] text-[#77746F] dark:text-[#8F8D89] font-mono pt-0.5">
                          <span>{art.date.toUpperCase()}</span>
                          <span>·</span>
                          <span>{art.readTime} MIN READ</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center text-xs text-[#77746F] group-hover:text-[#111111] dark:group-hover:text-[#F3F4F6] font-medium">
                        <span>Read Article</span>
                        <ArrowRight
                          size={13}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  );
                })}
            </>
          )}
        </motion.div>
      </div>
    </ModalShell>
  );
}
