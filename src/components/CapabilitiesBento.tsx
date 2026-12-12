import { useState, PointerEvent } from 'react';
import { Keyboard, TerminalSquare, Palette, FileJson2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Locale, THEME_PRESETS, UI_COPY } from '../data/content';

interface CapabilitiesBentoProps {
  locale: Locale;
}

function handleSpotlightMove(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function CapabilitiesBento({ locale }: CapabilitiesBentoProps) {
  const [activeThemeId, setActiveThemeId] = useState<string>(THEME_PRESETS[0].id);
  const currentTheme =
    THEME_PRESETS.find((t) => t.id === activeThemeId) ?? THEME_PRESETS[0];

  const shortcuts = [
    {
      keys: '↑ / ↓',
      action:
        locale === 'es'
          ? 'Navegar por los proyectos filtrados'
          : 'Move across filtered projects',
    },
    {
      keys: 'Enter',
      action:
        locale === 'es'
          ? 'Abrir en Editor, Terminal o Explorador según Ajustes'
          : 'Open Editor, Terminal, or File Explorer per Settings',
    },
    {
      keys: 'Ctrl + Enter',
      action:
        locale === 'es'
          ? 'Abrir directamente en tu terminal configurada'
          : 'Open directly in your configured terminal',
    },
    {
      keys: 'Doble clic',
      action:
        locale === 'es'
          ? 'Lanzar el editor preferido al instante'
          : 'Launch preferred editor immediately',
    },
    {
      keys: 'Esc',
      action:
        locale === 'es'
          ? 'Ocultar el lanzador o al perder el foco'
          : 'Hide launcher window or auto-hide on blur',
    },
  ];

  return (
    <section id="flujo" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            {UI_COPY.bento.heading[locale]}
          </h2>
          <p className="mt-4 text-base text-[#9da3ae] leading-relaxed">
            {UI_COPY.bento.subheading[locale]}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01. Keyboard Navigation (col-span-2) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-2 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {locale === 'es'
                    ? '01. Control absoluto desde el teclado'
                    : '01. Complete keyboard control'}
                </h3>
                <Keyboard className="h-5 w-5 text-[#5b96ff] shrink-0" />
              </div>
              <p className="text-sm sm:text-base text-[#9da3ae] leading-relaxed max-w-2xl">
                {locale === 'es'
                  ? 'Escribe el nombre de cualquier repositorio y decide si Enter abre tu editor, terminal o explorador de archivos. Activa el ocultamiento automático al perder el foco para trabajar sin fricción.'
                  : 'Type any repository name and choose whether Enter opens your editor, terminal, or file explorer. Enable hide-on-blur for a distraction-free workflow.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#0d0f14]/90">
              {shortcuts.map((item) => (
                <div
                  key={item.keys}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 text-sm"
                >
                  <kbd className="font-mono text-xs font-medium text-white whitespace-nowrap shrink-0">
                    {item.keys}
                  </kbd>
                  <span className="text-[#9da3ae] text-xs sm:text-sm">
                    {item.action}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>

          {/* 02. Editors & Terminals (col-span-1) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-1 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {locale === 'es'
                    ? '02. Editores y terminales'
                    : '02. Editors & terminals'}
                </h3>
                <TerminalSquare className="h-5 w-5 text-[#5b96ff] shrink-0" />
              </div>
              <p className="text-sm text-[#9da3ae] leading-relaxed">
                {locale === 'es'
                  ? 'Incluye soporte inmediato para VS Code y Ptyxis, y te permite registrar cualquier binario CLI como Zed, Neovim, Cursor, Alacritty o Kitty usando {path}.'
                  : 'Ships ready for VS Code and Ptyxis, and lets you register any CLI binary such as Zed, Neovim, Cursor, Alacritty, or Kitty using {path}.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-3.5">
                <div className="text-[#9da3ae] mb-1">vscode · Preferido</div>
                <div className="text-white break-all">
                  code --new-window {'{path}'}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-3.5">
                <div className="text-[#9da3ae] mb-1">ptyxis · Preferido</div>
                <div className="text-white break-all">
                  ptyxis -d {'{path}'} --new-window
                </div>
              </div>
            </div>
          </motion.article>

          {/* 03. Themes & JSON Tokens (col-span-1) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-1 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {locale === 'es'
                    ? '03. Temas Islands y JSON'
                    : '03. Islands & JSON themes'}
                </h3>
                <Palette className="h-5 w-5 text-[#5b96ff] shrink-0" />
              </div>
              <p className="text-sm text-[#9da3ae] leading-relaxed">
                {locale === 'es'
                  ? 'Alterna entre Sistema, Islands Light o Islands Dark, o importa archivos JSON propios con hasta 24 tokens CSS.'
                  : 'Switch between System, Islands Light, or Islands Dark, or import custom JSON themes with up to 24 CSS tokens.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActiveThemeId(preset.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      activeThemeId === preset.id
                        ? 'bg-[#3574f0] text-white'
                        : 'bg-[#0d0f14] text-[#9da3ae] border border-white/[0.08] hover:text-white'
                    }`}
                  >
                    {preset.name[locale]}
                  </button>
                ))}
              </div>

              <div
                className="rounded-xl p-3.5 border border-white/10 transition-colors duration-200"
                style={{
                  backgroundColor: currentTheme.tokens.bg,
                  color: currentTheme.tokens.fg,
                }}
              >
                <div
                  className="rounded-lg p-2.5 border border-black/10"
                  style={{ backgroundColor: currentTheme.tokens.surfaceIsland }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span>{currentTheme.name[locale]}</span>
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-semibold text-white"
                      style={{ backgroundColor: currentTheme.tokens.accentStrong }}
                    >
                      {currentTheme.tokens.accentStrong}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 font-mono text-[11px] opacity-80">
                    <span>--bg {currentTheme.tokens.bg}</span>
                    <span aria-hidden="true">·</span>
                    <span>--fg {currentTheme.tokens.fg}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 04. JSON v1 Portable Backup (col-span-2) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onPointerMove={handleSpotlightMove}
            className="spotlight-card lg:col-span-2 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  {locale === 'es'
                    ? '04. Toda tu biblioteca en un único JSON v1'
                    : '04. Your entire library in one JSON v1 file'}
                </h3>
                <FileJson2 className="h-5 w-5 text-[#5b96ff] shrink-0" />
              </div>
              <p className="text-sm sm:text-base text-[#9da3ae] leading-relaxed max-w-2xl">
                {locale === 'es'
                  ? 'Exporta carpetas raíz, proyectos registrados, editores, terminales, ajustes y temas en un archivo JSON v1 validado. Llévalo a otro equipo o reinstala tu distro sin perder tu flujo de trabajo.'
                  : 'Export root folders, registered projects, editors, terminals, settings, and themes in one validated JSON v1 backup. Move between workstations or Linux distros without losing your workflow.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-4">
                <div className="font-mono text-sm font-semibold text-white tabular-nums">
                  JSON v1
                </div>
                <div className="mt-1 text-xs text-[#9da3ae]">
                  {locale === 'es'
                    ? 'Esquema validado antes de importar'
                    : 'Schema validated prior to import'}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-4">
                <div className="font-mono text-sm font-semibold text-white">
                  ES / EN
                </div>
                <div className="mt-1 text-xs text-[#9da3ae]">
                  {locale === 'es'
                    ? 'Interfaz nativa bilingüe integrada'
                    : 'Built-in bilingual interface'}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-4">
                <div className="font-mono text-sm font-semibold text-white">
                  0 cambios
                </div>
                <div className="mt-1 text-xs text-[#9da3ae]">
                  {locale === 'es'
                    ? 'Nunca modifica los archivos de tus repos'
                    : 'Never touches your repository files'}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
