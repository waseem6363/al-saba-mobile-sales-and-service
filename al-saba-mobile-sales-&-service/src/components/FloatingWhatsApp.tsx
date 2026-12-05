import React from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';

interface WhatsAppToastData {
  label: string;
  url: string;
}

interface FloatingWhatsAppProps {
  onWhatsApp: (message: string, label?: string) => void;
  toast: WhatsAppToastData | null;
  onDismissToast: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  onWhatsApp,
  toast,
  onDismissToast,
}) => {
  const handleFloatingClick = () => {
    const message =
      'Hello AL-SABA MOBILE SALES & SERVICE, I have an enquiry regarding mobile repair, 2nd-hand phones, or accessories.';
    onWhatsApp(message, 'Quick WhatsApp Chat');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Subtle Non-Intrusive Fallback Toast when WhatsApp is triggered */}
      {toast && (
        <div
          role="status"
          className="flex max-w-[300px] items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg sm:max-w-xs"
        >
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-950">
              Opening WhatsApp · {toast.label}
            </p>
            <a
              href={toast.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              <span>Tap here if WhatsApp didn&rsquo;t open</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={onDismissToast}
            aria-label="Dismiss notification"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sticky Bottom-Right Emerald Green "Chat on WhatsApp" Button */}
      <button
        type="button"
        onClick={handleFloatingClick}
        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#10B981] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/25 transition-transform duration-150 hover:scale-[1.02] hover:bg-emerald-600 active:scale-[0.98] sm:px-5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
        aria-label="Chat on WhatsApp with AL-SABA MOBILE SALES & SERVICE"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Chat on WhatsApp</span>
      </button>
    </div>
  );
};
