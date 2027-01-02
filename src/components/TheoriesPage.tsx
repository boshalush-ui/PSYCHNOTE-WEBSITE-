import { useState } from "react";
import { useApp } from "../contexts/LanguageContext";
import { THEORIES_DATA } from "../data/psychologyData";

export function TheoriesPage() {
  const { pick, t, language } = useApp();
  const [selectedId, setSelectedId] = useState(THEORIES_DATA[0].id);

  const theory = THEORIES_DATA.find((x) => x.id === selectedId) || THEORIES_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.theories}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "فرويد، بافلوف، سكينر، بياجيه، روجرز، باندورا، والعلاج المعرفي السلوكي والجشطلت.",
            en: "Freud, Pavlov, Skinner, Piaget, Rogers, Bandura, CBT, and Gestalt with historical context and citations.",
            ku: "فرۆید، پاڤلۆڤ، سکینەر، پیاژێ، رۆجەرز، باندۆرا، CBT، و گێشتالت.",
          })}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-1.5">
          {THEORIES_DATA.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-start p-3.5 rounded-xl border transition-colors cursor-pointer ${
                selectedId === item.id
                  ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-slate-900 dark:text-white"
                  : "bg-white dark:bg-[#0C1530] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
              }`}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {item.era} · {pick(item.school)}
              </div>
              <div className="font-bold text-sm mt-0.5">{pick(item.title)}</div>
              <div className="text-xs text-teal-700 dark:text-teal-400 mt-0.5">
                {pick(item.author)}
              </div>
            </button>
          ))}
        </aside>

        <article className="lg:col-span-8 p-4 sm:p-8 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-6 min-w-0">
          <div className="space-y-1.5">
            <div className="text-xs text-teal-700 dark:text-teal-400 font-medium">
              {itemSchoolLabel(theory.era, pick(theory.school), pick(theory.author))}
            </div>
            <h2 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {pick(theory.title)}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              {pick(theory.description)}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {pick({ ar: "المفاهيم الأساسية", en: "Core Concepts", ku: "تێگەهێن سەرەکی" })}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {theory.concepts[language].map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {pick({ ar: "التطبيقات العملية", en: "Practical Applications", ku: "بکارئینانێن پراکتیکی" })}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {theory.applications[language].map((a, i) => (
                  <li key={i}>• {a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1.5">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">
              {pick({ ar: "السياق التاريخي", en: "Historical Context", ku: "پاشخانا مێژوویی" })}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {pick(theory.historicalContext)}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <strong className="text-slate-700 dark:text-slate-300">
              {t.common.references}:
            </strong>{" "}
            {theory.references.join(" · ")}
          </div>
        </article>
      </div>
    </div>
  );
}

function itemSchoolLabel(era: string, school: string, author: string) {
  return `${era} · ${school} · ${author}`;
}
