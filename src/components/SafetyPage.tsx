import { Phone, ShieldAlert, HeartHandshake } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";

export function SafetyPage() {
  const { pick, t, language } = useApp();

  const topics = [
    {
      id: "self_harm",
      title: { ar: "علامات تستدعي التدخل الفوري وأفكار إيذاء النفس", en: "Warning Signs & Self-Harm Awareness", ku: "نیشانێن مەترسیێ و هزرێن زیانگەهاندنێ ب خۆ" },
      points: {
        ar: [
          "الحديث عن الرغبة في إيذاء النفس أو الشعور بأن الحياة لا تستحق العيش",
          "الشعور باليأس التام أو بأن الشخص عبء على من حوله",
          "الانعزال المفاجئ أو توديع الأصدقاء والتخلي عن المقتنيات المهمة",
          "تغيرات حادة ومفاجئة في النوم أو المزاج أو السلوك",
        ],
        en: [
          "Talking about wanting to hurt oneself or feeling life is not worth living",
          "Overwhelming hopelessness or feeling like a burden",
          "Sudden withdrawal, saying goodbye, or giving away meaningful items",
          "Sharp, abrupt changes in sleep, mood, or safety-related behavior",
        ],
        ku: [
          "ئاخفتن ل سەر زیانگەهاندنا ب خۆ یان بێ بەهابوونا ژیانێ",
          "هەستکرن ب بێ هیڤیا تەمام یان کو مرۆڤ بارە ل سەر خەلکی",
          "دوورکەفتنا ناگهانی ژ خەلکی یان خاترخواستن",
          "گوهۆڕینێن توند و بلەز د خەو یان مەزاجی دا",
        ],
      },
    },
    {
      id: "support_others",
      title: { ar: "كيف تدعم شخصاً يمر بضيق نفسي؟", en: "How to Support Someone in Distress", ku: "چاوا هاریکاریا کەسەکێ تەنگاڤ بکەی؟" },
      points: {
        ar: [
          "استمع بهدوء واهتمام دون مقاطعة أو إطلاق أحكام أو تقليل من مشاعره",
          "عبّر عن دعمك بصدق: 'أنا بجانبك، ولا يلزمك المرور بهذا وحدك'",
          "ساعده على الوصول لمختص أو جهة دعم موثوقة عبر PSYCHMAP",
          "لا تحاول البقاء وحدك بالمسؤولية الكاملة في حالات الخطر؛ أشرك مختصاً أو العائلة فوراً",
        ],
        en: [
          "Listen calmly without interrupting, lecturing, or minimizing their pain",
          "Offer clear care: 'I am here with you, and you do not have to carry this alone'",
          "Help connect them with qualified care via PSYCHMAP",
          "Do not carry imminent safety risks alone — involve emergency services or professionals",
        ],
        ku: [
          "ب ئارامی گوهـ لێ بگرە بێی کو ئاخفتنا وی ببڕی یان رەخنێ لێ بگری",
          "ب ڕاستی پشتەڤانیێ نیشان بدە: 'ئەز ل تەنشت تە مە و تۆ ب تنێ نینی'",
          "هاریکاریێ بکە بۆ گەهشتن ب پسپۆری ب ڕێکا PSYCHMAP",
          "ل دەمێ مەترسیێ دا بلەز هاریکاریا پسپۆر و خێزانێ وەربگرە",
        ],
      },
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.safety}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "التعرف المبكر على علامات الخطر وكيفية التصرف الآمن وطلب الدعم الموثوق.",
            en: "Recognizing warning signs, safe crisis steps, and reaching reliable local support.",
            ku: "نیاسینا زوی یا نیشانێن مەترسیێ و ڕێکێن سلامەت بۆ گەهشتن ب پشتەڤانیێ.",
          })}
        </p>
      </div>

      {/* Emergency Contacts */}
      <section className="grid sm:grid-cols-2 gap-4">
        <a
          href="tel:80025050"
          className="p-4 sm:p-6 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white transition-colors space-y-2"
        >
          <div className="flex items-center gap-2 text-rose-100 text-xs font-medium">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>
              {pick({
                ar: "الخط الساخن لمنع الانتحار",
                en: "Emergency Suicide Prevention Hotline",
                ku: "هێلا گەرم یا ڕێگرتن ل خۆکوشتن",
              })}
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-bold tabular-nums" dir="ltr">
            80025050
          </div>
        </a>
        <a
          href="tel:07504780752"
          className="p-4 sm:p-6 rounded-2xl bg-[#0F172A] dark:bg-teal-700 hover:opacity-95 text-white transition-opacity space-y-2"
        >
          <div className="flex items-center gap-2 text-teal-200 text-xs font-medium">
            <Phone className="w-4 h-4 shrink-0" />
            <span>
              {pick({
                ar: "مستشفى آزادي التعليمي — قسم الأمراض النفسية (دهوك)",
                en: "Azadi Teaching Hospital — Psychiatry Dept (Duhok)",
                ku: "نەخۆشخانا ئازادی یا فێرکرنێ — پشکا دەروونی (دهۆک)",
              })}
            </span>
          </div>
          <div className="text-xl sm:text-2xl font-mono font-bold tabular-nums" dir="ltr">
            07504780752
          </div>
        </a>
      </section>

      <div className="space-y-5">
        {topics.map((topic) => (
          <section
            key={topic.id}
            className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-4"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {topic.id === "self_harm" ? (
                <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              ) : (
                <HeartHandshake className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
              )}
              <span>{pick(topic.title)}</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {topic.points[language].map((pt, i) => (
                <li key={i}>• {pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
