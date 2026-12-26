import { RESTAURANT_CONFIG, buildWhatsAppUrl } from "../data/restaurant";
import { useI18n } from "../i18n/I18nContext";

interface SocialLinksProps {
  size?: "sm" | "md";
  onUnconfiguredAction: (title: string, message: string) => void;
}

export function SocialLinks({ size = "md", onUnconfiguredAction }: SocialLinksProps) {
  const { t } = useI18n();
  const btnSize = size === "sm" ? "h-9 w-9" : "h-10 w-10 sm:h-11 sm:w-11";
  const iconSize = size === "sm" ? "h-5 w-5" : "h-5 w-5 sm:h-[22px] sm:w-[22px]";

  const directUrl = RESTAURANT_CONFIG.socialLinks.whatsapp.trim();
  const whatsappUrl =
    directUrl ||
    buildWhatsAppUrl(
      RESTAURANT_CONFIG.whatsappPhone,
      t.booking.defaultReservationMsg
    );

  const iconSvg = (
    <svg viewBox="0 0 24 24" className={iconSize} fill="currentColor" aria-hidden="true">
      <path d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 1.89.54 3.74 1.56 5.33L2.4 21.8l4.6-1.33A9.76 9.76 0 0 0 12 21.8c5.41 0 9.8-4.39 9.8-9.8S17.41 2.2 12 2.2Zm0 17.85a8.02 8.02 0 0 1-4.1-1.13l-.29-.18-2.73.79.79-2.66-.19-.31A8.02 8.02 0 1 1 12 20.05Zm4.41-6.01c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );

  if (whatsappUrl) {
    return (
      <div className="flex items-center justify-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.meta.whatsAppAria}
          className={`karam-social-btn flex ${btnSize} items-center justify-center rounded-full`}
        >
          {iconSvg}
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center">
      <button
        type="button"
        onClick={() =>
          onUnconfiguredAction(
            "WhatsApp Not Configured",
            "Add your verified WhatsApp phone number to `whatsappPhone` in src/data/restaurant.ts."
          )
        }
        aria-label={t.meta.whatsAppAria}
        className={`karam-social-btn flex ${btnSize} items-center justify-center rounded-full`}
      >
        {iconSvg}
      </button>
    </div>
  );
}
