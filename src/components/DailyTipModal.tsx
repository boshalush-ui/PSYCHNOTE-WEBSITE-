import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, BellOff, Check, Clock, Copy, RefreshCw, Send, X } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { DAILY_AWARENESS_TIPS, DailyTipItem } from "../data/dailyTipsData";
import { EASE_OUT_EXPO } from "./motion/MotionPrimitives";

interface DailyTipModalProps {
  open: boolean;
  onClose: () => void;
  todayTip: DailyTipItem;
  enabled: boolean;
  preferredTime: string;
  permission: NotificationPermission | "unsupported";
  onEnable: () => Promise<"granted" | "denied" | "unsupported">;
  onDisable: () => void;
  onTimeChange: (time: string) => void;
  onTest: () => Promise<"sent" | "denied" | "unsupported">;
}

export function DailyTipModal({
  open,
  onClose,
  todayTip,
  enabled,
  preferredTime,
  permission,
  onEnable,
  onDisable,
  onTimeChange,
  onTest,
}: DailyTipModalProps) {
  const { pick } = useApp();
  const [previewIdx, setPreviewIdx] = useState<number>(() =>
    Math.max(0, DAILY_AWARENESS_TIPS.findIndex((t) => t.id === todayTip.id))
  );
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const activeTip = DAILY_AWARENESS_TIPS[previewIdx] || todayTip;

  const handleToggle = async () => {
    setBusy(true);
    try {
      if (enabled) {
        onDisable();
        toast.info(
          pick({
            ar: "تم إيقاف التذكير اليومي.",
            en: "Daily reminders paused.",
            ku: "ئاگەهداریا ڕۆژانە هاتە ڕاگرتن.",
          })
        );
      } else {
        const res = await onEnable();
        if (res === "granted") {
          toast.success(
            pick({
              ar: "تم تفعيل الرسالة التوعوية اليومية بنجاح.",
              en: "Daily awareness reminders enabled.",
              ku: "ئاگەهداریا هۆشیاریا ڕۆژانە هاتە چالاککرن.",
            })
          );
        } else if (res === "unsupported") {
          toast.info(
            pick({
              ar: "هذا المتصفح لا يدعم إشعارات الخلفية؛ ثبّت التطبيق كتطبيق PWA أو اقرأ نصيحة اليوم داخل الموقع.",
              en: "Notifications aren’t supported in this browser; install the PWA or check the daily card inside the app.",
              ku: "ئەڤ گەڕۆکە پشتگیریا ئاگەهداریان ناکەت؛ بەرنامەی وەکی PWA دابەزینە یان ئامۆژگاریا ئەڤرۆ د ناڤ مالپەڕی دا بخوینە.",
            })
          );
        } else {
          toast.error(
            pick({
              ar: "تم رفض إذن الإشعارات من إعدادات المتصفح.",
              en: "Notification permission is blocked in browser settings.",
              ku: "دەستووریا ئاگەهداریان ژ ڕێکخستنێن گەڕۆکی هاتیە گرتن.",
            })
          );
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const handleTest = async () => {
    setBusy(true);
    try {
      const res = await onTest();
      if (res === "sent") {
        toast.success(
          pick({
            ar: "تم إرسال إشعار تجريبي على جهازك الآن.",
            en: "Test notification sent to your device.",
            ku: "ئاگەهداریەکا تاقیکرنێ نوکە بۆ ئامیرێ تە هاتە هنارتن.",
          })
        );
      } else if (res === "unsupported") {
        toast.info(
          pick({
            ar: "إشعارات النظام غير مدعومة هنا، يمكنك قراءة الرسالة اليومية مباشرة داخل التطبيق.",
            en: "System notifications aren’t supported here; read daily tips right in the app.",
            ku: "ئاگەهداریێن سیستەمی ل ڤێرێ ناهێنە پشتگیریکرن، دشێی د ناڤ ئەپی دا بخوینی.",
          })
        );
      } else {
        toast.error(
          pick({
            ar: "يُرجى السماح بالإشعارات في المتصفح لتجربتها.",
            en: "Please allow notifications in your browser to test.",
            ku: "تکایە دەستووریا ئاگەهداریان د گەڕۆکی دا بدە دا تاقی بکەی.",
          })
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCopy = async () => {
    const text = `${pick(activeTip.title)}\n${pick(activeTip.message)}\n— PSYCHNOTE (${activeTip.source})`;
    try {
      await navigator.clipboard.writeText(text);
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

  const statusLabel =
    permission === "unsupported"
      ? pick({ ar: "داخل التطبيق فقط", en: "In-app only", ku: "ب تنێ د ناڤ ئەپی دا" })
      : permission === "denied"
      ? pick({ ar: "مرفوض من المتصفح", en: "Blocked in browser", ku: "هاتیە گرتن" })
      : enabled && permission === "granted"
      ? pick({ ar: "مفعّل يومياً", en: "Active daily", ku: "ڕۆژانە چالاکە" })
      : pick({ ar: "غير مفعّل", en: "Off", ku: "نەچالاکە" });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Bell className="w-5 h-5 text-[#0E7490] dark:text-teal-400 shrink-0" />
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-[#0B2340] dark:text-white truncate">
                    {pick({
                      ar: "الرسالة التوعوية اليومية",
                      en: "Daily Awareness Tip",
                      ku: "ئامۆژگاریا هۆشیاریا ڕۆژانە",
                    })}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {statusLabel} · {DAILY_AWARENESS_TIPS.length}{" "}
                    {pick({ ar: "رسالة علمية", en: "tips", ku: "ئامۆژگاری" })}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Today's message card */}
              <div className="rounded-xl bg-[#061121] dark:bg-[#0B1E30] text-white p-5 space-y-3 border border-slate-800">
                <div className="flex items-center justify-between gap-2 text-[11px] text-teal-300">
                  <span>{pick(activeTip.category)}</span>
                  <span className="font-mono opacity-80" dir="ltr">
                    {activeTip.source}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug">
                  {pick(activeTip.title)}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {pick(activeTip.message)}
                </p>
                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-teal-300" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copied
                        ? pick({ ar: "تم النسخ", en: "Copied", ku: "هاتە کۆپیکرن" })
                        : pick({ ar: "نسخ", en: "Copy", ku: "کۆپیکرن" })}
                    </span>
                  </button>
                  <button
                    onClick={() =>
                      setPreviewIdx((prev) => (prev + 1) % DAILY_AWARENESS_TIPS.length)
                    }
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>
                      {pick({ ar: "رسالة أخرى", en: "Next tip", ku: "ئامۆژگاریا دی" })}
                    </span>
                  </button>
                </div>
              </div>

              {/* Daily Reminder Controls */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#0B2340] dark:text-white">
                      {pick({
                        ar: "إشعار يومي تلقائي",
                        en: "Daily device reminder",
                        ku: "ئاگەهداریا ڕۆژانە یا ئامیرێ",
                      })}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {pick({
                        ar: "اختر الوقت المفضل لاستلام رسالة واحدة يومياً.",
                        en: "Choose your preferred time for one short daily tip.",
                        ku: "دەمێ گونجای هەلبژێرە بۆ وەرگرتنا ئێک پەیاما ڕۆژانە.",
                      })}
                    </div>
                  </div>
                  <button
                    onClick={handleToggle}
                    disabled={busy}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 disabled:opacity-60 ${
                      enabled && permission === "granted"
                        ? "bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-700"
                        : "bg-[#0E7490] hover:bg-teal-700 text-white"
                    }`}
                  >
                    {enabled && permission === "granted" ? (
                      <>
                        <BellOff className="w-3.5 h-3.5" />
                        <span>{pick({ ar: "إيقاف", en: "Pause", ku: "ڕاگرتن" })}</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5" />
                        <span>{pick({ ar: "تفعيل", en: "Enable", ku: "چالاککرن" })}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                    <Clock className="w-4 h-4 text-[#0E7490] dark:text-teal-400" />
                    <span>{pick({ ar: "وقت الرسالة:", en: "Reminder time:", ku: "دەمێ پەیامێ:" })}</span>
                    <input
                      type="time"
                      value={preferredTime}
                      onChange={(e) => onTimeChange(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
                    />
                  </label>

                  <button
                    onClick={handleTest}
                    disabled={busy}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#0E7490] text-xs font-medium text-[#0B2340] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5 text-[#0E7490] dark:text-teal-400" />
                    <span>
                      {pick({
                        ar: "تجربة الإشعار الآن",
                        en: "Test now",
                        ku: "تاقیکرن نوکە",
                      })}
                    </span>
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                  {pick({
                    ar: "ملاحظة: لأن التطبيق يعمل بدون خادم خارجي، تظهر الإشعارات المجدولة عند فتح التطبيق أو عمله بالخلفية بعد الوقت المحدد، وتُحدَّث الرسالة اليومية تلقائياً داخل الموقع كل يوم.",
                    en: "Note: Without a backend push server, scheduled reminders trigger when the app opens or runs in the background after your chosen time, and today’s message updates automatically inside the site every day.",
                    ku: "تێبینی: ژ بەر کو پلاتفۆرم بێ سێرڤەر کار دکەت، ئاگەهداری پشتی دەمێ هەلبژارتی دەمێ ئەپ دهێتە ڤەکرن یان د پاشخانێ دا کار دکەت دەردکەڤن، و پەیاما ئەڤرۆ هەر ڕۆژ د ناڤ مالپەڕی دا دهێتە نویکرن.",
                  })}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
