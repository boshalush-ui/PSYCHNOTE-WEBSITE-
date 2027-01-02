import { useState } from "react";
import { Brain } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { BRAIN_REGIONS } from "../data/psychologyData";

export function BrainPage() {
  const { pick, t, language } = useApp();
  const [selectedId, setSelectedId] = useState(BRAIN_REGIONS[0].id);

  const region =
    BRAIN_REGIONS.find((r) => r.id === selectedId) || BRAIN_REGIONS[0];

  const neuroBasics = [
    {
      title: { ar: "العصبونات والمشابك العصبية", en: "Neurons & Synapses", ku: "دەمارخانە و گەیێنەران" },
      body: {
        ar: "يضم الدماغ قرابة 86 مليار عصبون تتواصل عبر إشارات كهربائية وكيميائية (النواقل العصبية مثل الدوبامين والسيروتونين وGABA).",
        en: "Roughly 86 billion neurons communicate via electrical impulses and chemical neurotransmitters such as dopamine, serotonin, and GABA.",
        ku: "مێشک نێزیکی ٨٦ ملیار دەمارخانان بخۆڤە دگریت کو ب ئاماژێن کارەبایی و کێمیایی پەیوەندیێ دکەن.",
      },
    },
    {
      title: { ar: "الذاكرة والتعلم", en: "Memory & Learning", ku: "بیر و فێربوون" },
      body: {
        ar: "يؤدي الحُصين دوراً أساسياً في تحويل الذكريات القصيرة إلى طويلة المدى، وتقوّي المراجعة المتباعدة والنوم هذه المسارات.",
        en: "The hippocampus helps consolidate short-term learning into long-term networks; spaced retrieval and sleep strengthen synapses.",
        ku: "هیپۆکامپوس بیرئینانێن کورت دکەتە درێژخایەن، و خەو و دووبارەکرن ڤێ تۆرێ بهێز دکەن.",
      },
    },
    {
      title: { ar: "الانفعال ونظام التهديد", en: "Emotion & Threat System", ku: "هەست و سیستەمێ مەترسیێ" },
      body: {
        ar: "تتفاعل اللوزة الدماغية مع القشرة الجبهية لموازنة استجابة الخوف السريعة مع التقييم المنطقي الهادئ.",
        en: "The amygdala interacts with prefrontal cortex networks to balance rapid emotional threat alerts with deliberate appraisal.",
        ku: "بادەمۆکا مێشکی و پێشیا مێشکی پێکڤە هەڤسەنگیا ترس و لۆژیکی دپارێزن.",
      },
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-10 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Brain className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>{t.sections.brain}</span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "اضغط على أي منطقة في مخطط الدماغ التفاعلي لاستكشاف وظائفها الأساسية.",
            en: "Select any lobe or structure on the interactive brain diagram to explore its functions.",
            ku: "ل سەر هەر بەشەکێ مێشکی د نەخشێ کارلێکەر دا کلیک بکە بۆ زانینا کارێ وی.",
          })}
        </p>
      </div>

      {/* Two-zone interactive sandbox */}
      <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <section className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-[#0B2340] border border-[#0B2340]/80 dark:border-slate-700/70 flex flex-col items-center justify-center gap-4 shadow-sm min-w-0">
          <svg
            viewBox="0 0 400 360"
            className="w-full max-w-lg h-auto"
            role="img"
            aria-label="Interactive human brain anatomy"
          >
            {BRAIN_REGIONS.map((r) => {
              const active = r.id === selectedId;
              return (
                <g
                  key={r.id}
                  onClick={() => setSelectedId(r.id)}
                  className="cursor-pointer transition-opacity"
                >
                  <path
                    d={r.svgPath}
                    fill={r.color}
                    fillOpacity={active ? 0.92 : 0.45}
                    stroke={active ? "#FFFFFF" : "rgba(255,255,255,0.3)"}
                    strokeWidth={active ? 2.5 : 1.2}
                    className="transition-all duration-200 hover:fill-opacity-80"
                  />
                  <text
                    x={r.labelX}
                    y={r.labelY}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={r.id === "brainstem" ? 9 : 11}
                    fontWeight="600"
                    className="pointer-events-none select-none"
                  >
                    {r.name.en.split(" ")[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="flex flex-wrap justify-center gap-2">
            {BRAIN_REGIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedId(r.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedId === r.id
                    ? "bg-teal-500 text-slate-950 font-bold"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                {pick(r.name)}
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6 min-w-0">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="w-3.5 h-3.5 rounded-sm shrink-0"
                style={{ backgroundColor: region.color }}
              />
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {pick(region.role)}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {pick(region.name)}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
              {region.functions[language].map((fn, i) => (
                <li key={i}>• {fn}</li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.common.references}: Kandel, E. R. et al., Principles of Neural Science.
          </p>
        </section>
      </div>

      {/* Neuroscience Foundations */}
      <section className="grid md:grid-cols-3 gap-4">
        {neuroBasics.map((item, i) => (
          <div
            key={i}
            className="p-5 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-2"
          >
            <h3 className="font-bold text-slate-900 dark:text-white">
              {pick(item.title)}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {pick(item.body)}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
