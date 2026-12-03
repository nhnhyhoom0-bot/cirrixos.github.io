export interface CirrixFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'palette' | 'layers' | 'package';
}

export interface InstallStep {
  number: number;
  title: string;
  description: string;
  command?: string;
}

export type TerminalTabId = 'fastfetch' | 'installer' | 'picom';

export interface TerminalLine {
  kind: 'prompt' | 'kv' | 'comment' | 'code';
  key?: string;
  value?: string;
  text?: string;
}

export interface TerminalTab {
  id: TerminalTabId;
  label: string;
  copyText: string;
  copyLabel: string;
  lines: TerminalLine[];
}

export const GITHUB_REPO_URL = 'https://github.com/FoFo975/CirrxOS';
export const ISO_DOWNLOAD_URL =
  'https://www.mediafire.com/file/6zsd5oreah96m9r/cirrix-2026.12.02-x86_64.iso/file';

export const CIRRIX_FEATURES: CirrixFeature[] = [
  {
    id: 'light-and-fast',
    title: 'Light and fast',
    description: 'Lightweight tiling desktop with a minimal bar. Runs well on modest hardware.',
    iconName: 'zap',
  },
  {
    id: 'purple-by-design',
    title: 'Purple by design',
    description: 'A consistent neon-purple look across the terminal, the bar and the installer.',
    iconName: 'palette',
  },
  {
    id: 'soft-transparency',
    title: 'Soft transparency',
    description: 'A subtle picom setup that adds depth without hurting frame rate.',
    iconName: 'layers',
  },
  {
    id: 'arch-underneath',
    title: 'Arch underneath',
    description: 'Rolling releases, pacman and the Arch repositories and wiki.',
    iconName: 'package',
  },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    number: 1,
    title: 'Boot the live ISO',
    description: 'Write it to a USB drive, or try it first in a virtual machine.',
  },
  {
    number: 2,
    title: 'Run the installer',
    description: 'Open a terminal and type cirrix-install. It guides you through disk, user and network.',
    command: 'cirrix-install',
  },
  {
    number: 3,
    title: 'Reboot into Cirrix',
    description: 'Log in and the desktop starts with the purple theme ready.',
  },
];

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: 'fastfetch',
    label: 'fastfetch',
    copyText: 'fastfetch',
    copyLabel: 'Copy fastfetch snippet',
    lines: [
      { kind: 'prompt', text: 'fastfetch' },
      { kind: 'kv', key: 'OS', value: 'Cirrix x86_64' },
      { kind: 'kv', key: 'Theme', value: 'Cirrix Purple' },
      { kind: 'kv', key: 'Base', value: 'Arch Linux' },
      { kind: 'kv', key: 'Installer', value: 'cirrix-install' },
    ],
  },
  {
    id: 'installer',
    label: 'cirrix-install',
    copyText: 'cirrix-install',
    copyLabel: 'Copy cirrix-install snippet',
    lines: [
      { kind: 'prompt', text: 'cirrix-install' },
      { kind: 'comment', text: '# Guided Arch-based setup for Cirrix OS' },
      { kind: 'kv', key: '1. Disk', value: '/dev/nvme0n1 (ext4 / btrfs)' },
      { kind: 'kv', key: '2. Account', value: 'Create user & sudo wheel group' },
      { kind: 'kv', key: '3. Desktop', value: 'picom + purple theme ready' },
    ],
  },
  {
    id: 'picom',
    label: 'picom.conf',
    copyText: 'picom --config ~/.config/picom/picom.conf',
    copyLabel: 'Copy picom command',
    lines: [
      { kind: 'prompt', text: 'cat ~/.config/picom/picom.conf' },
      { kind: 'kv', key: 'backend', value: '"glx"' },
      { kind: 'kv', key: 'vsync', value: 'true' },
      { kind: 'kv', key: 'active-opacity', value: '0.96' },
      { kind: 'kv', key: 'inactive-opacity', value: '0.88' },
    ],
  },
];
