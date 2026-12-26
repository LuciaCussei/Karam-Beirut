/**
 * Complete bilingual lookup for menu categories, all 145 menu dishes,
 * and featured dish photographs (English default + authentic Arabic).
 */

export const CATEGORY_LABELS: Record<string, { en: string; ar: string }> = {
  all: { en: "All", ar: "الكل" },
  pastries: { en: "Pastries", ar: "المعجنات" },
  "from-the-grill": { en: "From The Grill", ar: "من الشواية" },
  "cold-beverages": { en: "Cold Beverages", ar: "المشروبات الباردة" },
  "value-meals": { en: "Value Meals", ar: "الوجبات القيمة" },
  "kids-menu": { en: "Kids Menu", ar: "قائمة الاطفال" },
  soups: { en: "Soups", ar: "الشوربات" },
  rice: { en: "Rice", ar: "أرز" },
  desserts: { en: "Desserts", ar: "حلويات" },
  "cocktails-and-juices": { en: "Cocktails & Juices", ar: "الكوكتيلات والعصائر" },
  salads: { en: "Salads", ar: "السلطة" },
  "warm-mezze": { en: "Warm Mezze", ar: "المزة الدافئة" },
  "seafood-delights": { en: "Seafood Delights", ar: "ديلايت المأكولات البحرية" },
  "cold-mezze": { en: "Cold Mezze", ar: "المزة الباردة" },
  sandwiches: { en: "Sandwiches", ar: "ساندويتشات" },
  "manakish-wrap": { en: "Manakish & Wrap", ar: "مناقيش و راب" },
  "fresh-juices": { en: "Fresh Juices", ar: "العصائر الطازجة" },
  fatteh: { en: "Fatteh", ar: "فتة" },
  "special-dishes": { en: "Special Dishes", ar: "أطباق خاصة" },
};

export interface DishTranslation {
  name: string;
  description?: string;
}

export const DISH_TRANSLATIONS_AR: Record<string, DishTranslation> = {
  // المعجنات
  "spinach-fatayer": {
    name: "فطاير سبانخ",
    description: "مثلثات معجنات محشوة بمزيج السبانخ والبصل الحامض الشهي",
  },
  "cheese-rolls": {
    name: "رقاقات جبنة",
    description: "جبنة بيضاء مع لمسة من البقدونس ملفوفة بعجينة رقيقة ومقلية حتى القرمشة المثالية",
  },
  sambousek: {
    name: "سمبوسك لحمة",
    description: "فطائر مقرمشة محشوة باللحم المفروم المتبل",
  },
  "fried-kibbeh": {
    name: "كبة مقلية",
    description: "قشرة مقرمشة من اللحم والبرغل محشوة باللحم المفروم والصنوبر المحمص",
  },
  "mix-pastries": {
    name: "معجنات مشكلة",
    description: "2 فطاير سبانخ، 2 رقاقات جبنة، 2 سمبوسك و2 كبة مقلية",
  },

  // من الشواية
  "shish-tawook": {
    name: "شيش طاووق",
    description: "سيخان من صدور الدجاج المتبلة والمشوية، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "half-kg-shish-tawook": {
    name: "1/2 كيلو شيش طاووق",
    description: "3 أسياخ من صدور الدجاج المتبلة والمشوية، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "one-kg-shish-tawook": {
    name: "1 كيلو شيش طاووق",
    description: "6 أسياخ من صدور الدجاج المتبلة والمشوية، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "grilled-meat-cubes": {
    name: "شقف لحم مشوي",
    description: "سيخان من اللحم الطري المشوي، يقدم مع خبز بيواز",
  },
  "half-kg-grilled-meat-cubes": {
    name: "1/2 كيلو شقف لحم مشوي",
    description: "4 أسياخ من اللحم الطري المشوي، يقدم مع خبز بيواز",
  },
  "one-kg-grilled-meat-cubes": {
    name: "1 كيلو شقف لحم مشوي",
    description: "8 أسياخ من اللحم الطري المشوي، يقدم مع خبز بيواز",
  },
  "karam-grilled-meat": {
    name: "لحم كرم المشوي",
    description: "سيخان من مكعبات لحم الغنم الطرية المشوية، يقدم مع خبز بيواز",
  },
  "half-kg-karam-grilled-meat": {
    name: "1/2 كيلو لحم كرم المشوي",
    description: "4 أسياخ من مكعبات لحم الغنم الطرية المشوية، يقدم مع خبز بيواز",
  },
  "one-kg-karam-grilled-meat": {
    name: "1 كيلو لحم كرم المشوي",
    description: "8 أسياخ من مكعبات لحم الغنم الطرية المشوية، يقدم مع خبز بيواز",
  },
  "chicken-kebab": {
    name: "كباب دجاج",
    description: "4 أسياخ من دجاج مفروم متبل بالأعشاب الخاصة، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "half-kg-chicken-kabab": {
    name: "1/2 كيلو كباب دجاج",
    description: "7 أسياخ من دجاج مفروم متبل بالأعشاب الخاصة، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "one-kg-chicken-kabab": {
    name: "1 كيلو كباب دجاج",
    description: "14 سيخاً من دجاج مفروم متبل بالأعشاب الخاصة، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "meat-kebab": {
    name: "كباب لحم",
    description: "4 أسياخ من كباب لحم الغنم المشوي، يقدم مع خبز بيواز",
  },
  "half-kg-meat-kabab": {
    name: "1/2 كيلو كباب لحم",
    description: "7 أسياخ من كباب لحم الغنم المشوي، يقدم مع خبز بيواز",
  },
  "one-kg-meat-kabab": {
    name: "1 كيلو كباب لحم",
    description: "14 سيخاً من كباب لحم الغنم المشوي، يقدم مع خبز بيواز",
  },
  "khashkhash-kebab": {
    name: "كباب خشخاش",
    description: "3 أسياخ من لحم الغنم المتبل مع لمسة ثوم في صلصة طماطم حارة، يقدم مع خبز بيواز",
  },
  "half-kg-khashkhash-kebab": {
    name: "1/2 كيلو كباب خشخاش",
    description: "7 أسياخ من لحم الغنم المتبل مع لمسة ثوم في صلصة طماطم حارة، يقدم مع خبز بيواز",
  },
  "one-kg-khashkhash-kebab": {
    name: "1 كيلو كباب خشخاش",
    description: "14 سيخاً من لحم الغنم المتبل مع لمسة ثوم في صلصة طماطم حارة، يقدم مع خبز بيواز",
  },
  "eggplant-kebab": {
    name: "كباب باذنجان",
    description: "سيخان من مزيج شهي من اللحم والباذنجان والفلفل والبصل والطماطم",
  },
  "half-kg-eggplant-kabab": {
    name: "1/2 كيلو كباب باذنجان",
    description: "3 أسياخ من مزيج شهي من اللحم والباذنجان والفلفل والبصل والطماطم",
  },
  "one-kg-eggplant-kabab": {
    name: "1 كيلو كباب باذنجان",
    description: "6 أسياخ من مزيج شهي من اللحم والباذنجان والفلفل والبصل والطماطم",
  },
  "karam-kebab": {
    name: "كباب كرم",
    description: "4 أسياخ حصرية لكرم بيروت بالفستق والجبنة على طريقة لبنانية عريقة",
  },
  "half-kg-karam-kabab": {
    name: "1/2 كيلو كباب كرم",
    description: "7 أسياخ حصرية لكرم بيروت بالفستق والجبنة على طريقة لبنانية عريقة",
  },
  "one-kg-karam-kabab": {
    name: "1 كيلو كباب كرم",
    description: "14 سيخاً حصرية لكرم بيروت بالفستق والجبنة على طريقة لبنانية عريقة",
  },
  "grilled-chicken-half": {
    name: "نصف دجاجة مشوية",
    description: "دجاج مشوي على الفحم محافظ على عصارته، يقدم مع بطاطا مقلية وصلصة ثوم",
  },
  "lamb-cutlets": {
    name: "ريش غنم",
    description: "4 قطع من ريش الغنم الطرية المشوية مع خبز بيواز",
  },
  arayes: {
    name: "عرايس",
    description: "خبز عربي مقرمش بالزبدة محشو ومخبوز باللحم المفروم والبقدونس",
  },
  "mix-grill": {
    name: "مشاوي مشكلة",
    description: "سيخ لحم مشوي، سيخ شيش طاووق، وسيخان كباب لحم مع بطاطا مقلية وخبز بيواز وصلصة ثوم",
  },
  "kibbeh-of-the-cedars": {
    name: "كبة الأرز",
    description: "الكبة الزغرتاوية الشهيرة مع صلصة دبس الرمان وحبات الرمان الطازج",
  },

  // المشروبات الباردة
  "soft-drinks": { name: "مشروبات غازية" },
  "small-mineral-water": { name: "مياه معدنية صغيرة" },
  "big-mineral-water": { name: "مياه معدنية كبيرة" },
  "sparkling-water": { name: "مياه فوارة" },
  "sparkling-water-half": { name: "مياه فوارة 1/2" },
  "energy-drink-red-bull": { name: "مشروب طاقة (ريد بول)" },
  "non-alcoholic-beer": { name: "شراب شعير خالٍ من الكحول" },

  // الوجبات القيمة
  "combo-tawook": {
    name: "كومبو طاووق",
    description: "سيخان شيش طاووق مع اختيارك من التبولة أو الفتوش، مخللات، بطاطا مقلية، ثوم، مشروب غازي وحلوى منزلية",
  },
  "combo-half-grilled-chicken": {
    name: "كومبو نصف دجاجة مشوية",
    description: "نصف دجاجة مشوية مع اختيارك من التبولة أو الفتوش، مخللات، بطاطا مقلية، ثوم، مشروب غازي وحلوى منزلية",
  },
  "combo-chicken-kebab": {
    name: "كومبو كباب دجاج",
    description: "4 أسياخ كباب دجاج مع اختيارك من التبولة أو الفتوش، مخللات، بطاطا مقلية، خبز بيواز، مشروب غازي وحلوى منزلية",
  },
  "combo-meat-kebab": {
    name: "كومبو كباب لحم",
    description: "4 أسياخ كباب لحم مع اختيارك من التبولة أو الفتوش، مخللات، بطاطا مقلية، ثوم، مشروب غازي وحلوى منزلية",
  },
  "combo-grilled-meat": {
    name: "كومبو لحم مشوي",
    description: "سيخان من اللحم الطري مع اختيارك من التبولة أو الفتوش، مخللات، بطاطا مقلية، خبز بيواز، مشروب غازي وحلوى منزلية",
  },
  "combo-mix-grill": {
    name: "كومبو مشاوي مشكلة",
    description: "سيخ لحم، سيخ شيش طاووق، وسيخ كباب لحم مع بطاطا مقلية وخبز بيواز وثوم ومشروب غازي وحلوى منزلية",
  },

  // قائمة الاطفال
  "kids-pasta": {
    name: "باستا للأطفال",
    description: "سباغيتي تقدم مع بطاطا مقلية وكاتشب واختيارك من العصائر الطازجة",
  },
  "kids-nuggets": {
    name: "ناغتس للأطفال",
    description: "قطع دجاج مقلية مقرمشة تقدم مع بطاطا مقلية وكاتشب واختيارك من العصائر الطازجة",
  },
  "kids-crispy-tawook": {
    name: "طاووق مقرمش للأطفال",
    description: "قطع طاووق متبلة ومقلية تقدم مع بطاطا مقلية وكاتشب واختيارك من العصائر الطازجة",
  },
  "kids-pizza": {
    name: "بيتزا للأطفال",
    description: "بيتزا كلاسيكية تقدم مع بطاطا مقلية وكاتشب واختيارك من العصائر الطازجة",
  },

  // الشوربات
  "lentil-soup": { name: "شوربة عدس" },
  "vegetable-soup": { name: "شوربة خضار" },
  "mushroom-soup": { name: "شوربة فطر" },
  "chicken-mushroom-soup": { name: "شوربة دجاج بالفطر" },

  // أرز
  "white-rice": {
    name: "أرز أبيض",
    description: "أرز بسمتي مطهو بالزبدة والملح",
  },
  "vermicelli-rice": {
    name: "أرز بالشعيرية",
    description: "أرز بسمتي مفلفل ممزوج بالشعيرية المحمصة",
  },

  // حلويات
  "ashta-with-honey": {
    name: "قشطة بالعسل",
    description: "قشطة لبنانية طازجة مغطاة بالعسل والموز واللوز والفستق الحلبي",
  },
  "halawet-el-jibn": {
    name: "حلاوة الجبن",
    description: "حلوى لبنانية من القشطة الملفوفة بعجينة الجبن الحلو والسميد",
  },
  mouhalabieh: {
    name: "مهلبية",
    description: "بودنغ حليب مخملي بلمسة ماء الورد ومزين بالفستق الحلبي",
  },
  baklava: {
    name: "بقلاوة",
    description: "طبق مشكل من البقلاوة المحضرة بعجينة رقيقة وأجود المكسرات",
  },
  namoura: {
    name: "نمورة",
    description: "طبق مشكل من النمورة المزينة بالمكسرات الفاخرة",
  },
  kunafa: { name: "كنافة" },
  osmaliyeh: {
    name: "عثملية",
    description: "شعيرية مقرمشة محشوة بالقشطة ومزينة بالفستق الحلبي",
  },
  mafroukeh: {
    name: "مفروكة",
    description: "عجينة المفروكة اللذيذة مغطاة بالقشطة واللوز والعسل",
  },
  "om-ali": {
    name: "أم علي",
    description: "حلوى شهية من عجينة الباف باستري والحليب والمكسرات",
  },

  // الكوكتيلات والعصائر
  "tropical-fruit": {
    name: "كوكتيل استوائي",
    description: "مانجو، فراولة وموز",
  },
  "yellow-moon": {
    name: "القمر الأصفر",
    description: "مانجو، شمام وموز",
  },
  "summer-punch": {
    name: "سامر بانش",
    description: "خوخ، مانجو وتفاح",
  },
  "karam-freeze": {
    name: "كرم فريز",
    description: "توت بري، تفاح وباشن فروت",
  },
  "raspberry-mojito": {
    name: "موهيتو توت",
    description: "توت أحمر، لايم ونعناع طازج",
  },

  // السلطة
  tabbouleh: {
    name: "تبولة",
    description: "سلطة لبنانية تقليدية من البقدونس المفروم مع الطماطم والبصل والنعناع والبرغل وزيت الزيتون وعصير الليمون",
  },
  fattoush: {
    name: "فتوش",
    description: "مزيج منعش من الخضار والفجل والطماطم والخيار والخس والسماق وخبز محمص ودبس الرمان وزيت الزيتون والليمون",
  },
  "rocket-salad": {
    name: "سلطة جرجير",
    description: "أوراق جرجير، زعتر وبقلة، بصل، طماطم كرزية، سماق مع زيت الزيتون وعصير الليمون",
  },
  "beetroot-salad": {
    name: "سلطة شمندر",
    description: "شمندر طازج مع جرجير وفجل وبصل وطماطم كرزية وفطر ورمان وجوز ومشمش مجفف وسماق وسمسم ودبس الرمان",
  },
  "chopped-green-salad": {
    name: "سلطة خضراء مقطعة",
    description: "خس روماني، خيار، بقلة، بقدونس، زعتر، نعناع، جرجير وبصل أخضر مع صلصة الليمون وزيت الزيتون",
  },

  // المزة الدافئة
  "ras-asfour-bel-habaa": {
    name: "رأس عصفور بالحبق",
    description: "مكعبات فيليه لحم سوتيه مع صلصة البيستو والثوم والطماطم الكرزية والبصل والفطر والكريمة والصنوبر",
  },
  "grilled-halloumi-cheese": {
    name: "جبنة حلوم مشوية",
    description: "جبنة بيضاء شهية مشوية حتى الذوبان الذهبي",
  },
  "birds-6-pieces": {
    name: "عصافير (6 قطع)",
    description: "عصافير محمرة بالمقلاة تقدم مع صلصة دبس الرمان",
  },
  "lambs-brain": {
    name: "نخاعات غنم",
    description: "مطهو ومتبل بزيت الزيتون والكزبرة وعصير الليمون",
  },
  "lambs-tongue": {
    name: "لسانات غنم",
    description: "لسانات غنم مطهوة ومتبلة بزيت الزيتون والكزبرة وعصير الليمون",
  },
  "falafel-6-pieces": {
    name: "فلافل (6 قطع)",
    description: "أقراص فلافل مقرمشة من الحمص والفول والسمسم والأعشاب الخاصة، تقدم مع مخللات وطحينة",
  },

  // ديلايت المأكولات البحرية
  "hamour-fish-fillet": {
    name: "فيليه سمك هامور",
    description: "فيليه سمك مشوي يقدم مع خضار سوتيه وصلصة الليمون وزيت الزيتون",
  },
  "grilled-shrimp": {
    name: "روبيان مشوي",
    description: "روبيان كبير مشوي يقدم مع صلصة الكوكتيل",
  },
  seabass: {
    name: "سمك سيباس",
    description: "سيباس مشوي على الفحم مع صلصتنا المنزلية الخاصة والصنوبر وصلصة الطحينة والليمون",
  },
  "grilled-salmon": {
    name: "سلمون مشوي",
    description: "فيليه سلمون طازج مشوي يقدم مع خضار سوتيه وصلصة السبانخ بالليمون",
  },

  // المزة الباردة
  "various-pickles": {
    name: "مخللات مشكلة",
    description: "تشكيلة متنوعة من المخللات المنزلية",
  },
  makdous: {
    name: "مكدوس",
    description: "باذنجان صغير مخلل محشو بمزيج الجوز المتبل",
  },
  "hummus-traditional": {
    name: "حمص تقليدي",
    description: "حمص كريمي تقليدي مع الطحينة وزيت الزيتون البكر",
  },
  "hummus-beiruti": {
    name: "حمص بيروتي",
    description: "حمص تقليدي مع مخلل اللفت والخيار والثوم والبقدونس والنعناع والفول واللوز وزيت الزيتون",
  },
  "hummus-bel-habaa": {
    name: "حمص بالحبق",
    description: "حمص تقليدي ممزوج بالريحان الطازج والثوم والصنوبر والفستق وزيت الزيتون",
  },
  "hummus-beetroot": {
    name: "حمص بالشمندر",
    description: "حمص تقليدي ممزوج بالشمندر والزعتر الطازج والفستق والثوم وزيت الزيتون",
  },
  "hummus-muhammara": {
    name: "حمص محمرة",
    description: "حمص تقليدي ممزوج بالمحمرة والزعتر الطازج والفستق والجوز وزيت الزيتون",
  },
  "hummus-makdous": {
    name: "حمص بالمكدوس",
    description: "حمص تقليدي ممزوج بالمكدوس والزعتر الطازج والفستق والجوز",
  },
  mutabal: {
    name: "متبل",
    description: "باذنجان مشوي مع الطحينة والفجل وزيت الزيتون مزين بحبات الرمان",
  },
  "stuffed-vine-leaves": {
    name: "ورق عنب بالزيت",
    description: "أوراق عنب طازجة محشوة بمزيج الأرز الحامض والبهارات",
  },
  hindbeh: {
    name: "هندبة",
    description: "هندبة مطهوة مغطاة بالبصل المكرمل وتقدم مع شرائح الليمون",
  },
  shanklish: {
    name: "شنكليش",
    description: "جبنة شنكليش متبلة تقدم مع البصل والطماطم والفلفل والفجل والبقدونس والنعناع وزيت الزيتون",
  },
  labneh: {
    name: "لبنة",
    description: "لبنة كريمية منعشة ممزوجة بالنعناع ومغطاة بزيت الزيتون",
  },
  "labneh-with-garlic": {
    name: "لبنة بالثوم",
    description: "لبنة كريمية منعشة بلمسة ثوم ومغطاة بزيت الزيتون",
  },
  "raheb-baba-ghanouj": {
    name: "بابا غنوج (راهب)",
    description: "باذنجان مشوي مع الفجل والطماطم والبقدونس والرمان والنعناع والبصل الأخضر والفلفل وزيت الزيتون والليمون",
  },
  "green-beans": {
    name: "لوبية بالزيت",
    description: "فاصوليا خضراء مطهوة في صلصة الطماطم والبصل الشهية",
  },
  "eggplant-musaqaa": {
    name: "مسقعة باذنجان",
    description: "باذنجان مطهو مع الطماطم والحمص الكامل وزيت الزيتون",
  },
  muhammara: {
    name: "محمرة",
    description: "غموس من فتات الخبز والفلفل الحار والحلو والجوز والفستق مع دبس الرمان وزيت الزيتون",
  },
  batrakh: {
    name: "بطرخ",
    description: "شرائح رفيعة فاخرة من السمك المجفف المملح مع الثوم وزيت الزيتون والزعتر الطازج",
  },
  "fish-tajin": {
    name: "طاجن سمك",
    description: "فيليه سمك مشوي ممزوج بصلصة الطحينة الخاصة مع الصنوبر والجوز واللوز والفستق وخبز عربي مشوي",
  },
  "samke-harra": {
    name: "سمكة حارة",
    description: "فيليه سمك مشوي مع صلصة الطحينة والفلفل الحار والمكسرات وخبز عربي مشوي",
  },

  // ساندويتشات
  "tawook-sandwich": {
    name: "ساندويتش طاووق",
    description: "طاووق دجاج مشوي مع ثوم، بطاطا مقلية، مخللات وخس",
  },
  "grilled-meat-sandwich": {
    name: "ساندويتش لحم مشوي",
    description: "لحم مشوي مع حمص، بقدونس، بصل وطماطم مشوية",
  },
  "meat-kebab-sandwich": {
    name: "ساندويتش كباب لحم",
    description: "كباب لحم مشوي مع حمص، بقدونس، بصل وطماطم مشوية",
  },
  "chicken-kebab-sandwich": {
    name: "ساندويتش كباب دجاج",
    description: "كباب دجاج مشوي مع ثوم، بطاطا مقلية، مخللات وخس",
  },
  "kebab-khashkhash-sandwich": {
    name: "ساندويتش كباب خشخاش",
    description: "كباب خشخاش مشوي مع حمص ودبس فليفلة وبقدونس وبصل وطماطم مشوية",
  },
  "makanek-sandwich": {
    name: "ساندويتش مقانق",
    description: "مقانق مشوية مع حمص، طماطم، مخللات وخس",
  },
  "sujuk-sandwich": {
    name: "ساندويتش سجق",
    description: "سجق مشوي مع حمص ودبس فليفلة وطماطم ومخللات وخس",
  },
  "chicken-liver-sandwich": {
    name: "ساندويتش سودة دجاج",
    description: "كبدة دجاج مشوية مع ثوم، مخللات، طماطم وخس",
  },
  "falafel-sandwich": {
    name: "ساندويتش فلافل",
    description: "فلافل مقرمشة مع صلصة الطرطور، طماطم، فجل، مخللات، خس، بقدونس ونعناع",
  },
  "fish-sandwich": {
    name: "ساندويتش سمك",
    description: "هامور مشوي مع صلصة الطرطور، خس، مخللات وبطاطا مقلية",
  },

  // مناقيش و راب
  "thyme-manoucheh": {
    name: "منقوشة زعتر",
    description: "خبز طازج مغطى بالزعتر البلدي العطري وزيت الزيتون ورشة سمسم",
  },
  "cheese-akawi": {
    name: "منقوشة جبنة عكاوي",
    description: "خبز طازج مغطى بجبنة العكاوي الذائبة",
  },
  "shanklish-vegetable-manoucheh": {
    name: "منقوشة شنكليش بالخضار",
  },
  "labneh-vegetable-wrap": {
    name: "راب لبنة بالخضار",
    description: "خبز طازج مع لبنة كريمية وتشكيلة من الخضار الطازجة",
  },
  "turkey-cheese": {
    name: "منقوشة حبش وجبنة",
    description: "خبز طازج مغطى بالحبش المدخن وجبنة الموزاريلا",
  },
  "pepperoni-cheese": {
    name: "منقوشة بيبروني وجبنة",
    description: "خبز طازج مغطى ببيبروني اللحم وجبنة الموزاريلا",
  },
  "lahm-bi-ajin": {
    name: "لحم بعجين",
    description: "خبز لبناني تقليدي مغطى باللحم المفروم المتبل",
  },
  "chocolate-banana-wrap": {
    name: "راب شوكولاتة وموز",
    description: "خبز طازج يقدم مع الشوكولاتة والفراولة والموز",
  },

  // العصائر الطازجة
  "orange-juice": { name: "عصير برتقال" },
  "apple-juice": { name: "عصير تفاح" },
  "banana-juice": { name: "عصير موز" },
  "watermelon-juice": { name: "عصير بطيخ" },
  "lemon-mint-juice": { name: "عصير ليمون بالنعناع" },
  "pineapple-juice": { name: "عصير أناناس" },
  "strawberry-juice": { name: "عصير فراولة" },
  "mango-juice": { name: "عصير مانجو" },
  "carrot-juice": { name: "عصير جزر" },
  "pomegranate-juice": { name: "عصير رمان" },

  // فتة
  "hummus-fatteh": {
    name: "فتة حمص",
    description: "طبق حمص ولبن دافئ مع خبز محمص وصنوبر محمص ولمسة ثوم",
  },
  "eggplant-fatteh": {
    name: "فتة باذنجان",
    description: "حمص وباذنجان مع خبز محمص ولبن وثوم وصنوبر محمص",
  },
  "shrimp-fatteh": {
    name: "فتة روبيان",
    description: "روبيان سوتيه بالكزبرة والثوم مع باذنجان مقلي وخبز محمص ولبن وصنوبر",
  },
  "beetroot-fatteh": {
    name: "فتة شمندر",
    description: "حمص وشمندر مسلوق ولحم رأس عصفور مع خبز محمص ولبن وثوم وصنوبر",
  },
  "chicken-fatteh": {
    name: "فتة دجاج",
    description: "حمص ودجاج مشوي مع خبز محمص ولبن وثوم وكزبرة وصنوبر محمص",
  },

  // أطباق خاصة
  "kibbeh-bi-laban": {
    name: "كبة باللبن",
    description: "كبة مقلية في صلصة اللبن المنزلية مع الكزبرة والثوم وزيت الزيتون، تقدم مع الأرز",
  },
  "kebab-yoghurt": {
    name: "كباب باللبن",
    description: "كباب مشوي في صلصة اللبن المنزلية مع الثوم والنعناع وزيت الزيتون، يقدم مع الأرز",
  },
  "kafta-tomato": {
    name: "كفتة بالطماطم",
    description: "كفتة مشوية مع بطاطا وطماطم وفلفل في صلصة طماطم منزلية مع أرز وصنوبر",
  },
  "kafta-tahini": {
    name: "كفتة بالطحينة",
    description: "كفتة مشوية مع بطاطا في صلصة طحينة منزلية مع أرز وصنوبر",
  },
  "shish-barak": {
    name: "شيش برك",
    description: "قطع عجين صغيرة محشوة باللحم المتبل مطهوة باللبن والنعناع الجاف، تقدم مع الأرز",
  },
};

export {
  FEATURED_DISH_ALTS,
  FEATURED_DISH_ALTS_LB,
  getFeaturedDishAlt,
} from "./featuredDishAlts";

export const CATEGORY_LABELS_LB: Record<string, string> = {
  all: "الكل",
  pastries: "معجّنات",
  "from-the-grill": "عالشواية",
  "cold-beverages": "مشروبات باردة",
  "value-meals": "وجبات كومبو",
  "kids-menu": "أكل الصغار",
  soups: "شوربات",
  rice: "رز",
  desserts: "حلو",
  "cocktails-and-juices": "كوكتيلات وعصاير",
  salads: "سلطات",
  "warm-mezze": "مازا سخنة",
  "seafood-delights": "أكل بحري",
  "cold-mezze": "مازا باردة",
  sandwiches: "سندويشات",
  "manakish-wrap": "مناقيش وراب",
  "fresh-juices": "عصاير فريش",
  fatteh: "فتّة",
  "special-dishes": "أطباق خاصة",
};

/**
 * Natural Lebanese Arabic overrides for dishes whose naming or descriptions
 * sound distinctively Lebanese compared to Modern Standard Arabic.
 * Dishes identical in Lebanon and MSA fall back cleanly to DISH_TRANSLATIONS_AR.
 */
export const DISH_TRANSLATIONS_LB: Record<string, DishTranslation> = {
  "spinach-fatayer": {
    name: "فطاير سبانخ",
    description: "مثلثات عجينة محشية سبانخ وبصل وحامض عالطريقة اللبنانية",
  },
  "cheese-rolls": {
    name: "رقاقات جبنة",
    description: "جبنة بيضا وبقدونس ملفوفين بعجينة رقيقة ومقليين تيتقرمشوا صح",
  },
  sambousek: {
    name: "سمبوسك لحمة",
    description: "عجينة مقرمشة محشية لحمة مفرومة ومتبّلة",
  },
  "fried-kibbeh": {
    name: "كبة مقلية",
    description: "قشرة مقرمشة من لحمة وبرغل محشية لحمة مفرومة وصنوبر محمّص",
  },
  "mix-pastries": {
    name: "معجّنات مشكلة",
    description: "2 فطاير سبانخ، 2 رقاقات جبنة، 2 سمبوسك و2 كبة مقلية",
  },
  "shish-tawook": {
    name: "شيش طاووق",
    description: "سيخين صدر دجاج متبّل ومشوي عالفحم، مع بطاطا مقلية وتوم",
  },
  "grilled-chicken-half": {
    name: "نص فروج مشوي",
    description: "فروج مشوي عالفحم وطري من جوّا، بيتقدّم مع بطاطا مقلية وتوم",
  },
  arayes: {
    name: "عرايس كفتة",
    description: "خبز عربي محمّص بالزبدة ومحشي لحمة مفرومة وبقدونس",
  },
  "mix-grill": {
    name: "مشاوي مشكلة",
    description: "سيخ لحمة مشوية، سيخ طاووق، وسيخين كباب مع بطاطا مقلية وبيواز وتوم",
  },
  "soft-drinks": { name: "مشروبات غازية" },
  "small-mineral-water": { name: "قنينة مي صغيرة" },
  "big-mineral-water": { name: "قنينة مي كبيرة" },
  "sparkling-water": { name: "مي غازية" },
  "sparkling-water-half": { name: "مي غازية نص" },
  "white-rice": {
    name: "رز أبيض",
    description: "رز بسمتي مطبوخ بالزبدة والملح",
  },
  "vermicelli-rice": {
    name: "رز بشعيرية",
    description: "رز بسمتي مفلفل مع شعيرية محمّصة",
  },
  "ashta-with-honey": {
    name: "قشطة بعسل",
    description: "قشطة بلدية طازة مع عسل وموز ولوز وفستق حلبي",
  },
  "halawet-el-jibn": {
    name: "حلاوة الجبن",
    description: "قشطة ملفوفة بعجينة جبنة حلوة وسميد مع فستق",
  },
  mouhalabieh: {
    name: "مهلبية",
    description: "بودنغ حليب ناعم بنكهة ماورد ومزيّن بالفستق",
  },
  osmaliyeh: {
    name: "عثملية بالقشطة",
    description: "شعيرية مقرمشة محشية قشطة ومزيّنة بالفستق الحلبي",
  },
  tabbouleh: {
    name: "تبولة",
    description: "بقدونس مفروم ناعم مع بندورة وبصل ونعنع وبرغل وزيت زيتون وحامض",
  },
  fattoush: {
    name: "فتوش",
    description: "خضرة طازة مع فجل وبندورة وخيار وخس وسماق وخبز مقلي ودبس رمان وزيت زيتون وحامض",
  },
  "grilled-halloumi-cheese": {
    name: "حلوم مشوي",
    description: "جبنة حلوم بيضا مشوية عالفحم لتاخد لون دهبي بشهي",
  },
  "falafel-6-pieces": {
    name: "فلافل (6 حبات)",
    description: "أقراص فلافل مقرمشة من حمص وفول وسمسم، بتتقدّم مع كبيس وطرطور",
  },
  "hamour-fish-fillet": {
    name: "فيليه هامور",
    description: "فيليه سمك مشوي مع خضرة سوتيه وصلصة حامض وزيت زيتون",
  },
  "grilled-shrimp": {
    name: "قريدس مشوي",
    description: "قريدس كبير مشوي بيتقدّم مع صوص كوكتيل",
  },
  seabass: {
    name: "سمك سيباس",
    description: "سيباس مشوي عالفحم مع صلصتنا الخاصة وصنوبر وطرطور بالحامض",
  },
  "grilled-salmon": {
    name: "سلمون مشوي",
    description: "فيليه سلمون طازة مشوي مع خضرة سوتيه وصوص سبانخ بالحامض",
  },
  "various-pickles": {
    name: "كبيس مشكّل",
    description: "تشكيلة كبيس شغل البيت",
  },
  "hummus-traditional": {
    name: "حمص ناعم",
    description: "حمص كريمي مع طحينة وزيت زيتون بلدي",
  },
  "hummus-beiruti": {
    name: "حمص بيروتي",
    description: "حمص مع كبيس لفت وخيار وتوم وبقدونس ونعنع وفول ولوز وزيت زيتون",
  },
  "stuffed-vine-leaves": {
    name: "ورق عنب بالزيت",
    description: "ورق عريش طازة محشي رز حامض وبهارات",
  },
  labneh: {
    name: "لبنة بلدية",
    description: "لبنة كريمية مع نعنع وزيت زيتون بلدي",
  },
  "labneh-with-garlic": {
    name: "لبنة بتوم",
    description: "لبنة كريمية مع نكهة توم خفيفة وزيت زيتون",
  },
  "green-beans": {
    name: "لوبية بالزيت",
    description: "لوبية خضرا مطبوخة بصلصة بندورة وبصل طيبة",
  },
  "tawook-sandwich": {
    name: "سندويش طاووق",
    description: "طاووق مشوي مع توم وبطاطا مقلية وكبيس وخس",
  },
  "grilled-meat-sandwich": {
    name: "سندويش لحمة مشوية",
    description: "لحمة مشوية مع حمص وبقدونس وبصل وبندورة مشوية",
  },
  "meat-kebab-sandwich": {
    name: "سندويش كباب لحمة",
    description: "كباب لحمة مشوي مع حمص وبقدونس وبصل وبندورة مشوية",
  },
  "chicken-kebab-sandwich": {
    name: "سندويش كباب دجاج",
    description: "كباب دجاج مشوي مع توم وبطاطا مقلية وكبيس وخس",
  },
  "makanek-sandwich": {
    name: "سندويش مقانق",
    description: "مقانق مشوية مع حمص وبندورة وكبيس وخس",
  },
  "sujuk-sandwich": {
    name: "سندويش سجق",
    description: "سجق مشوي مع حمص ودبس فليفلة وبندورة وكبيس وخس",
  },
  "chicken-liver-sandwich": {
    name: "سندويش سودة دجاج",
    description: "سودة دجاج مطبوخة مع توم وكبيس وبندورة وخس",
  },
  "falafel-sandwich": {
    name: "سندويش فلافل",
    description: "فلافل مقرمشة مع طرطور وبندورة وفجل وكبيس وخس وبقدونس ونعنع",
  },
  "fish-sandwich": {
    name: "سندويش سمك",
    description: "هامور مشوي مع طرطور وخس وكبيس وبطاطا مقلية",
  },
  "thyme-manoucheh": {
    name: "منقوشة زعتر",
    description: "عجينة طالعة من الفرن مع زعتر بلدي وزيت زيتون وسمسم",
  },
  "cheese-akawi": {
    name: "منقوشة جبنة عكاوي",
    description: "عجينة سخنة مع جبنة عكاوي سايحة",
  },
  "labneh-vegetable-wrap": {
    name: "راب لبنة وخضرة",
    description: "خبز طازة مع لبنة بلدية وتشكيلة خضرة",
  },
  "orange-juice": { name: "عصير بردقان" },
  "watermelon-juice": { name: "عصير بطيخ أحمر" },
  "lemon-mint-juice": { name: "ليموناضة بالنعنع" },
  "strawberry-juice": { name: "عصير فريز" },
  "hummus-fatteh": {
    name: "فتّة حمص",
    description: "حمص ولبن دافي مع خبز محمّص وصنوبر وتوم",
  },
  "shrimp-fatteh": {
    name: "فتّة قريدس",
    description: "قريدس مقلي بالكزبرة والتوم مع باذنجان وخبز محمّص ولبن وصنوبر",
  },
};



export function getCategoryLabel(categoryId: string, langCode: "en" | "ar-LB" | "ar"): string {
  if (langCode === "ar-LB") {
    return CATEGORY_LABELS_LB[categoryId] ?? CATEGORY_LABELS[categoryId]?.ar ?? categoryId;
  }
  const entry = CATEGORY_LABELS[categoryId];
  if (!entry) return categoryId;
  return langCode === "ar" ? entry.ar : entry.en;
}

export function getLocalizedDish(
  dish: { id: string; name: string; description: string },
  langCode: "en" | "ar-LB" | "ar"
): { name: string; description: string } {
  if (langCode === "en") {
    return { name: dish.name, description: dish.description };
  }
  const ar = DISH_TRANSLATIONS_AR[dish.id];
  if (langCode === "ar-LB") {
    const lb = DISH_TRANSLATIONS_LB[dish.id];
    if (lb) {
      return {
        name: lb.name,
        description: lb.description ?? ar?.description ?? dish.description,
      };
    }
  }
  if (!ar) {
    return { name: dish.name, description: dish.description };
  }
  return {
    name: ar.name,
    description: ar.description ?? dish.description,
  };
}


