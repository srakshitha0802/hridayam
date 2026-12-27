import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { BVG_OWNERSHIP_INFO } from '../data/bvgInfo';

interface CookieConsentProps {
  forceOpenPreferences?: boolean;
  onClosePreferences?: () => void;
}

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'hridayam_bvg_cookie_consent_v1';

function readStoredPreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  forceOpenPreferences = false,
  onClosePreferences,
}) => {
  const [hasDecision, setHasDecision] = useState<boolean>(false);
  const [showPreferences, setShowPreferences] = useState<boolean>(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(false);
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(false);

  useEffect(() => {
    const stored = readStoredPreferences();
    if (stored) {
      setHasDecision(true);
      setAnalyticsEnabled(stored.analytics);
      setMarketingEnabled(stored.marketing);
    }
  }, []);

  useEffect(() => {
    if (forceOpenPreferences) {
      const stored = readStoredPreferences();
      if (stored) {
        setAnalyticsEnabled(stored.analytics);
        setMarketingEnabled(stored.marketing);
      }
      setShowPreferences(true);
    }
  }, [forceOpenPreferences]);

  const savePreferences = (analytics: boolean, marketing: boolean) => {
    const payload: CookiePreferences = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
    setAnalyticsEnabled(analytics);
    setMarketingEnabled(marketing);
    setHasDecision(true);
    setShowPreferences(false);
    onClosePreferences?.();
  };

  const closeModal = () => {
    setShowPreferences(false);
    onClosePreferences?.();
  };

  if (hasDecision && !showPreferences) {
    return null;
  }

  return (
    <>
      {/* Bottom Banner (shown only until user makes a choice) */}
      {!hasDecision && !showPreferences && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-20 left-4 right-4 md:bottom-20 md:left-auto md:right-5 md:max-w-md z-40 pastel-glass-hero rounded-2xl p-4 sm:p-5 shadow-2xl border border-white/80"
        >
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#EEF5FF] border border-[#BFD6F6] text-[#2B59B5] flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" />
            </span>
            <div className="space-y-2.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-extrabold text-[#1E428E]">
                  Your Privacy &amp; Cookie Choices
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs text-[#365486] leading-relaxed">
                Hridayam ({BVG_OWNERSHIP_INFO.groupName}) uses essential cookies to keep this site
                working reliably. Optional analytics and marketing cookies are only enabled with
                your consent.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => savePreferences(true, true)}
                  className="px-3.5 py-2 rounded-xl bg-[#1E428E] hover:bg-[#15316C] text-white text-[11px] font-extrabold cursor-pointer transition-colors"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences(false, false)}
                  className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#EEF5FF] border border-[#BFD6F6] text-[#1E428E] text-[11px] font-extrabold cursor-pointer transition-colors"
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreferences(true)}
                  className="px-3 py-2 rounded-xl text-[#2B59B5] hover:bg-white/70 text-[11px] font-bold underline underline-offset-2 cursor-pointer transition-colors"
                >
                  Manage Preferences
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Preferences Modal */}
      {showPreferences && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
          className="fixed inset-0 z-50 bg-[#071433]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D3E5FD] p-6 space-y-5 text-[#1E428E]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#EEF5FF] border border-[#BFD6F6] flex items-center justify-center text-[#2B59B5]">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h2 id="cookie-prefs-title" className="font-display text-base font-extrabold">
                    Cookie Preferences
                  </h2>
                  <p className="text-[11px] text-[#5273A8]">
                    Control optional cookies for Hridayam ({BVG_OWNERSHIP_INFO.shortName})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close cookie preferences"
                className="p-1.5 rounded-lg text-[#5273A8] hover:bg-[#EEF5FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="rounded-2xl border border-[#D3E5FD] bg-[#F6FAFF] p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold text-[#1E428E]">Essential Cookies</p>
                  <p className="text-[11px] text-[#5273A8]">
                    Required for navigation, login sessions, and security.
                  </p>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 shrink-0">
                  Always On
                </span>
              </div>

              <label className="rounded-2xl border border-[#D3E5FD] p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F6FAFF]">
                <div>
                  <p className="font-extrabold text-[#1E428E]">Analytics Cookies</p>
                  <p className="text-[11px] text-[#5273A8]">
                    Help us understand which courses and guides are most useful.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="w-4 h-4 accent-[#1E428E] cursor-pointer shrink-0"
                />
              </label>

              <label className="rounded-2xl border border-[#D3E5FD] p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F6FAFF]">
                <div>
                  <p className="font-extrabold text-[#1E428E]">Marketing Cookies</p>
                  <p className="text-[11px] text-[#5273A8]">
                    Used only to measure outreach and program announcements.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="w-4 h-4 accent-[#1E428E] cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-[#E6EFFC]">
              <button
                type="button"
                onClick={() => savePreferences(false, false)}
                className="px-4 py-2 rounded-xl bg-white hover:bg-[#EEF5FF] border border-[#BFD6F6] text-[#1E428E] text-xs font-extrabold cursor-pointer"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsEnabled, marketingEnabled)}
                className="px-4 py-2 rounded-xl bg-[#1E428E] hover:bg-[#15316C] text-white text-xs font-extrabold cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
