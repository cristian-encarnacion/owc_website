import type { DemoProject, ThemePreset } from './types';

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'open-with-code',
    name: 'open_with_code',
    rootFolder: '~/Projects',
    path: '~/Projects/open_with_code',
    stack: 'Desktop · Linux',
    branch: 'main',
  },
  {
    id: 'dotfiles-wayland',
    name: 'dotfiles-wayland',
    rootFolder: '~/Config',
    path: '~/Config/dotfiles-wayland',
    stack: 'Shell · Hyprland',
    branch: 'master',
  },
  {
    id: 'api-payments-rs',
    name: 'api-payments-rs',
    rootFolder: '~/Work',
    path: '~/Work/api-payments-rs',
    stack: 'Rust · Axum',
    branch: 'feat/webhooks',
  },
  {
    id: 'nvim-islands-lua',
    name: 'nvim-islands-lua',
    rootFolder: '~/Config',
    path: '~/Config/nvim-islands-lua',
    stack: 'Lua · Neovim',
    branch: 'main',
  },
  {
    id: 'astro-docs-site',
    name: 'astro-docs-site',
    rootFolder: '~/Projects',
    path: '~/Projects/astro-docs-site',
    stack: 'TypeScript · Vite',
    branch: 'docs/v2',
  },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'oscuro',
    name: { es: 'Islands Dark', en: 'Islands Dark' },
    subtitle: { es: 'Grafito y cobalto', en: 'Graphite & cobalt' },
    tokens: {
      bg: '#2b2d30',
      surfaceIsland: '#1e1f22',
      fg: '#dfe1e5',
      accentStrong: '#3574f0',
    },
  },
  {
    id: 'claro',
    name: { es: 'Islands Light', en: 'Islands Light' },
    subtitle: { es: 'Contraste limpio', en: 'Clean contrast' },
    tokens: {
      bg: '#f2f4f7',
      surfaceIsland: '#ffffff',
      fg: '#1e1f22',
      accentStrong: '#3574f0',
    },
  },
  {
    id: 'cobalto-noche',
    name: { es: 'Cobalto Noche', en: 'Cobalt Night' },
    subtitle: { es: 'Tema JSON importado', en: 'Imported JSON theme' },
    tokens: {
      bg: '#1b202b',
      surfaceIsland: '#131720',
      fg: '#e4eaf5',
      accentStrong: '#4f8bff',
    },
  },
];
