interface ProjectMockupProps {
  type: 'qr' | 'ai' | 'dashboard' | 'civicsense' | 'portfolio';
  title: string;
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === 'qr') {
    return (
      <div className="w-full h-44 bg-[#FAFAF7] dark:bg-[#15171c] border-b border-[#E6E4DE] dark:border-[#1e2026] p-4 flex items-center justify-between overflow-hidden relative group-hover:bg-[#F1F0EC] dark:group-hover:bg-[#1a1d24] transition-colors">
        {/* Left side text & mock input */}
        <div className="flex-1 pr-3 z-10">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FFFFFF] dark:bg-[#1e2026] border border-[#E6E4DE] dark:border-[#2a2d36] text-[10px] text-[#5F5F5F] dark:text-[#9CA3AF] font-mono mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
            openqr.dev
          </div>
          <h4 className="text-sm font-semibold text-[#111111] dark:text-white leading-tight mb-2">
            Generate QR codes<br />
            <span className="text-[#5F5F5F] dark:text-[#9CA3AF] font-normal">in seconds.</span>
          </h4>
          <div className="flex items-center gap-1.5 w-full max-w-[180px]">
            <div className="h-6 flex-1 bg-white dark:bg-[#0e1014] border border-[#D8D6D0] dark:border-[#2a2d36] rounded px-2 flex items-center text-[10px] text-[#858585] dark:text-[#6B7280]">
              https://raigenlabs.github.io
            </div>
            <div className="h-6 px-2 bg-[#111111] dark:bg-white text-white dark:text-[#111111] rounded text-[10px] font-medium flex items-center">
              PNG
            </div>
          </div>
        </div>

        {/* Right side QR Graphic */}
        <div className="w-24 h-24 bg-white dark:bg-[#0e1014] p-2 rounded-lg border border-[#E6E4DE] dark:border-[#2a2d36] shadow-xs flex items-center justify-center shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#111111] dark:text-[#f3f4f6] fill-current">
            {/* 3 Position Corners */}
            <rect x="0" y="0" width="30" height="30" rx="3" />
            <rect x="5" y="5" width="20" height="20" rx="2" fill="white" className="dark:fill-[#0e1014]" />
            <rect x="9" y="9" width="12" height="12" rx="1" />

            <rect x="70" y="0" width="30" height="30" rx="3" />
            <rect x="75" y="5" width="20" height="20" rx="2" fill="white" className="dark:fill-[#0e1014]" />
            <rect x="79" y="9" width="12" height="12" rx="1" />

            <rect x="0" y="70" width="30" height="30" rx="3" />
            <rect x="5" y="75" width="20" height="20" rx="2" fill="white" className="dark:fill-[#0e1014]" />
            <rect x="9" y="79" width="12" height="12" rx="1" />

            {/* Random Matrix pixels */}
            <rect x="36" y="6" width="8" height="8" />
            <rect x="50" y="6" width="12" height="8" />
            <rect x="36" y="20" width="16" height="8" />
            <rect x="56" y="20" width="8" height="12" />
            
            <rect x="6" y="36" width="12" height="8" />
            <rect x="22" y="36" width="8" height="8" />
            <rect x="36" y="36" width="28" height="8" />
            <rect x="70" y="36" width="10" height="12" />
            <rect x="86" y="36" width="8" height="8" />

            <rect x="6" y="50" width="8" height="12" />
            <rect x="20" y="50" width="12" height="8" />
            <rect x="38" y="50" width="10" height="10" />
            <rect x="54" y="50" width="10" height="14" />
            <rect x="76" y="54" width="18" height="8" />

            <rect x="36" y="68" width="12" height="10" />
            <rect x="52" y="70" width="12" height="8" />
            <rect x="70" y="70" width="8" height="12" />
            <rect x="84" y="70" width="10" height="10" />

            <rect x="36" y="84" width="24" height="10" />
            <rect x="66" y="86" width="12" height="8" />
            <rect x="84" y="86" width="10" height="8" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'ai') {
    return (
      <div className="w-full h-44 bg-[#F4F3EE] dark:bg-[#0d0e12] border-b border-[#E6E4DE] dark:border-[#1e2026] p-4 flex items-center justify-between overflow-hidden relative group-hover:bg-[#EFECE5] dark:group-hover:bg-[#12141a] transition-colors">
        {/* Left side text */}
        <div className="flex-1 pr-3 z-10">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white dark:bg-neutral-800/80 border border-[#D8D6D0] dark:border-neutral-700/60 text-[10px] text-[#111111] dark:text-neutral-300 font-mono mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400"></span>
            Custom AI v2.4
          </div>
          <h4 className="text-sm font-semibold text-[#111111] dark:text-white leading-tight mb-2">
            AI that adapts<br />
            <span className="text-[#5F5F5F] dark:text-neutral-400 font-normal">to how you think.</span>
          </h4>
          <div className="flex items-center gap-1 text-[11px] text-[#5F5F5F] dark:text-neutral-400">
            <span className="px-1.5 py-0.5 rounded bg-white dark:bg-neutral-800 border border-[#E6E4DE] dark:border-transparent text-[10px]">Gemini 2.5</span>
            <span className="px-1.5 py-0.5 rounded bg-white dark:bg-neutral-800 border border-[#E6E4DE] dark:border-transparent text-[10px]">Claude 3.5</span>
          </div>
        </div>

        {/* Right side floating chat preview window */}
        <div className="w-36 h-36 bg-white dark:bg-[#161820] rounded-lg border border-[#D8D6D0] dark:border-neutral-700/70 p-2.5 flex flex-col justify-between shadow-xs shrink-0 scale-95">
          <div className="flex items-center justify-between pb-1.5 border-b border-[#E6E4DE] dark:border-neutral-800">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#D8D6D0] dark:bg-neutral-700"></span>
              <span className="w-2 h-2 rounded-full bg-[#D8D6D0] dark:bg-neutral-700"></span>
              <span className="w-2 h-2 rounded-full bg-[#D8D6D0] dark:bg-neutral-700"></span>
            </div>
            <span className="text-[9px] text-[#858585] dark:text-neutral-400 font-mono">Workspace</span>
          </div>

          <div className="space-y-1.5 my-auto">
            <div className="bg-[#F1F0EC] dark:bg-neutral-800/80 rounded px-2 py-1 text-[9px] text-[#111111] dark:text-neutral-300">
              Refactor API handler to stream...
            </div>
            <div className="bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/40 rounded px-2 py-1 text-[9px] text-cyan-900 dark:text-cyan-200">
              Here is the updated event stream:
            </div>
          </div>

          <div className="h-4 bg-[#FAFAF7] dark:bg-neutral-900 rounded border border-[#E6E4DE] dark:border-neutral-800 flex items-center px-1.5">
            <span className="w-1 h-2 bg-cyan-500 dark:bg-cyan-400 animate-pulse"></span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className="w-full h-44 bg-[#F5F4EE] dark:bg-[#0a0c10] border-b border-[#E6E4DE] dark:border-[#1e2026] p-4 flex items-center justify-between overflow-hidden relative group-hover:bg-[#EBE9E2] dark:group-hover:bg-[#0f1218] transition-colors">
        {/* Left content */}
        <div className="flex-1 pr-3 z-10">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white dark:bg-neutral-800/80 border border-[#D8D6D0] dark:border-neutral-700/60 text-[10px] text-[#111111] dark:text-neutral-300 font-mono mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400"></span>
            ShipLoop Engine
          </div>
          <h4 className="text-sm font-semibold text-[#111111] dark:text-white leading-tight mb-2">
            Where design<br />
            <span className="text-[#5F5F5F] dark:text-neutral-400 font-normal">meets developer.</span>
          </h4>
          <div className="flex items-center gap-2 text-[10px] text-[#5F5F5F] dark:text-neutral-400 font-mono">
            <span>● 12 loops shipped</span>
            <span>· 99.9% uptime</span>
          </div>
        </div>

        {/* Right side mini-dashboard */}
        <div className="w-36 h-36 bg-white dark:bg-[#131722] rounded-lg border border-[#D8D6D0] dark:border-neutral-700/70 p-2.5 flex flex-col justify-between shadow-xs shrink-0">
          <div className="flex items-center justify-between">
            <div className="h-2 w-12 bg-[#E6E4DE] dark:bg-neutral-700 rounded"></div>
            <span className="text-[8px] font-mono text-[#16803C] dark:text-emerald-400">+28%</span>
          </div>
          {/* Mini Bar Chart */}
          <div className="flex items-end gap-1 h-12 pt-2">
            <div className="flex-1 bg-[#D8D6D0] dark:bg-neutral-700 rounded-t h-[40%]"></div>
            <div className="flex-1 bg-[#D8D6D0] dark:bg-neutral-700 rounded-t h-[65%]"></div>
            <div className="flex-1 bg-[#B5B3AC] dark:bg-neutral-600 rounded-t h-[50%]"></div>
            <div className="flex-1 bg-[#D8D6D0] dark:bg-neutral-700 rounded-t h-[80%]"></div>
            <div className="flex-1 bg-purple-600 dark:bg-purple-500 rounded-t h-[95%]"></div>
          </div>
          <div className="pt-1.5 border-t border-[#E6E4DE] dark:border-neutral-800 flex justify-between text-[8px] font-mono text-[#858585] dark:text-neutral-400">
            <span>Deploy</span>
            <span>Iterate</span>
            <span>Ship</span>
          </div>
        </div>
      </div>
    );
  }

  // CivicSense AI & fallback
  return (
    <div className="w-full h-44 bg-[#FAFAF7] dark:bg-[#0c0e12] border-b border-[#E6E4DE] dark:border-[#1e2026] p-4 flex items-center justify-between overflow-hidden relative group-hover:bg-[#F1F0EC] dark:group-hover:bg-[#11141a] transition-colors">
      <div className="flex-1 pr-3 z-10">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white dark:bg-neutral-800/90 border border-[#D8D6D0] dark:border-neutral-700/60 text-[10px] text-[#111111] dark:text-neutral-300 font-mono mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
          civicai.ai.studio
        </div>
        <h4 className="text-sm font-semibold text-[#111111] dark:text-white leading-tight mb-2">
          CivicSense AI<br />
          <span className="text-[#5F5F5F] dark:text-neutral-400 font-normal">AI + Blockchain verification.</span>
        </h4>
        <div className="flex items-center gap-1.5 text-[10px] text-[#5F5F5F] dark:text-neutral-400 font-mono">
          <span className="px-1.5 py-0.5 rounded bg-white dark:bg-neutral-800 border border-[#E6E4DE] dark:border-transparent text-[9px]">Polygon Amoy</span>
          <span className="px-1.5 py-0.5 rounded bg-white dark:bg-neutral-800 border border-[#E6E4DE] dark:border-transparent text-[9px]">OCR + SHA-256</span>
        </div>
      </div>

      <div className="w-36 h-36 bg-white dark:bg-[#13161d] rounded-lg border border-[#D8D6D0] dark:border-neutral-700/70 p-2.5 flex flex-col justify-between shadow-xs shrink-0 scale-95">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#E6E4DE] dark:border-neutral-800">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
            <span className="text-[9px] font-mono font-medium text-[#111111] dark:text-neutral-200">Verified Doc</span>
          </div>
          <span className="text-[8px] font-mono text-purple-600 dark:text-purple-400 font-semibold">Polygon</span>
        </div>

        <div className="space-y-1.5 my-auto">
          <div className="bg-[#F4F3EE] dark:bg-neutral-800/80 rounded px-2 py-1 text-[9px] text-[#111111] dark:text-neutral-300 flex items-center justify-between">
            <span className="truncate max-w-[80px]">Legal Notice.pdf</span>
            <span className="text-[7px] text-[#858585] dark:text-neutral-400 font-mono">Simplified</span>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 rounded px-1.5 py-1 text-[8px] font-mono text-emerald-900 dark:text-emerald-300 truncate">
            SHA: 0x7f4e...9b12
          </div>
        </div>

        <div className="h-4 bg-[#FAFAF7] dark:bg-neutral-900 rounded border border-[#E6E4DE] dark:border-neutral-800 flex items-center justify-between px-1.5 text-[8px] font-mono text-[#858585] dark:text-neutral-400">
          <span>Tesseract OCR</span>
          <span className="text-[#16803C] dark:text-emerald-400 font-medium">100% Match</span>
        </div>
      </div>
    </div>
  );
}
