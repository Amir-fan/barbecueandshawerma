export const menuCategories = [
  { id: "chicken_shawarma", label: "شاورما دجاج", description: "ألذ شاورما دجاج بتتبيلتنا الخاصة." },
  { id: "meat_shawarma", label: "شاورما اللحم", description: "شاورما لحم طازجة ومميزة." },
  { id: "barbecue", label: "مشاوي", description: "مشوية على الفحم حتى الكمال." },
  { id: "grilled_chicken", label: "دجاج شواية", description: "دجاج شواية بتتبيلة شهية." },
  { id: "rice", label: "رز", description: "أطباق أرز شرقية أصيلة." },
  { id: "sides", label: "مقبلات", description: "الإضافات المثالية لوجبتك." },
  { id: "salads", label: "سلطات", description: "خضار طازجة ومقرمشة." },
  { id: "sauces", label: "صوصات", description: "نكهات إضافية تغني وجبتك." }
];

export const heroCategories = [
  { id: "chicken_shawarma", label: "شاورما دجاج", description: "ألذ شاورما دجاج بتتبيلتنا الخاصة." },
  { id: "meat_shawarma", label: "شاورما اللحم", description: "شاورما لحم طازجة ومميزة." },
  { id: "barbecue", label: "مشاوي", description: "مشوية على الفحم حتى الكمال." },
  { id: "grilled_chicken", label: "دجاج شواية", description: "دجاج شواية بتتبيلة شهية." },
  { id: "sides", label: "مقبلات", description: "الإضافات المثالية لوجبتك." },
  { id: "salads", label: "سلطات", description: "خضار طازجة ومقرمشة." }
];

const foodImage = (name) => `/menu-images/${name}.jpg`;
const bbsLogo = "/menu-images/bbs-logo.png";

const IMG = {
  shawarma1: bbsLogo,
  shawarma2: bbsLogo,
  grill1: bbsLogo,
  grill2: bbsLogo,
  chicken: bbsLogo,
  rice1: bbsLogo,
  salad1: bbsLogo,
  salad2: bbsLogo,
  sauce: bbsLogo,
  fatteh: bbsLogo,
  chickenKhartoucha: foodImage("chickenKhartoucha"),
  meatKhartoucha: foodImage("meatKhartoucha"),
  chickenSandwich: foodImage("chickenSandwich"),
  meatSandwich: foodImage("meatSandwich"),
  crazyShawarma: foodImage("crazyShawarma"),
  chickenArabic: foodImage("chickenArabic"),
  meatArabic: foodImage("meatArabic"),
  italianShawarma: foodImage("italianShawarma"),
  extraChickenShawarma: foodImage("extraChickenShawarma"),
  chickenFatteh: foodImage("chickenFatteh"),
  meatFatteh: foodImage("meatFatteh"),
  shawarmaChic: foodImage("shawarmaChic"),
  maria: foodImage("maria"),
  halfChickenMeal: foodImage("halfChickenMeal"),
  halfGrilledChicken: foodImage("halfGrilledChicken"),
  kabsaRice: foodImage("kabsaRice"),
  mandiRice: foodImage("mandiRice"),
  fries: foodImage("fries"),
  pommesFrites: foodImage("pommesFrites"),
  friedKibbeh: foodImage("friedKibbeh"),
  yalanji: foodImage("yalanji"),
  mutabal: foodImage("mutabal"),
  hummus: foodImage("hummus"),
  meatShawarmaHummus: foodImage("meatShawarmaHummus"),
  chickenShawarmaHummus: foodImage("chickenShawarmaHummus"),
  caesarSalad: foodImage("caesarSalad"),
  fattoush: foodImage("fattoush"),
  tabbouleh: foodImage("tabbouleh"),
  biwaz: foodImage("biwaz"),
  seasonalSalad: foodImage("seasonalSalad"),
  ketchup: foodImage("ketchup"),
  barbecueSauce: foodImage("barbecueSauce"),
  italianBbs: "/menu-images/italian-bbs.webp",
  chickenSandwichBbs: "/menu-images/chicken-sandwich-bbs.webp",
  halfGrilledChickenBbs: "/menu-images/half-grilled-chicken-bbs.webp",
  brakJebneh: "/menu-images/brak-jebneh-bbs.webp"
};

export const menuItems = [
  // chicken_shawarma
  { id: 1, category: "chicken_shawarma", name: "خرتوشة", description: "", price: 125, image: IMG.chickenKhartoucha },
  { id: 2, category: "chicken_shawarma", name: "صندويشة شاورما", description: "", price: 280, image: IMG.chickenSandwichBbs },
  { id: 59, category: "chicken_shawarma", name: "كريزي شاورما", description: "", price: 300, image: IMG.crazyShawarma },
  { id: 61, category: "chicken_shawarma", name: "كيلو شاورما دجاج", description: "", price: 1500, image: IMG.shawarma1 },
  { id: 4, category: "chicken_shawarma", name: "كزابلانكا", description: "مزيج بخبز الصاج والسياحي مع شاورما الدجاج، مخلل، بندورة مشوية، بيواز، دبس الرمان، وصوص مميز.", price: 280, image: IMG.chickenSandwichBbs },
  { id: 5, category: "chicken_shawarma", name: "شاورما صمون", description: "", price: 300, image: IMG.shawarma1 },
  { id: 6, category: "chicken_shawarma", name: "وجبة شاورما عربي", description: "", price: 650, image: IMG.chickenArabic },
  { id: 7, category: "chicken_shawarma", name: "شاورما ايطالي", description: "بخبز سياحي محمص مع صوصنا الخاص، شاورما دجاج، فلفل ألوان طازج، فطر، ذرة، وجبنة ذائبة.", price: 700, image: IMG.italianShawarma },
  { id: 8, category: "chicken_shawarma", name: "شاورما اكسترا", description: "شاورما دجاج غنية بخبز الصاج، مع الفطر، الذرة، الجبنة الذائبة، والصوص اللذيذ.", price: 700, image: IMG.extraChickenShawarma },
  { id: 9, category: "chicken_shawarma", name: "فتة شاورمة", description: "طبقات من الخبز المقلي والأرز الأبيض مع شاورما الدجاج، مغطاة بصوص الطحينية والمكسرات المحمصة.", price: 500, image: IMG.chickenFatteh },
  { id: 10, category: "chicken_shawarma", name: "شاورما شيك", description: "شاورما دجاج مع بطاطا مقرمشة، بندورة، خس، مخلل، مغطاة بصوص الرانش والباربيكيو.", price: 400, image: IMG.shawarmaChic },

  // meat_shawarma
  { id: 11, category: "meat_shawarma", name: "خرتوشة", description: "", price: 200, image: IMG.meatKhartoucha },
  { id: 12, category: "meat_shawarma", name: "صندويشة شاورما", description: "", price: 600, image: IMG.meatSandwich },
  { id: 60, category: "meat_shawarma", name: "كريزي شاورما", description: "", price: 430, image: IMG.crazyShawarma },
  { id: 62, category: "meat_shawarma", name: "كيلو شاورما لحمة", description: "", price: 3000, image: IMG.shawarma2 },
  { id: 15, category: "meat_shawarma", name: "شاورما عربي", description: "", price: 800, image: IMG.meatArabic },
  { id: 16, category: "meat_shawarma", name: "ماريا", description: "شاورما لحم طازجة بخبز سياحي مع البندورة المشوية، البيواز، والصوص الخاص.", price: 800, image: IMG.maria },
  { id: 17, category: "meat_shawarma", name: "توشكا", description: "شاورما لحم غنية بالجبنة الذائبة والصوص اللذيذ داخل خبز سياحي محمص.", price: 800, image: IMG.italianBbs },
  { id: 18, category: "meat_shawarma", name: "فتة", description: "فتة شهية من الخبز المقلي والأرز مع شاورما اللحم، مزينة بصوص الطحينية والمكسرات.", price: 700, image: IMG.meatFatteh },

  // barbecue
  { id: 19, category: "barbecue", name: "كباب دجاج", description: "", price: 1100, image: IMG.grill2 },
  { id: 20, category: "barbecue", name: "كبة عل سيخ", description: "", price: 1200, image: IMG.grill1 },
  { id: 21, category: "barbecue", name: "شيش", description: "", price: 1300, image: IMG.chicken },
  { id: 24, category: "barbecue", name: "جوانح", description: "", price: 1100, image: IMG.chicken },
  { id: 63, category: "barbecue", name: "صندويش شيش", description: "", price: 330, image: IMG.chicken },
  { id: 64, category: "barbecue", name: "صندويش كباب", description: "", price: 330, image: IMG.grill2 },
  { id: 26, category: "barbecue", name: "دجاجة كاملة", description: "دجاج مشوي على الأصول يقدم مع خضار مشكلة وصوص المطعم الخاص.", price: 1400, image: IMG.chicken },
  { id: 27, category: "barbecue", name: "وجبة نصف دجاجة", description: "نصف دجاجة مشوية بعناية، تقدم مع خضار مشكلة وصوصنا السري.", price: 700, image: IMG.halfChickenMeal },

  // grilled_chicken
  { id: 28, category: "grilled_chicken", name: "دجاجة كامل", description: "دجاج مشوي على الأصول يقدم مع خضار مشكلة وصوص المطعم الخاص.", price: 1400, image: IMG.halfGrilledChickenBbs },
  { id: 29, category: "grilled_chicken", name: "نصف دجاجة", description: "نصف دجاجة مشوية بعناية، تقدم مع خضار مشكلة وصوصنا السري.", price: 750, image: IMG.halfGrilledChickenBbs },
  { id: 65, category: "grilled_chicken", name: "دجاج مسحب", description: "", price: 1600, image: IMG.halfGrilledChickenBbs },
  { id: 66, category: "grilled_chicken", name: "نصف مسحب", description: "", price: 850, image: IMG.halfGrilledChickenBbs },

  // rice
  { id: 32, category: "rice", name: "رز كبسة", description: "", price: 250, image: IMG.kabsaRice },
  { id: 33, category: "rice", name: "رز ابيض", description: "", price: 250, image: IMG.rice1 },
  { id: 34, category: "rice", name: "رز مندي", description: "", price: 250, image: IMG.mandiRice },
  { id: 35, category: "rice", name: "فريكة", description: "", price: 500, image: IMG.rice1 },

  // sides
  { id: 36, category: "sides", name: "بطاطا", description: "", price: 200, image: IMG.fries },
  { id: 37, category: "sides", name: "بطاطا شرحات", description: "", price: 200, image: IMG.fries },
  { id: 38, category: "sides", name: "بومفريت", description: "", price: 200, image: IMG.pommesFrites },
  { id: 39, category: "sides", name: "كبة مقلية", description: "", price: 90, image: IMG.friedKibbeh },
  { id: 40, category: "sides", name: "برك جبنة", description: "", price: 60, image: IMG.brakJebneh },
  { id: 41, category: "sides", name: "يالانجي", description: "", price: 200, image: IMG.yalanji },
  { id: 42, category: "sides", name: "متبل", description: "", price: 150, image: IMG.mutabal },
  { id: 43, category: "sides", name: "حمص", description: "", price: 150, image: IMG.hummus },
  { id: 44, category: "sides", name: "حمص شاورما لحم", description: "", price: 500, image: IMG.meatShawarmaHummus },
  { id: 45, category: "sides", name: "حمص شاورما دجاج", description: "", price: 300, image: IMG.chickenShawarmaHummus },

  // salads
  { id: 46, category: "salads", name: "سيزار", description: "", price: 400, image: IMG.caesarSalad },
  { id: 47, category: "salads", name: "فتوش", description: "", price: 350, image: IMG.fattoush },
  { id: 48, category: "salads", name: "تبولة", description: "", price: 350, image: IMG.tabbouleh },
  { id: 49, category: "salads", name: "بيواز", description: "", price: 100, image: IMG.biwaz },
  { id: 50, category: "salads", name: "سلطة الموسم", description: "", price: 250, image: IMG.seasonalSalad },

  // sauces
  { id: 51, category: "sauces", name: "كريم توم", description: "", price: 75, image: IMG.sauce },
  { id: 52, category: "sauces", name: "دينمايت", description: "", price: 75, image: IMG.sauce },
  { id: 53, category: "sauces", name: "كاري", description: "", price: 75, image: IMG.sauce },
  { id: 54, category: "sauces", name: "كتشب", description: "", price: 75, image: IMG.ketchup },
  { id: 55, category: "sauces", name: "باربيكيو", description: "", price: 75, image: IMG.barbecueSauce },
  { id: 56, category: "sauces", name: "طرطور", description: "", price: 75, image: IMG.sauce },
  { id: 57, category: "sauces", name: "رانش", description: "", price: 75, image: IMG.sauce },
  { id: 58, category: "sauces", name: "مايونيز", description: "", price: 75, image: IMG.sauce }
];

export const signatureItems = [];
