export interface UiTranslations {
  meta: {
    title: string;
    brandName: string;
    mallLabel: string;
    returnHomeAria: string;
    whatsAppAria: string;
    close: string;
  };
  nav: {
    home: string;
    menu: string;
    about: string;
    gallery: string;
    location: string;
    booking: string;
    bookViaWhatsApp: string;
    openMenuAria: string;
    closeMenuAria: string;
    siteMenuAria: string;
    primaryPagesAria: string;
  };
  langSelector: {
    buttonAria: string;
    menuButtonLabel: string;
  };
  hero: {
    heroAria: string;
    exploreMenu: string;
    featuredLead: string;
    featuredAccent: string;
    featuredSubtitle: string;
    openLabel: string;
    openingHoursAria: string;
    photoLabel: (index: number, total: number) => string;
    zoomImageAria: (index: number) => string;
    exteriorAlt: string;
    fountainAlt: string;
  };
  menu: {
    ourWord: string;
    menuWord: string;
    subtitleLine1: string;
    subtitleLine2: string;
    categoriesAria: string;
    viewPhotoAria: (name: string) => string;
    rights: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    openImageAria: (alt: string) => string;
    exteriorCaption: string;
    selectionCaption: (index: number) => string;
  };
  lightbox: {
    viewerAria: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
  about: {
    aboutLead: string;
    restaurantAccent: string;
    bookViaWhatsApp: string;
    exploreMenu: string;
    emblemAlt: string;
    exteriorAlt: string;
    introHeading: string;
    introBody: string;
    viewHeading: string;
    viewBody: string;
    hoursHeading: string;
    hoursBody: string;
  };
  location: {
    title: string;
    venueName: string;
    floorLabel: string;
    highlight: string;
    cuisineLabel: string;
    accessibility: string;
    addressLine: string;
    dailyHoursLabel: string;
    priceRange: string;
    rating: string;
    cuisine: string;
    lebanese: string;
    dailyHours: string;
    avgSpend: string;
    address: string;
    openingHours: string;
    telephone: string;
    whatsapp: string;
    chatDirectly: string;
    email: string;
    getDirections: string;
    bookOrderWhatsApp: string;
    howToGetThere: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
    interactiveMapLabel: string;
    fullMap: string;
  };
  booking: {
    bookWord: string;
    nowWord: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    guestsLabel: string;
    decreaseGuestsAria: string;
    increaseGuestsAria: string;
    person: string;
    people: string;
    selectedDishes: string;
    clearAll: string;
    removeDishAria: (name: string) => string;
    chooseDishes: string;
    editDishes: string;
    chooseDishesHint: string;
    messageLabel: string;
    messageHint: string;
    messagePlaceholder: string;
    sendWhatsApp: string;
    errorName: string;
    errorPhone: string;
    openingNotice: string;
    tapIfNeeded: string;
    whatsAppTitle: string;
    whatsAppName: string;
    whatsAppPhone: string;
    whatsAppGuests: string;
    whatsAppDishes: string;
    whatsAppMessage: string;
    defaultReservationMsg: string;
  };
  chooseDishes: {
    chooseWord: string;
    dishesWord: string;
    subtitle: string;
    backToBooking: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    categoriesAria: string;
    noMatches: string;
    showAll: string;
    tapToSelect: string;
    oneSelected: string;
    manySelected: string;
    addedAuto: string;
    done: string;
    clear: string;
  };
  errorBoundary: {
    message: string;
    reload: string;
  };
  pwa: {
    installApp: string;
    installOnIOS: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    offlineNotice: string;
  };
}

export const EN_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "Karam Beirut — The Dubai Mall",
    brandName: "Karam Beirut",
    mallLabel: "The Dubai Mall",
    returnHomeAria: "Return to Karam Beirut homepage",
    whatsAppAria: "Karam Beirut on WhatsApp",
    close: "Close",
  },
  nav: {
    home: "Home",
    menu: "Menu",
    about: "About the Restaurant",
    gallery: "Gallery",
    location: "Location",
    booking: "Booking",
    bookViaWhatsApp: "Book via WhatsApp",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    siteMenuAria: "Site navigation menu",
    primaryPagesAria: "Primary pages",
  },
  langSelector: {
    buttonAria: "Select language",
    menuButtonLabel: "Language / Idioma",
  },
  hero: {
    heroAria: "Karam Beirut Hero",
    exploreMenu: "Explore Menu",
    featuredLead: "FEATURED",
    featuredAccent: "DISHES",
    featuredSubtitle: "A selection of our most loved dishes",
    openLabel: "Open",
    openingHoursAria: "Opening Hours and WhatsApp",
    photoLabel: (i, total) => `Photograph ${i} of ${total}`,
    zoomImageAria: (i) => `Enlarge image ${i}`,
    exteriorAlt: "Karam Beirut restaurant exterior and outdoor terrace at The Dubai Mall",
    fountainAlt: "Dubai nighttime fountain show and illuminated skyline",
  },
  menu: {
    ourWord: "Our",
    menuWord: "Menu",
    subtitleLine1: "A culinary journey of authentic",
    subtitleLine2: "Lebanese flavors",
    categoriesAria: "Menu categories",
    viewPhotoAria: (name) => `View ${name} photograph`,
    rights: "© 2026 Karam Beirut. All rights reserved.",
  },
  gallery: {
    title: "GALLERY",
    subtitle: "Tap any photograph to view full size.",
    openImageAria: (alt) => `Open gallery image: ${alt}`,
    exteriorCaption: "Karam Beirut — The Dubai Mall Exterior & Terrace",
    selectionCaption: (i) => `Featured Culinary Selection ${i}`,
  },
  lightbox: {
    viewerAria: "Dish photograph viewer",
    closeAria: "Close photograph viewer",
    prevAria: "Previous photograph",
    nextAria: "Next photograph",
  },
  about: {
    aboutLead: "ABOUT THE",
    restaurantAccent: "RESTAURANT",
    bookViaWhatsApp: "Book via WhatsApp",
    exploreMenu: "Explore Menu",
    emblemAlt: "Karam Beirut emblem",
    exteriorAlt: "Karam Beirut storefront and outdoor terrace at The Dubai Mall",
    introHeading: "Restaurant Introduction",
    introBody:
      "Karam Beirut at The Dubai Mall is an acclaimed Lebanese restaurant rated 4.7 stars, offering authentic mezze, charcoal-grilled specialties, fresh pastries, and warm Lebanese hospitality.",
    viewHeading: "Burj Khalifa & Fountain Views",
    viewBody:
      "Located on the Lower Ground Floor (LG) of The Dubai Mall along Financial Center Street, right next to the Burj Khalifa, with inviting terrace seating overlooking the iconic Dubai Fountain.",
    hoursHeading: "Hours, Pricing & Accessibility",
    hoursBody:
      "Open daily from 09:00 until 00:00 (midnight). Average spend ranges between 50 and 300 AED per person, with wheelchair-accessible seating and entrance.",
  },
  location: {
    title: "LOCATION",
    venueName: "Karam Beirut — The Dubai Mall",
    floorLabel: "Lower Ground Floor (LG) · The Dubai Mall",
    highlight: "Burj Khalifa & Fountain Views",
    cuisineLabel: "Lebanese Restaurant",
    accessibility: "Wheelchair accessible",
    addressLine:
      "Financial Center Street, Along Sheikh Zayed Road, Next to Burj Khalifa - The Dubai Mall - Financial Ctr St - Dubai - United Arab Emirates",
    dailyHoursLabel: "Monday – Sunday · 09:00 – 00:00 (Midnight)",
    priceRange: "50 – 300 AED",
    rating: "Rating",
    cuisine: "Cuisine",
    lebanese: "Lebanese",
    dailyHours: "Daily Hours",
    avgSpend: "Avg. Spend",
    address: "Address",
    openingHours: "Opening Hours",
    telephone: "Telephone",
    whatsapp: "WhatsApp",
    chatDirectly: "Chat directly",
    email: "Email",
    getDirections: "Get Directions on Google Maps",
    bookOrderWhatsApp: "Book / Order via WhatsApp",
    howToGetThere: "How to Get There",
    step1Title: "1. BY ROAD & ENTRANCE",
    step1Body:
      "Take Financial Center Street along Sheikh Zayed Road next to the Burj Khalifa and enter The Dubai Mall.",
    step2Title: "2. INSIDE THE MALL",
    step2Body:
      "Head down to the Lower Ground Floor (LG) and follow signs toward the Waterfront Promenade & Dubai Fountain.",
    step3Title: "3. ARRIVAL & TERRACE",
    step3Body:
      "Look for the Karam Beirut emerald-and-gold storefront with wheelchair-accessible indoor seating and Burj Khalifa terrace views.",
    interactiveMapLabel: "INTERACTIVE MAP · THE DUBAI MALL",
    fullMap: "Full Map",
  },
  booking: {
    bookWord: "Book",
    nowWord: "Now",
    subtitle:
      "Fill in your details, pick your favorite dishes, and send your message straight to WhatsApp.",
    nameLabel: "Your Name *",
    namePlaceholder: "Full name",
    phoneLabel: "Phone / WhatsApp Number *",
    phonePlaceholder: "+971 50 000 0000",
    guestsLabel: "Number of Guests *",
    decreaseGuestsAria: "Decrease guests",
    increaseGuestsAria: "Increase guests",
    person: "person",
    people: "people",
    selectedDishes: "Selected Dishes",
    clearAll: "Clear all",
    removeDishAria: (name) => `Remove ${name}`,
    chooseDishes: "Choose Dishes",
    editDishes: "Choose Dishes (Edit Selection)",
    chooseDishesHint: "Tap Choose Dishes to pick all the plates and drinks you want.",
    messageLabel: "Your Message",
    messageHint:
      "Write how many of each dish you want, how you prefer it, and any requests.",
    messagePlaceholder:
      "e.g., 2 Hummus, 1 Mix Grill, 3 Fresh Orange Juices — terrace table for 4 people.",
    sendWhatsApp: "Send via WhatsApp",
    errorName: "Please enter your name.",
    errorPhone: "Please enter a valid phone or WhatsApp number.",
    openingNotice: "Opening WhatsApp with your message to",
    tapIfNeeded: "Tap here if needed.",
    whatsAppTitle: "Karam Beirut (The Dubai Mall)",
    whatsAppName: "Name",
    whatsAppPhone: "Phone",
    whatsAppGuests: "Guests",
    whatsAppDishes: "Selected Dishes",
    whatsAppMessage: "Message",
    defaultReservationMsg:
      "Hello Karam Beirut (The Dubai Mall), I would like to make a reservation.",
  },
  chooseDishes: {
    chooseWord: "Choose",
    dishesWord: "Dishes",
    subtitle: "Tap every dish you want to include in your WhatsApp message.",
    backToBooking: "Back to Booking",
    searchPlaceholder: "Search dishes...",
    clearSearchAria: "Clear search",
    categoriesAria: "Dish categories",
    noMatches: "No dishes matched",
    showAll: "Show All Dishes",
    tapToSelect: "Tap dishes to select",
    oneSelected: "1 dish selected",
    manySelected: "dishes selected",
    addedAuto: "Added automatically to your booking",
    done: "Done",
    clear: "Clear",
  },
  errorBoundary: {
    message: "Something went wrong while loading this page. Please reload to continue.",
    reload: "Reload Page",
  },
  pwa: {
    installApp: "Install App",
    installOnIOS: "Add to Home Screen",
    iosTitle: "Install on iPhone / iPad",
    iosStep1: "1. Tap the Share button in Safari.",
    iosStep2: "2. Choose Add to Home Screen.",
    offlineNotice: "Offline mode — showing saved photos & menu",
  },
};

export const AR_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "كرم بيروت — دبي مول",
    brandName: "كرم بيروت",
    mallLabel: "دبي مول",
    returnHomeAria: "العودة إلى الصفحة الرئيسية لكرم بيروت",
    whatsAppAria: "كرم بيروت عبر واتساب",
    close: "إغلاق",
  },
  nav: {
    home: "الرئيسية",
    menu: "القائمة",
    about: "عن المطعم",
    gallery: "المعرض",
    location: "الموقع",
    booking: "الحجز",
    bookViaWhatsApp: "احجز عبر واتساب",
    openMenuAria: "فتح قائمة التنقل",
    closeMenuAria: "إغلاق قائمة التنقل",
    siteMenuAria: "قائمة الموقع",
    primaryPagesAria: "الصفحات الرئيسية",
  },
  langSelector: {
    buttonAria: "اختر اللغة",
    menuButtonLabel: "اللغة / Language",
  },
  hero: {
    heroAria: "الواجهة الرئيسية لمطعم كرم بيروت",
    exploreMenu: "استكشف القائمة",
    featuredLead: "أطباقنا",
    featuredAccent: "المميزة",
    featuredSubtitle: "مجموعة مختارة من أشهى أطباقنا",
    openLabel: "مفتوح",
    openingHoursAria: "أوقات العمل وواتساب",
    photoLabel: (i, total) => `صورة ${i} من ${total}`,
    zoomImageAria: (i) => `تكبير الصورة ${i}`,
    exteriorAlt: "واجهة مطعم كرم بيروت والشرفة الخارجية في دبي مول",
    fountainAlt: "عرض نافورة دبي الليلي وأفق المدينة المضيء",
  },
  menu: {
    ourWord: "قائمتنا",
    menuWord: "الشهيّة",
    subtitleLine1: "رحلة طهي أصيلة مع",
    subtitleLine2: "أشهى النكهات اللبنانية",
    categoriesAria: "أقسام القائمة",
    viewPhotoAria: (name) => `عرض صورة ${name}`,
    rights: "© 2026 كرم بيروت. جميع الحقوق محفوظة.",
  },
  gallery: {
    title: "المعرض",
    subtitle: "اضغط على أي صورة لعرضها بالحجم الكامل.",
    openImageAria: (alt) => `فتح صورة المعرض: ${alt}`,
    exteriorCaption: "كرم بيروت — واجهة وشرفة دبي مول",
    selectionCaption: (i) => `تشكيلة طهي مميزة ${i}`,
  },
  lightbox: {
    viewerAria: "عارض صور الأطباق",
    closeAria: "إغلاق عارض الصور",
    prevAria: "الصورة السابقة",
    nextAria: "الصورة التالية",
  },
  about: {
    aboutLead: "عن",
    restaurantAccent: "المطعم",
    bookViaWhatsApp: "احجز عبر واتساب",
    exploreMenu: "استكشف القائمة",
    emblemAlt: "شعار كرم بيروت",
    exteriorAlt: "واجهة مطعم كرم بيروت والشرفة الخارجية في دبي مول",
    introHeading: "نبذة عن المطعم",
    introBody:
      "مطعم كرم بيروت في دبي مول هو مطعم لبناني مرموق بتقييم 4.7 نجوم، يقدم أشهى المازات اللبنانية والمشاوي على الفحم والمعجنات الطازجة بضيافة لبنانية دافئة.",
    viewHeading: "إطلالة برج خليفة والنافورة",
    viewBody:
      "يقع في الطابق الأرضي السفلي (LG) في دبي مول على شارع المركز المالي بجانب برج خليفة، مع جلسات شرفة مطلة على نافورة دبي.",
    hoursHeading: "ساعات العمل والأسعار وسهولة الوصول",
    hoursBody:
      "مفتوح يومياً من الساعة 09:00 حتى 00:00 (منتصف الليل). متوسط الإنفاق بين 50 و300 درهم إماراتي للشخص، مع مداخل مناسبة للكراسي المتحركة.",
  },
  location: {
    title: "الموقع",
    venueName: "كرم بيروت — دبي مول",
    floorLabel: "الطابق الأرضي السفلي (LG) · دبي مول",
    highlight: "إطلالات برج خليفة والنافورة",
    cuisineLabel: "مطعم لبناني",
    accessibility: "مناسب للكراسي المتحركة",
    addressLine:
      "شارع المركز المالي، على امتداد شارع الشيخ زايد، بجانب برج خليفة - دبي مول - دبي - الإمارات العربية المتحدة",
    dailyHoursLabel: "الإثنين – الأحد · 09:00 – 00:00 (منتصف الليل)",
    priceRange: "50 – 300 درهم",
    rating: "التقييم",
    cuisine: "المطبخ",
    lebanese: "لبناني",
    dailyHours: "ساعات العمل",
    avgSpend: "متوسط السعر",
    address: "العنوان",
    openingHours: "أوقات العمل",
    telephone: "الهاتف",
    whatsapp: "واتساب",
    chatDirectly: "تحدث مباشرة",
    email: "البريد الإلكتروني",
    getDirections: "الاتجاهات عبر خرائط جوجل",
    bookOrderWhatsApp: "الحجز / الطلب عبر واتساب",
    howToGetThere: "كيفية الوصول",
    step1Title: "1. الطريق والمدخل",
    step1Body: "اسلك شارع المركز المالي على امتداد شارع الشيخ زايد بجانب برج خليفة وادخل إلى دبي مول.",
    step2Title: "2. داخل المول",
    step2Body: "اتجه إلى الطابق الأرضي السفلي (LG) واتبع اللوحات نحو الواجهة المائية ونافورة دبي.",
    step3Title: "3. الوصول والشرفة",
    step3Body: "ابحث عن واجهة كرم بيروت الزمردية والذهبية ذات المقاعد المريحة والشرفة المطلة على برج خليفة.",
    interactiveMapLabel: "خريطة تفاعلية · دبي مول",
    fullMap: "الخريطة الكاملة",
  },
  booking: {
    bookWord: "احجز",
    nowWord: "الآن",
    subtitle: "أدخل بياناتك واختر أطباقك المفضلة وأرسل رسالتك مباشرة عبر واتساب.",
    nameLabel: "الاسم الكامل *",
    namePlaceholder: "الاسم الكامل",
    phoneLabel: "رقم الهاتف / واتساب *",
    phonePlaceholder: "+971 50 000 0000",
    guestsLabel: "عدد الضيوف *",
    decreaseGuestsAria: "تقليل عدد الضيوف",
    increaseGuestsAria: "زيادة عدد الضيوف",
    person: "شخص",
    people: "أشخاص",
    selectedDishes: "الأطباق المختارة",
    clearAll: "مسح الكل",
    removeDishAria: (name) => `إزالة ${name}`,
    chooseDishes: "اختيار الأطباق",
    editDishes: "اختيار الأطباق (تعديل)",
    chooseDishesHint: "اضغط على اختيار الأطباق لتحديد جميع الأطباق والمشروبات التي ترغب بها.",
    messageLabel: "رسالتك",
    messageHint: "اكتب الكمية المطلوبة من كل طبق وطريقة التحضير وأي طلبات خاصة.",
    messagePlaceholder: "مثال: 2 حمص، 1 مشاوي مشكلة، 3 عصير برتقال — طاولة خارجية لـ 4 أشخاص.",
    sendWhatsApp: "إرسال عبر واتساب",
    errorName: "يرجى إدخال اسمك.",
    errorPhone: "يرجى إدخال رقم هاتف أو واتساب صحيح.",
    openingNotice: "جاري فتح واتساب مع رسالتك إلى",
    tapIfNeeded: "اضغط هنا إذا لم يفتح.",
    whatsAppTitle: "كرم بيروت (دبي مول)",
    whatsAppName: "الاسم",
    whatsAppPhone: "الهاتف",
    whatsAppGuests: "عدد الضيوف",
    whatsAppDishes: "الأطباق المختارة",
    whatsAppMessage: "الرسالة",
    defaultReservationMsg: "مرحباً كرم بيروت (دبي مول)، أود القيام بحجز طاولة.",
  },
  chooseDishes: {
    chooseWord: "اختيار",
    dishesWord: "الأطباق",
    subtitle: "اضغط على كل طبق ترغب في إضافته إلى رسالة واتساب.",
    backToBooking: "العودة إلى الحجز",
    searchPlaceholder: "ابحث عن طبق...",
    clearSearchAria: "مسح البحث",
    categoriesAria: "أقسام الأطباق",
    noMatches: "لا توجد نتائج مطابقة لـ",
    showAll: "عرض جميع الأطباق",
    tapToSelect: "اضغط لاختيار الأطباق",
    oneSelected: "تم اختيار طبق واحد",
    manySelected: "أطباق مختارة",
    addedAuto: "تُضاف تلقائياً إلى حجزك",
    done: "تم",
    clear: "مسح",
  },
  errorBoundary: {
    message: "حدث خطأ أثناء تحميل الصفحة. يرجى إعادة التحميل للمتابعة.",
    reload: "إعادة تحميل الصفحة",
  },
  pwa: {
    installApp: "تثبيت التطبيق",
    installOnIOS: "إضافة إلى الشاشة الرئيسية",
    iosTitle: "التثبيت على iPhone / iPad",
    iosStep1: "1. اضغط على زر المشاركة في Safari.",
    iosStep2: "2. اختر إضافة إلى الشاشة الرئيسية.",
    offlineNotice: "وضع عدم الاتصال — عرض القائمة والصور المحفوظة",
  },
};

export const AR_LB_TRANSLATIONS: UiTranslations = {
  meta: {
    title: "كرم بيروت — دبي مول",
    brandName: "كرم بيروت",
    mallLabel: "دبي مول",
    returnHomeAria: "ارجع عالصفحة الرئيسية لكرم بيروت",
    whatsAppAria: "كرم بيروت عالواتساب",
    close: "سكّر",
  },
  nav: {
    home: "الرئيسية",
    menu: "المينيو",
    about: "عن المطعم",
    gallery: "الصور",
    location: "الموقع",
    booking: "الحجز",
    bookViaWhatsApp: "احجز عالواتساب",
    openMenuAria: "افتح القائمة",
    closeMenuAria: "سكّر القائمة",
    siteMenuAria: "قائمة الموقع",
    primaryPagesAria: "الصفحات الأساسية",
  },
  langSelector: {
    buttonAria: "اختار اللغة",
    menuButtonLabel: "اللغة / Language",
  },
  hero: {
    heroAria: "الواجهة الرئيسية لمطعم كرم بيروت",
    exploreMenu: "شوف المينيو",
    featuredLead: "أطباقنا",
    featuredAccent: "المميّزة",
    featuredSubtitle: "تشكيلة من أطيب الأطباق يلّي بحبوها ضيوفنا",
    openLabel: "فاتح",
    openingHoursAria: "أوقات الشغل والواتساب",
    photoLabel: (i, total) => `صورة ${i} من ${total}`,
    zoomImageAria: (i) => `كبّر الصورة ${i}`,
    exteriorAlt: "واجهة مطعم كرم بيروت والتراس برّا بدبي مول",
    fountainAlt: "عرض نافورة دبي بالليل ومنظر البلد المضي",
  },
  menu: {
    ourWord: "المينيو",
    menuWord: "تبعنا",
    subtitleLine1: "مشوار أكل لبناني أصيل",
    subtitleLine2: "ونكهات ما بتتنسى",
    categoriesAria: "أقسام المينيو",
    viewPhotoAria: (name) => `شوف صورة ${name}`,
    rights: "© 2026 كرم بيروت. كل الحقوق محفوظة.",
  },
  gallery: {
    title: "الصور",
    subtitle: "اكبس على أي صورة لتشوفها بحجمها الكامل.",
    openImageAria: (alt) => `افتح صورة المعرض: ${alt}`,
    exteriorCaption: "كرم بيروت — واجهة وتراس دبي مول",
    selectionCaption: (i) => `تشكيلة أكل مميّزة ${i}`,
  },
  lightbox: {
    viewerAria: "عارض صور الأطباق",
    closeAria: "سكّر عارض الصور",
    prevAria: "الصورة اللي قبل",
    nextAria: "الصورة اللي بعد",
  },
  about: {
    aboutLead: "عن",
    restaurantAccent: "المطعم",
    bookViaWhatsApp: "احجز عالواتساب",
    exploreMenu: "شوف المينيو",
    emblemAlt: "شعار كرم بيروت",
    exteriorAlt: "واجهة مطعم كرم بيروت والتراس برّا بدبي مول",
    introHeading: "تعرّف عالمطعم",
    introBody:
      "مطعم كرم بيروت بدبي مول مطعم لبناني معروف بتقييم 4.7 نجوم، منقدّم فيه أطيب المازا اللبنانية والمشاوي عالفحم والمعجّنات الطازة بضيافة لبنانية دافية متل البيت.",
    viewHeading: "إطلالة برج خليفة والنافورة",
    viewBody:
      "موجودين بالطابق الأرضي السفلي (LG) بدبي مول عشارع المركز المالي حد برج خليفة، ومعنا قعدة تراس بتشرح القلب بتطل دغري عنافورة دبي.",
    hoursHeading: "أوقات الدوام، الأسعار وسهولة الدخول",
    hoursBody:
      "فاتحين كل يوم من الـ 09:00 للـ 00:00 (نص الليل). معدّل الصرف بين 50 و300 درهم للشخص، والمدخل والقعدات مهيّأة للكراسي المتحركة.",
  },
  location: {
    title: "الموقع",
    venueName: "كرم بيروت — دبي مول",
    floorLabel: "الطابق الأرضي السفلي (LG) · دبي مول",
    highlight: "إطلالة عابرج خليفة والنافورة",
    cuisineLabel: "مطعم لبناني",
    accessibility: "مهيّأ للكراسي المتحركة",
    addressLine:
      "شارع المركز المالي، عشارع الشيخ زايد، حد برج خليفة - دبي مول - دبي - الإمارات العربية المتحدة",
    dailyHoursLabel: "الإثنين – الأحد · 09:00 – 00:00 (نص الليل)",
    priceRange: "50 – 300 درهم",
    rating: "التقييم",
    cuisine: "الأكل",
    lebanese: "لبناني",
    dailyHours: "الدوام اليومي",
    avgSpend: "معدّل الصرف",
    address: "العنوان",
    openingHours: "أوقات الفتح",
    telephone: "التلفون",
    whatsapp: "واتساب",
    chatDirectly: "احكينا دغري",
    email: "الإيميل",
    getDirections: "دلّني عخرايط غوغل",
    bookOrderWhatsApp: "احجز / اطلب عالواتساب",
    howToGetThere: "كيف بتوصل لعندنا",
    step1Title: "1. الطريق والمدخل",
    step1Body: "خود شارع المركز المالي عشارع الشيخ زايد حد برج خليفة وفوت عادبي مول.",
    step2Title: "2. جوّات المول",
    step2Body: "انزل عالطابق الأرضي السفلي (LG) وتابع اللوحات باتجاه الواجهة المائية ونافورة دبي.",
    step3Title: "3. الوصول والتراس",
    step3Body: "دوّر عواجهة كرم بيروت الخضرا والدهبية مع قعدات مريحة والتراس يلّي بيطل عابرج خليفة.",
    interactiveMapLabel: "خريطة تفاعلية · دبي مول",
    fullMap: "الخريطة الكاملة",
  },
  booking: {
    bookWord: "احجز",
    nowWord: "هلّق",
    subtitle: "عبّي معلوماتك، نقّي أطباقك يلّي بتحبها، وابعت رسالتك دغري عالواتساب.",
    nameLabel: "اسمك الكامل *",
    namePlaceholder: "اكتب اسمك الكامل",
    phoneLabel: "رقم التلفون / الواتساب *",
    phonePlaceholder: "+971 50 000 0000",
    guestsLabel: "كم شخص جايين؟ *",
    decreaseGuestsAria: "نقّص عدد الأشخاص",
    increaseGuestsAria: "زيد عدد الأشخاص",
    person: "شخص",
    people: "أشخاص",
    selectedDishes: "الأطباق يلّي نقّيتها",
    clearAll: "امسح الكل",
    removeDishAria: (name) => `شيل ${name}`,
    chooseDishes: "نقّي الأطباق",
    editDishes: "عدّل الأطباق يلّي نقّيتها",
    chooseDishesHint: "اكبس على نقّي الأطباق لتختار كل الصحون والمشروبات يلّي عبالك.",
    messageLabel: "رسالتك",
    messageHint: "اكتبلنا قديش بدك من كل صحن، كيف بتحبّه، وإذا في أي طلب خاص.",
    messagePlaceholder: "مثلاً: 2 حمص، 1 مشاوي مشكلة، 3 عصير برتقال فريش — طاولة برّا لـ 4 أشخاص.",
    sendWhatsApp: "ابعت عالواتساب",
    errorName: "يا ريت تكتب اسمك.",
    errorPhone: "يا ريت تحط رقم تلفون أو واتساب مزبوط.",
    openingNotice: "عم يفتح الواتساب مع رسالتك للرقم",
    tapIfNeeded: "اكبس هون إذا ما فتح.",
    whatsAppTitle: "كرم بيروت (دبي مول)",
    whatsAppName: "الاسم",
    whatsAppPhone: "التلفون",
    whatsAppGuests: "عدد الأشخاص",
    whatsAppDishes: "الأطباق المختارة",
    whatsAppMessage: "الرسالة",
    defaultReservationMsg: "مرحبا كرم بيروت (دبي مول)، بدي احجز طاولة عندكن.",
  },
  chooseDishes: {
    chooseWord: "نقّي",
    dishesWord: "أطباقك",
    subtitle: "اكبس على كل طبق بدك تضيفه عرسالة الواتساب.",
    backToBooking: "ارجع عالحجز",
    searchPlaceholder: "دوّر عاطبق...",
    clearSearchAria: "امسح البحث",
    categoriesAria: "أقسام الأطباق",
    noMatches: "ما لقينا شي بيشبه",
    showAll: "فرجيني كل الأطباق",
    tapToSelect: "اكبس لتنقّي الأطباق",
    oneSelected: "نقّيت طبق واحد",
    manySelected: "أطباق نقّيتها",
    addedAuto: "بتنضاف لحالها عحجزك",
    done: "خلّصت",
    clear: "امسح",
  },
  errorBoundary: {
    message: "صار في خطأ صغير وقت فتحت الصفحة. جرّب تعمل ريفريش لتكمّل.",
    reload: "رجّع حمّل الصفحة",
  },
  pwa: {
    installApp: "نزّل التطبيق",
    installOnIOS: "ضيفه عالشاشة الرئيسية",
    iosTitle: "التثبيت على iPhone / iPad",
    iosStep1: "1. اكبس زر المشاركة (Share) بـ Safari.",
    iosStep2: "2. اختار إضافة للشاشة الرئيسية.",
    offlineNotice: "ما في إنترنت — عم نعرضلك المينيو والصور المحفوظة",
  },
};

export const TRANSLATIONS: Record<"en" | "ar-LB" | "ar", UiTranslations> = {
  en: EN_TRANSLATIONS,
  "ar-LB": AR_LB_TRANSLATIONS,
  ar: AR_TRANSLATIONS,
};

export function getTranslationsForCode(code: string): UiTranslations {
  if (code === "ar-LB") return AR_LB_TRANSLATIONS;
  if (code === "ar") return AR_TRANSLATIONS;
  return EN_TRANSLATIONS;
}
