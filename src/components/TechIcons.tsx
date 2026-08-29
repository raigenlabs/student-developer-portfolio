interface TechIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function TechIcon({ name, className = '', size = 22 }: TechIconProps) {
  const normalized = name.toLowerCase().replace(/[\s\.\-\+]/g, '');

  switch (normalized) {
    case 'ts':
    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M12.5 10H7v2.2h1.6v6.8h2.3v-6.8h1.6V10zm2.9 6.8c.7.4 1.5.6 2.3.6 1 0 1.6-.4 1.6-1.1 0-.7-.5-1-1.6-1.4-1.6-.6-2.6-1.4-2.6-2.7 0-1.6 1.3-2.6 3.2-2.6 1 0 1.8.2 2.4.6l-.6 1.8c-.5-.3-1.2-.5-1.8-.5-.8 0-1.3.4-1.3.9 0 .6.5.9 1.6 1.3 1.7.6 2.6 1.4 2.6 2.8 0 1.6-1.3 2.7-3.4 2.7-1.1 0-2.1-.3-2.8-.8l.6-1.9z" fill="#FFFFFF" />
        </svg>
      );

    case 'js':
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M6 17.5l2-1.2c.4.8.8 1.4 1.7 1.4.8 0 1.3-.3 1.3-1.5v-6.7h2.5v6.8c0 2.4-1.4 3.5-3.5 3.5-1.9 0-3.2-1-4-2.3zm8.3-.3l2-1.2c.6 1 1.4 1.7 2.6 1.7 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.3-2-1.8l-.7-.3c-2-.8-3.3-1.9-3.3-4.1 0-2 1.6-3.6 4-3.6 1.7 0 3 .6 3.9 2.2l-2 1.3c-.4-.8-1-1.2-1.9-1.2-.9 0-1.5.5-1.5 1.1 0 .8.6 1.1 1.7 1.6l.7.3c2.3 1 3.6 2 3.6 4.3 0 2.5-1.9 3.8-4.4 3.8-2.4 0-3.9-1.2-4.9-2.9z" fill="#000000" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className}>
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      );

    case 'next':
    case 'nextjs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="11" fill="#000000" />
          <path d="M7 7.5h2.2v9H7v-9zm9.8 0h-2.2v4.8L9.2 7.5H7.5v9h2.2v-4.8l5.4 4.8h1.7v-9z" fill="#FFFFFF" />
        </svg>
      );

    case 'node':
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2l9 5.2v10.4L12 22.8 3 17.6V7.2L12 2z" stroke="#68A063" strokeWidth="1.8" fill="none" />
          <path d="M12 5.5l6.5 3.75v7.5L12 20.5 5.5 16.75v-7.5L12 5.5z" fill="#339933" opacity="0.15" />
          <path d="M10 8.5h4v1.5h-4v-1.5zm0 3.5h4v1.5h-4V12zm-1 3.5h6v1.5H9v-1.5z" fill="#539E43" />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M11.8 2C6.9 2 7.2 4.1 7.2 4.1l.01 2.2h4.7v.7H4.4S2 6.7 2 11.6s2.1 4.7 2.1 4.7h1.3v-2.3c0-2.6 2.2-2.5 2.2-2.5h4.6c2.2 0 2.2-2.1 2.2-2.1V4.4s.4-2.4-2.6-2.4zm-2.4 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" fill="#3776AB" />
          <path d="M12.2 22c4.9 0 4.6-2.1 4.6-2.1l-.01-2.2h-4.7v-.7h7.5s2.4.3 2.4-4.6-2.1-4.7-2.1-4.7h-1.3v2.3c0 2.6-2.2 2.5-2.2 2.5H11.8c-2.2 0-2.2 2.1-2.2 2.1v4.7s-.4 2.4 2.6 2.4zm2.4-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" fill="#FFD438" />
        </svg>
      );

    case 'pytorch':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M13.5 2.5a.75.75 0 0 0-1.1.25L10.2 6.5A7 7 0 1 0 17 13.5a7.1 7.1 0 0 0-.8-3.2l-2.7 4.7a3.5 3.5 0 1 1-2.9-5.2l2.6-4.5a.75.75 0 0 0 .3-.8z" fill="#EE4C2C" />
          <circle cx="16.5" cy="4.5" r="1.5" fill="#EE4C2C" />
        </svg>
      );

    case 'scikitlearn':
    case 'sklearn':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 3.5a8.5 8.5 0 0 0-8.5 8.5c0 2.3.9 4.4 2.4 5.9l2.8-2.8a4.5 4.5 0 0 1-.7-2.3 4.5 4.5 0 0 1 4.5-4.5 4.5 4.5 0 0 1 3.2 1.3l2.8-2.8A8.4 8.4 0 0 0 12 3.5z" fill="#F89939" />
          <path d="M12 20.5a8.5 8.5 0 0 0 8.5-8.5c0-2.3-.9-4.4-2.4-5.9l-2.8 2.8a4.5 4.5 0 0 1 .7 2.3 4.5 4.5 0 0 1-4.5 4.5 4.5 4.5 0 0 1-3.2-1.3l-2.8 2.8a8.4 8.4 0 0 0 5.5 1.8z" fill="#3499CD" />
          <circle cx="12" cy="12" r="2" fill="#3499CD" opacity="0.8" />
        </svg>
      );

    case 'llm':
    case 'generativeai':
    case 'ai':
    case 'llms':
    case 'llmgenerativeai':
    case 'genai':
    case 'aiapis':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2L13.8 7.8L19.5 9.6L13.8 11.4L12 17.2L10.2 11.4L4.5 9.6L10.2 7.8L12 2Z" fill="#8B5CF6" />
          <path d="M18.5 15L19.4 17.3L21.7 18.2L19.4 19.1L18.5 21.4L17.6 19.1L15.3 18.2L17.6 17.3L18.5 15Z" fill="#A78BFA" />
          <path d="M6 15L6.7 16.9L8.6 17.6L6.7 18.3L6 20.2L5.3 18.3L3.4 17.6L5.3 16.9L6 15Z" fill="#C4B5FD" />
        </svg>
      );

    case 'html':
    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M3 2l1.6 18.2L12 23l7.4-2.8L21 2H3zm14.6 5.5h-8l.2 2.3h7.6l-.6 6.7-4.8 1.4-4.8-1.4-.3-3.6h2.2l.2 1.8 2.7.7 2.7-.7.3-3.2H6.9L6.3 5.3h11.6l-.3 2.2z" fill="#E34F26" />
        </svg>
      );

    case 'css':
    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M3 2l1.6 18.2L12 23l7.4-2.8L21 2H3zm14.8 5.5l-.3 2.3H8.8l.2 2.3h8.3l-.6 6.7-4.7 1.4-4.7-1.4-.3-3.6h2.2l.2 1.8 2.6.7 2.6-.7.3-3.2H6.8L6.2 5.3h11.9l-.3 2.2z" fill="#1572B6" />
        </svg>
      );

    case 'postgres':
    case 'postgresql':
    case 'sql':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2.5C7.5 2.5 4 4.5 4 7v10c0 2.5 3.5 4.5 8 4.5s8-2 8-4.5V7c0-2.5-3.5-4.5-8-4.5z" stroke="#336791" strokeWidth="1.5" fill="none" />
          <path d="M4 12c0 2.5 3.5 4.5 8 4.5s8-2 8-4.5" stroke="#336791" strokeWidth="1.5" />
          <path d="M4 7c0 2.5 3.5 4.5 8 4.5s8-2 8-4.5" stroke="#336791" strokeWidth="1.5" />
          <ellipse cx="12" cy="7" rx="8" ry="4.5" fill="#336791" fillOpacity="0.2" />
        </svg>
      );

    case 'mongodb':
    case 'mongo':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2C12 2 8 8 8 13.5C8 17.5 10 20.5 12 22C14 20.5 16 17.5 16 13.5C16 8 12 2 12 2Z" fill="#47A248" />
          <path d="M12 2V22C14 20.5 16 17.5 16 13.5C16 8 12 2 12 2Z" fill="#499D4A" />
          <path d="M12 7V17" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case 'solidity':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2L6 8.5L12 15L18 8.5L12 2Z" fill="#627EEA" opacity="0.7" />
          <path d="M12 9L6 15.5L12 22L18 15.5L12 9Z" fill="#627EEA" />
        </svg>
      );

    case 'polygon':
    case 'blockchain':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M16.5 7.5L12 4.9L7.5 7.5V12.7L12 15.3L16.5 12.7V7.5Z" fill="#8247E5" />
          <path d="M12 15.3V20.5L16.5 17.9V12.7L12 15.3Z" fill="#A472F7" />
          <path d="M7.5 12.7L3 10.1V4.9L7.5 7.5V12.7Z" fill="#6B30C4" />
        </svg>
      );

    case 'tailwind':
    case 'tailwindcss':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M6 9.5c.8-1.5 2-2.3 3.5-2.3 2.3 0 3 2 4.2 2.5 1.1.5 2.2.3 3.3-.7-.8 1.5-2 2.3-3.5 2.3-2.3 0-3-2-4.2-2.5-1.1-.5-2.2-.3-3.3.7zm-4 5c.8-1.5 2-2.3 3.5-2.3 2.3 0 3 2 4.2 2.5 1.1.5 2.2.3 3.3-.7-.8 1.5-2 2.3-3.5 2.3-2.3 0-3-2-4.2-2.5-1.1-.5-2.2-.3-3.3.7z" fill="#38BDF8" />
        </svg>
      );

    case 'express':
      return (
        <div className="flex items-center justify-center font-bold text-xs tracking-tighter text-neutral-800 dark:text-neutral-200">
          ex
        </div>
      );

    case 'figma':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M8 12a3 3 0 1 1 0-6h4v6H8z" fill="#F24E1E" />
          <path d="M12 6h4a3 3 0 1 1 0 6h-4V6z" fill="#FF7262" />
          <path d="M12 12h4a3 3 0 1 1 0 6h-4v-6z" fill="#1ABCFE" />
          <path d="M8 18a3 3 0 0 1 0-6h4v6a3 3 0 0 1-4 0z" fill="#0ACF83" />
          <circle cx="8" cy="21" r="3" fill="#A259FF" />
        </svg>
      );

    case 'cpp':
    case 'c':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M14 6.5A7.5 7.5 0 1 0 14 17.5l-1.5-2.2a4.8 4.8 0 1 1 0-6.6L14 6.5z" fill="#00599C" />
          <path d="M17 11h2v-2h1.5v2h2v1.5h-2v2h-1.5v-2H17V11zm-4 0h2v-2h1.5v2h2v1.5h-2v2H14.5v-2H13V11z" fill="#004482" />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M10 19.5c4 .5 7.5-.5 7.5-2.5 0-1.8-3.2-2.2-6.5-2.5-2.5-.2-5-.6-5-2 0-1.6 3.2-2.5 6-2.5 2 0 4 .3 5.5 1l.8-1.5C16.5 9 14.2 8.5 12 8.5c-4 0-8 1.4-8 4.2 0 2.5 3 3.3 6 3.5 3 .3 5 .6 5 1.5 0 1-2.5 1.3-5 1-2-.2-4-.8-5.2-1.5L4 18.8c1.6 1 4 1.7 6 1.7z" fill="#EA2D2E" />
          <path d="M13.5 3c-1.5 1.5-1 3.5.5 5 1-1.5.8-3.5-.5-5z" fill="#5382A1" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L9.1 4.3l3.2 3.2c.4-.1.8 0 1.2.2.8.4 1.1 1.3 1 2.1l3 3c.8-.1 1.7.2 2.1 1 .6.8.5 1.9-.3 2.5-.8.6-1.9.5-2.5-.3-.4-.6-.5-1.3-.2-1.9L14 11.3v5.1c.2.2.3.4.4.7.4.8.2 1.9-.6 2.4-.8.6-1.9.3-2.4-.5-.6-.8-.3-1.9.5-2.4.3-.2.6-.3.9-.3v-5.4c-.3 0-.6-.2-.9-.3-.8-.4-1.1-1.3-1-2.1L7.7 5.7 2.4 11c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.5-8.5c.6-.6.6-1.6.1-2.2z" fill="#F05032" />
        </svg>
      );

    case 'vite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M21.5 4.5l-9.5 17-9.5-17 9.5 3.5 9.5-3.5z" fill="#BD34FE" opacity="0.2" />
          <path d="M12 22L2 5l9.5 3.5L12 22zm0 0l10-17-9.5 3.5L12 22z" stroke="#BD34FE" strokeWidth="1.2" />
          <path d="M14.5 4.5L9 14h3l-1.5 5.5L16 10h-3l1.5-5.5z" fill="#FFD62E" />
        </svg>
      );

    default:
      return (
        <div className="w-5 h-5 rounded-sm bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-mono font-bold text-neutral-700 dark:text-neutral-300">
          {name.slice(0, 2).toUpperCase()}
        </div>
      );
  }
}
