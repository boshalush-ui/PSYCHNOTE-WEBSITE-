import { useApp } from "../contexts/LanguageContext";
import { EVERYDAY_LIFE_DOMAINS } from "../data/psychologyData";

export function EverydayLifePage() {
  const { pick, t, language } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.everyday}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "كيف نطبق مبادئ علم النفس في الأسرة، التعليم، الصداقة، العمل، واتخاذ القرار؟",
            en: "Practical evidence-based psychology across family, learning, friendship, work, and decisions.",
            ku: "چاوا زانستێ دەروونی د خێزان، خواندن، هەڤالینی، کار و بریاردانێ دا ب کار بینین؟",
          })}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {EVERYDAY_LIFE_DOMAINS.map((domain) => (
          <article
            key={domain.id}
            className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-3"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {pick(domain.title)}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pick(domain.summary)}
            </p>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
              {domain.insights[language].map((pt, i) => (
                <li key={i}>• {pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
