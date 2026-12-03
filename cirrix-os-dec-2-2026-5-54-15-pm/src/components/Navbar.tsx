import { GITHUB_REPO_URL } from '../data/cirrixData';

export function Navbar() {
  return (
    <header className="w-full py-5">
      <div className="flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-[15px] font-bold tracking-[0.18em] text-[#ece9fb] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#af87ff] rounded"
        >
          CIRRIX
        </a>

        <nav aria-label="Primary" className="hidden sm:flex items-center gap-7 text-sm font-medium text-[#a9a3cc]">
          <a
            href="#features"
            className="hover:text-[#ece9fb] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#af87ff] rounded"
          >
            Features
          </a>
          <a
            href="#terminal"
            className="hover:text-[#ece9fb] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#af87ff] rounded"
          >
            Terminal
          </a>
          <a
            href="#install"
            className="hover:text-[#ece9fb] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#af87ff] rounded"
          >
            Install
          </a>
        </nav>

        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg border border-[rgba(175,135,255,0.28)] bg-white/[0.045] text-[#ece9fb] hover:bg-white/[0.09] hover:border-[rgba(175,135,255,0.45)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#af87ff]"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
