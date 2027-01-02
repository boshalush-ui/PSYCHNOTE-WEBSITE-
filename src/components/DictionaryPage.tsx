import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { DICTIONARY_TERMS } from "../data/psychologyData";

export function DictionaryPage() {
  const { pick, t } = useApp();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DICTIONARY_TERMS;
    return DICTIONARY_TERMS.filter(
      (term) =>
        term.ar.toLowerCase().includes(q) ||
        term.en.toLowerCase().includes(q) ||
        term.ku.toLowerCase().includes(q) ||
        pick(term.definition).toLowerCase().includes(q)
    );
  }, [query, pick]);

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.sections.dictionary}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            {pick({
              ar: "موسوعة مصطلحات نفسية قابلة للبحث بثلاث لغات: العربية والإنجليزية والكوردية (باديني).",
              en: "Searchable trilingual glossary: Arabic, English, and authentic Kurdish Badini.",
              ku: "فەرهەنگا پەیڤێن دەروونی ب سێ زمانان: عەرەبی، ئینگلیزی و کوردی بادینی.",
            })}
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full h-10 ps-9 pe-3 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center py-12 text-slate-500">{t.common.noResults}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((term) => (
            <article
              key={term.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-2.5"
            >
              <div className="text-xs text-teal-700 dark:text-teal-400 font-medium">
                {pick(term.category)}
              </div>
              <div className="space-y-0.5">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {term.ar}
                </h2>
                <div className="text-sm text-indigo-700 dark:text-indigo-300 font-medium" dir="ltr">
                  {term.en}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  {term.ku}
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                {pick(term.definition)}
              </p>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {term.related.join(" · ")} — {term.reference}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
