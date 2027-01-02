import { useState } from "react";
import { Download, Share, X } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { pick } = useApp();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Never show when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const label = pick({
    ar: "تثبيت التطبيق",
    en: "Install App",
    ku: "دامەزراندن",
  });

  if (isInstallable) {
    return (
      <button
        onClick={install}
        title={label}
        aria-label={label}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B2340] dark:bg-[#0E7490] hover:bg-[#103057] dark:hover:bg-teal-600 text-white font-semibold transition-colors cursor-pointer shrink-0 ${
          compact ? "h-8 sm:h-9 px-2.5 text-xs" : "px-4 py-2 text-sm"
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={compact ? "hidden md:inline" : ""}>{label}</span>
      </button>
    );
  }

  // Always offer a crisp subtle install trigger for iOS Safari / manual install guidance
  if (isIOS || !compact) {
    return (
      <>
        <button
          onClick={() => setShowGuide(true)}
          title={label}
          aria-label={label}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1830] hover:border-[#0E7490] text-[#0B2340] dark:text-slate-100 font-semibold transition-colors cursor-pointer shrink-0 ${
            compact ? "h-8 sm:h-9 px-2.5 text-xs" : "px-4 py-2 text-sm"
          }`}
        >
          {isIOS ? (
            <Share className="w-3.5 h-3.5 shrink-0 text-[#0E7490] dark:text-teal-400" />
          ) : (
            <Download className="w-3.5 h-3.5 shrink-0 text-[#0E7490] dark:text-teal-400" />
          )}
          <span className={compact ? "hidden md:inline" : ""}>{label}</span>
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-[#0B2340] dark:text-white">
                  {pick({
                    ar: "تثبيت PSYCHNOTE كتطبيق",
                    en: "Install PSYCHNOTE as an App",
                    ku: "دامەزراندنا PSYCHNOTE وەکی ئەپ",
                  })}
                </h3>
                <button
                  onClick={() => setShowGuide(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isIOS ? (
                <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <li>
                    <strong>1.</strong>{" "}
                    {pick({
                      ar: "اضغط على زر المشاركة (Share) في شريط Safari بالأسفل.",
                      en: "Tap the Share button in the Safari toolbar.",
                      ku: "ل سەر دوگما پشکداریکرنێ (Share) د ناڤ Safari دا بدە.",
                    })}
                  </li>
                  <li>
                    <strong>2.</strong>{" "}
                    {pick({
                      ar: "مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).",
                      en: "Scroll down and choose Add to Home Screen.",
                      ku: "بەرەڤ خوارێ بچە و «Add to Home Screen» هەلبژێرە.",
                    })}
                  </li>
                  <li>
                    <strong>3.</strong>{" "}
                    {pick({
                      ar: "اضغط «إضافة» ليظهر التطبيق ويعمل حتى دون إنترنت.",
                      en: "Tap Add to launch PSYCHNOTE offline like a native app.",
                      ku: "ل سەر «Add» بدە دا ئەپ بێ ئینتەرنێت ژی کار بکەت.",
                    })}
                  </li>
                </ol>
              ) : (
                <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <li>
                    <strong>1.</strong>{" "}
                    {pick({
                      ar: "افتح قائمة المتصفح (⋮ في Chrome أو Edge).",
                      en: "Open your browser menu (⋮ in Chrome or Edge).",
                      ku: "لیستا گەڕۆکێ (⋮ د Chrome یان Edge) ڤەکە.",
                    })}
                  </li>
                  <li>
                    <strong>2.</strong>{" "}
                    {pick({
                      ar: "اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».",
                      en: "Select Install App or Add to Home Screen.",
                      ku: "«Install App» یان «Add to Home Screen» هەلبژێرە.",
                    })}
                  </li>
                  <li>
                    <strong>3.</strong>{" "}
                    {pick({
                      ar: "ستُحفظ الصفحات الأساسية للعمل دون اتصال بالإنترنت.",
                      en: "Core resources will be cached for seamless offline access.",
                      ku: "ناڤەرۆکا سەرەکی دێ هێتە پاشکەفتن بۆ کارکرن بێ ئینتەرنێت.",
                    })}
                  </li>
                </ol>
              )}

              <button
                onClick={() => setShowGuide(false)}
                className="w-full py-2.5 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] text-white text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                {pick({ ar: "حسناً", en: "Got it", ku: "باشە" })}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
