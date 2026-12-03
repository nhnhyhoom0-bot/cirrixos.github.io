import { ArrowUpRight, Download } from 'lucide-react';
import { GITHUB_REPO_URL, ISO_DOWNLOAD_URL, type TerminalTabId } from '../data/cirrixData';
import { CirrixLogo } from './CirrixLogo';
import { TerminalPreview } from './TerminalPreview';

interface HeroSectionProps {
  activeTab: TerminalTabId;
  onSelectTab: (tabId: TerminalTabId) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function HeroSection({
  activeTab,
  onSelectTab,
  copiedKey,
  onCopy,
}: HeroSectionProps) {
  return (
    <section className="text-center pt-7 pb-10 sm:pt-14 sm:pb-10">
      <div className="flex justify-center">
        <CirrixLogo className="w-40 h-40 sm:w-48 sm:h-48" />
      </div>

      <h1 className="mt-4 text-[clamp(2.125rem,5.5vw,3.625rem)] font-bold leading-[1.1] tracking-[-0.015em] text-balance">
        A calm,{' '}
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage: 'linear-gradient(90deg, #8ecbff, #af87ff 60%, #c9b6ff)',
          }}
        >
          purple
        </span>{' '}
        Arch&nbsp;system.
      </h1>

      <p className="max-w-[560px] mx-auto mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#a9a3cc]">
        Cirrix is built on Arch Linux with a fast, polished desktop, soft transparency and a simple
        installer. Light enough for old laptops.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
        <a
          href={ISO_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-[15px] text-[#14092e] shadow-[0_8px_30px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ece9fb]"
          style={{
            backgroundImage: 'linear-gradient(135deg, #8b5cf6, #af87ff)',
          }}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download ISO</span>
        </a>

        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-[15px] border border-[rgba(175,135,255,0.22)] bg-white/[0.045] text-[#ece9fb] hover:bg-white/[0.08] hover:border-[rgba(175,135,255,0.4)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#af87ff]"
        >
          <span>View on GitHub</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <TerminalPreview
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        copiedKey={copiedKey}
        onCopy={onCopy}
      />
    </section>
  );
}
