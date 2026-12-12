import { useMemo, useState, KeyboardEvent } from 'react';
import {
  Code2,
  FolderGit2,
  FolderOpen,
  Search,
  Terminal,
  ChevronDown,
  CornerDownLeft,
} from 'lucide-react';
import { DEMO_PROJECTS, DemoProject, Locale } from '../data/content';
import { AppIcon } from './AppIcon';

interface LauncherSimulatorProps {
  locale: Locale;
}

type EnterAction = 'editor' | 'terminal' | 'explorer';

export function LauncherSimulator({ locale }: LauncherSimulatorProps) {
  const [viewMode, setViewMode] = useState<'interactive' | 'screenshot'>('interactive');
  const [query, setQuery] = useState('');
  const [rootFilter, setRootFilter] = useState<string>('all');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [enterAction, setEnterAction] = useState<EnterAction>('editor');
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const rootFolders = useMemo(
    () => Array.from(new Set(DEMO_PROJECTS.map((p) => p.rootFolder))),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_PROJECTS.filter((project) => {
      const matchesRoot = rootFilter === 'all' || project.rootFolder === rootFilter;
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.stack.toLowerCase().includes(q);
      return matchesRoot && matchesQuery;
    });
  }, [query, rootFilter]);

  const activeIndex =
    filteredProjects.length === 0
      ? -1
      : Math.min(selectedIndex, filteredProjects.length - 1);

  const executeProject = (project: DemoProject, mode: EnterAction) => {
    if (mode === 'editor') {
      setLastCommand(`code --new-window ${project.path}`);
    } else if (mode === 'terminal') {
      setLastCommand(`ptyxis -d ${project.path} --new-window`);
    } else {
      setLastCommand(`xdg-open ${project.path}`);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'interactive' || filteredProjects.length === 0) {
      if (e.key === 'Escape') {
        setQuery('');
        setLastCommand(null);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredProjects.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev - 1 < 0 ? filteredProjects.length - 1 : prev - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredProjects[Math.max(0, activeIndex)];
      if (target) {
        executeProject(target, e.ctrlKey || e.metaKey ? 'terminal' : enterAction);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setQuery('');
      setLastCommand(null);
    }
  };

  const labels = {
    interactiveTab: locale === 'es' ? 'Simulador interactivo' : 'Interactive demo',
    screenshotTab: locale === 'es' ? 'Captura original' : 'Original screenshot',
    searchLabel: locale === 'es' ? 'Buscar proyecto' : 'Search project',
    searchPlaceholder:
      locale === 'es' ? 'Escribe un nombre de proyecto...' : 'Type a project name...',
    rootLabel: locale === 'es' ? 'Carpeta raíz' : 'Root folder',
    allRoots: locale === 'es' ? 'Todas las carpetas' : 'All folders',
    enterModeLabel: locale === 'es' ? 'Enter:' : 'Enter:',
    editorMode: locale === 'es' ? 'Editor' : 'Editor',
    terminalMode: locale === 'es' ? 'Terminal' : 'Terminal',
    explorerMode: locale === 'es' ? 'Explorador' : 'Explorer',
    available: locale === 'es' ? 'Proyectos disponibles' : 'Available projects',
    empty:
      locale === 'es'
        ? 'Ningún proyecto coincide con tu filtro actual.'
        : 'No projects match your current filter.',
    executed: locale === 'es' ? 'Comando lanzado:' : 'Launched command:',
    footerHint:
      locale === 'es'
        ? 'Doble clic abre el editor · Enter según Ajustes · ↑↓ navegar · Ctrl+Enter terminal · Esc limpiar'
        : 'Double click opens editor · Enter per Settings · ↑↓ navigate · Ctrl+Enter terminal · Esc clear',
  };

  return (
    <div className="hero-frame-glow rounded-2xl p-[1px] shadow-[0_32px_90px_-24px_rgba(53,116,240,0.4)]">
      <div
        onKeyDown={handleKeyDown}
        className="rounded-[15px] bg-[#16181f]/95 backdrop-blur-xl overflow-hidden"
      >
        {/* Window Titlebar matching Open With Code */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#12141a] px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <AppIcon className="h-6 w-6 shrink-0" />
            <span className="text-sm font-semibold text-white truncate">
              Open With Code
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#0d0f14] p-1 border border-white/[0.07]">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
                viewMode === 'interactive'
                  ? 'bg-[#3574f0] text-white'
                  : 'text-[#9da3ae] hover:text-white'
              }`}
            >
              {labels.interactiveTab}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('screenshot')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
                viewMode === 'screenshot'
                  ? 'bg-[#3574f0] text-white'
                  : 'text-[#9da3ae] hover:text-white'
              }`}
            >
              {labels.screenshotTab}
            </button>
          </div>
        </div>

        {viewMode === 'screenshot' ? (
          <div className="bg-[#0d0f14] p-3">
            {!imgError ? (
              <img
                src="./assets/aistudio/image_0c48f5ff.png"
                alt={
                  locale === 'es'
                    ? 'Ventana principal del lanzador Open With Code en Linux'
                    : 'Open With Code main launcher window on Linux'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full rounded-lg border border-white/[0.07] object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg border border-white/10 bg-[#16181f] p-6 text-center">
                <AppIcon className="h-10 w-10 mb-2" />
                <p className="text-sm font-medium text-[#dfe1e5]">Open With Code</p>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 sm:p-5 space-y-3.5 bg-[#16181f]/90">
            {/* Search and Root Filter Row */}
            <div className="rounded-xl border border-white/[0.08] bg-[#1e212b]/80 p-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="demo-project-search"
                    className="block text-[11px] font-medium tracking-wide text-[#9da3ae] mb-1.5"
                  >
                    {labels.searchLabel}
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9da3ae]" />
                    <input
                      id="demo-project-search"
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setSelectedIndex(0);
                      }}
                      placeholder={labels.searchPlaceholder}
                      className="w-full rounded-lg border border-white/10 bg-[#12141a] py-2 pl-9 pr-3 text-sm text-white placeholder:text-[#6e7582] focus:border-[#3574f0] focus:outline-none focus:ring-1 focus:ring-[#3574f0]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="demo-root-filter"
                    className="block text-[11px] font-medium tracking-wide text-[#9da3ae] mb-1.5"
                  >
                    {labels.rootLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="demo-root-filter"
                      value={rootFilter}
                      onChange={(e) => {
                        setRootFilter(e.target.value);
                        setSelectedIndex(0);
                      }}
                      className="w-full appearance-none rounded-lg border border-white/10 bg-[#12141a] py-2 pl-3 pr-8 text-sm text-white focus:border-[#3574f0] focus:outline-none focus:ring-1 focus:ring-[#3574f0]"
                    >
                      <option value="all">{labels.allRoots}</option>
                      {rootFolders.map((folder) => (
                        <option key={folder} value={folder}>
                          {folder}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9da3ae]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Available Projects Island */}
            <div className="rounded-xl border border-white/[0.08] bg-[#1e212b]/80 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#dfe1e5]">
                  <FolderGit2 className="h-4 w-4 text-[#5b96ff]" />
                  <span>{labels.available}</span>
                  <span aria-hidden="true" className="text-[#6e7582]">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-[#9da3ae]">
                    {filteredProjects.length}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs">
                  <span className="text-[#9da3ae] mr-1 hidden sm:inline">
                    {labels.enterModeLabel}
                  </span>
                  {(['editor', 'terminal', 'explorer'] as EnterAction[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setEnterAction(mode)}
                      className={`px-2 py-1 rounded text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        enterAction === mode
                          ? 'bg-[#3574f0] text-white'
                          : 'text-[#9da3ae] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {mode === 'editor'
                        ? labels.editorMode
                        : mode === 'terminal'
                        ? labels.terminalMode
                        : labels.explorerMode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-white/[0.05] max-h-[265px] overflow-y-auto">
                {filteredProjects.length === 0 ? (
                  <div className="px-4 py-10 text-center text-sm text-[#9da3ae]">
                    {labels.empty}
                  </div>
                ) : (
                  filteredProjects.map((project, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={project.id}
                        onClick={() => setSelectedIndex(index)}
                        onDoubleClick={() => executeProject(project, 'editor')}
                        className={`group flex items-center justify-between gap-3 px-4 py-2.5 cursor-pointer transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#3574f0]/18'
                            : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="min-w-0 text-left">
                          <div className="flex items-center gap-2 text-sm font-medium text-white truncate">
                            <span className="truncate">{project.name}</span>
                            <span aria-hidden="true" className="text-[#6e7582]">
                              ·
                            </span>
                            <span className="text-xs font-normal text-[#9da3ae] truncate">
                              {project.stack}
                            </span>
                          </div>
                          <div className="font-mono text-xs text-[#808794] truncate">
                            {project.path}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedIndex(index);
                              executeProject(project, 'editor');
                            }}
                            title="Code / Editor"
                            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#12141a] px-2.5 py-1 text-xs text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors"
                          >
                            <Code2 className="h-3.5 w-3.5 text-[#5b96ff]" />
                            <span className="hidden sm:inline">Editor</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedIndex(index);
                              executeProject(project, 'terminal');
                            }}
                            title="Ctrl+Enter"
                            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#12141a] px-2.5 py-1 text-xs text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors"
                          >
                            <Terminal className="h-3.5 w-3.5 text-[#9da3ae]" />
                            <span className="hidden sm:inline">Terminal</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedIndex(index);
                              executeProject(project, 'explorer');
                            }}
                            title={labels.explorerMode}
                            aria-label={`${labels.explorerMode} ${project.name}`}
                            className="inline-flex items-center justify-center rounded-md border border-white/10 bg-[#12141a] p-1.5 text-[#9da3ae] hover:border-[#3574f0] hover:text-white transition-colors"
                          >
                            <FolderOpen className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Command Launch Feedback or Shortcut Hint Bar */}
            {lastCommand ? (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#3574f0]/45 bg-[#3574f0]/15 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <CornerDownLeft className="h-3.5 w-3.5 text-[#5b96ff] shrink-0" />
                  <span className="text-[#9da3ae] shrink-0">{labels.executed}</span>
                  <code className="font-mono text-white truncate">{lastCommand}</code>
                </div>
                <button
                  type="button"
                  onClick={() => setLastCommand(null)}
                  className="text-[#9da3ae] hover:text-white shrink-0 font-mono text-[11px]"
                >
                  Esc
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-[#808794]">
                <span className="truncate">{labels.footerHint}</span>
                <span className="font-mono tabular-nums shrink-0">
                  {filteredProjects.length}/{DEMO_PROJECTS.length}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
