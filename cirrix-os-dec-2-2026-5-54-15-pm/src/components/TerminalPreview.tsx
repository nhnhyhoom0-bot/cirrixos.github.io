import { Check, Copy } from 'lucide-react';
import { TERMINAL_TABS, type TerminalTabId } from '../data/cirrixData';
import { getTerminalTab } from '../utils/terminal';

interface TerminalPreviewProps {
  activeTab: TerminalTabId;
  onSelectTab: (tabId: TerminalTabId) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
}

export function TerminalPreview({
  activeTab,
  onSelectTab,
  copiedKey,
  onCopy,
}: TerminalPreviewProps) {
  const currentTab = getTerminalTab(activeTab);
  const isCopied = copiedKey === `term-${currentTab.id}`;

  return (
    <div
      id="terminal"
      className="mx-auto mt-11 max-w-[700px] rounded-[14px] border border-[rgba(175,135,255,0.22)] bg-[rgba(10,7,28,0.88)] text-left overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
      aria-label="Terminal preview"
    >
      <div className="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2.5 border-b border-[rgba(175,135,255,0.22)]">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b3366]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b3366]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b3366]" />
          </div>

          <div
            role="tablist"
            aria-label="Terminal output views"
            className="flex items-center gap-1 min-w-0 overflow-x-auto"
          >
            {TERMINAL_TABS.map((tab) => {
              const selected = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-2 sm:px-2.5 py-1 rounded-md font-mono text-[11px] sm:text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#af87ff] ${
                    selected
                      ? 'bg-[rgba(175,135,255,0.18)] text-[#ece9fb] font-medium'
                      : 'text-[#a9a3cc] hover:text-[#ece9fb] hover:bg-white/[0.04]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onCopy(currentTab.copyText, `term-${currentTab.id}`)}
          aria-label={isCopied ? 'Copied terminal snippet' : currentTab.copyLabel}
          className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium text-[#a9a3cc] hover:text-[#ece9fb] hover:bg-white/[0.05] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#af87ff]"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#af87ff]" aria-hidden="true" />
              <span className="text-[#ece9fb]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre
        data-testid="terminal-output"
        className="px-5 py-4.5 font-mono text-[13.5px] sm:text-sm leading-[1.75] overflow-x-auto text-[#d9d2ff]"
      >
        {currentTab.lines.map((line, index) => {
          if (line.kind === 'prompt') {
            return (
              <div key={index}>
                <span className="text-[#7c6fb8] select-none">$ </span>
                <span>{line.text}</span>
              </div>
            );
          }
          if (line.kind === 'kv') {
            return (
              <div key={index}>
                <span className="text-[#af87ff]">{line.key}</span>
                <span>: {line.value}</span>
              </div>
            );
          }
          if (line.kind === 'comment') {
            return (
              <div key={index} className="text-[#8b83b8]">
                {line.text}
              </div>
            );
          }
          return <div key={index}>{line.text}</div>;
        })}
      </pre>
    </div>
  );
}
