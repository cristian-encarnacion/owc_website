import { useMemo, useState } from 'react';
import { BookOpen, Check, Copy, Search } from 'lucide-react';
import { DOCUMENTATION_CHAPTERS, Locale, UI_COPY } from '../data/content';

interface DocumentationHubProps {
  locale: Locale;
}

export function DocumentationHub({ locale }: DocumentationHubProps) {
  const [activeId, setActiveId] = useState<string>(DOCUMENTATION_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return DOCUMENTATION_CHAPTERS;
    return DOCUMENTATION_CHAPTERS.filter((ch) => {
      const title = ch.title[locale].toLowerCase();
      const summary = ch.summary[locale].toLowerCase();
      return title.includes(q) || summary.includes(q);
    });
  }, [searchQuery, locale]);

  const activeChapter =
    DOCUMENTATION_CHAPTERS.find((c) => c.id === activeId) ?? DOCUMENTATION_CHAPTERS[0];

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section
      id="documentacion"
      className="relative py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            {UI_COPY.docs.heading[locale]}
          </h2>
          <p className="mt-4 text-base text-[#9da3ae] leading-relaxed">
            {UI_COPY.docs.subheading[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-4">
            <div className="relative mb-3">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9da3ae]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={
                  locale === 'es' ? 'Filtrar documentación' : 'Filter documentation'
                }
                placeholder={
                  locale === 'es' ? 'Filtrar guía...' : 'Filter guide...'
                }
                className="w-full rounded-lg border border-white/10 bg-[#0d0f14] py-2 pl-9 pr-3 text-sm text-white placeholder:text-[#6e7582] focus:border-[#3574f0] focus:outline-none focus:ring-1 focus:ring-[#3574f0]"
              />
            </div>

            <nav
              aria-label={
                locale === 'es' ? 'Capítulos de documentación' : 'Documentation chapters'
              }
              className="space-y-1"
            >
              {filteredChapters.length === 0 ? (
                <p className="px-3 py-4 text-xs text-[#808794]">
                  {locale === 'es'
                    ? 'Sin coincidencias en la guía.'
                    : 'No matching sections.'}
                </p>
              ) : (
                filteredChapters.map((chapter) => {
                  const isActive = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveId(chapter.id)}
                      className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3574f0] ${
                        isActive
                          ? 'bg-[#3574f0] text-white font-semibold'
                          : 'text-[#9da3ae] hover:bg-white/[0.04] hover:text-white font-medium'
                      }`}
                    >
                      <span className="truncate">{chapter.title[locale]}</span>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-white/85' : 'text-[#6e7582]'
                        }`}
                      >
                        {chapter.index}
                      </span>
                    </button>
                  );
                })
              )}
            </nav>
          </aside>

          {/* Right Documentation Reader */}
          <article className="lg:col-span-8 rounded-2xl border border-white/[0.09] bg-[#16181f]/85 backdrop-blur-md p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-mono text-[#5b96ff]">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>
                {activeChapter.index} · {activeChapter.title[locale]}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              {activeChapter.title[locale]}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#9da3ae] leading-relaxed">
              {activeChapter.summary[locale]}
            </p>

            {/* Optional Steps */}
            {activeChapter.steps && (
              <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-6">
                {activeChapter.steps[locale].map((step, idx) => (
                  <div key={step.heading} className="space-y-3">
                    <h4 className="text-base font-semibold text-white">
                      {step.heading}
                    </h4>
                    <p className="text-sm text-[#9da3ae] leading-relaxed">
                      {step.body}
                    </p>
                    {step.code && (
                      <div className="relative rounded-xl border border-white/[0.08] bg-[#0d0f14] p-4">
                        <button
                          type="button"
                          onClick={() => handleCopy(step.code!, `step-${idx}`)}
                          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#1e212b] px-2.5 py-1 text-xs font-medium text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors"
                        >
                          {copiedKey === `step-${idx}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#5b96ff]" />
                              <span>{locale === 'es' ? 'Copiado' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{locale === 'es' ? 'Copiar' : 'Copy'}</span>
                            </>
                          )}
                        </button>
                        <pre className="overflow-x-auto pr-20 font-mono text-xs sm:text-sm leading-relaxed text-[#dfe1e5]">
                          <code>{step.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Optional Table */}
            {activeChapter.table && (
              <div className="mt-8 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0d0f14]">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-xs font-medium text-[#9da3ae]">
                      {activeChapter.table.headers[locale].map((head) => (
                        <th key={head} className="px-4 py-3 font-medium">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {activeChapter.table.rows[locale].map(([col1, col2, col3]) => (
                      <tr key={col1}>
                        <td className="px-4 py-3 font-mono text-xs text-white whitespace-nowrap">
                          {col1}
                        </td>
                        <td className="px-4 py-3 text-[#dfe1e5]">{col2}</td>
                        <td className="px-4 py-3 text-xs text-[#9da3ae]">{col3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Optional Code Block */}
            {activeChapter.codeBlock && (
              <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#0d0f14] overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#12141a] px-4 py-2.5">
                  <span className="text-xs font-medium text-[#9da3ae]">
                    {activeChapter.codeBlock.label[locale]}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(activeChapter.codeBlock!.code, `block-${activeChapter.id}`)
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#1e212b] px-2.5 py-1 text-xs font-medium text-[#dfe1e5] hover:border-[#3574f0] hover:text-white transition-colors"
                  >
                    {copiedKey === `block-${activeChapter.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5b96ff]" />
                        <span>{locale === 'es' ? 'Copiado' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{locale === 'es' ? 'Copiar' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-[#dfe1e5]">
                  <code>{activeChapter.codeBlock.code}</code>
                </pre>
              </div>
            )}

            {/* Optional Technical Notes */}
            {activeChapter.notes && (
              <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                {activeChapter.notes[locale].map((note) => (
                  <li
                    key={note}
                    className="text-sm text-[#9da3ae] leading-relaxed"
                  >
                    · {note}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
