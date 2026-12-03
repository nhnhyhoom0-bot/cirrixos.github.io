import { Check, Copy } from 'lucide-react';
import { INSTALL_STEPS } from '../data/cirrixData';

interface InstallSectionProps {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function InstallSection({ copiedKey, onCopy }: InstallSectionProps) {
  return (
    <section id="install" className="pt-14 pb-2">
      <h2 className="text-[26px] font-bold tracking-tight text-[#ece9fb]">Install</h2>
      <p className="mt-2 mb-6 max-w-[620px] text-[#a9a3cc]">
        Boot the ISO, then run one command.
      </p>

      <ol className="grid gap-3.5 list-none">
        {INSTALL_STEPS.map((step) => {
          const isCopied = copiedKey === `step-${step.number}`;
          return (
            <li
              key={step.number}
              className="flex items-start gap-4 px-5 py-4.5 rounded-[14px] bg-white/[0.045] border border-[rgba(175,135,255,0.22)]"
            >
              <span
                aria-hidden="true"
                className="flex-none w-8 h-8 rounded-full grid place-items-center font-bold text-sm text-[#14092e] tabular-nums"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #8b5cf6, #af87ff)',
                }}
              >
                {step.number}
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block font-semibold text-[#ece9fb]">{step.title}</strong>
                {step.command ? (
                  <p className="text-[14.5px] text-[#a9a3cc] mt-0.5">
                    Open a terminal and type{' '}
                    <button
                      type="button"
                      onClick={() => onCopy(step.command!, `step-${step.number}`)}
                      aria-label={isCopied ? 'Copied cirrix-install' : 'Copy cirrix-install command'}
                      className="inline-flex items-center gap-1.5 font-mono text-[13px] bg-[rgba(175,135,255,0.14)] hover:bg-[rgba(175,135,255,0.24)] px-2 py-0.5 rounded-md text-[#d9ccff] transition-colors align-baseline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#af87ff]"
                    >
                      <span>{step.command}</span>
                      {isCopied ? (
                        <Check className="w-3 h-3 text-[#af87ff]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-80" aria-hidden="true" />
                      )}
                    </button>
                    . It guides you through disk, user and network.
                  </p>
                ) : (
                  <p className="text-[14.5px] text-[#a9a3cc] mt-0.5">{step.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-5 px-4.5 py-3.5 rounded-xl border border-dashed border-[rgba(175,135,255,0.22)] text-[#a9a3cc] text-sm">
        Always verify your target drive and back up your data before installing on a real disk.
      </p>
    </section>
  );
}
