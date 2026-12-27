export interface SocialLinksConfig {
  /** Full WhatsApp URL or leave empty to fall back to `whatsappPhone` configuration. */
  whatsapp: string;
}

export interface LanguageOption {
  code: string;
  label: string;
  isConfigured: boolean;
}

export interface AboutSectionField {
  id: string;
  heading: string;
  content: string;
  isPlaceholder: boolean;
  configHint: string;
}

export interface LocationConfig {
  venueName: string;
  /** Exact level / mall placement shown on Google Maps */
  floorLabel: string;
  /** Full street/mall unit address verbatim from Google Maps listing */
  addressLine: string;
  /** Google Maps embed iframe URL (optional fallback when Maps JS key is unavailable) */
  mapEmbedUrl: string;
  /** Direct Google Maps directions URL */
  directionsUrl: string;
  /** Verified restaurant contact phone number for display/calling */
  contactPhone: string;
  /** Verified restaurant contact email */
  contactEmail: string;
  /** Official website URL */
  websiteUrl: string;
  openingHoursLabel: string;
  openingTime: string;
  dailyHours: string;
  rating: string;
  cuisineLabel: string;
  priceRange: string;
  highlight: string;
  accessibility: string;
  /** Default coordinates for The Dubai Mall (refined live via Places API New on mount) */
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface RestaurantConfig {
  name: string;
  mallSignageLabel: string;
  heroCtaLabel: string;
  featuredHeadingLead: string;
  featuredHeadingAccent: string;
  featuredSubtitle: string;
  openingLabel: string;
  openingTime: string;
  /**
   * Digits only with country code, no "+" or spaces.
   * Pre-populated from Karam Beirut Dubai Mall's listed Google Maps phone (+971 4 339 9789).
   * Replace with a dedicated mobile WhatsApp number if different.
   */
  whatsappPhone: string;
  whatsappReservationMessage: string;
  socialLinks: SocialLinksConfig;
  languages: LanguageOption[];
  aboutSections: AboutSectionField[];
  location: LocationConfig;
}

export interface BookingDishSelection {
  dishId: string;
  dishName: string;
  price?: string;
}

export interface WhatsAppBookingLabels {
  title: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  person: string;
  people: string;
  selectedDishes: string;
  message: string;
}

export interface WhatsAppBookingPayload {
  customerName: string;
  customerPhone: string;
  bookingDate?: string;
  bookingTime?: string;
  guestCount: number;
  selectedDishes: BookingDishSelection[];
  message?: string;
  labels?: WhatsAppBookingLabels;
}

export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: "Karam Beirut",
  mallSignageLabel: "The Dubai Mall",
  heroCtaLabel: "Explore Menu",
  featuredHeadingLead: "FEATURED",
  featuredHeadingAccent: "DISHES",
  featuredSubtitle: "A selection of our most loved dishes",
  openingLabel: "Open",
  openingTime: "09:00–00:00",
  // Verified from the provided Google Maps listing (+971 4 339 9789).
  // Update with a dedicated mobile WhatsApp number if the branch uses a separate line.
  whatsappPhone: "97143399789",
  whatsappReservationMessage:
    "Hello Karam Beirut (The Dubai Mall), I would like to make a reservation.",
  socialLinks: {
    // Leave empty so SocialLinks automatically routes through `whatsappPhone`
    whatsapp: "",
  },
  languages: [
    { code: "en", label: "English", isConfigured: true },
    { code: "ar", label: "العربية", isConfigured: true },
  ],
  aboutSections: [
    {
      id: "introduction",
      heading: "Restaurant Introduction",
      content:
        "Karam Beirut at The Dubai Mall is an acclaimed Lebanese restaurant rated 4.7 stars, offering authentic mezze, charcoal-grilled specialties, fresh pastries, and warm Lebanese hospitality.",
      isPlaceholder: false,
      configHint: "Official overview based on the verified Google Maps listing.",
    },
    {
      id: "location-highlight",
      heading: "Burj Khalifa & Fountain Views",
      content:
        "Located on the Lower Ground Floor (LG) of The Dubai Mall along Financial Center Street, right next to the Burj Khalifa, with inviting terrace seating overlooking the iconic Dubai Fountain.",
      isPlaceholder: false,
      configHint: "Verified from the Google Maps listing and Dubai Mall directory.",
    },
    {
      id: "hours-pricing",
      heading: "Hours, Pricing & Accessibility",
      content:
        "Open daily from 09:00 until 00:00 (midnight). Average spend ranges between 50 and 300 AED per person, with wheelchair-accessible seating and entrance.",
      isPlaceholder: false,
      configHint: "Verified from the Google Maps listing and Dubai Mall directory.",
    },
  ],
  location: {
    venueName: "Karam Beirut — The Dubai Mall",
    floorLabel: "Lower Ground Floor (LG) · The Dubai Mall",
    addressLine:
      "Financial Center Street, Along Sheikh Zayed Road, Next to Burj Khalifa - The Dubai Mall - Financial Ctr St - Dubai - United Arab Emirates",
    mapEmbedUrl: "",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Karam+Beirut+The+Dubai+Mall+Dubai+United+Arab+Emirates",
    contactPhone: "+971 4 339 9789",
    contactEmail: "kb.dxbmall@hhh-me.com",
    websiteUrl: "https://www.karambeirut.ae",
    openingHoursLabel: "Open Daily",
    openingTime: "09:00 – 00:00",
    dailyHours: "Monday – Sunday · 09:00 – 00:00 (Midnight)",
    rating: "4.7",
    cuisineLabel: "Lebanese Restaurant",
    priceRange: "50 – 300 AED",
    highlight: "Burj Khalifa & Fountain Views",
    accessibility: "Wheelchair accessible",
    coordinates: {
      lat: 25.1975,
      lng: 55.2791,
    },
  },
};

export interface WhatsAppResult {
  opened: boolean;
  url?: string;
  reason?: string;
}

/** Parse a menu price string such as "67,00 AED" into a numeric value (67). */
export function parseAedPrice(priceStr: string): number {
  const cleaned = priceStr.replace(/[^\d.,]/g, "");
  if (!cleaned) return 0;

  let normalized = cleaned;
  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");

  if (hasComma && hasDot) {
    // Use whichever separator appears last as the decimal separator
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      normalized = cleaned.replace(/,/g, "");
    }
  } else if (hasComma) {
    normalized = cleaned.replace(",", ".");
  }

  const value = Number.parseFloat(normalized);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100) / 100;
}

/** Format numeric AED total matching the menu's comma decimal style (e.g., "134,00 AED"). */
export function formatAedTotal(value: number): string {
  const safe = Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : 0;
  return `${safe.toFixed(2).replace(".", ",")} AED`;
}

export function buildWhatsAppUrl(phoneNumber: string, messageText: string): string | null {
  const cleaned = phoneNumber.replace(/[^\d]/g, "");
  if (!cleaned) return null;
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(messageText)}`;
}

export function openWhatsAppReservation(phoneNumber: string): WhatsAppResult {
  const url = buildWhatsAppUrl(phoneNumber, RESTAURANT_CONFIG.whatsappReservationMessage);
  if (!url) {
    return {
      opened: false,
      reason:
        "WhatsApp reservation phone number is not configured yet. Add digits to `whatsappPhone` in src/data/restaurant.ts.",
    };
  }
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return { opened: true, url };
}

export function buildWhatsAppBookingMessage(payload: WhatsAppBookingPayload): string {
  const guests = Math.max(1, Math.floor(payload.guestCount || 1));
  const labels: WhatsAppBookingLabels = payload.labels ?? {
    title: `${RESTAURANT_CONFIG.name} (${RESTAURANT_CONFIG.mallSignageLabel})`,
    name: "Name",
    phone: "Phone",
    date: "Date",
    time: "Time",
    guests: "Guests",
    person: "person",
    people: "people",
    selectedDishes: "Selected Dishes",
    message: "Message",
  };
  const lines: string[] = [
    `*${labels.title}*`,
    "",
    `${labels.name}: ${payload.customerName.trim()}`,
    `${labels.phone}: ${payload.customerPhone.trim()}`,
  ];

  if (payload.bookingDate && payload.bookingDate.trim()) {
    lines.push(`${labels.date}: ${payload.bookingDate.trim()}`);
  }
  if (payload.bookingTime && payload.bookingTime.trim()) {
    lines.push(`${labels.time}: ${payload.bookingTime.trim()}`);
  }

  lines.push(`${labels.guests}: ${guests} ${guests === 1 ? labels.person : labels.people}`);

  if (payload.selectedDishes.length > 0) {
    lines.push("", `${labels.selectedDishes}:`);
    for (const dish of payload.selectedDishes) {
      lines.push(
        dish.price ? `- ${dish.dishName} (${dish.price})` : `- ${dish.dishName}`
      );
    }
  }

  if (payload.message && payload.message.trim()) {
    lines.push("", `${labels.message}:`, payload.message.trim());
  }

  return lines.join("\n");
}

export function openWhatsAppBooking(
  phoneNumber: string,
  payload: WhatsAppBookingPayload
): WhatsAppResult {
  const messageText = buildWhatsAppBookingMessage(payload);
  const url = buildWhatsAppUrl(phoneNumber, messageText);
  if (!url) {
    return {
      opened: false,
      reason:
        "WhatsApp phone number is not configured yet. Add digits to `whatsappPhone` in src/data/restaurant.ts.",
    };
  }
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return { opened: true, url };
}
