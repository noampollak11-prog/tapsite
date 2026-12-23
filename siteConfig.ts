/**
 * ============================================================
 *  SITE CONFIG — edit everything about the website here.
 *  Brand, contact info, services, projects, pricing, FAQs, etc.
 * ============================================================
 */
import {
  Rocket,
  Layers,
  ShoppingCart,
  Gauge,
  Camera,
  Briefcase,
  AtSign,
  type LucideIcon,
} from "lucide-react";

export type ProjectCategory = "landing" | "business" | "ecommerce";

export const siteConfig = {
  brand: {
    name: "DevCraft",
    tagline: "אתרים בהתאמה אישית שהופכים גולשים ללקוחות.",
    email: "hello@devcraft.example",
    /** WhatsApp number in international format, digits only (e.g. 972501234567) */
    whatsappNumber: "972501234567",
    whatsappMessage: "היי! אשמח לדבר על פרויקט של אתר.",
    responseTime: "בדרך כלל תוך 24 שעות",
    location: "עבודה מרחוק · לקוחות בכל העולם",
    copyrightHolder: "סטודיו DevCraft",
  },

  nav: [
    { label: "שירותים", href: "#services" },
    { label: "עבודות", href: "#work" },
    { label: "מחירים", href: "#pricing" },
    { label: "תהליך", href: "#process" },
    { label: "שאלות נפוצות", href: "#faq" },
  ],

  hero: {
    badge: "פתוח להזמנות לחודש הבא",
    headlineStart: "אתרים שהופכים",
    headlineHighlight: "גולשים ללקוחות משלמים",
    subheadline:
      "אני מעצב, בונה ומשיק אתרים מהירים ובהתאמה אישית לעסק שלכם — מותאמים למובייל, ידידותיים לגוגל ובנויים להמיר.",
    primaryCta: { label: "לעבודות שלי", href: "#work" },
    secondaryCta: { label: "קבלו הצעת מחיר חינם", href: "#contact" },
    trust: ["משלוח מהיר", "מותאם למובייל", "מוכן ל-SEO", "תמיכה שוטפת"],
  },

  stats: [
    { value: "48+", label: "פרויקטים שהושקו" },
    { value: "6 ימים", label: "זמן אספקה ממוצע" },
    { value: "98%", label: "שביעות רצון לקוחות" },
    { value: "98", label: "ציון PageSpeed ממוצע" },
  ],

  services: [
    {
      icon: Rocket as LucideIcon,
      title: "דפי נחיתה מותאמים",
      description:
        "דפים ממירים במיוחד לקמפיינים ולאיסוף לידים, עם מסר ברור וטעינה מהירה.",
      points: ["מוכנים לבדיקות A/B", "טפסי לידים", "הגדרת מעקב קמפיינים"],
    },
    {
      icon: Layers as LucideIcon,
      title: "אתרי עסקים",
      description:
        "אתרים מרובי עמודים שמציגים את המותג בצורה מקצועית, עם מערכת ניהול תוכן (CMS) קלה לעדכון.",
      points: ["עד 10+ עמודים", "CMS / בלוג", "עמודי צוות ושירותים"],
    },
    {
      icon: ShoppingCart as LucideIcon,
      title: "חנויות ומערכות הזמנות",
      description:
        "חנויות מקוונות ומערכות תורים עם תשלומים מאובטחים, ניהול מלאי ואישורים אוטומטיים.",
      points: ["Stripe / PayPal", "הזמנת תורים און-ליין", "התראות על הזמנות"],
    },
    {
      icon: Gauge as LucideIcon,
      title: "מהירות, SEO ותחזוקה",
      description:
        "עיצוב מחדש, שיפור ביצועים ועזרה באירוח, כדי שהאתר ישאר מהיר, בולט ובטוח.",
      points: ["שיפור Core Web Vitals", "SEO מקומי", "חבילות תחזוקה חודשיות"],
    },
  ],

  projects: [
    {
      id: "saas-launch",
      title: "השקת Nimbus SaaS",
      category: "landing" as ProjectCategory,
      categoryLabel: "דף נחיתה",
      description: "דף השקה ממוקד המרות לאפליקציית ניהול פרויקטים.",
      challenge:
        "לסטארטאפ הייתה תנועה טובה מקמפיינים ממומנים, אבל שיעור ההרשמה היה מתחת ל-1%. הדף היה איטי וההצעה המרכזית הייתה קבורה.",
      solution:
        "נבנה מחדש כדף יחיד ומהיר, עם הבטחה ברורה בראש הדף, הוכחה חברתית וטופס הרשמה של שלושה שדות.",
      features: ["הדגמת מוצר מונפשת", "CTA-ים שנבדקו ב-A/B", "זמן טעינה מתחת לשנייה", "מעקב קמפיינים מחובר"],
      tags: ["Next.js", "Tailwind", "Analytics"],
      result: "שיפור של פי 3.2 בהרשמות בחודש הראשון",
      gradient: "from-violet-600 via-fuchsia-500 to-pink-500",
      icon: Rocket as LucideIcon,
    },
    {
      id: "brightpath-dental",
      title: "מרפאת שיניים BrightPath",
      category: "business" as ProjectCategory,
      categoryLabel: "אתר עסקי",
      description: "אתר רב-עמודי חם ונגיש עם הזמנת תורים, למרפאת שיניים משפחתית.",
      challenge:
        "האתר הישן לא התאים לנייד, ומטופלים התקשרו רק כדי לשאול על שירותים ושעות פעילות.",
      solution:
        "עיצוב אתר חם ונגיש עם עמודי שירותים, עמוד צוות ומערכת ניהול תוכן שמאפשרת לצוות לעדכן שעות ופוסטים.",
      features: ["עמודי שירותים וצוות", "בלוג עם CMS", "הגדרת SEO מקומי", "טפסי יצירת קשר והזמנה"],
      tags: ["רב-עמודי", "CMS", "SEO מקומי"],
      result: "נראות בחיפוש מקומי עלתה ב-140%",
      gradient: "from-emerald-400 via-teal-500 to-cyan-500",
      icon: Briefcase as LucideIcon,
    },
    {
      id: "loom-boutique",
      title: "Loom & Linen",
      category: "ecommerce" as ProjectCategory,
      categoryLabel: "חנות מקוונת",
      description: "חנות בוטיק מקוונת עם סינון מוצרים וקופה חלקה.",
      challenge:
        "המותג מכר דרך אינסטגרם, אבל לקוחות נטשו עגלות בגלל קופה איטית ומסורבלת.",
      solution:
        "בנינו חנות נקייה עם סינון מהיר, שמירת עגלה וקופה בעמוד אחד עם תשלום מהיר.",
      features: ["סינון מוצרים", "קופה מהירה", "סנכרון מלאי", "מיילים על הזמנות"],
      tags: ["חנות", "תשלומים", "רספונסיבי"],
      result: "נטישת עגלות ירדה ב-31%",
      gradient: "from-rose-500 via-pink-500 to-orange-400",
      icon: ShoppingCart as LucideIcon,
    },
    {
      id: "studio-booking",
      title: "סטודיו Forma לפילאטיס",
      category: "ecommerce" as ProjectCategory,
      categoryLabel: "אתר הזמנות",
      description: "ניהול שיעורים ומכירת מנויים לסטודיו כושר בוטיק.",
      challenge:
        "ההזמנות נוהלו בהודעות ובגיליונות אלקטרוניים, מה שגרם להזמנות כפולות והפסד הכנסות.",
      solution:
        "יצרנו אתר הזמנות עם זמינות שיעורים בזמן אמת, תוכניות מנוי ותזכורות אוטומטיות.",
      features: ["לוח שיעורים חי", "תשלומי מנויים", "תזכורות במייל/SMS", "רשימות המתנה"],
      tags: ["הזמנות", "תשלומים", "אוטומציה"],
      result: "מנויים חודשיים כפולים",
      gradient: "from-amber-400 via-orange-500 to-red-500",
      icon: Camera as LucideIcon,
    },
    {
      id: "arcline-agency",
      title: "Arcline Architecture",
      category: "business" as ProjectCategory,
      categoryLabel: "אתר עסקי",
      description: "אתר בעל דגש על תיק עבודות, לחברת אדריכלות.",
      challenge:
        "עבודות מרשימות הוסתרו בתבנית ישנה, שגרמה לחברה להיראות קטנה ממה שהיא.",
      solution:
        "עיצוב תיק עבודות עם הרבה תמונות, מעברים חלקים, סינון פרויקטים וטופס פניות פשוט.",
      features: ["גלריות פרויקטים", "מעברי עמודים חלקים", "טופס פניות", "CMS לפרויקטים חדשים"],
      tags: ["תיק עבודות", "CMS", "אנימציה"],
      result: "פניות עלו ב-65% תוך 90 יום",
      gradient: "from-sky-500 via-blue-600 to-violet-700",
      icon: AtSign as LucideIcon,
    },
    {
      id: "fintrack-landing",
      title: "FinTrack Waitlist",
      category: "landing" as ProjectCategory,
      categoryLabel: "דף נחיתה",
      description: "דף רשימת המתנה לפני השקה, שבנה תנופה לפני ההשקה.",
      challenge: "המוצר עמד להיכנס לשוק, אבל לא היה קהל שיקבל אותו.",
      solution:
        "יצרנו דף טיזר עם רשימת המתנה מבוססת הפניות, שעון ספירה לאחור ותמריצים לשיתוף.",
      features: ["רשימת המתנה עם הפניות", "שעון ספירה לאחור", "חיבור לאימייל", "כרטיסי שיתוף לרשתות"],
      tags: ["רשימת המתנה", "הפניות", "SEO"],
      result: "12,000 הרשמות לרשימת ההמתנה לפני ההשקה",
      gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
      icon: Rocket as LucideIcon,
    },
  ],

  process: [
    {
      title: "היכרות ושיחה קצרה",
      description:
        "שיחה קצרה להבנת המטרות, קהל היעד והסגנון שאתם אוהבים. תקבלו היקף עבודה ברור והצעת מחיר קבועה.",
    },
    {
      title: "עיצוב ואב-טיפוס",
      description:
        "אני מכין את המבנה והכיוון הויזואלי לאישורכם. מאשרים לפני שנכתב קוד, כך שאין הפתעות.",
    },
    {
      title: "פיתוח ובדיקות",
      description:
        "בונה אתר מהיר ורספונסיבי, ובודק אותו במכשירים, בדפדפנים ובמהירויות שונות, כדי שיעבוד בכל מקום.",
    },
    {
      title: "השקה ותמיכה",
      description:
        "עולים לאוויר, אני מלמד אתכם לערוך תוכן, ונשאר זמין לעדכונים ולשאלות גם אחרי ההשקה.",
    },
  ],

  pricing: [
    {
      id: "starter",
      name: "סטארטר",
      price: "₪2,490",
      priceNote: "חד-פעמי",
      description: "אתר דף יחיד מלוטש, שמתחיל לאסוף לידים.",
      features: [
        "אתר דף יחיד",
        "מותאם למובייל",
        "טופס יצירת קשר",
        "הגדרות SEO בסיסיות",
        "מסירה תוך כ-5 ימים",
      ],
      popular: false,
    },
    {
      id: "growth",
      name: "צמיחה",
      price: "₪6,900",
      priceNote: "חד-פעמי",
      description: "אתר עסקי מלא עם מספר עמודים, שגדל איתכם.",
      features: [
        "עד 8 עמודים",
        "אנימציות בהתאמה אישית",
        "CMS / בלוג לעדכון קל",
        "הגדרת אנליטיקס",
        "אופטימיזציית מהירות",
        "תמיכה במייל בעדיפות",
      ],
      popular: true,
    },
    {
      id: "pro",
      name: "מותאם אישית / Pro",
      price: "בואו נדבר",
      priceNote: "מותאם לצרכים שלכם",
      description: "אתרים מתקדמים עם מסחר, הזמנות ואינטגרציות מותאמות.",
      features: [
        "מערכת חנות או הזמנות",
        "אינטגרציות מותאמות (CRM, אימייל, API)",
        "SEO וביצועים מתקדמים",
        "מנהל פרויקט ייעודי",
        "תמיכה בעדיפות",
      ],
      popular: false,
    },
  ],

  testimonials: [
    {
      name: "שרה מיטשל",
      role: "מייסדת, Bloom Skincare",
      quote:
        "DevCraft הפכו את האתר הישן והבלגן שלנו לחנות שאני גאה בה. המכירות עלו כבר בשבוע הראשון, והקופה הרבה יותר חלקה.",
      rating: 5,
    },
    {
      name: "דניאל אוקפור",
      role: "בעלים, אוקפור אינסטלציה ומערכות חימום",
      quote:
        "הייתי ספקן לגבי העבודה עם פרילנסר, אבל הם סיפקו בזמן והסבירו הכול בבהירות. עכשיו מתקשרים אליי מגוגל כל שבוע.",
      rating: 5,
    },
    {
      name: "פריה רמן",
      role: "מנהלת שיווק, Stackly",
      quote:
        "שיעור ההמרה בדף הנחיתה שלנו הכפיל את עצמו אחרי העיצוב מחדש. תשומת הלב לפרטים והמהירות באספקה היו מצוינות.",
      rating: 5,
    },
  ],

  faqs: [
    {
      q: "כמה זמן לוקח לבנות אתר?",
      a: "רוב דפי הנחיתה עולים תוך כ-5 ימים, ואתרי עסקים רב-עמודיים לוקחים 2–4 שבועות. לוח הזמנים תלוי בהכנת התוכן ובמהירות שבה מקבלים משוב.",
    },
    {
      q: "כמה עולה אתר?",
      a: "חבילות מתחילות ב-₪2,490 לאתר דף יחיד. פרויקטים רב-עמודיים וחנויות מתומחרים אחרי שיחת היכרות קצרה, כדי שתשלמו רק על מה שצריך.",
    },
    {
      q: "צריך לקנות דומיין ואירוח בעצמי?",
      a: "לא, אני יכול לטפל בזה עבורכם. ואם כבר יש לכם דומיין או אירוח, אעבוד עם מה שקיים. אלווה אתכם בכל השלבים.",
    },
    {
      q: "האתר ייראה טוב בטלפונים ובטאבלטים?",
      a: "בהחלט. כל אתר מעוצב מובייל-פירסט ונבדק במכשירי טלפון, טאבלט ומחשב לפני ההשקה.",
    },
    {
      q: "אפשר לערוך טקסטים ותמונות בעצמי אחרי ההשקה?",
      a: "כן. לאתרי עסקים ובלוג יש מערכת ניהול תוכן פשוטה, ואקליט הדרכה קצרה כדי שתרגישו בנוח לעדכן.",
    },
    {
      q: "מה אם אצטרך שינויים או תמיכה בהמשך?",
      a: "לכל פרויקט יש תמיכה אחרי ההשקה. לצרכים שוטפים אני מציע חבילות תחזוקה חודשיות הכוללות עדכונים, גיבויים, אבטחה ושינויים קטנים.",
    },
  ],

  footer: {
    blurb: "אתרים בהתאמה אישית לעסקים שרוצים תוצאות.",
    links: [
      { label: "שירותים", href: "#services" },
      { label: "עבודות", href: "#work" },
      { label: "מחירים", href: "#pricing" },
      { label: "שאלות נפוצות", href: "#faq" },
    ],
    socials: [
      { label: "אינסטגרם", href: "#", icon: Camera as LucideIcon },
      { label: "לינקדאין", href: "#", icon: Briefcase as LucideIcon },
      { label: "X / טוויטר", href: "#", icon: AtSign as LucideIcon },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
