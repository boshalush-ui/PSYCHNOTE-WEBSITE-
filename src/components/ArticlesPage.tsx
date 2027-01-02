import { useState } from "react";
import { useApp } from "../contexts/LanguageContext";
import { ARTICLES_DATA } from "../data/psychologyData";

export function ArticlesPage() {
  const { pick, t, language } = useApp();
  const [selectedId, setSelectedId] = useState(ARTICLES_DATA[0].id);
  const article = ARTICLES_DATA.find((a) => a.id === selectedId) || ARTICLES_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.articles}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "مقالات علمية مبسطة وموثقة بالمراجع الأكاديمية.",
            en: "Accessible scientific articles grounded in peer-reviewed research.",
            ku: "گۆتارێن زانستی یێن سادە و باوەرپێکری ب سەرچاوێن ئەکادیمی.",
          })}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {ARTICLES_DATA.map((a) => (
            <button
              key={a.id}
              onClick={() => setSelectedId(a.id)}
              className={`w-full text-start p-4 rounded-xl border transition-colors cursor-pointer ${
                article.id === a.id
                  ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-slate-900 dark:text-white"
                  : "bg-white dark:bg-[#0C1530] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {pick(a.category)} · {a.date}
              </div>
              <div className="font-bold text-sm mt-1 leading-snug">{pick(a.title)}</div>
            </button>
          ))}
        </aside>

        <article className="lg:col-span-8 p-4 sm:p-10 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-5 min-w-0">
          <div className="text-xs text-teal-700 dark:text-teal-400 font-medium">
            {pick(article.category)} · {article.date} · {article.readTimeMinutes} min
          </div>
          <h2 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
            {pick(article.title)}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {pick(article.excerpt)}
          </p>
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 leading-loose max-w-[70ch]">
            {article.body[language].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <strong className="text-slate-700 dark:text-slate-300">
              {t.common.references}:
            </strong>{" "}
            {article.reference}
          </div>
        </article>
      </div>
    </div>
  );
}
