import { useState } from "react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { SCIENCE_MYTHS } from "../data/psychologyData";

export function ScienceSaysPage() {
  const { pick, t } = useApp();
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.science}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "اضغط على أي مقولة شائعة لترى ما تقوله الأبحاث العلمية الموثقة.",
            en: "Click any popular psychology claim to inspect what peer-reviewed evidence shows.",
            ku: "ل سەر هەر گۆتنەکا بەلاڤ کلیک بکە دا ببینی زانست چ دبێژیت.",
          })}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {SCIENCE_MYTHS.map((item) => {
          const isOpen = !!revealed[item.id];
          return (
            <article
              key={item.id}
              className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <p className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                  “{pick(item.claim)}”
                </p>

                {isOpen && (
                  <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800 animate-fade-in">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      {item.verdict === "true" && (
                        <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      )}
                      {item.verdict === "false" && (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      )}
                      {item.verdict === "partial" && (
                        <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      )}
                      <span
                        className={
                          item.verdict === "true"
                            ? "text-teal-700 dark:text-teal-400"
                            : item.verdict === "false"
                            ? "text-rose-700 dark:text-rose-400"
                            : "text-amber-700 dark:text-amber-400"
                        }
                      >
                        {pick(item.verdictLabel)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pick(item.explanation)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.common.references}: {item.evidence}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className="self-start px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-900/30 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {isOpen
                  ? t.common.close
                  : pick({ ar: "اعرض الدليل العلمي", en: "Reveal Scientific Evidence", ku: "بەلگەیا زانستی ببینە" })}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
