import { TERMINAL_TABS, type TerminalTab, type TerminalTabId } from '../data/cirrixData';

export function getTerminalTab(id: TerminalTabId): TerminalTab {
  const found = TERMINAL_TABS.find((tab) => tab.id === id);
  return found ?? TERMINAL_TABS[0];
}

export function formatTerminalPlainText(tab: TerminalTab): string {
  return tab.lines
    .map((line) => {
      if (line.kind === 'prompt') {
        return `$ ${line.text ?? ''}`;
      }
      if (line.kind === 'kv') {
        return `${line.key ?? ''}: ${line.value ?? ''}`;
      }
      return line.text ?? '';
    })
    .join('\n');
}
