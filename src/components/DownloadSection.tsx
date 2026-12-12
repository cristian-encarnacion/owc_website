import { useState, PointerEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitBranch,
  Terminal,
} from 'lucide-react';
import {
  ALL_RELEASES_URL,
  APP_VERSION,
  Locale,
  PACKAGES,
  PackageOption,
  RELEASE_URL,
  REPO_URL,
  UI_COPY,
} from '../data/content';

interface DownloadSectionProps {
  locale: Locale;
}

function handleSpotlightMove(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function DownloadSection({ locale }: DownloadSectionProps) {
  const [selectedId, setSelectedId] = useState<PackageOption['id']>('deb');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePkg = PACKAGES.find((p) => p.id === selectedId) ?? PACKAGES[0];
  const cloneCmd = `git clone ${REPO_URL}.git`;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="descargas" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <a
              href={RELEASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                locale === 'es'
                  ? `Ver las notas de la versión v${APP_VERSION}`
                  : `View v${APP_VERSION} release notes`
              }
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#3574f0]/25 bg-[#3574f0]/10 px-3 py-1 transition-colors hover:border-[#3574f0]/60 hover:bg-[#3574f0]/15"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#6ca4ff]" />
              <span className="font-mono text-xs font-semibold text-[#6ca4ff]">
                v{APP_VERSION}
              </span>
            </a>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              {UI_COPY.downloads.heading[locale]}
            </h2>
            <p className="mt-4 text-base text-[#9da3ae] leading-relaxed">
              {UI_COPY.downloads.subheading[locale]}
            </p>
          </div>

          <a
            href={ALL_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5b96ff] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{UI_COPY.downloads.allReleases[locale]}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 3 Linux Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {PACKAGES.map((pkg) => {
            const isSelected = pkg.id === selectedId;
            const downloadUrl = `${REPO_URL}/releases/download/v${APP_VERSION}/${pkg.fileName}`;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedId(pkg.id)}
                onPointerMove={handleSpotlightMove}
                className={`spotlight-card rounded-2xl border p-6 flex flex-col justify-between cursor-pointer backdrop-blur-md transition-all duration-150 ${
                  isSelected
                    ? 'border-[#3574f0] bg-[#16181f]/95 shadow-[0_0_38px_-14px_rgba(53,116,240,0.6)]'
                    : 'border-white/[0.09] bg-[#16181f]/80 hover:border-white/25'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-2xl font-semibold text-white">
                      {pkg.ext}
                    </span>
                    <span className="text-xs font-medium text-[#9da3ae]">
                      x86_64 · Linux
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#5b96ff]">
                    {pkg.distros[locale]}
                  </p>
                  <p className="mt-3 text-sm text-[#9da3ae] leading-relaxed">
                    {pkg.summary[locale]}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.08]">
                  <a
                    href={downloadUrl}
                    download={pkg.fileName}
                    onClick={(e) => e.stopPropagation()}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] ${
                      isSelected
                        ? 'bg-[#3574f0] text-white hover:bg-[#4b85f5]'
                        : 'bg-[#1e212b] text-[#dfe1e5] hover:bg-[#262a36] hover:text-white border border-white/10'
                    }`}
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>{pkg.ctaLabel[locale]}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Package Terminal Install Guide */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-[#5b96ff] shrink-0" />
              <h3 className="font-display text-lg font-semibold text-white">
                {locale === 'es'
                  ? `Instalación en terminal (${activePkg.ext})`
                  : `Terminal installation (${activePkg.ext})`}
              </h3>
            </div>
            <div className="flex items-center gap-1 rounded-lg bg-[#0d0f14] p-1 border border-white/[0.07] self-start">
              {PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedId(pkg.id)}
                  className={`px-3 py-1 rounded-md font-mono text-xs whitespace-nowrap shrink-0 transition-colors ${
                    selectedId === pkg.id
                      ? 'bg-[#3574f0] text-white'
                      : 'text-[#9da3ae] hover:text-white'
                  }`}
                >
                  {pkg.ext}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0d0f14] px-4 py-3">
            <code className="font-mono text-xs sm:text-sm text-[#dfe1e5] overflow-x-auto">
              {activePkg.installCommand}
            </code>
            <button
              type="button"
              onClick={() => copyText(activePkg.installCommand, `pkg-${activePkg.id}`)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#1e212b] px-3 py-1.5 text-xs font-medium text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {copiedId === `pkg-${activePkg.id}` ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#5b96ff]" />
                  <span>{locale === 'es' ? 'Copiado' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{locale === 'es' ? 'Copiar comando' : 'Copy command'}</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-3 text-xs text-[#9da3ae]">
            {activePkg.verifyHint[locale]}
          </p>

          {/* Clone from GitHub */}
          <div className="mt-6 pt-6 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm text-[#dfe1e5]">
              <GitBranch className="h-4 w-4 text-[#9da3ae] shrink-0" />
              <span>{UI_COPY.downloads.sourceTitle[locale]}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <code className="rounded-lg border border-white/[0.08] bg-[#0d0f14] px-3 py-2 font-mono text-xs text-[#9da3ae] overflow-x-auto">
                {cloneCmd}
              </code>
              <button
                type="button"
                onClick={() => copyText(cloneCmd, 'clone-cmd')}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#1e212b] px-3 py-2 text-xs font-medium text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === 'clone-cmd' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5b96ff]" />
                    <span>{locale === 'es' ? 'Copiado' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{locale === 'es' ? 'Copiar git clone' : 'Copy git clone'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
