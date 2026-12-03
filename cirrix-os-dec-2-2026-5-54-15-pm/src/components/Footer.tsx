import { GITHUB_REPO_URL } from '../data/cirrixData';

export function Footer() {
  return (
    <footer className="mt-16 pt-7 pb-10 border-t border-[rgba(175,135,255,0.22)] text-[#a9a3cc] text-[13.5px] flex flex-wrap items-center justify-between gap-3">
      <div>Cirrix OS, an Arch Linux based system.</div>
      <div>
        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#ece9fb] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#af87ff] rounded"
        >
          github.com/FoFo975/CirrxOS
        </a>
      </div>
    </footer>
  );
}
