import { useState } from "react";
import { Lock, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { api, MoodType, useMutation, useQuery } from "../lib/localDb";
import { getUserSessionId } from "../utils/userSession";

const MOOD_SCORES: Record<MoodType, number> = {
  very_sad: 1,
  sad: 2,
  neutral: 3,
  happy: 4,
  very_happy: 5,
};

export function MoodTracker() {
  const { pick, t, language } = useApp();
  const userId = getUserSessionId();
  const [selectedMood, setSelectedMood] = useState<MoodType | "">("");
  const [reason, setReason] = useState("");
  const [rangeDays, setRangeDays] = useState<7 | 30>(7);

  const addMood = useMutation(api.moods.addMoodEntry);
  const todayMood = useQuery(api.moods.getTodayMood, { userId });
  const rangeMoods = useQuery(api.moods.getUserMoods, { userId, days: rangeDays }) || [];
  const moodStats = useQuery(api.moods.getMoodStats, { userId });
  const moodRecommendations = useQuery(api.moods.getMoodRecommendations, { userId });

  const moods: { value: MoodType; emoji: string; label: { ar: string; en: string; ku: string }; barColor: string }[] = [
    { value: "very_happy", emoji: "😄", label: { ar: "سعيد جداً", en: "Very Happy", ku: "زۆر کەیفخوش" }, barColor: "bg-teal-500" },
    { value: "happy", emoji: "🙂", label: { ar: "سعيد", en: "Happy", ku: "کەیفخوش" }, barColor: "bg-sky-500" },
    { value: "neutral", emoji: "😐", label: { ar: "محايد", en: "Neutral", ku: "ئاسایی" }, barColor: "bg-indigo-400" },
    { value: "sad", emoji: "😔", label: { ar: "حزين", en: "Sad", ku: "خەمگین" }, barColor: "bg-amber-500" },
    { value: "very_sad", emoji: "😢", label: { ar: "حزين جداً", en: "Very Sad", ku: "زۆر خەمگین" }, barColor: "bg-rose-500" },
  ];

  const handleSave = async () => {
    if (!selectedMood) return;
    await addMood({
      userId,
      mood: selectedMood,
      reason: reason.trim() || undefined,
    });
    toast.success(
      language === "ar"
        ? "تم حفظ مزاجك لليوم بنجاح"
        : language === "ku"
        ? "مەزاجێ تە یێ ئەڤرۆ هاتە پاشکەفتن"
        : "Today's mood has been saved"
    );
    setReason("");
  };

  // Build visual calendar strip for last 14 days
  const calendarDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split("T")[0];
    const match = rangeMoods.find((m) => m.date === dateStr);
    return { dateStr, dayNum: d.getDate(), match };
  });

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.sections.mood}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            {pick({
              ar: "سجّل حالتك اليومية وتأمّل في أنماطك العاطفية خلال الأسبوع والشهر.",
              en: "Log your daily mood and reflect on weekly and monthly emotional trends.",
              ku: "مەزاجێ خۆ یێ ڕۆژانە تۆمار بکە و ل شێوازێن هەستێن خۆ بنێڕە.",
            })}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Lock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          <span>
            {pick({
              ar: "تُحفظ بياناتك محلياً على جهازك فقط.",
              en: "Stored privately on your device only.",
              ku: "داتایێن تە ب تنێ ل سەر ئامیرێ تە دهێنە پاراستن.",
            })}
          </span>
        </div>
      </div>

      {/* Daily Entry Card */}
      <section className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {pick({ ar: "كيف تشعر اليوم؟", en: "How are you feeling today?", ku: "ئەڤرۆ چاوا هەست دکەی؟" })}
          </h2>
          {todayMood && (
            <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
              {pick({ ar: "آخر تسجيل اليوم", en: "Logged today", ku: "ئەڤرۆ هاتە تۆمارکرن" })}:{" "}
              {pick(moods.find((m) => m.value === todayMood.mood)?.label || moods[2].label)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
          {moods.map((m, idx) => {
            const active = selectedMood === m.value;
            return (
              <button
                key={m.value}
                onClick={() => setSelectedMood(m.value)}
                className={`p-3 sm:p-4 rounded-xl border text-center transition-colors cursor-pointer ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                } ${
                  active
                    ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-900 dark:text-teal-100"
                    : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200"
                }`}
              >
                <div className="text-2xl mb-1.5" aria-hidden="true">{m.emoji}</div>
                <div className="text-xs sm:text-sm font-semibold">{pick(m.label)}</div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            {pick({
              ar: "تأمل شخصي أو سبب المزاج (اختياري)",
              en: "Personal reflection or note (optional)",
              ku: "هزر یان ئەگەرێ مەزاجی (ب حەزا خۆ)",
            })}
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={2}
            placeholder={pick({
              ar: "ما الذي أثر على يومك أو شعورك؟",
              en: "What influenced your mood today?",
              ku: "چ کارتێکرن ل مەزاجێ تە یێ ئەڤرۆ کر؟",
            })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!selectedMood}
          className="px-6 py-2.5 rounded-xl bg-[#0F172A] dark:bg-teal-600 text-white text-sm font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity cursor-pointer"
        >
          {t.common.save}
        </button>
      </section>

      {/* Stats & Range Toggle */}
      <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
        <section className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-5 min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{pick({ ar: "تقويم ومخطط المزاج", en: "Mood Calendar & Chart", ku: "ڕۆژمێر و نەخشێ مەزاجی" })}</span>
            </h2>
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
              <button
                onClick={() => setRangeDays(7)}
                className={`px-3 py-1 rounded-md cursor-pointer ${
                  rangeDays === 7 ? "bg-white dark:bg-[#0C1530] font-semibold text-slate-900 dark:text-white" : "text-slate-500"
                }`}
              >
                7d
              </button>
              <button
                onClick={() => setRangeDays(30)}
                className={`px-3 py-1 rounded-md cursor-pointer ${
                  rangeDays === 30 ? "bg-white dark:bg-[#0C1530] font-semibold text-slate-900 dark:text-white" : "text-slate-500"
                }`}
              >
                30d
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {calendarDays.map((day) => {
              const info = day.match
                ? moods.find((m) => m.value === day.match?.mood)
                : null;
              return (
                <div
                  key={day.dateStr}
                  className="p-1 sm:p-2 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 text-center min-w-0"
                  title={day.dateStr}
                >
                  <div className="text-[10px] sm:text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {day.dayNum}
                  </div>
                  <div className="text-base sm:text-lg mt-0.5 min-h-[24px] sm:min-h-[28px] leading-none flex items-center justify-center">
                    {info ? info.emoji : "·"}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Distribution bars */}
          {moodStats && moodStats.totalDays > 0 && (
            <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
              {moods.map((m) => {
                const count = moodStats.distribution[m.value] || 0;
                const pct = Math.round((count / moodStats.totalDays) * 100);
                return (
                  <div key={m.value} className="grid grid-cols-12 items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
                    <span className="col-span-4 text-slate-700 dark:text-slate-300 truncate">
                      {pick(m.label)}
                    </span>
                    <div className="col-span-5 sm:col-span-6 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${m.barColor} transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="col-span-3 sm:col-span-2 text-end font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-4 min-w-0">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {pick({ ar: "إجمالي الأيام", en: "Total Logged Days", ku: "کۆما ڕۆژان" })}
              </div>
              <div className="text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-white mt-1">
                {moodStats?.totalDays ?? 0}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {pick({ ar: "المعدل (من 5)", en: "Average (of 5)", ku: "ناڤنجی (ژ ٥)" })}
              </div>
              <div className="text-2xl font-mono font-bold tabular-nums text-teal-700 dark:text-teal-400 mt-1">
                {moodStats && moodStats.totalDays > 0
                  ? moodStats.averageScore.toFixed(1)
                  : "—"}
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {pick({ ar: "توجيهات مبنية على سجلك", en: "Guidance from your trend", ku: "ڕێبەر ل دویف تۆمارا تە" })}
            </h3>
            {language === "ar" && moodRecommendations ? (
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {moodRecommendations.recommendations.map((rec, i) => (
                  <li key={i}>• {rec}</li>
                ))}
                {moodRecommendations.solutions.slice(0, 3).map((sol, i) => (
                  <li key={`s-${i}`} className="text-xs text-teal-700 dark:text-teal-400">
                    {sol}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pick({
                  ar: "ابدأ بتسجيل مزاجك يومياً لنرصد الأنماط المفيدة لك.",
                  en: "Log consistently for 7+ days to observe sleep, study, and emotional patterns clearly.",
                  ku: "ب بەردەوامی مەزاجێ خۆ تۆمار بکە دا شێوازێن خەو و هەستان باشتر ببینی.",
                })}
              </p>
            )}
          </div>

          {rangeMoods.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {pick({ ar: "آخر التدوينات", en: "Recent Logs", ku: "تۆمارێن دوماهیکێ" })}
              </h3>
              <div className="max-h-40 overflow-y-auto space-y-1.5">
                {[...rangeMoods].reverse().slice(0, 5).map((m) => (
                  <div
                    key={m._id}
                    className="text-xs flex items-start justify-between gap-2 py-1.5 border-b border-slate-100 dark:border-slate-800/60 last:border-0"
                  >
                    <div>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {m.date}
                      </span>
                      {m.reason && (
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5">{m.reason}</p>
                      )}
                    </div>
                    <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400 shrink-0">
                      {MOOD_SCORES[m.mood]}/5
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
