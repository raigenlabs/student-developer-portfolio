import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { heroBgImg, avatarImg } from './assets/images';
import { TechStackGrid } from './components/TechStackGrid';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { EducationSection } from './components/EducationSection';
import { LeetCodeSection } from './components/LeetCodeSection';
import { GitHubSection } from './components/GitHubSection';
import { WritingSection } from './components/WritingSection';
import { ContactSection } from './components/ContactSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CollectionModal, CollectionType } from './components/modal/CollectionModal';
import { ArticleModal } from './components/ArticleModal';
import { AchievementModal } from './components/AchievementModal';
import { NotFoundView } from './components/NotFoundView';
import { LoadingScreen } from './components/LoadingScreen';
import { PrintResumeDocument } from './components/PrintResumeDocument';
import { preloadImage } from './utils/assetLoader';
import { Project, Article, Achievement } from './types';

export default function App() {
  // Single Source of Truth for Critical Initial Readiness
  const [isAppReady, setIsAppReady] = useState(false);
  const [isHeroBackgroundReady, setIsHeroBackgroundReady] = useState(false);
  const [isAvatarReady, setIsAvatarReady] = useState(false);

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeCollection, setActiveCollection] = useState<CollectionType | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [show404, setShow404] = useState(false);

  // Derived loading state: Loader remains active until application + all critical hero assets are ready
  const isInitialLoading = !isAppReady || !isHeroBackgroundReady || !isAvatarReady;

  // 1. Application initialization readiness
  useEffect(() => {
    setIsAppReady(true);
  }, []);

  // 2. Critical Hero Background Image & Avatar Preloading & Readiness
  useEffect(() => {
    let isMounted = true;
    Promise.all([
      preloadImage(heroBgImg),
      preloadImage(avatarImg),
    ]).then(() => {
      if (isMounted) {
        setIsHeroBackgroundReady(true);
        setIsAvatarReady(true);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);


  const handleHeroImageReady = useCallback(() => {
    setIsHeroBackgroundReady(true);
  }, []);

  const handleAvatarReady = useCallback(() => {
    setIsAvatarReady(true);
  }, []);

  // Last-resort fallback to ensure loader never traps the user on browser network hangs
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setIsAppReady(true);
      setIsHeroBackgroundReady(true);
      setIsAvatarReady(true);
    }, 6000);

    return () => {
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (show404) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0a0a0a] text-[#111111] dark:text-[#f3f4f6] flex flex-col justify-between">
        <Navigation
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenAllProjects={() => setActiveCollection('projects')}
        />
        <NotFoundView onBackHome={() => setShow404(false)} />
        <Footer onOpenResume={() => setIsResumeOpen(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0a0a0a] text-[#111111] dark:text-[#f3f4f6] selection:bg-[#E2DFD7] dark:selection:bg-neutral-800 transition-colors duration-200 font-sans">
      {/* Global Minimal Loading Indicator with smooth exit */}
      <AnimatePresence>
        {isInitialLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Sticky Top Navigation */}
      <Navigation
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenAllProjects={() => setActiveCollection('projects')}
      />

      {/* Main Centered Content Container (~680-700px max width strictly matching design system & screenshot) */}
      <main className="max-w-[700px] mx-auto px-4 sm:px-6 md:px-0">
        {/* 01 / HERO */}
        <HeroSection
          onOpenResume={() => setIsResumeOpen(true)}
          onHeroImageReady={handleHeroImageReady}
          onAvatarReady={handleAvatarReady}
        />

        {/* TECH STACK GRID */}
        <TechStackGrid />

        {/* 02 / SELECTED WORK */}
        <FeaturedProjects
          onOpenAllProjects={() => setActiveCollection('projects')}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 03 / ABOUT */}
        <AboutSection />

        {/* 04 / EXPERIENCE */}
        <ExperienceSection
          onOpenAllExperience={() => setActiveCollection('experience')}
        />

        {/* 05 / ACHIEVEMENTS */}
        <AchievementsSection
          onSelectAchievement={(achievement) => setSelectedAchievement(achievement)}
        />

        {/* 06 / EDUCATION & SKILLS */}
        <EducationSection />

        {/* 07 / LEETCODE */}
        <LeetCodeSection />

        {/* 08 / GITHUB & CONTRIBUTION GRAPH */}
        <GitHubSection />

        {/* 09 / WRITING */}
        <WritingSection
          onSelectArticle={(article) => setSelectedArticle(article)}
          onOpenAllArticles={() => setActiveCollection('articles')}
        />

        {/* 10 / CONTACT */}
        <ContactSection />

        {/* 11 / EDITORIAL QUOTE SECTION */}
        <QuoteSection />

        {/* SITE FOOTER */}
        <Footer onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Interactive Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CollectionModal
        isOpen={Boolean(activeCollection)}
        type={activeCollection}
        onClose={() => setActiveCollection(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onSelectArticle={(article) => setSelectedArticle(article)}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      <AchievementModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />

      {/* Dedicated Print/PDF Rendering Layer */}
      <PrintResumeDocument />
    </div>
  );
}
