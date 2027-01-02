import { useState } from "react";
import { Bell, Check, Copy, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { DAILY_AWARENESS_TIPS, getDailyTip } from "../data/dailyTipsData";

interface DailyTipBannerProps {
  onOpenSettings: () => void;
  reminderEnabled?: boolean;
}

export function DailyTipBanner({
  onOpenSettings,
  reminderEnabled = false,
}: DailyTipBannerProps) {
  const { pick } = useApp();
  const todayTip = getDailyTip();
  const [index, setIndex] = useState<number>(() =>
    Math.max(0, DAILY_AWARENESS_TIPS.findIndex((t) => t.id === todayTip.id))
  );
  const [copied, setCopied] = useState(false);

  const tip = DAILY_AWARENESS_TIPS[index] || todayTip;
  const isToday = tip.id === todayTip.id;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${pick(tip.title)}\n${pick(tip.message)}\n— PSYCHNOTE (${tip.source})`
      );
      setCopied(true);
      toast.success(
        pick({
          ar: "تم نسخ النصيحة.",
          en: "Tip copied.",
          ku: "ئامۆژگاری هاتە کۆپیکرن.",
        })
      );
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#061121] dark:bg-[#0B1E30] text-white p-6 sm:p-8 space-y-4 border border-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.15),transparent_60%)]"
      />

      <div className="relative z-10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-teal-300">
          <span>
            {isToday
              ? pick({
                  ar: "نصيحة اليوم",
                  en: "Today’s Tip",
                  ku: "ئامۆژگاریا ئەڤرۆ",
                })
              : pick({
                  ar: "رسالة توعوية",
                  en: "Awareness Tip",
                  ku: "پەیاما هۆشیاریێ",
                })}{" "}
            · {pick(tip.category)}
          </span>
          <span className="font-mono text-[11px] text-slate-400" dir="ltr">
            {tip.source}
          </span>
        </div>

        <h3 className="text-xl font-bold leading-snug">{pick(tip.title)}</h3>
        <p className="text-sm text-slate-200 leading-relaxed">{pick(tip.message)}</p>

        <div className="pt-2 flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenSettings}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              reminderEnabled
                ? "bg-teal-500/20 text-teal-200 border border-teal-400/40 hover:bg-teal-500/30"
                : "bg-[#0E7490] hover:bg-teal-600 text-white"
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>
              {reminderEnabled
                ? pick({
                    ar: "التذكير اليومي مفعّل",
                    en: "Daily reminder on",
                    ku: "ئاگەهداریا ڕۆژانە چالاکە",
                  })
                : pick({
                    ar: "تفعيل الرسالة اليومية",
                    en: "Enable daily tip",
                    ku: "چالاککرنا پەیاما ڕۆژانە",
                  })}
            </span>
          </button>

          <button
            onClick={() => setIndex((prev) => (prev + 1) % DAILY_AWARENESS_TIPS.length)}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{pick({ ar: "نصيحة أخرى", en: "Another tip", ku: "ئامۆژگاریا دی" })}</span>
          </button>

          <button
            onClick={handleCopy}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-teal-300" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? pick({ ar: "تم النسخ", en: "Copied", ku: "هاتە کۆپیکرن" }) : pick({ ar: "نسخ", en: "Copy", ku: "کۆپیکرن" })}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
