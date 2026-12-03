import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTerminalPlainText, getTerminalTab } from './terminal';
import { CIRRIX_FEATURES, INSTALL_STEPS, ISO_DOWNLOAD_URL, TERMINAL_TABS } from '../data/cirrixData';

test('getTerminalTab returns requested tab and falls back to fastfetch', () => {
  const installer = getTerminalTab('installer');
  assert.equal(installer.id, 'installer');
  assert.equal(installer.copyText, 'cirrix-install');

  const fallback = getTerminalTab('unknown' as 'fastfetch');
  assert.equal(fallback.id, 'fastfetch');
});

test('formatTerminalPlainText formats fastfetch lines accurately', () => {
  const tab = getTerminalTab('fastfetch');
  const output = formatTerminalPlainText(tab);
  assert.match(output, /^\$ fastfetch/);
  assert.match(output, /OS: Cirrix x86_64/);
  assert.match(output, /Theme: Cirrix Purple/);
  assert.match(output, /Base: Arch Linux/);
  assert.match(output, /Installer: cirrix-install/);
});

test('Cirrix dataset contains expected data, MediaFire ISO link, and no i3 mentions', () => {
  assert.equal(CIRRIX_FEATURES.length, 4);
  assert.equal(INSTALL_STEPS.length, 3);
  assert.equal(TERMINAL_TABS.length, 3);
  assert.equal(INSTALL_STEPS[1].command, 'cirrix-install');
  assert.equal(
    ISO_DOWNLOAD_URL,
    'https://www.mediafire.com/file/6zsd5oreah96m9r/cirrix-2026.12.02-x86_64.iso/file',
  );
  assert.doesNotMatch(JSON.stringify({ CIRRIX_FEATURES, INSTALL_STEPS, TERMINAL_TABS }), /\bi3\b/i);
});
