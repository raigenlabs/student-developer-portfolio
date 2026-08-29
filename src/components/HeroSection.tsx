import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PixelAvatar } from './PixelAvatar';
import { personalInfo, getNowPlayingTrack } from '../data/portfolioData';
import { SongTrack } from '../types';
import { heroBgImg } from '../assets/images';

export { heroBgImg, heroBgImg as heroLandscapeImg };

interface HeroSectionProps {
  onOpenResume: () => void;
  onHeroImageReady?: () => void;
  onAvatarReady?: () => void;
}

export function HeroSection({ onOpenResume, onHeroImageReady, onAvatarReady }: HeroSectionProps) {
  const [currentTrack, setCurrentTrack] = useState<SongTrack>(() => getNowPlayingTrack());
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const scheduleNextTransition = () => {
      const now = new Date();
      // Calculate ms until the start of the next hour
      const nextHour = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, 0, 0, 50);
      const delay = Math.max(1000, nextHour.getTime() - now.getTime());

      timeoutId = setTimeout(() => {
        setCurrentTrack(getNowPlayingTrack());
        scheduleNextTransition();
      }, delay);
    };

    scheduleNextTransition();

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      onHeroImageReady?.();
    }
  }, [onHeroImageReady]);

  useEffect(() => {
    onAvatarReady?.();
  }, [onAvatarReady]);

  const socialLinks = [
    { label: 'GitHub', href: personalInfo.githubUrl },
    { label: 'LinkedIn', href: personalInfo.linkedinUrl },
    { label: 'X', href: personalInfo.xUrl },
    { label: 'Instagram', href: personalInfo.instagramUrl },
  ];

  return (
    <section id="hero" className="pt-4 sm:pt-6 pb-12 sm:pb-16 font-sans">
      {/* 1. Compact Atmospheric Hero Visual */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full rounded-2xl overflow-hidden border border-[#E6E4DE] dark:border-[#1e2026] mb-8 sm:mb-9 bg-[#EAE7DF] dark:bg-[#121418] shadow-[0_2px_8px_rgba(0,0,0,0.02)] dark:shadow-none"
      >
        <div className="relative aspect-[2.8/1] sm:aspect-[3.8/1] md:aspect-[4.5/1] w-full overflow-hidden">
          <img
            ref={imgRef}
            src={heroBgImg}
            alt="Hero background"
            className="w-full h-full object-cover object-center filter brightness-[0.98] contrast-[1.02] dark:brightness-[0.88] dark:contrast-[1.05] transition-all duration-500"
            loading="eager"
            decoding="async"
            onLoad={() => onHeroImageReady?.()}
            onError={() => onHeroImageReady?.()}
          />

          {/* Editorial Edge Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F6F2]/30 via-transparent to-black/10 dark:from-[#0a0a0a]/50 dark:via-transparent dark:to-black/30 pointer-events-none" />
        </div>
      </motion.div>

      {/* 2. Primary Identity Group & Content Hierarchy */}
      <div className="space-y-6 sm:space-y-7">
        {/* Avatar + Dominant Display Name Composition */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6"
        >
          {/* Moderately Enlarged Profile Avatar */}
          <div className="relative group shrink-0">
            <PixelAvatar
              size={80}
              bordered={false}
              className="rounded-2xl shadow-xs ring-1 ring-[#E6E4DE] dark:ring-[#2a2d36] transition-transform duration-300 group-hover:scale-105"
              onLoad={() => onAvatarReady?.()}
              onError={() => onAvatarReady?.()}
            />
          </div>

          {/* Primary Name & Specialization */}
          <div>
            <h1 className="font-display font-bold tracking-tight text-[#111111] dark:text-[#F3F4F6] text-[clamp(2.15rem,4vw,2.75rem)] leading-[1.05] select-none">
              Raghvendra Sahu
            </h1>

            {/* Role & Specialization */}
            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-base sm:text-lg font-semibold text-[#111111] dark:text-[#E5E7EB] tracking-tight">
                Student Developer
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#77746F] dark:text-[#9CA3AF] tracking-wide">
                Frontend · AI · Builder
              </span>
            </div>
          </div>
        </motion.div>

        {/* Concise Positioning & Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="text-[15px] sm:text-[16px] leading-[1.65] text-[#5F5F5F] dark:text-[#9CA3AF] max-w-[620px] font-normal"
        >
          I build web products and developer tools, exploring the intersection of frontend engineering, AI systems, and thoughtful product design.
        </motion.p>

        {/* Social Links & Resume Link */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white transition-colors py-0.5"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                size={13}
                className="stroke-[2] text-[#858585] dark:text-[#6B7280] group-hover:text-[#111111] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}

          {/* Quick Resume Link inside Social Row */}
          <button
            onClick={onOpenResume}
            className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#5F5F5F] dark:text-[#9CA3AF] hover:text-[#111111] dark:hover:text-white transition-colors py-0.5 cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight
              size={13}
              className="stroke-[2] text-[#858585] dark:text-[#6B7280] group-hover:text-[#111111] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </motion.div>

        {/* Primary / Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold px-4 py-2.5 rounded-lg bg-[#111111] text-white hover:bg-[#282828] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E5E5E5] transition-all shadow-xs active:scale-[0.98]"
          >
            <span>View my work</span>
            <ArrowRight size={13} className="stroke-[2.2]" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold px-4 py-2.5 rounded-lg border border-[#D8D6D0] dark:border-[#2a2d36] bg-white dark:bg-[#14171d] text-[#111111] dark:text-[#F3F4F6] hover:bg-[#F1F0EC] dark:hover:bg-[#1f232b] transition-all active:scale-[0.98]"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={13} className="stroke-[2]" />
          </a>
        </motion.div>

        {/* Minimal Now Playing Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="flex items-center py-2 px-3 rounded-lg bg-[#F1F0EC]/60 dark:bg-[#14171d]/50 border border-[#E6E4DE]/60 dark:border-[#1e2026]/60 mt-6"
        >
          <div className="flex items-center gap-2.5 text-xs text-[#5F5F5F] dark:text-[#9CA3AF] min-w-0 w-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16803C] dark:bg-emerald-500" />
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#858585] dark:text-[#6B7280] shrink-0">
              Now Playing —
            </span>
            <span className="text-xs text-[#111111] dark:text-[#F3F4F6] font-medium truncate">
              {currentTrack.song} <span className="text-[#858585] dark:text-[#6B7280]">·</span> {currentTrack.artist}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
