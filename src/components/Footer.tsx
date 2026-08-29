import { personalInfo } from '../data/portfolioData';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';

interface FooterProps {
  onOpenResume?: () => void;
}

export function Footer({ onOpenResume: _onOpenResume }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 mt-6 border-t border-[#E6E4DE] dark:border-[#1e2026] text-xs text-[#5F5F5F] dark:text-[#9CA3AF]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Copyright & Secondary Navigation Links */}
        <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-4 gap-y-1">
          <span className="whitespace-nowrap">© {currentYear} {personalInfo.name}</span>
          <span className="text-[#D8D6D0] dark:text-[#323642] select-none" aria-hidden="true">·</span>
          <nav aria-label="Footer navigation" className="flex items-center gap-x-2.5 sm:gap-x-4 shrink-0">
            <a href="#about" className="whitespace-nowrap hover:text-[#111111] dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#work" className="whitespace-nowrap hover:text-[#111111] dark:hover:text-white transition-colors">
              Work
            </a>
            <a href="#experience" className="whitespace-nowrap hover:text-[#111111] dark:hover:text-white transition-colors">
              Experience
            </a>
          </nav>
        </div>

        {/* Social Icons right-aligned: GitHub | LinkedIn | Instagram | X | Email */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 text-[#858585] hover:text-[#111111] dark:hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={15} />
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 text-[#858585] hover:text-[#111111] dark:hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={personalInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 text-[#858585] hover:text-[#111111] dark:hover:text-white transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={15} />
          </a>
          <a
            href={personalInfo.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 text-[#858585] hover:text-[#111111] dark:hover:text-white transition-colors"
            aria-label="X (Twitter)"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-1 text-[#858585] hover:text-[#111111] dark:hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
