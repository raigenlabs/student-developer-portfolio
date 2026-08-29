import {
  PersonalInfo,
  TechItem,
  Project,
  Experience,
  Achievement,
  Education,
  SkillsCategory,
  LeetCodeData,
  GitHubData,
  Article,
  SongTrack,
} from '../types';

export const nowPlayingPlaylist: SongTrack[] = [
  {
    id: 'late-night',
    song: 'Sparks',
    artist: 'Coldplay',
    periodName: 'Late Night',
    startHour: 0,
    endHour: 6,
  },
  {
    id: 'morning',
    song: 'Japanese Denim',
    artist: 'Daniel Caesar',
    periodName: 'Morning',
    startHour: 6,
    endHour: 12,
  },
  {
    id: 'afternoon',
    song: 'Sunflower',
    artist: 'Post Malone & Swae Lee',
    periodName: 'Afternoon',
    startHour: 12,
    endHour: 17,
  },
  {
    id: 'evening',
    song: 'The Night We Met',
    artist: 'Lord Huron',
    periodName: 'Evening',
    startHour: 17,
    endHour: 21,
  },
  {
    id: 'night',
    song: 'Midnight City',
    artist: 'M83',
    periodName: 'Night',
    startHour: 21,
    endHour: 24,
  },
];

export function getNowPlayingTrack(date: Date = new Date()): SongTrack {
  const currentHour = date.getHours();
  const track = nowPlayingPlaylist.find(
    (item) => currentHour >= item.startHour && currentHour < item.endHour
  );
  return track || nowPlayingPlaylist[3];
}

export const personalInfo: PersonalInfo = {
  name: 'Raghvendra Sahu',
  role: 'Student Developer',
  secondaryRole: 'Frontend Developer · Builder',
  location: 'Gwalior, India',
  pronouns: 'He / Him',
  email: 'raghvendrasahu100@gmail.com',
  bio: "I build web products and developer tools with a focus on thoughtful interfaces, practical engineering, and clean architecture. Currently exploring AI systems, developer tools, and frontend design systems.",
  shortBio: "I build web products, developer tools, and digital experiences with a focus on thoughtful interfaces and practical engineering.",
  positioningStatement: "I build web products, developer tools, and digital experiences with a focus on thoughtful interfaces and practical engineering.",
  longerIntroduction: "I'm a Mathematics & Computing student and developer who enjoys turning ideas into working products. I work primarily across frontend development, full-stack applications, developer tools, and AI-powered experiences. I enjoy taking a product from an idea to something people can actually use. I'm particularly interested in frontend engineering, product development, developer experience, and building useful software.",
  currentStatus: "Open to internships, collaborations & selected freelance work",
  currentFocus: "Currently building products, improving my frontend engineering skills, and exploring AI-powered applications and developer tools.",
  resumeUrl: "#resume",
  githubUrl: "https://github.com/raigenlabs",
  linkedinUrl: "https://linkedin.com/in/raghvendrasahu100",
  xUrl: "https://x.com/raigenlabs",
  instagramUrl: "https://instagram.com/buildwithraghav1",
  nowPlaying: {
    song: "The Night We Met",
    artist: "Lord Huron",
    isPlaying: true,
  },
};

export const techStackItems: TechItem[] = [
  { name: 'TypeScript', category: 'language', iconType: 'ts' },
  { name: 'JavaScript', category: 'language', iconType: 'js' },
  { name: 'React', category: 'frontend', iconType: 'react' },
  { name: 'Next.js', category: 'frontend', iconType: 'next' },
  { name: 'Node.js', category: 'backend', iconType: 'node' },
  { name: 'Python', category: 'language', iconType: 'python' },
  { name: 'PostgreSQL', category: 'backend', iconType: 'postgres' },
  { name: 'Tailwind CSS', category: 'frontend', iconType: 'tailwind' },
  { name: 'Express', category: 'backend', iconType: 'express' },
  { name: 'Figma', category: 'tool', iconType: 'figma' },
  { name: 'C++', category: 'language', iconType: 'cpp' },
  { name: 'Java', category: 'language', iconType: 'java' },
  { name: 'Git', category: 'tool', iconType: 'git' },
  { name: 'Vite', category: 'tool', iconType: 'vite' },
];

export const capabilities: string[] = [
  'Frontend Development',
  'Full Stack Development',
  'UI Engineering',
  'API Development',
  'AI Integration',
  'Developer Tooling',
];

export const projects: Project[] = [
  {
    id: 'openqr',
    number: '01',
    category: 'DEVELOPER TOOL',
    title: 'OpenQR',
    shortDescription: 'A fast and privacy-focused QR code generator built for simple QR creation without unnecessary complexity.',
    longDescription: 'OpenQR is a lightweight QR code generation tool focused on speed, simplicity, and privacy. Users can generate, customize, preview, and download QR codes through a straightforward interface without tracking or cloud dependencies.',
    year: '2024',
    status: 'LIVE',
    role: 'Creator & Developer',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    features: [
      'Instant QR generation',
      'QR customization with colors & logos',
      'Multiple export formats (PNG, SVG, JPEG)',
      'Download support & clipboard copy',
      'Privacy-focused client-side workflow',
      'No account or registration required',
      'Fully responsive clean interface',
    ],
    liveUrl: 'https://raigenlabs.github.io/openQR',
    githubUrl: 'https://github.com/raigenlabs/openQR',
    caseStudyUrl: '#case-study-openqr',
    previewTheme: 'light',
    mockupType: 'qr',
  },
  {
    id: 'custom-ai',
    number: '02',
    category: 'AI APPLICATION',
    title: 'Custom AI',
    shortDescription: 'An AI-powered workspace designed for interacting with AI models and experimenting with AI-assisted workflows.',
    longDescription: 'Custom AI explores a flexible interface for working with modern AI models through conversational interactions and model-powered workflows. The project focuses on creating a practical, distraction-free environment for experimenting with AI applications.',
    year: '2025',
    status: 'EXPERIMENTAL',
    role: 'Lead Developer',
    technologies: ['JavaScript', 'React', 'AI APIs', 'Vercel', 'Tailwind CSS'],
    features: [
      'AI chat interface with streaming responses',
      'Custom prompt management & templates',
      'Multi-model workflow switching',
      'Context-aware conversation history',
      'Markdown rendering & code block syntax highlighting',
      'Responsive minimal design',
    ],
    liveUrl: 'https://custom-ai-iota.vercel.app',
    githubUrl: 'https://github.com/raigenlabs/CustomAI',
    caseStudyUrl: '#case-study-custom-ai',
    previewTheme: 'dark',
    mockupType: 'ai',
  },
  {
    id: 'shiploop',
    number: '03',
    category: 'WEB APPLICATION',
    title: 'ShipLoop',
    shortDescription: 'A product-focused project built around shipping, iteration, and turning ideas into working software.',
    longDescription: 'ShipLoop represents my approach to building digital products: identify a real problem, build a focused v1, ship it fast, learn from user feedback, and continuously iterate.',
    year: '2025',
    status: 'IN DEVELOPMENT',
    role: 'Founder / Builder',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js'],
    features: [
      'Product idea to launch iteration loops',
      'Feedback collection & changelog engine',
      'Micro-analytics & telemetry dashboard',
      'Developer workflow automation hooks',
      'Modular component library architecture',
    ],
    liveUrl: 'https://github.com/raigenlabs/shiploop',
    githubUrl: 'https://github.com/raigenlabs/shiploop',
    caseStudyUrl: '#case-study-shiploop',
    previewTheme: 'dark',
    mockupType: 'dashboard',
  },
  {
    id: 'civicsense-ai',
    number: '04',
    category: 'AI & BLOCKCHAIN',
    title: 'CivicSense AI',
    shortDescription: 'An AI and blockchain-powered platform built to bridge the gap between citizens and government documentation systems.',
    longDescription: 'CivicSense AI is an AI + Blockchain-powered platform built to simplify complex government documents into easy-to-understand language using AI, while ensuring authenticity and tamper-proof security through blockchain-based verification on Polygon.',
    year: '2026',
    status: 'LIVE',
    role: 'Lead Developer',
    technologies: ['React', 'Node.js', 'MongoDB', 'Solidity', 'AI'],
    features: [
      'AI-powered document simplification for easier citizen understanding',
      'SHA-256 hashing for tamper-proof document verification',
      'Deployed on the Polygon Amoy testnet for decentralized verification',
      'Built with React/Vite, Node.js, MongoDB, and Solidity smart contracts',
      'OCR document text extraction powered by Tesseract.js',
      'Secure, transparent, and accessible civic workflow',
    ],
    liveUrl: 'https://civicai.ai.studio',
    caseStudyUrl: '#case-study-civicsense',
    previewTheme: 'dark',
    mockupType: 'civicsense',
  },
];

export const experiences: Experience[] = [
  {
    id: 'raigen-studios',
    role: 'Founder & CEO',
    organization: 'raigen studios',
    type: 'Founder · Developer',
    startDate: 'April 2025',
    endDate: 'Present',
    location: 'Remote',
    description: 'Building raigen studios at the intersection of design, development, and digital products.',
    responsibilities: [
      'Leading product development from idea to launch with a user-first approach',
      'Designing and building scalable full-stack solutions and digital experiences',
      'Defining product direction, brand strategy, and long-term roadmap',
      'Collaborating with clients and developers to ship impactful, high-quality products',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js'],
    isCurrent: true,
    url: 'https://raigen.ai.studio',
  },
  {
    id: 'flyrank-ai',
    role: 'Machine Learning Intern',
    organization: 'FlyRank AI',
    type: 'Machine Learning Intern',
    startDate: 'July 2026',
    endDate: 'Present',
    location: 'Remote',
    description: '',
    responsibilities: [
      'Built and evaluated 5+ ML models in Python, Scikit-learn, and PyTorch, cutting average inference error by 18% in production.',
      'Automated data preprocessing and feature engineering across 50,000+ records, reducing model training time by 30%.',
      'Integrated LLM/Generative AI features into 2 automation pipelines, improving task completion speed by 40%.',
      'Improved reliability across 3 production deployments by optimizing scalable AI inference systems with cross-team engineers.',
    ],
    technologies: ['Python', 'Scikit-learn', 'PyTorch', 'LLM / Generative AI'],
    isCurrent: true,
  },
  {
    id: 'pixartual-studio',
    role: 'Software Developer Intern',
    organization: 'Pixartual Studio',
    type: 'Software Developer Intern',
    startDate: 'September 2025',
    endDate: 'March 2026',
    location: 'Remote',
    description: '',
    responsibilities: [
      'Built 8+ responsive web interfaces in React, JavaScript, HTML5, CSS3, improving mobile usability scores by 25%.',
      'Built 12 reusable UI components and integrated 4 REST APIs, cutting frontend development time by 35%.',
      'Resolved 20+ cross-browser bugs and optimized page load times by 22% through targeted debugging and refactoring.',
      'Contributed to 6 full SDLC cycles using Git, driving code reviews and releases across a team of 5 developers.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
    isCurrent: false,
  },
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    number: '01',
    title: 'Top 10 Finalist — Build with AI: Code for Communities Hackathon',
    organization: 'Google Cloud',
    duration: '2026',
    year: '2026',
    result: 'Top 10 Finalist',
    shortDescription: 'Top 10 Finalist among thousands of participants from across India.',
    description: 'Top 10 Finalist among thousands of participants from across India.',
    expandedContent: `I came close. Really close.

This summer, I participated in the Build with AI – Code for Communities Hackathon.

When I submitted my project, I had no idea where it would end up. I simply wanted to build something meaningful and challenge myself. But as the results progressed, I found myself reaching a stage I had only imagined.

🏆 Out of thousands of participants from across the country, I secured a place among the Top 10 Finalists.

I didn’t make it to the Top 3.

And yes, that hurt.

The winners would receive cash prizes and the opportunity to showcase their AI solutions at the Indian Parliament in front of Members of Parliament. Knowing I was just a few places away from such an incredible opportunity is something I’ll probably think about for a long time.

But after the disappointment settled, I realized something.

A few months ago, even becoming a national finalist felt out of reach.

This time, I built the entire project myself—from the idea and research to the development, AI integration, documentation, and final submission—and it stood among the best in the country.

That realization means more to me than I expected.

This experience taught me that hackathons are about much more than rankings. They’re about solving real problems, learning under pressure, making difficult decisions, and discovering how much you’re capable of when you keep showing up.

I didn’t make it to the final winners this time.

But I did bring back experience, confidence, new skills, and the belief that I can compete on a national stage.

That’s something no leaderboard can take away.

A huge thank you to the organizers of the Build with AI – Code for Communities Hackathon for creating a platform where students can build solutions that matter.

This is just one milestone.

The next one starts now. 🚀`,
  },
  {
    id: 'ach-2',
    number: '02',
    title: 'Top 10 Finalist — The Black-Box Protocol Hackathon',
    organization: 'TECHhelp4U × MITS-DU',
    duration: '2026',
    year: '2026',
    result: 'Top 10 Finalist',
    shortDescription: 'Top 10 Finalist for the Grand Finale.',
    description: 'Top 10 Finalist for the Grand Finale.',
    url: 'https://civicai.ai.studio',
    expandedContent: `🚀 Our team NyaySetu was selected in the Top 10 for the Grand Finale of The Black-Box Protocol Hackathon, organized by TECHhelp4U in collaboration with Madhav Institute of Technology and Science, Deemed University, Gwalior, MP, India.

Out of a highly competitive pool of teams from across the country, making it to the finals felt incredibly rewarding—and it was just the beginning of an even bigger challenge ahead. 💪

### Our Project — CivicSense AI

CivicSense AI is an AI + Blockchain-powered platform built to bridge the gap between citizens and government documentation systems.

In a country where legal jargon and bureaucratic processes often confuse the very people they’re meant to serve, CivicSense simplifies complex government documents into easy-to-understand language using AI, while ensuring authenticity through blockchain-based verification.

### Key Highlights

- AI-powered document simplification for easier citizen understanding
- SHA-256 hashing for tamper-proof document verification
- Deployed on the Polygon Amoy testnet for secure, transparent, and decentralized verification
- Built using React/Vite, Node.js, MongoDB, Tesseract.js (OCR), and Solidity smart contracts

### Project

https://civicai.ai.studio

This journey was full of late-night debugging sessions, back-and-forth iterations, and a lot of learning about how AI and blockchain can genuinely solve real-world civic problems—not just as buzzwords, but as practical tools for good governance.

While we didn’t make it to the Top 3 this time, being part of the Top 10 out of an incredibly talented field of developers is something I’m genuinely proud of. 🙌

None of this would have been possible without my incredible teammates Suhani Tomar and Harshita Rawat, whose dedication, technical depth, and problem-solving energy made this project come alive.

Grateful to be building alongside such a driven team. 🙌

A big thank you to TECHhelp4U and Madhav Institute of Technology and Science, Deemed University, Gwalior, MP, India for creating this platform for young innovators to showcase real-world tech solutions.`,
  },
  {
    id: 'ach-3',
    number: '03',
    title: 'Google Student Ambassador',
    organization: 'Google · Part-time',
    duration: 'Jun 2026 – Present · 3 mos',
    year: 'Jun 2026 – Present · 3 mos',
    result: 'Student Ambassador',
    institution: 'Madhav Institute of Technology and Science, Gwalior',
    teamId: 'TeamGemini · GID 9905',
    expandedContent: `Selected as a Google Student Ambassador 2026, representing Madhav Institute of Technology and Science, Gwalior as part of TeamGemini, with GID 9905.

Responsible for embedding Google Gemini into campus culture, building student communities, driving awareness around Google tools such as Canvas, Gemini Nano, and Veo, and representing the Google brand on campus.

Focused on creating real impact through peer learning, campus events, and hands-on challenges.`,
  },
];

export const educationInfo: Education = {
  degree: 'Bachelor of Technology',
  field: 'Mathematics & Computing',
  institution: 'MITS-DU',
  location: 'Gwalior, India',
  startDate: '2024',
  endDate: '2028',
  status: 'Currently pursuing',
  focus: [
    'Mathematics',
    'Data Structures & Algorithms',
    'Computer Science',
    'Programming',
    'Database Systems',
    'Software Engineering',
    'Artificial Intelligence',
  ],
};

export const skillsData: SkillsCategory[] = [
  {
    title: 'Languages',
    skills: ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'UI Engineering', 'State Management'],
  },
  {
    title: 'Backend & DB',
    skills: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Database Systems'],
  },
  {
    title: 'AI & Tools',
    skills: ['AI APIs', 'AI Integration', 'Prompt Engineering', 'Git', 'GitHub', 'VS Code', 'Vercel', 'Figma'],
  },
];

export const initialLeetCodeData: LeetCodeData = {
  username: 'raghvendrasahu',
  totalSolved: 176,
  totalQuestions: 4033,
  easySolved: 49,
  totalEasy: 961,
  mediumSolved: 101,
  totalMedium: 2105,
  hardSolved: 26,
  totalHard: 967,
  globalRank: '967,767',
  acceptanceRate: '91.4%',
  contestRating: 'Unrated',
};

export const initialGitHubData: GitHubData = {
  username: 'raigenlabs',
  repositories: 23,
  followers: 2,
  following: 6,
  contributions: 87,
  pullRequests: 0,
  issuesClosed: 0,
  recentActivity: [
    {
      type: 'push',
      repo: 'catalogiq',
      detail: 'Pushed 1 commit to main',
      timeAgo: '5 days ago',
    },
    {
      type: 'repo_create',
      repo: 'catalogiq',
      detail: 'Created repository catalogiq',
      timeAgo: '5 days ago',
    },
    {
      type: 'push',
      repo: 'civicsense',
      detail: 'Pushed commits to main',
      timeAgo: '2 weeks ago',
    },
    {
      type: 'repo_create',
      repo: 'civicsense',
      detail: 'Created repository civicsense',
      timeAgo: '2 weeks ago',
    },
    {
      type: 'push',
      repo: 'CivicSense-AI',
      detail: 'Updated CivicSense-AI project',
      timeAgo: '1 month ago',
    },
  ],
};

export const articles: Article[] = [
  {
    id: 'side-projects',
    title: 'How I Build and Ship Side Projects',
    excerpt: 'The process I use to take an idea from a rough concept to something people can actually use in their daily workflow.',
    date: 'May 20, 2026',
    readTime: '8',
    category: 'Development',
    content: `## The Shipping Mindset

Most developers don't suffer from a lack of ideas; they suffer from an inability to define an MVP with ruthless discipline. When starting a project, the temptation is always to build the ultimate, all-encompassing system.

### 1. Identify the Core Utility
Before writing a single line of frontend code, identify the **one action** the user comes to perform. For OpenQR, that was generating and copying a clean QR code in under 3 seconds without signing up.

### 2. Strip Away Non-Essential Infrastructure
- No auth until you have users asking for saved state.
- No database when localStorage or URL hash can carry the session.
- No custom server when static client execution is faster and zero maintenance.

### 3. Polish the Touchpoints
A simple tool that feels buttery smooth will beat a complex application that stutters. Focus on typographic hierarchy, immediate visual feedback, keyboard shortcuts, and zero-friction downloads.`,
  },
  {
    id: 'what-building-taught-me',
    title: 'What Building Projects Has Taught Me',
    excerpt: 'Lessons from repeatedly turning ideas into working software and learning from what happens after shipping.',
    date: 'Apr 18, 2026',
    readTime: '5',
    category: 'Building',
    content: `## Learning by Execution Over Passive Consumption

Building real software reveals edge cases that tutorials never mention: browser clipboard permissions, Safari rendering quirks, responsive viewport unit handling, and state synchronization pitfalls.

### Key Takeaways
- **Code is the easy part:** The hardest part is making interfaces intuitive enough that they need no documentation.
- **Constraints breed speed:** Give yourself a 48-hour prototype window. If the prototype doesn't spark excitement, pivoting is cheap.
- **Feedback is fuel:** Watching another human interact with your application without giving them instructions is the fastest way to become a better engineer.`,
  },
  {
    id: 'designing-better-interfaces',
    title: 'Designing Better Interfaces as a Developer',
    excerpt: "Why frontend development isn't only about making interfaces work, and what makes an interface feel considered.",
    date: 'Mar 11, 2026',
    readTime: '7',
    category: 'Design',
    content: `## What Makes an Interface Feel "Considered"?

Good software doesn't scream for attention; it operates with quiet confidence.

### 1. Spacing as Structure
Avoid relying on heavy borders and loud drop shadows to separate content. Let whitespace and subtle contrast steps do the heavy lifting.

### 2. Typographic Discipline
- Restrict your typography to 2-3 weights and sizes that follow a strict mathematical step ratio.
- Micro-labels in uppercase tracked letterforms provide instant scanning anchors.

### 3. State Completeness
An interface is only complete when all five states are designed:
1. Blank/Empty State
2. Loading/Skeleton State
3. Ideal Populated State
4. Error State
5. Partial/Filtered State`,
  },
];

export const quotes = [
  {
    quote: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
  {
    quote: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    quote: "Good design is as little design as possible.",
    author: "Dieter Rams",
  },
];
