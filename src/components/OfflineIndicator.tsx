import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";

export function OfflineIndicator() {
  const { pick } = useApp();
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-50 flex items-center gap-2 rounded-xl bg-[#0B2340] border border-teal-500/40 px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-teal-400 shrink-0" />
      <span>
        {pick({
          ar: "وضع عدم الاتصال — تعمل المنصة بالبيانات المحفوظة محلياً.",
          en: "Offline mode — using locally cached content.",
          ku: "رەوشا بێ ئینتەرنێت — زانیاریێن پاشکەفتی دهێنە بکارئینان.",
        })}
      </span>
    </div>
  );
}
