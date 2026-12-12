export type Locale = 'es' | 'en';

export interface ScreenshotItem {
  id: string;
  src: string;
  label: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface DemoProject {
  id: string;
  name: string;
  rootFolder: string;
  path: string;
  stack: string;
  branch: string;
}

export interface PackageOption {
  id: 'deb' | 'rpm' | 'appimage';
  ext: string;
  fileName: string;
  distros: Record<Locale, string>;
  summary: Record<Locale, string>;
  installCommand: string;
  verifyHint: Record<Locale, string>;
  ctaLabel: Record<Locale, string>;
}

export interface ThemePreset {
  id: string;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  tokens: {
    bg: string;
    surfaceIsland: string;
    fg: string;
    accentStrong: string;
  };
}

export interface DocChapter {
  id: string;
  index: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  steps?: Record<Locale, { heading: string; body: string; code?: string }[]>;
  table?: {
    headers: Record<Locale, [string, string, string]>;
    rows: Record<Locale, [string, string, string][]>;
  };
  codeBlock?: {
    label: Record<Locale, string>;
    code: string;
  };
  notes?: Record<Locale, string[]>;
}
