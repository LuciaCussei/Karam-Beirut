import { useCallback, useEffect, useState } from "react";
import { BarChart3, Check, ChevronLeft, Cookie, Lock, Megaphone, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  getCookieConsent,
  onOpenCookiePreferences,
  setCookieConsent,
  setCustomCookieConsent,
} from "../utils/cookieConsent";

type PolicyDialogType = "privacy" | "cookies" | null;

function PolicyModal({
  type,
  onClose,
}: {
  type: Exclude<PolicyDialogType, null>;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const isPrivacy = type === "privacy";

  return (
    <div
      className="fixed inset-0 z-[10200] flex items-center justify-center bg-[#020806]/70 px-4 py-6 backdrop-blur-[5px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="karam-policy-modal-title"
      onClick={onClose}
    >
      <div
        className="karam-liquid-glass karam-lightbox-enter max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-[28px] border-white/30 p-5 text-[#f4e4b5] shadow-[0_28px_72px_rgba(0,0,0,0.6)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3 border-b border-white/18 pb-3.5">
          <div className="flex items-center gap-2.5">
            {isPrivacy ? (
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
            ) : (
              <Cookie className="h-5 w-5 shrink-0 text-[#e7c673]" aria-hidden="true" />
            )}
            <h2
              id="karam-policy-modal-title"
              className="font-display-serif text-lg font-bold tracking-[0.03em] text-[#fbf0c4] sm:text-xl"
            >
              {isPrivacy ? "Privacy Policy" : "Cookie Policy"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="karam-liquid-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#fbf0c4] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
          >
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        {isPrivacy ? (
          <div className="space-y-3.5 font-ui text-[13px] leading-relaxed text-[#f2e2b8]/92 sm:text-[13.5px]">
            <p>
              <strong className="text-[#fbf0c4]">Karam Beirut — The Dubai Mall</strong> respects your
              privacy and handles browsing preferences transparently, securely, and with discretion.
            </p>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                1. Strictly Necessary Storage
              </h3>
              <p>
                We store only essential local data required for the website to work safely, including
                your selected language, your in-progress booking details, and your cookie consent
                decision.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                2. Optional Categories &amp; Consent
              </h3>
              <p>
                Optional Analytics and Marketing cookies stay off by default and are never loaded
                before you explicitly grant permission. Accepting cookies applies solely to your
                cookie preferences and does not constitute acceptance of restaurant terms or
                conditions.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                3. Your Control
              </h3>
              <p>
                You may withdraw or update your consent at any time using the{" "}
                <strong className="text-[#fbf0c4]">Cookie Preferences</strong> link in the footer.
                The site remains fully functional if you reject optional cookies.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5 font-ui text-[13px] leading-relaxed text-[#f2e2b8]/92 sm:text-[13.5px]">
            <p>
              This policy explains how <strong className="text-[#fbf0c4]">Karam Beirut</strong> uses
              cookies and local storage on your device.
            </p>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                Essential Cookies — Always Active
              </h3>
              <p>
                Required for the basic and secure operation of the site, such as remembering your
                language preference, keeping your booking selections, and storing your privacy
                choice.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                Analytics Cookies — Optional
              </h3>
              <p>
                Help us understand how visitors interact with the website and improve speed and
                usability. Disabled until you opt in.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                Marketing Cookies — Optional
              </h3>
              <p>
                Support advertising and campaign measurement features, if used. Disabled until you
                opt in.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                Managing Your Preferences
              </h3>
              <p>
                Your choice is saved locally so you will not be asked again on every page. You can
                reopen this panel anytime via{" "}
                <strong className="text-[#fbf0c4]">Cookie Preferences</strong> in the footer.
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-end border-t border-white/15 pt-3.5">
          <button
            type="button"
            onClick={onClose}
            className="karam-gold-btn rounded-full px-5 py-2 font-ui text-[12.5px] font-bold tracking-[0.02em] text-[#1a1204] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConsentRowProps {
  icon: typeof Lock;
  title: string;
  description: string;
  checked: boolean;
  locked?: boolean;
  showDetails: boolean;
  onToggle?: () => void;
}

function ConsentCategoryRow({
  icon: Icon,
  title,
  description,
  checked,
  locked = false,
  showDetails,
  onToggle,
}: ConsentRowProps) {
  const activeStyle = checked
    ? "border-white/55 bg-[#080d0b]/52 shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_8px_22px_rgba(0,0,0,0.28)]"
    : "border-white/20 bg-white/[0.04] hover:border-white/38 hover:bg-white/[0.07]";

  const content = (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
            checked
              ? "border-[#e7c673]/65 bg-[#e7c673]/16 text-[#fbf0c4]"
              : "border-white/22 bg-white/[0.06] text-[#e8d5a1]/80"
          }`}
          aria-hidden="true"
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <div className="min-w-0 text-left">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-ui text-[13.5px] font-semibold tracking-[0.01em] text-[#fbf0c4] sm:text-[14px]">
              {title}
            </span>
            {locked && (
              <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#e7c673]">
                Always Active
              </span>
            )}
          </div>
          {showDetails && (
            <p className="mt-1 font-ui text-[12px] leading-snug text-[#f2e2b8]/80">
              {description}
            </p>
          )}
        </div>
      </div>

      <span className="mt-1 flex shrink-0 items-center">
        {locked ? (
          <Check className="h-4.5 w-4.5 text-[#e7c673]" strokeWidth={2.5} aria-hidden="true" />
        ) : showDetails ? (
          <span
            className={`flex h-6 w-11 items-center rounded-full border p-0.5 transition-colors duration-200 ${
              checked
                ? "border-[#f2d484]/85 bg-gradient-to-r from-[#c99d4a] to-[#f0d37b]"
                : "border-white/28 bg-black/35"
            }`}
            aria-hidden="true"
          >
            <span
              className={`h-4.5 w-4.5 rounded-full shadow-sm transition-transform duration-200 ${
                checked ? "translate-x-[18px] bg-[#1a1204]" : "translate-x-0 bg-[#fbf0c4]/85"
              }`}
            />
          </span>
        ) : checked ? (
          <Check className="h-4.5 w-4.5 text-[#fbf0c4]" strokeWidth={2.4} aria-hidden="true" />
        ) : (
          <span className="h-4 w-4 rounded-full border border-white/30" aria-hidden="true" />
        )}
      </span>
    </div>
  );

  if (locked) {
    return (
      <div className="karam-liquid-glass-inner rounded-[20px] border-white/32 bg-[#080d0b]/40 px-4 py-3 sm:px-4.5 sm:py-3.5">
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`w-full rounded-[20px] border px-4 py-3 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673] sm:px-4.5 sm:py-3.5 ${activeStyle}`}
    >
      {content}
    </button>
  );
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState<boolean>(() => getCookieConsent() === null);
  const [canDismiss, setCanDismiss] = useState<boolean>(false);
  const [customizing, setCustomizing] = useState<boolean>(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(() => {
    const saved = getCookieConsent();
    return saved ? saved.analytics : false;
  });
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(() => {
    const saved = getCookieConsent();
    return saved ? saved.marketing : false;
  });
  const [activePolicy, setActivePolicy] = useState<PolicyDialogType>(null);

  const openModalFromFooter = useCallback(() => {
    const saved = getCookieConsent();
    setAnalyticsEnabled(saved ? saved.analytics : false);
    setMarketingEnabled(saved ? saved.marketing : false);
    setCanDismiss(saved !== null);
    setCustomizing(true);
    setActivePolicy(null);
    setVisible(true);
  }, []);

  useEffect(() => onOpenCookiePreferences(openModalFromFooter), [openModalFromFooter]);

  // Lock page scroll while consent dialog is active so background stays anchored cleanly
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Allow Escape to close when visitor reopened Cookie Preferences (never bypasses first-time choice)
  useEffect(() => {
    if (!visible || !canDismiss || activePolicy) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [visible, canDismiss, activePolicy]);

  const handleAcceptAll = () => {
    setCookieConsent("accepted");
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setActivePolicy(null);
    setVisible(false);
  };

  const handleRejectOptional = () => {
    setCookieConsent("rejected");
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setActivePolicy(null);
    setVisible(false);
  };

  const handleSavePreferences = () => {
    setCustomCookieConsent({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setActivePolicy(null);
    setVisible(false);
  };

  const handleDismiss = () => {
    if (!canDismiss) return;
    setActivePolicy(null);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="karam-cookie-title"
        aria-describedby="karam-cookie-description"
        className="fixed inset-0 z-[10050] flex items-center justify-center bg-[#020806]/58 px-3.5 py-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-[4px] sm:px-5"
        onClick={canDismiss ? handleDismiss : undefined}
      >
        <div
          className="karam-liquid-glass karam-lightbox-enter relative max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-[30px] border-white/34 px-5 pt-5 pb-5 text-[#f4e4b5] shadow-[0_32px_80px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.44)] sm:max-w-[476px] sm:rounded-[34px] sm:px-7 sm:pt-6 sm:pb-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top bar matching reference's minimal header */}
          <div className="mb-3.5 flex items-center justify-between gap-3">
            {customizing && !canDismiss ? (
              <button
                type="button"
                onClick={() => setCustomizing(false)}
                className="inline-flex items-center gap-1 rounded-full py-1 pr-2 font-ui text-[12px] font-medium text-[#f2e2b8]/88 transition-colors hover:text-[#fbf0c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                Back
              </button>
            ) : (
              <div className="inline-flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e7c673]/50 bg-[#e7c673]/14 text-[#e7c673]"
                  aria-hidden="true"
                >
                  <Cookie className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
                <span className="font-display-serif text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#e7c673]">
                  Karam Beirut
                </span>
              </div>
            )}

            {canDismiss ? (
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close cookie preferences"
                className="karam-liquid-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#fbf0c4] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
              >
                <X className="h-4 w-4" strokeWidth={2.2} />
              </button>
            ) : (
              <span className="font-ui text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#f2e2b8]/60">
                Privacy
              </span>
            )}
          </div>

          {/* Title & intro copy */}
          <h2
            id="karam-cookie-title"
            className="font-display-serif text-[22px] leading-[1.18] font-bold tracking-[0.02em] text-[#fbf0c4] sm:text-[25px]"
          >
            Your Privacy Matters
          </h2>
          <p
            id="karam-cookie-description"
            className="mt-2 font-ui text-[12.5px] leading-relaxed text-[#f2e2b8]/88 sm:text-[13px]"
          >
            We use cookies to improve your browsing experience, understand website performance and
            provide a better experience. You can accept or reject optional cookies at any time.
          </p>

          {/* Stacked smoked translucent category rows matching visual reference */}
          <div className="mt-4 space-y-2.5 sm:mt-5">
            <ConsentCategoryRow
              icon={Lock}
              title="Essential Cookies"
              description="Required for the basic and secure operation of the site."
              checked
              locked
              showDetails={customizing}
            />
            <ConsentCategoryRow
              icon={BarChart3}
              title="Analytics Cookies"
              description="Help us understand how visitors use the site and improve performance."
              checked={analyticsEnabled}
              showDetails={customizing}
              onToggle={() => setAnalyticsEnabled((prev) => !prev)}
            />
            <ConsentCategoryRow
              icon={Megaphone}
              title="Marketing Cookies"
              description="Enable advertising and campaign measurement features, if used."
              checked={marketingEnabled}
              showDetails={customizing}
              onToggle={() => setMarketingEnabled((prev) => !prev)}
            />
          </div>

          {/* Action buttons: ACCEPT ALL (gold), REJECT OPTIONAL (outline glass), CUSTOMIZE */}
          <div className="mt-5 space-y-2.5 sm:mt-6">
            {customizing ? (
              <>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="karam-gold-btn w-full rounded-full px-5 py-3 font-ui text-[13px] font-bold uppercase tracking-[0.08em] text-[#1a1204] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4]"
                >
                  Save Preferences
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleRejectOptional}
                    className="karam-liquid-pill rounded-full px-3 py-2.5 font-ui text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#fbf0c4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
                  >
                    Reject Optional
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="karam-liquid-glass-inner rounded-full border-[#e7c673]/55 px-3 py-2.5 font-ui text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#fbf0c4] hover:border-[#fbf0c4]/80 hover:bg-[#e7c673]/16 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
                  >
                    Accept All
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="karam-gold-btn w-full rounded-full px-5 py-3 font-ui text-[13px] font-bold uppercase tracking-[0.08em] text-[#1a1204] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf0c4]"
                >
                  Accept All
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleRejectOptional}
                    className="karam-liquid-pill rounded-full px-3 py-2.5 font-ui text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#fbf0c4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
                  >
                    Reject Optional
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomizing(true)}
                    className="karam-liquid-glass-inner inline-flex items-center justify-center gap-1.5 rounded-full border-white/26 px-3 py-2.5 font-ui text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#f2e2b8] hover:border-[#e7c673]/60 hover:text-[#fbf0c4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#e7c673]" strokeWidth={2.2} aria-hidden="true" />
                    Customize
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Discreet policy links */}
          <p className="mt-4 text-center font-ui text-[11px] leading-relaxed text-[#e8d5a1]/75">
            Learn more in our{" "}
            <button
              type="button"
              onClick={() => setActivePolicy("privacy")}
              className="font-semibold text-[#fbf0c4] underline decoration-[#e7c673]/65 underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
            >
              Privacy Policy
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={() => setActivePolicy("cookies")}
              className="font-semibold text-[#fbf0c4] underline decoration-[#e7c673]/65 underline-offset-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e7c673]"
            >
              Cookie Policy
            </button>
            .
          </p>
        </div>
      </div>

      {activePolicy && (
        <PolicyModal type={activePolicy} onClose={() => setActivePolicy(null)} />
      )}
    </>
  );
}
