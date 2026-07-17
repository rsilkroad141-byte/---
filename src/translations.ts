export type Language = 'he' | 'ar' | 'en' | 'ru';

export interface TranslationDict {
  dir: 'rtl' | 'ltr';
  logoTitle: string;
  logoSubtitle: string;
  navTabs: {
    insurance: string;
    savings: string;
    loans: string;
    creditInsurance: string;
  };
  actions: {
    toAccount: string;
    search: string;
    searchPlaceholder: string;
    popularSearches: string;
    noResults: string;
    searchHint: string;
    close: string;
    submit: string;
    contactBtn: string;
    directDigital: string;
    whatsappText: string;
    backToHome: string;
    breadcrumbCredit: string;
  };
  form: {
    title: string;
    subtitle: string;
    productLabel: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    successTitle: string;
    successMessage: string;
    securityBadge: string;
  };
  footer: {
    tagline: string;
    rights: string;
    colSavingsTitle: string;
    colInsuranceTitle: string;
    colToolsTitle: string;
    colCompanyTitle: string;
  };
  insurancePage: {
    heroTitle: string;
    heroSubtitle: string;
    card1Title: string;
    card1Desc: string;
    card1Button: string;
    card2Title: string;
    card2Desc: string;
    card2Button: string;
    card3Title: string;
    card3Desc: string;
    card3Button: string;
    sectionTitle: string;
    sectionSubtitle: string;
  };
  savingsPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroDesc: string;
    cardSavingsTitle: string;
    cardSavingsDesc: string;
    cardSavingsButton: string;
    loansSectionTitle: string;
    loansSectionSubtitle: string;
    loanCard1Title: string;
    loanCard1Desc: string;
    loanCard2Title: string;
    loanCard2Desc: string;
    loanCard3Title: string;
    loanCard3Desc: string;
    loanCard4Title: string;
    loanCard4Desc: string;
    loanCard5Title: string;
    loanCard5Desc: string;
    loanButton: string;
    pensionTitle: string;
    pensionDesc: string;
    pensionButton: string;
  };
  creditPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroDesc: string;
    sectionTitle: string;
    sectionSubtitle: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    card4Title: string;
    card4Desc: string;
    card5Title: string;
    card5Desc: string;
    card6Title: string;
    card6Desc: string;
    serviceTitle: string;
    serviceDesc1: string;
    serviceDesc2: string;
    serviceBtn: string;
  };
  products: {
    mortgage: string;
    reverseMortgage: string;
    allPurposeLoan: string;
    studyFundLoan: string;
    pensionLoan: string;
    insuranceLoan: string;
    generalConsultation: string;
  };
  loansPage: {
    heroSubtitle: string;
    heroCallout: string;
    allLoansTitle: string;
    ourProducts: string;
    card1Title: string;
    card1Desc: string;
    card1Product1: string;
    card1Product2: string;
    card2Title: string;
    card2Desc: string;
    card2Product1: string;
    card3Title: string;
    card3Desc: string;
    card3Product1: string;
    card4Title: string;
    card4Desc: string;
    card4Product1: string;
    faqTitle: string;
    faqs: Array<{ id: number; question: string; answer: string }>;
    legalDisclaimer1: string;
    legalDisclaimer2: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  he: {
    dir: 'rtl',
    logoTitle: 'כלל',
    logoSubtitle: 'CLAL',
    navTabs: {
      insurance: 'ביטוח',
      savings: 'חיסכון ופיננסים',
      loans: 'הלוואות ומשכנתאות',
      creditInsurance: 'ביטוח אשראי'
    },
    actions: {
      toAccount: 'לחשבון שלך',
      search: 'חפש',
      searchPlaceholder: 'מה תרצו לחפש היום? (למשל: משכנתא)',
      popularSearches: 'חיפושים נפוצים:',
      noResults: 'לא נמצאו תוצאות עבור',
      searchHint: 'נסו לחפש "משכנתא הפוכה", "הלוואה" או "אשראי"',
      close: 'סגור',
      submit: 'שליחת בקשה לייעוץ',
      contactBtn: 'השאירו פרטים ליצירת קשר',
      directDigital: 'או פנייה ישירה בדיגיטל',
      whatsappText: 'שירות לקוחות ב-WhatsApp',
      backToHome: 'דף הבית',
      breadcrumbCredit: 'ביטוח אשראי'
    },
    form: {
      title: 'בקשה להלוואה / משכנתא',
      subtitle: 'מומחה מבית כלל יחזור אליכם בהקדם',
      productLabel: 'המוצר הפיננסי המבוקש',
      nameLabel: 'שם מלא *',
      phoneLabel: 'מספר טלפון *',
      emailLabel: 'כתובת אימייל (אופציונלי)',
      messageLabel: 'הערות / פרטים נוספים',
      messagePlaceholder: 'כמה מילים על בקשתכם...',
      successTitle: 'תודה רבה! פנייתך התקבלה בהצלחה.',
      successMessage: 'נציג מומחה של כלל יחזור אליך בהקדם בטלפון שסיפקת לצורך השלמת התהליך והתאמת ההצעה המושלמת עבורך.',
      securityBadge: 'המידע שלכם מוגן ברמת אבטחה מקסימלית ועמידה בתקן כלל פיננסים.'
    },
    footer: {
      tagline: 'כלל ביטוח ופיננסים - הלוואות ומשכנתאות בהתאמה אישית.',
      rights: '© כלל חברה לביטוח בע"מ. כל הזכויות שמורות.',
      colSavingsTitle: 'חיסכון, הלוואות ומשכנתאות',
      colInsuranceTitle: 'ביטוח',
      colToolsTitle: 'שימושי',
      colCompanyTitle: 'חברת ביטוח'
    },
    insurancePage: {
      heroTitle: 'ביטוח משכנתא - ריסק ומבנה',
      heroSubtitle: 'הגנה מושלמת על הנכס והמשפחה שלך',
      card1Title: 'ביטוח משכנתא (ריסק ומבנה)',
      card1Desc: 'כיסוי מקיף המשלב ביטוח חיים למקרה מוות (ריסק) וביטוח מבנה לנזקים פיזיים לנכס המשועבד, המותאם בדיוק לדרישות הבנק המלווה.',
      card1Button: 'להגשת בקשה',
      card2Title: 'ריסק משכנתא+ (ביטוח חיים)',
      card2Desc: 'מבטיח כי במקרה של פטירת אחד הלווים, חברת הביטוח תשלם את יתרת המשכנתא ישירות לבנק, כדי להסיר דאגה מלב בני המשפחה.',
      card2Button: 'להגשת בקשה',
      card3Title: 'ביטוח מבנה דירה משועבד',
      card3Desc: 'הגנה קריטית למבנה הבית מפני נזקי טבע, אש, פריצה או רעידת אדמה, לשמירה על ערך הבטוחה שלכם בתנאים אטרקטיביים.',
      card3Button: 'להגשת בקשה',
      sectionTitle: 'שירותים והגנות נוספות',
      sectionSubtitle: 'מגוון פתרונות משלימים לשקט הנפשי שלך'
    },
    savingsPage: {
      heroTitle: 'פתרונות חיסכון ופיננסים מתקדמים',
      heroSubtitle: 'מתאימים לך את אפיק ההשקעה והמימון הנכון ביותר עבורך',
      heroDesc: 'מגוון מסלולי חיסכון גמישים, קופות גמל להשקעה ופתרונות אשראי המעניקים לך שליטה מלאה על העתיד הכלכלי שלך.',
      cardSavingsTitle: 'חיסכון פיננסי לעתיד',
      cardSavingsDesc: 'קופת גמל להשקעה המאפשרת לכם ליהנות מניהול השקעות מקצועי של כלל, עם נזילות מלאה של הכספים בכל עת ואפשרות לקצבה פטורה ממס בפרישה.',
      cardSavingsButton: 'לקבלת הצעה אטרקטיבית',
      loansSectionTitle: 'פתרונות אשראי ומימון',
      loansSectionSubtitle: 'הלוואות ומשכנתאות בתנאים מעולים ופריסת תשלומים נוחה',
      loanCard1Title: 'משכנתא רגילה',
      loanCard1Desc: 'ליווי אישי ומקצועי לרכישת דירת המגורים שלכם עם מגוון מסלולי ריבית גמישים המותאמים ליכולת ההחזר החודשית שלכם.',
      loanCard2Title: 'משכנתא הפוכה',
      loanCard2Desc: 'פתרון מימון ייחודי לבני 60 ומעלה בעלי נכס, המאפשר לקבל הלוואה לכל מטרה כנגד שעבוד הבית ללא צורך בהחזר חודשי שוטף.',
      loanCard3Title: 'הלוואה לכל מטרה',
      loanCard3Desc: 'הלוואה לכל מטרה בתנאים אטרקטיביים עם פריסת תשלומים נוחה ומותאמת אישית לצרכים הפיננסיים שלכם.',
      loanCard4Title: 'הלוואות גמל והשתלמות',
      loanCard4Desc: 'זקוקים למזומן מהיר? קבלו הלוואה בתנאים חסרי תקדים על חשבון הכספים שצברתם בקופת הגמל או בקרן ההשתלמות מבלי לפגוע בחיסכון.',
      loanCard5Title: 'הלוואות פנסיה',
      loanCard5Desc: 'אשראי נוח המבוסס על היתרות הצבורות בקרן הפנסיה שלכם, המאפשר לכם ליהנות מריביות נמוכות במיוחד ואישור מהיר.',
      loanButton: 'פרטים והגשת בקשה',
      pensionTitle: 'קרן הפנסיה של כלל',
      pensionDesc: 'הבטיחו לעצמכם וליקיריכם קצבה חודשית מכובדת בגיל פרישה עם מנגנוני ביטוח מתקדמים ודמי ניהול תחרותיים.',
      pensionButton: 'להצטרפות קלה'
    },
    creditPage: {
      heroTitle: 'כלל ביטוח אשראי',
      heroSubtitle: 'הגנה מקיפה מפני סיכוני אשראי בארץ ובעולם',
      heroDesc: 'כלל ביטוח אשראי מעניקה פתרונות מובילים להגנת העסק שלכם מפני אובדן חובות, חדלות פירעון של לקוחות וקשיים תזרימיים.',
      sectionTitle: 'מגוון תוכניות ביטוח האשראי של כלל',
      sectionSubtitle: 'הגנה מקסימלית המותאמת בדיוק לאופי וגודל הפעילות של העסק שלכם',
      card1Title: 'ביטוח לסחורות ושירותים בשוק המקומי',
      card1Desc: 'מגן על העסק מפני אי-תשלום של לקוחות בישראל בשל קשיים כלכליים או פשיטת רגל, ומאפשר לכם למכור בראש שקט בשוק המקומי.',
      card2Title: 'תוכניות ביטוח עילוי TOP UP',
      card2Desc: 'מענה משלים להגדלת מסגרות האשראי המאושרות מעבר לפוליסה הבסיסית, עבור לקוחות מפתח המרכזים היקף פעילות משמעותי.',
      card3Title: 'ביטוח סיכוני סחר חוץ',
      card3Desc: 'הגנה על פעילות היצוא שלכם מפני סיכונים מסחריים ופוליטיים במדינות היעד, המבטיחה תשלום עבור סחורות שנשלחו לחו"ל.',
      card4Title: 'ביטוח הזמנות',
      card4Desc: 'כיסוי ייחודי המגן על ההשקעה בייצור סחורה ייעודית לפי הזמנת לקוח ספציפי, עוד לפני שלב השילוח והוצאת החשבונית.',
      card5Title: 'הרחבת מקורות מימון',
      card5Desc: 'שעבוד פוליסת ביטוח האשראי לטובת הבנק המלווה מאפשר קבלת מסגרות אשראי משופרות ותנאי מימון נוחים יותר לעסק.',
      card6Title: 'ביטוח אשראי לטווח בינוני וארוך',
      card6Desc: 'פתרון ייעודי לעסקאות הנדסיות, תשתית או יצוא של מוצרי השקעה בפריסת תשלומים המשתרעת על פני מספר שנים.',
      serviceTitle: 'מרכז מידע ואנליזה',
      serviceDesc1: 'אנו מעמידים לרשותכם מאגרי מידע מתקדמים המנתחים את חוסנם הפיננסי של מיליוני חברות בארץ ובעולם.',
      serviceDesc2: 'הצוותים המקצועיים שלנו מסייעים לכם לקבל החלטות אשראי מושכלות, לזהות הזדמנויות צמיחה מבוקרות ולהימנע מלקוחות בעלי סיכון גבוה.',
      serviceBtn: 'פנייה לנציג מומחה'
    },
    products: {
      mortgage: 'משכנתא',
      reverseMortgage: 'משכנתא הפוכה',
      allPurposeLoan: 'הלוואה לכל מטרה',
      studyFundLoan: 'הלוואות גמל והשתלמות',
      pensionLoan: 'הלוואות פנסיה',
      insuranceLoan: 'הלוואות ביטוח ופיננסים',
      generalConsultation: 'ייעוץ פיננסי כללי'
    },
    loansPage: {
      heroSubtitle: 'זקוקים להלוואה לרכישת דירה או הלוואה לכל מטרה? לצורך קניית רכב? נסיעה לחו"ל? עזרה לילדים? שיפוצים בבית, או אפילו כדי לסגור את המינוס בבנק?',
      heroCallout: 'כלל ביטוח ופיננסים מציעה פתרונות מימון מגוונים המתאימים לצרכים שלכם ובתנאים מועדפים - לטווח קצר, לטווח ארוך, בהתאם לצורך, על חשבון החיסכון הפנסיוני או בשעבוד דירת המגורים.',
      allLoansTitle: 'לכל ההלוואות והמשכנתאות',
      ourProducts: 'המוצרים שלנו:',
      card1Title: 'משכנתא',
      card1Desc: '"כלל ביטוח ופיננסים" מציעה לכם גישה שונה למימון המשכנתא בדגש על זמינות, נוחות ושירות מקצועי בתנאים תחרותיים.',
      card1Product1: 'משכנתא',
      card1Product2: 'משכנתא הפוכה',
      card2Title: 'הלוואות גמל והשתלמות',
      card2Desc: 'הלוואה עם מגוון רחב של אפשרויות בחירה בתנאים מועדפים ללא ערבויות, ללא בטחונות, ללא עמלה וללא תלות במצב החשבון.',
      card2Product1: 'הלוואות גמל והשתלמות',
      card3Title: 'הלוואות פנסיה',
      card3Desc: 'הלוואה צמודה או לא צמודה לכל מטרה בתנאים הנוחים לך, כל סוגי ההלוואות ניתנים לפירעון בכל עת וללא קנסות.',
      card3Product1: 'הלוואות פנסיה',
      card4Title: 'הלוואות ביטוח ופיננסים',
      card4Desc: 'מערך ההלוואות של כלל ביטוח ופיננסים, מקנה לך את האפשרות לקבל הלוואה עם מגוון רחב של אפשרויות בחירה, ובתנאים מיטביים - ללא ערבויות.',
      card4Product1: 'הלוואות ביטוח ופיננסים',
      faqTitle: 'שאלות ותשובות בנושא משכנתאות',
      faqs: [
        {
          id: 1,
          question: "מי זכאי לקבל משכנתא הפוכה לבני 55 ומעלה?",
          answer: "כל בעל נכס מגורים הרשום על שמו, שהינו בגיל 55 ומעלה. אין צורך בהוכחת הכנסות, החזרי חוב קודמים או הצהרת בריאות. הנכס עצמו משמש כבטוחה יחידה להלוואה, והכספים יכולים לשמש לכל מטרה כגון השלמת הכנסה, עזרה לילדים, שיפוץ הבית, או טיפול רפואי."
        },
        {
          id: 2,
          question: "איזה בית יכול לשמש כבטוחה עבורנו?",
          answer: "נכס מגורים בבעלות מלאה של הלווים (דירה בבית משותף, בית פרטי או נכס דו-משפחתי) הרשום כחוק בלשכת רישום המקרקעין (טאבו), במינהל מקרקעי ישראל או בחברה משכנת מאושרת. הנכס צריך לעמוד בתנאי החברה ולהיות מוערך על ידי שמאי מוסמך מטעמנו."
        },
        {
          id: 3,
          question: "מהו סכום ההלוואה אותו תוכלו לקבל?",
          answer: "סכום ההלוואה נקבע בהתאם לשווי הנכס כפי שיוערך על ידי שמאי, ובשילוב עם גיל הלווה הצעיר ביותר. ככל שגיל הלווים מבוגר יותר, אחוז המימון המאושר עולה (הטווח נע לרוב בין 15% ל-50% משווי הבית המשועבד)."
        },
        {
          id: 4,
          question: "האם ניתן להגדיל את סכום ההלוואה בעתיד?",
          answer: "כן, בהחלט. במידה ושווי הנכס עלה עם השנים או שהגעתם לגיל המאפשר אחוז מימון גבוה יותר, ניתן להגיש בקשה להגדלת מסגרת האשראי או קבלת תוספת חד-פעמית, בכפוף לבדיקת שמאי מחודשת ואישור החברה."
        },
        {
          id: 5,
          question: "מהו שיעור הריבית על ההלוואה?",
          answer: "שיעור הריבית נקבע בהתאם למסלול שנבחר (למשל ריבית קבועה או משתנה, צמודה למדד או לא צמודה) וכן על פי תנאי השוק במועד העמדת ההלוואה. כלל מציעה ריביות אטרקטיביות ותחרותיות המותאמות אישית לפרופיל הפיננסי של הלקוח."
        },
        {
          id: 6,
          question: "מתי פורעים את ההלוואה?",
          answer: "במשכנתא הפוכה, הפירעון הסופי מתבצע לרוב רק לאחר פטירת הלווים (או הלווה האחרון מביניהם), או במידה והלווים מחליטים להעתיק את מגוריהם לצמיתות (למשל לדיור מוגן) ולמכור את הבית. בהלוואות רגילות, הפירעון מבוצע מדי חודש באמצעות תשלומים שוטפים של קרן וריבית."
        },
        {
          id: 7,
          question: "האם אתם ממשיכים להחזיק בבעלות על הבית?",
          answer: "כן, הבעלות המלאה על הנכס נשארת שלכם ב-100% לאורך כל חיי המשכנתא או ההלוואה. אתם רשאים להמשיך לגור בו, לשפץ אותו או להשכיר אותו. לטובת כלל נרשם רק שעבוד/הערת אזהרה עד לפירעון ההלוואה."
        },
        {
          id: 8,
          question: "האם קיימים תשלומי החזר חודשיים?",
          answer: "במשכנתא הפוכה קלאסית אין חובת החזר חודשי והריבית מצטרפת לקרן החוב (ריבית דריבית). עם זאת, ניתן לבחור במסלול של החזר חודשי חלקי (תשלום הריבית בלבד מדי חודש) על מנת לשמור על יתרת חוב קבועה."
        },
        {
          id: 9,
          question: "האם נוכל לשלם את הריבית במהלך חיי ההלוואה?",
          answer: "כן. באפשרותכם לבחור במסלול תשלום חודשי שוטף של הריבית בלבד (גרייס / בלון). הדבר מונע את הגדלת החוב המצטבר ומאפשר לכם להוריש נכס עם יתרת חוב נמוכה בהרבה לשאריכם."
        },
        {
          id: 10,
          question: "לשאלות נוספות ומרכז מידע",
          answer: "מרכז השירות והמידע של כלל עומד לרשותכם בכל שאלה. תוכלו לפנות אלינו באמצעות מילוי טופס יצירת הקשר באתר, פנייה ישירה לנציג אנושי או שיחה עם המומחים שלנו בטלפון. נשמח להעניק לכם פתרון מותאם אישית."
        }
      ],
      legalDisclaimer1: 'מתן ההלוואה הינו בכפוף לשיקול דעתה הבלעדי של החברה, כפי שנקבעים מעת לעת וכפי שיהיו במועד נטילת ההלוואה בפועל והכל בהתאם להוראות הסכם ההלוואה והוראות כל דין. אי עמידה בפרעון ההלוואה עלול לגרור חיוב בריבית פיגורים והליכי הוצאה לפועל.',
      legalDisclaimer2: 'הודעה בנוגע לקבלת חיווי אשראי: הננו להודיעך כי לשם בדיקת זכאותך ובחינת התקשרות עמך בעסקת אשראי, בכוונת כלל לפנות ללשכת חיווי אשראי בבקשה לקבלת חיווי אשראי לגביך. לצורך כך, לשכת האשראי תגיש לבנק ישראל בקשה לקבלת נתוני אשראי לגביך, הכלולים במאגר נתוני האשראי בבנק ישראל.'
    }
  },
  ar: {
    dir: 'rtl',
    logoTitle: 'كلال',
    logoSubtitle: 'CLAL',
    navTabs: {
      insurance: 'التأمين',
      savings: 'الادخار والتمويل',
      loans: 'القروض والرهون العقارية',
      creditInsurance: 'تأمين الائتمان'
    },
    actions: {
      toAccount: 'إلى حسابك',
      search: 'بحث',
      searchPlaceholder: 'ما الذي ترغب في البحث عنه اليوم؟ (مثال: رهن عقاري)',
      popularSearches: 'عمليات البحث الشائعة:',
      noResults: 'لم يتم العثور على نتائج لـ',
      searchHint: 'حاول البحث عن "رهن عقاري عكسي"، "قرض" أو "ائتمان"',
      close: 'إغلاق',
      submit: 'إرسال طلب استشارة',
      contactBtn: 'اترك تفاصيلك للتواصل',
      directDigital: 'أو تواصل رقمي مباشر',
      whatsappText: 'خدمة العملاء عبر الواتساب',
      backToHome: 'الصفحة الرئيسية',
      breadcrumbCredit: 'تأمين الائتمان'
    },
    form: {
      title: 'طلب قرض / رهن عقاري',
      subtitle: 'سيتصل بك خبير من كلال في أقرب وقت',
      productLabel: 'المنتج المالي المطلوب',
      nameLabel: 'الاسم الكامل *',
      phoneLabel: 'رقم الهاتف *',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      messageLabel: 'ملاحظات / تفاصيل إضافية',
      messagePlaceholder: 'بضع كلمات عن طلبك...',
      successTitle: 'شكراً جزيلاً! تم استلام طلبك بنجاح.',
      successMessage: 'سيتصل بك ممثل خبير من كلال في أقرب وقت على رقم الهاتف الذي قدمته لإكمال العملية ومطابقة العرض المثالي لك.',
      securityBadge: 'معلوماتك محمية بأعلى مستوى من الأمان ومتوافقة مع معايير كلال للتمويل.'
    },
    footer: {
      tagline: 'كلال للتأمين والتمويل - قروض ورهون عقارية مخصصة لك.',
      rights: '© شركة كلال للتأمين م.ض. جميع الحقوق محفوظة.',
      colSavingsTitle: 'الادخار والقروض والرهون العقارية',
      colInsuranceTitle: 'التأمين',
      colToolsTitle: 'روابط مفيدة',
      colCompanyTitle: 'شركة التأمين'
    },
    insurancePage: {
      heroTitle: 'تأمين الرهن العقاري - المخاطر والمباني',
      heroSubtitle: 'حماية مثالية لممتلكاتك وعائلتك',
      card1Title: 'تأمين الرهن العقاري (المخاطر والمباني)',
      card1Desc: 'تغطية شاملة تجمع بين التأمين على الحياة في حالة الوفاة (المخاطر) وتأمين المبنى ضد الأضرار المادية للعقار المرهون، بما يتوافق تماماً مع متطلبات البنك المقرض.',
      card1Button: 'تقديم طلب',
      card2Title: 'مخاطر الرهن العقاري+ (التأمين على الحياة)',
      card2Desc: 'يضمن أنه في حالة وفاة أحد المقترضين، ستدفع شركة التأمين رصيد الرهن العقاري المتبقي مباشرة إلى البنك، لإزالة القلق عن أفراد الأسرة.',
      card2Button: 'تقديم طلب',
      card3Title: 'تأمين مبنى الشقة المرهونة',
      card3Desc: 'حماية بالغة الأهمية لهيكل المنزل ضد الكوارث الطبيعية، الحريق، السطو أو الزلازل، للحفاظ على قيمة عقارك المرهون بشروط جذابة.',
      card3Button: 'تقديم طلب',
      sectionTitle: 'خدمات وحمايات إضافية',
      sectionSubtitle: 'مجموعة من الحلول المتكاملة لراحتك النفسية'
    },
    savingsPage: {
      heroTitle: 'حلول ادخار وتمويل متطورة',
      heroSubtitle: 'نختار لك أفضل قنوات الاستثمار والتمويل المناسبة لك',
      heroDesc: 'مجموعة متنوعة من مسارات الادخار المرنة، وصناديق الادخار الاستثمارية، وحلول الائتمان التي تمنحك السيطرة الكاملة على مستقبلك المالي.',
      cardSavingsTitle: 'الادخار المالي للمستقبل',
      cardSavingsDesc: 'صندوق ادخار استثماري يتيح لك الاستفادة من إدارة الاستثمار الاحترافية من كلال، مع سيولة كاملة للأموال في أي وقت وإمكانية الحصول على معاش معفى من الضرائب عند التقاعد.',
      cardSavingsButton: 'للحصول على عرض جذاب',
      loansSectionTitle: 'حلول الائتمان والتمويل',
      loansSectionSubtitle: 'قروض ورهون عقارية بشروط ممتازة وجدول دفع مريح',
      loanCard1Title: 'رهن عقاري عادي',
      loanCard1Desc: 'مرافقة شخصية ومهنية لشراء شقتك السكنية مع مجموعة متنوعة من مسارات الفائدة المرنة المتوافقة مع قدرتك على السداد الشهري.',
      loanCard2Title: 'رهن عقاري عكسي',
      loanCard2Desc: 'حل تمويلي فريد لمن تبلغ أعمارهم 60 عاماً فما فوق من أصحاب العقارات، يتيح الحصول على قرض لأي غرض بضمان المنزل دون الحاجة لسداد شهري جاري.',
      loanCard3Title: 'قرض لأي غرض',
      loanCard3Desc: 'قرض لأي غرض بشروط جذابة وجدول دفع مريح ومخصص لاحتياجاتك المالية.',
      loanCard4Title: 'قروض صناديق الادخار والتعليم',
      loanCard4Desc: 'هل تحتاج إلى نقد سريع؟ احصل على قرض بشروط غير مسبوقة بضمان الأموال المتراكمة في صندوق الادخار أو التعليم دون المساس بمدخراتك.',
      loanCard5Title: 'قروض التقاعد',
      loanCard5Desc: 'ائتمان مريح يعتمد على الأرصدة المتراكمة في صندوق التقاعد الخاص بك، مما يتيح لك الاستفادة من أسعار فائدة منخفضة للغاية وموافقة سريعة.',
      loanButton: 'تفاصيل وتقديم الطلب',
      pensionTitle: 'صندوق تقاعد كلال',
      pensionDesc: 'امنح نفسك وأحبائك معاشاً شهرياً محترماً عند التقاعد مع آليات تأمين متطورة ورسوم إدارة تنافسية.',
      pensionButton: 'للانضمام السهل'
    },
    creditPage: {
      heroTitle: 'كلال لتأمين الائتمان',
      heroSubtitle: 'حماية شاملة ضد مخاطر الائتمان محلياً وعالمياً',
      heroDesc: 'تقدم كلال لتأمين الائتمان حلولاً رائدة لحماية عملك من خسارة الديون، وإعسار العملاء، وصعوبات التدفق النقدي.',
      sectionTitle: 'مجموعة برامج تأمين الائتمان من كلال',
      sectionSubtitle: 'حماية قصوى مخصصة تماماً لطبيعة وحجم نشاط عملك',
      card1Title: 'تأمين البضائع والخدمات في السوق المحلي',
      card1Desc: 'يحمي العمل من عدم سداد العملاء في إسرائيل بسبب الصعوبات الاقتصادية أو الإفلاس، مما يتيح لك البيع براحة بال في السوق المحلي.',
      card2Title: 'برامج تأمين إضافية TOP UP',
      card2Desc: 'استجابة تكميلية لزيادة حدود الائتمان المعتمدة بما يتجاوز البوليصة الأساسية، للعملاء الرئيسيين الذين يركزون على حجم نشاط كبير.',
      card3Title: 'تأمين مخاطر التجارة الخارجية',
      card3Desc: 'حماية نشاط التصدير الخاص بك من المخاطر التجارية والسياسية في بلدان الوجهة، مما يضمن الدفع مقابل البضائع المشحونة إلى الخارج.',
      card4Title: 'تأمين الطلبات',
      card4Desc: 'تغطية فريدة تحمي الاستثمار في إنتاج بضائع مخصصة بناءً على طلب عميل معين، حتى قبل مرحلة الشحن وإصدار الفاتورة.',
      card5Title: 'توسيع مصادر التمويل',
      card5Desc: 'رهن بوليصة تأمين الائتمان لصالح البنك المقرض يتيح الحصول على حدود ائتمانية محسنة وشروط تمويل أكثر ملاءمة للعمل.',
      card6Title: 'تأمين الائتمان للمدى المتوسط والطويل',
      card6Desc: 'حل مخصص للمعاملات الهندسية، البنية التحتية أو تصدير المنتجات الاستثمارية بجدول سداد يمتد على مدى عدة سنوات.',
      serviceTitle: 'مركز المعلومات والتحليل',
      serviceDesc1: 'نضع تحت تصرفكم قواعد بيانات متطورة تحلل الملاءة المالية لملايين الشركات في إسرائيل وحول العالم.',
      serviceDesc2: 'تساعدكم فرقنا المهنية على اتخاذ قرارات ائتمانية مدروسة، وتحديد فرص النمو الخاضعة للرقابة، وتجنب العملاء ذوي المخاطر العالية.',
      serviceBtn: 'التواصل مع خبير'
    },
    products: {
      mortgage: 'رهن عقاري',
      reverseMortgage: 'رهن عقاري عكسي',
      allPurposeLoan: 'قرض لأي غرض',
      studyFundLoan: 'قروض صناديق الادخار والتعليم',
      pensionLoan: 'قروض التقاعد',
      insuranceLoan: 'قروض التأمين والتمويل',
      generalConsultation: 'استشارة مالية عامة'
    },
    loansPage: {
      heroSubtitle: 'هل تحتاج إلى قرض لشراء شقة أو قرض لأي غرض؟ لشراء سيارة؟ السفر للخارج؟ مساعدة الأبناء؟ تجديد المنزل، أو حتى لسحب مكشوف في البنك؟',
      heroCallout: 'تقدم كلال للتأمين والتمويل حلولاً تمويلية متنوعة تناسب احتياجاتكم وبشروط تفضيلية - للمدى القصير والطويل، حسب الحاجة، بضمان الادخار التقاعدي أو بضمان الشقة السكنية.',
      allLoansTitle: 'لجميع القروض والرهون العقارية',
      ourProducts: 'منتجاتنا:',
      card1Title: 'الرهن العقاري',
      card1Desc: 'تقدم لكم "كلال للتأمين والتمويل" نهجاً مختلفاً لتمويل الرهن العقاري مع التركيز على التوفر والراحة والخدمة المهنية بشروط تنافسية.',
      card1Product1: 'رهن عقاري',
      card1Product2: 'رهن عقاري عكسي',
      card2Title: 'قروض صناديق الادخار والتعليم',
      card2Desc: 'قرض مع مجموعة واسعة من الخيارات بشروط تفضيلية بدون كفلاء، وبدون ضمانات، وبدون عمولات ودون الاعتماد على حالة الحساب.',
      card2Product1: 'قروض صناديق الادخار والتعليم',
      card3Title: 'قروض التقاعد',
      card3Desc: 'قرض مرتبط أو غير مرتبط بأي غرض بالشروط المريحة لك، وجميع أنواع القروض قابلة للسداد في أي وقت ودون غرامات.',
      card3Product1: 'قروض التقاعد',
      card4Title: 'قروض التأمين والتمويل',
      card4Desc: 'تتيح لك منظومة القروض من كلال للتأمين والتمويل إمكانية الحصول على قرض مع مجموعة واسعة من الخيارات وبأفضل الشروط - بدون كفلاء.',
      card4Product1: 'قروض التأمين والتمويل',
      faqTitle: 'أسئلة وأجوبة حول الرهون العقارية',
      faqs: [
        {
          id: 1,
          question: "من يحق له الحصول على رهن عقاري عكسي لمن تبلغ أعمارهم 55 عامًا فما فوق؟",
          answer: "كل مالك عقار سكني مسجل باسمه، ويبلغ من العمر 55 عامًا أو أكثر. لا حاجة لإثبات الدخل أو سداد ديون سابقة أو إعلان صحي. العقار نفسه بمثابة ضمان وحيد للقرض، ويمكن استخدام الأموال لأي غرض مثل مكمل الدخل، مساعدة الأبناء، تجديد المنزل، أو العلاج الطبي."
        },
        {
          id: 2,
          question: "أي نوع من المنازل يمكن أن يكون بمثابة ضمان لنا؟",
          answer: "عقار سكني مملوك بالكامل للمقترضين (شقة في مبنى مشترك، منزل خاص أو عقار ثنائي العائلة) مسجل قانونًا في مكتب تسجيل العقارات (الطابو)، أو سلطة أراضي إسرائيل أو شركة إسكان معتمدة. يجب أن يستوفي العقار شروط الشركة ويتم تقييمه من قبل خبير معتمد من قبلنا."
        },
        {
          id: 3,
          question: "ما هو مبلغ القرض الذي يمكنك الحصول عليه؟",
          answer: "يتم تحديد مبلغ القرض بناءً على قيمة العقار كما يقيمها المخمن، وبالاقتران مع عمر أصغر مقترض. كلما كان عمر المقترضين أكبر، زادت نسبة التمويل المعتمدة (تتراوح النسبة عادة بين 15٪ و 50٪ من قيمة المنزل المرهون)."
        },
        {
          id: 4,
          question: "هل يمكن زيادة مبلغ القرض في المستقبل؟",
          answer: "نعم بالتأكيد. إذا ارتفعت قيمة العقار على مر السنين أو بلغت سنًا تسمح بنسبة تمويل أعلى، فيمكنك تقديم طلب لزيادة حد الائتمان أو الحصول على دفعة إضافية لمرة واحدة، شريطة إعادة تقييم المخمن وموافقة الشركة."
        },
        {
          id: 5,
          question: "ما هي نسبة الفائدة على القرض؟",
          answer: "يتم تحديد سعر الفائدة وفقًا للمسار المختار (على سبيل المثال، فائدة ثابتة أو متغيرة، مرتبطة بالمؤشر أو غير مرتبطة) وكذلك وفقًا لشروط السوق في تاريخ تقديم القرض. تقدم كلال أسعار فائدة جذابة وتنافسية مخصصة للبروفايل المالي للعميل."
        },
        {
          id: 6,
          question: "متى يتم سداد القرض؟",
          answer: "في الرهن العقاري العكسي، يتم السداد النهائي عادةً فقط بعد وفاة المقترضين (أو آخرهم)، أو إذا قرر المقترضون الانتقال دائمًا (على سبيل المثال إلى سكن محمي) وبيع المنزل. في القروض العادية، يتم السداد شهريًا من خلال الدفعات الجارية للأصل والفائدة."
        },
        {
          id: 7,
          question: "هل تستمر في امتلاك المنزل؟",
          answer: "نعم، تبقى الملكية الكاملة للعقار لك بنسبة 100٪ طوال فترة الرهن العقاري أو القرض. يحق لك الاستمرار في العيش فيه أو تجديده أو تأجيره. يتم تسجيل رهن/ملاحظة تحذيرية فقط لصالح كلال حتى يتم سداد القرض."
        },
        {
          id: 8,
          question: "هل هناك دفعات سداد شهرية؟",
          answer: "في الرهن العقاري العكسي الكلاسيكي، لا يوجد التزام بالسداد الشهري وتضاف الفائدة إلى أصل الدين (الفائدة المركبة). ومع ذلك، يمكن اختيار مسار السداد الشهري الجزئي (دفع الفائدة فقط شهريًا) للحفاظ على رصيد دين ثابت."
        },
        {
          id: 9,
          question: "هل يمكننا دفع الفائدة خلال فترة القرض؟",
          answer: "نعم. يمكنك اختيار مسار الدفع الشهري الجاري للفائدة فقط (فترة سماح / بالون). هذا يمنع زيادة الدين المتراكم ويسمح لك بتوريث عقار برصيد دين أقل بكثير لورثتك."
        },
        {
          id: 10,
          question: "لمزيد من الأسئلة ومركز المعلومات",
          answer: "يقف مركز الخدمة والمعلومات في كلال لخدمتكم في أي سؤال. يمكنك الاتصال بنا عن طريق ملء نموذج الاتصال على الموقع، أو التوجه المباشر إلى ممثل بشري، أو التحدث مع خبرائنا عبر الهاتف. يسعدنا تقديم حل مخصص لك."
        }
      ],
      legalDisclaimer1: 'يخضع تقديم القرض للقرار الحصري للشركة، كما يتم تحديده من وقت لآخر وكما سيكون في تاريخ أخذ القرض الفعلي، وكل ذلك وفقًا لأحكام اتفاقية القرض وأحكام القانون. قد يؤدي عدم سداد القرض في الموعد إلى فرض فائدة تأخير وإجراءات تنفيذية.',
      legalDisclaimer2: 'إشعار بشأن استلام مؤشر قروض: نود إبلاغك أنه من أجل التحقق من أهليتك والنظر في الدخول في معاملة قروض معك، نعتزم الاتصال بمنظمة القروض لطلب الحصول على مؤشر قروض خاص بك. لهذا الغرض، ستقدم منظمة القروض لبنك إسرائيل طلبًا للحصول على معطيات قروض عنك، مدرجة في قاعدة معطيات القروض في بنك إسرائيل.'
    }
  },
  en: {
    dir: 'ltr',
    logoTitle: 'CLAL',
    logoSubtitle: 'Clal',
    navTabs: {
      insurance: 'Insurance',
      savings: 'Savings & Finance',
      loans: 'Loans & Mortgages',
      creditInsurance: 'Credit Insurance'
    },
    actions: {
      toAccount: 'To Your Account',
      search: 'Search',
      searchPlaceholder: 'What would you like to search today? (e.g. mortgage)',
      popularSearches: 'Popular Searches:',
      noResults: 'No results found for',
      searchHint: 'Try searching "reverse mortgage", "loan" or "credit"',
      close: 'Close',
      submit: 'Request Consultation',
      contactBtn: 'Leave Details to Contact',
      directDigital: 'Or Direct Digital Contact',
      whatsappText: 'Customer Service on WhatsApp',
      backToHome: 'Home',
      breadcrumbCredit: 'Credit Insurance'
    },
    form: {
      title: 'Loan / Mortgage Request',
      subtitle: 'A Clal expert will get back to you shortly',
      productLabel: 'Requested Financial Product',
      nameLabel: 'Full Name *',
      phoneLabel: 'Phone Number *',
      emailLabel: 'Email Address (Optional)',
      messageLabel: 'Comments / Additional Details',
      messagePlaceholder: 'A few words about your request...',
      successTitle: 'Thank you! Your request has been received.',
      successMessage: 'A Clal expert will call you shortly on the phone number provided to complete the process and customize the perfect offer for you.',
      securityBadge: 'Your information is protected at maximum security level compliance with Clal Finance standard.'
    },
    footer: {
      tagline: 'Clal Insurance & Finance - Customized Loans & Mortgages.',
      rights: '© Clal Insurance Company Ltd. All rights reserved.',
      colSavingsTitle: 'Savings, Loans & Mortgages',
      colInsuranceTitle: 'Insurance',
      colToolsTitle: 'Useful Links',
      colCompanyTitle: 'Insurance Company'
    },
    insurancePage: {
      heroTitle: 'Mortgage Insurance - Life & Structure',
      heroSubtitle: 'Perfect protection for your property and your family',
      card1Title: 'Mortgage Insurance (Life & Structure)',
      card1Desc: 'Comprehensive coverage combining life insurance for death case (risk) and structure insurance for physical damages to the mortgaged property, tailored exactly to the lender bank\'s requirements.',
      card1Button: 'Apply Now',
      card2Title: 'Mortgage Risk+ (Life Insurance)',
      card2Desc: 'Ensures that in the event of the death of one of the borrowers, the insurance company will pay the remaining mortgage balance directly to the bank, removing worry from family members.',
      card2Button: 'Apply Now',
      card3Title: 'Mortgage Property Structure Insurance',
      card3Desc: 'Critical protection for the home structure against natural disasters, fire, burglary or earthquake, to preserve the value of your collateral under attractive terms.',
      card3Button: 'Apply Now',
      sectionTitle: 'Additional Services & Protections',
      sectionSubtitle: 'A variety of complementary solutions for your peace of mind'
    },
    savingsPage: {
      heroTitle: 'Advanced Savings & Financial Solutions',
      heroSubtitle: 'Matching you with the most suitable investment & financing channel',
      heroDesc: 'A variety of flexible savings tracks, provident funds for investment, and credit solutions that give you full control over your financial future.',
      cardSavingsTitle: 'Financial Savings for the Future',
      cardSavingsDesc: 'A provident fund for investment that allows you to enjoy professional investment management by Clal, with full liquidity of funds at any time and the option of a tax-exempt annuity at retirement.',
      cardSavingsButton: 'Get an Attractive Offer',
      loansSectionTitle: 'Credit & Financing Solutions',
      loansSectionSubtitle: 'Loans and mortgages under excellent conditions and convenient payment plans',
      loanCard1Title: 'Regular Mortgage',
      loanCard1Desc: 'Personal and professional guidance for purchasing your residential apartment with a variety of flexible interest rate tracks adapted to your monthly repayment capacity.',
      loanCard2Title: 'Reverse Mortgage',
      loanCard2Desc: 'A unique financing solution for property owners aged 60 and over, allowing you to receive a loan for any purpose against home mortgaging without the need for ongoing monthly repayments.',
      loanCard3Title: 'Loan for Any Purpose',
      loanCard3Desc: 'A loan for any purpose under attractive terms with a convenient payment plan customized to your financial needs.',
      loanCard4Title: 'Provident & Study Fund Loans',
      loanCard4Desc: 'Need quick cash? Get a loan under unprecedented conditions against the funds accumulated in your study or provident fund without harming the savings.',
      loanCard5Title: 'Pension Loans',
      loanCard5Desc: 'Convenient credit based on the accumulated balances in your pension fund, allowing you to enjoy exceptionally low interest rates and fast approval.',
      loanButton: 'Details & Application',
      pensionTitle: 'Clal Pension Fund',
      pensionDesc: 'Secure a respectable monthly pension for yourself and your loved ones at retirement age with advanced insurance mechanisms and competitive management fees.',
      pensionButton: 'Join Easily'
    },
    creditPage: {
      heroTitle: 'Clal Credit Insurance',
      heroSubtitle: 'Comprehensive protection against credit risks locally and globally',
      heroDesc: 'Clal Credit Insurance provides leading solutions to protect your business against bad debt loss, customer insolvency, and cash flow difficulties.',
      sectionTitle: 'Clal\'s Credit Insurance Programs Range',
      sectionSubtitle: 'Maximum protection tailored exactly to the nature and size of your business operations',
      card1Title: 'Domestic Market Goods & Services Insurance',
      card1Desc: 'Protects the business against non-payment by customers in Israel due to financial difficulties or bankruptcy, allowing you to sell with peace of mind in the local market.',
      card2Title: 'TOP UP Insurance Programs',
      card2Desc: 'Complementary response to increase approved credit limits beyond the basic policy, for key customers concentrating a significant volume of activity.',
      card3Title: 'Export Credit Risk Insurance',
      card3Desc: 'Protection of your export activities against commercial and political risks in the destination countries, ensuring payment for goods shipped abroad.',
      card4Title: 'Order Cover Insurance',
      card4Desc: 'Unique coverage protecting investment in manufacturing dedicated goods according to a specific customer order, even before the shipping and invoicing stage.',
      card5Title: 'Expansion of Funding Sources',
      card5Desc: 'Pledging the credit insurance policy in favor of the lending bank allows obtaining improved credit lines and more favorable financing terms for the business.',
      card6Title: 'Medium & Long Term Credit Insurance',
      card6Desc: 'A dedicated solution for engineering transactions, infrastructure, or export of investment products with payment plans extending over several years.',
      serviceTitle: 'Information & Analysis Center',
      serviceDesc1: 'We provide you with advanced databases analyzing the financial strength of millions of companies in Israel and around the world.',
      serviceDesc2: 'Our professional teams help you make informed credit decisions, identify controlled growth opportunities, and avoid high-risk customers.',
      serviceBtn: 'Contact a Specialist'
    },
    products: {
      mortgage: 'Mortgage',
      reverseMortgage: 'Reverse Mortgage',
      allPurposeLoan: 'Loan for Any Purpose',
      studyFundLoan: 'Provident & Study Fund Loan',
      pensionLoan: 'Pension Loan',
      insuranceLoan: 'Insurance & Finance Loan',
      generalConsultation: 'General Financial Consultation'
    },
    loansPage: {
      heroSubtitle: 'Need a loan to buy an apartment or a loan for any purpose? To buy a car? Travel abroad? Help the kids? Home renovations, or even to close a bank overdraft?',
      heroCallout: 'Clal Insurance & Finance offers a variety of financing solutions tailored to your needs and on preferred terms - short-term, long-term, as needed, against your pension savings, or by mortgaging your residential apartment.',
      allLoansTitle: 'All Loans & Mortgages',
      ourProducts: 'Our products:',
      card1Title: 'Mortgage',
      card1Desc: '"Clal Insurance & Finance" offers you a different approach to mortgage financing, focusing on availability, convenience, and professional service under competitive terms.',
      card1Product1: 'Mortgage',
      card1Product2: 'Reverse Mortgage',
      card2Title: 'Provident & Study Fund Loans',
      card2Desc: 'A loan with a wide variety of options under preferred terms without guarantors, collateral, fees, and regardless of your account status.',
      card2Product1: 'Provident & Study Fund Loans',
      card3Title: 'Pension Loans',
      card3Desc: 'An index-linked or unlinked loan for any purpose on terms convenient to you; all types of loans can be repaid at any time without penalties.',
      card3Product1: 'Pension Loans',
      card4Title: 'Insurance & Finance Loans',
      card4Desc: 'The loan system of Clal Insurance & Finance gives you the opportunity to receive a loan with a wide variety of choices, and under optimal conditions - without guarantors.',
      card4Product1: 'Insurance & Finance Loans',
      faqTitle: 'Mortgage Q&A',
      faqs: [
        {
          id: 1,
          question: "Who is eligible for a reverse mortgage for ages 55 and over?",
          answer: "Any residential property owner registered under their name, who is aged 55 or over. No proof of income, past debt repayments, or health declaration is required. The property itself serves as the sole collateral for the loan, and the funds can be used for any purpose such as supplementary income, helping children, home renovation, or medical treatment."
        },
        {
          id: 2,
          question: "Which house can serve as collateral for us?",
          answer: "A residential property fully owned by the borrowers (apartment in a shared building, private house, or semi-detached property) legally registered in the Land Registry (Tabu), the Israel Land Authority, or an approved housing company. The property must meet the company's terms and be valued by an authorized appraiser on our behalf."
        },
        {
          id: 3,
          question: "What is the loan amount you can receive?",
          answer: "The loan amount is determined based on the value of the property as appraised, combined with the age of the youngest borrower. As the age of the borrowers increases, the approved financing percentage increases (usually ranging between 15% and 50% of the mortgaged home value)."
        },
        {
          id: 4,
          question: "Is it possible to increase the loan amount in the future?",
          answer: "Yes, absolutely. If the property value has increased over the years or you have reached an age that allows for a higher financing percentage, you can submit a request to increase the credit line or receive a one-time addition, subject to a re-evaluation by an appraiser and company approval."
        },
        {
          id: 5,
          question: "What is the interest rate on the loan?",
          answer: "The interest rate is determined according to the track selected (e.g., fixed or variable rate, CPI-linked or unlinked) and based on market conditions at the time of loan provision. Clal offers attractive and competitive interest rates customized to the client's financial profile."
        },
        {
          id: 6,
          question: "When is the loan repaid?",
          answer: "In a reverse mortgage, final repayment is usually made only after the passing of the borrowers (or the last survivor), or if the borrowers decide to relocate permanently (e.g., to assisted living) and sell the house. In regular loans, repayment is made monthly through ongoing payments of principal and interest."
        },
        {
          id: 7,
          question: "Do you continue to own the house?",
          answer: "Yes, full ownership of the property remains 100% yours throughout the life of the mortgage or loan. You are entitled to continue living in it, renovating it, or renting it out. Only a mortgage lien/caveat is registered in favor of Clal until the loan is repaid."
        },
        {
          id: 8,
          question: "Are there monthly repayment payments?",
          answer: "In a classic reverse mortgage, there is no monthly repayment obligation, and the interest is added to the principal debt (compound interest). However, you can choose a partial monthly repayment track (paying interest only every month) to keep the remaining debt balance constant."
        },
        {
          id: 9,
          question: "Can we pay the interest during the life of the loan?",
          answer: "Yes. You can choose a continuous monthly payment track for interest only (grace/balloon). This prevents the accumulated debt from growing and allows you to bequeath a property with a much lower remaining debt balance to your heirs."
        },
        {
          id: 10,
          question: "For further questions and information center",
          answer: "Clal's service and information center is at your service for any question. You can contact us by filling out the contact form on the website, directly approaching a human representative, or speaking with our experts on the phone. We will be happy to provide a customized solution."
        }
      ],
      legalDisclaimer1: 'The provision of the loan is subject to the sole discretion of the company, as determined from time to time and as of the date of taking the loan, all in accordance with the provisions of the loan agreement and applicable law. Failure to repay the loan may result in late interest charges and execution proceedings.',
      legalDisclaimer2: 'Notice regarding receipt of credit indication: We hereby inform you that for the purpose of checking your eligibility and considering a transaction with you, Clal intends to apply to the Credit Indication Bureau to receive a credit indication about you. For this purpose, the Credit Bureau will submit a request to the Bank of Israel to receive credit data about you, which is included in the Credit Data Registry of the Bank of Israel.'
    }
  },
  ru: {
    dir: 'ltr',
    logoTitle: 'CLAL',
    logoSubtitle: 'Clal',
    navTabs: {
      insurance: 'Страхование',
      savings: 'Сбережения и Финансы',
      loans: 'Кредиты и Ипотека',
      creditInsurance: 'Кредитное страхование'
    },
    actions: {
      toAccount: 'В Личный Кабинет',
      search: 'Поиск',
      searchPlaceholder: 'Что вы хотите найти сегодня? (например, ипотека)',
      popularSearches: 'Популярные запросы:',
      noResults: 'Результаты не найдены для',
      searchHint: 'Попробуйте поискать "обратная ипотека", "кредит" или "кредитное страхование"',
      close: 'Закрыть',
      submit: 'Запросить консультацию',
      contactBtn: 'Оставить контакты',
      directDigital: 'Или прямое цифровое обращение',
      whatsappText: 'Служба поддержки в WhatsApp',
      backToHome: 'Главная',
      breadcrumbCredit: 'Кредитное страхование'
    },
    form: {
      title: 'Заявка на Кредит / Ипотеку',
      subtitle: 'Специалист Clal свяжется с вами в ближайшее время',
      productLabel: 'Желаемый финансовый продукт',
      nameLabel: 'Полное имя *',
      phoneLabel: 'Номер телефона *',
      emailLabel: 'Электронная почта (опционально)',
      messageLabel: 'Комментарии / Дополнительно',
      messagePlaceholder: 'Несколько слов о вашем запросе...',
      successTitle: 'Спасибо! Ваша заявка успешно получена.',
      successMessage: 'Специалист Clal свяжется с вами по указанному телефону в ближайшее время, чтобы завершить процесс и подобрать идеальное предложение.',
      securityBadge: 'Ваши данные защищены на максимальном уровне безопасности и соответствуют стандартам Clal Finance.'
    },
    footer: {
      tagline: 'Clal Страхование и Финансы - Кредиты и Ипотека по индивидуальным условиям.',
      rights: '© Clal Insurance Company Ltd. Все права защищены.',
      colSavingsTitle: 'Сбережения, кредиты и ипотека',
      colInsuranceTitle: 'Страхование',
      colToolsTitle: 'Полезные ссылки',
      colCompanyTitle: 'Страховая компания'
    },
    insurancePage: {
      heroTitle: 'Ипотечное страхование - Жизнь и Строение',
      heroSubtitle: 'Идеальная защита вашей недвижимости и вашей семьи',
      card1Title: 'Ипотечное страхование (Жизнь и Строение)',
      card1Desc: 'Комплексное покрытие, сочетающее страхование жизни на случай смерти (риск) и страхование строения от физического ущерба заложенному имуществу, адаптированное точно под требования банка-кредитора.',
      card1Button: 'Подать заявку',
      card2Title: 'Ипотечный Риск+ (Страхование жизни)',
      card2Desc: 'Гарантирует, что в случае смерти одного из заемщиков страховая компания выплатит оставшийся долг по ипотеке напрямую банку, избавляя семью от долгов.',
      card2Button: 'Подать заявку',
      card3Title: 'Страхование строения заложенной квартиры',
      card3Desc: 'Важнейшая защита конструкции дома от стихийных бедствий, пожара, кражи со взломом или землетрясения для сохранения стоимости вашего залога на выгодных условиях.',
      card3Button: 'Подать заявку',
      sectionTitle: 'Дополнительные услуги и защита',
      sectionSubtitle: 'Широкий спектр сопутствующих решений для вашего душевного спокойствия'
    },
    savingsPage: {
      heroTitle: 'Современные сберегательные и финансовые решения',
      heroSubtitle: 'Подберем для вас наиболее подходящий инвестиционный и кредитный инструмент',
      heroDesc: 'Разнообразие гибких сберегательных программ, инвестиционных фондов и кредитных решений, дающих вам полный контроль над своим финансовым будущим.',
      cardSavingsTitle: 'Финансовые сбережения на будущее',
      cardSavingsDesc: 'Инвестиционный фонд, позволяющий пользоваться профессиональным управлением инвестициями от Clal с полной ликвидностью средств в любое время и возможностью получения необлагаемой налогом пенсии при выходе на заслуженный отдых.',
      cardSavingsButton: 'Получить выгодное предложение',
      loansSectionTitle: 'Кредитные и финансовые решения',
      loansSectionSubtitle: 'Кредиты и ипотека на отличных условиях и с удобной схемой выплат',
      loanCard1Title: 'Обычная ипотека',
      loanCard1Desc: 'Персональное и профессиональное сопровождение покупки жилья с гибкими процентными ставками, адаптированными к вашим ежемесячным возможностям оплаты.',
      loanCard2Title: 'Обратная ипотека',
      loanCard2Desc: 'Уникальное финансовое решение для собственников недвижимости в возрасте 60 лет и старше, позволяющее получить кредит на любые цели под залог дома без необходимости ежемесячных выплат.',
      loanCard3Title: 'Кредит на любые цели',
      loanCard3Desc: 'Кредит на любые нужды на привлекательных условиях с удобным графиком платежей, адаптированным под ваши финансовые возможности.',
      loanCard4Title: 'Кредиты под сберегательные фонды',
      loanCard4Desc: 'Нужны наличные быстро? Получите кредит на беспрецедентных условиях под залог средств, накопленных в вашем учебном или сберегательном фонде, без ущерба для накоплений.',
      loanCard5Title: 'Пенсионные кредиты',
      loanCard5Desc: 'Удобный кредит на основе накоплений в вашем пенсионном фонде, позволяющий воспользоваться исключительно низкими процентными ставками и быстрым одобрением.',
      loanButton: 'Подробнее и подача заявки',
      pensionTitle: 'Пенсионный фонд Clal',
      pensionDesc: 'Обеспечьте себе и своим близким достойную ежемесячную пенсию по достижении пенсионного возраста с передовыми механизмами страхования и конкурентоспособными сборами.',
      pensionButton: 'Легкое вступление'
    },
    creditPage: {
      heroTitle: 'Clal Кредитное страхование',
      heroSubtitle: 'Всесторонняя защита от кредитных рисков на местном и мировом рынках',
      heroDesc: 'Clal Credit Insurance предоставляет передовые решения для защиты вашего бизнеса от безнадежных долгов, неплатежеспособности клиентов и трудностей с денежными потоками.',
      sectionTitle: 'Линейка программ кредитного страхования Clal',
      sectionSubtitle: 'Максимальная защита, разработанная точно под характер и масштабы деятельности вашего бизнеса',
      card1Title: 'Страхование товаров и услуг на внутреннем рынке',
      card1Desc: 'Защищает бизнес от неплатежей со стороны клиентов в Израиле из-за финансовых трудностей или банкротства, позволяя вам спокойно продавать на местном рынке.',
      card2Title: 'Программы страхования TOP UP',
      card2Desc: 'Дополнительное решение для увеличения одобренных кредитных лимитов сверх базового полиса для ключевых клиентов, аккумулирующих значительный объем операций.',
      card3Title: 'Страхование кредитных рисков при экспорте',
      card3Desc: 'Защита вашей экспортной деятельности от коммерческих и политических рисков в странах назначения, гарантирующая оплату за товары, отправленные за рубеж.',
      card4Title: 'Страхование заказов',
      card4Desc: 'Уникальное покрытие, защищающее инвестиции в производство специализированных товаров по конкретному заказу клиента еще до этапа отгрузки и выставления счета.',
      card5Title: 'Расширение источников финансирования',
      card5Desc: 'Залог полиса кредитного страхования в пользу кредитующего банка позволяет получить улучшенные кредитные лимиты и более выгодные условия финансирования бизнеса.',
      card6Title: 'Средне- и долгосрочное кредитное страхование',
      card6Desc: 'Специализированное решение для инженерных сделок, инфраструктуры или экспорта инвестиционных продуктов со схемой выплат, рассчитанной на несколько лет.',
      serviceTitle: 'Информационно-аналитический центр',
      serviceDesc1: 'Мы предоставляем в ваше распоряжение современные базы данных, анализирующие финансовую устойчивость миллионов компаний в Израиле и по всему миру.',
      serviceDesc2: 'Наши профессиональные команды помогают вам принимать взвешенные кредитные решения, выявлять возможности контролируемого роста и избегать высокорисковых клиентов.',
      serviceBtn: 'Связаться со специалистом'
    },
    products: {
      mortgage: 'Ипотека',
      reverseMortgage: 'Обратная ипотека',
      allPurposeLoan: 'Кредит на любые цели',
      studyFundLoan: 'Кредит под залог учебного фонда',
      pensionLoan: 'Пенсионный кредит',
      insuranceLoan: 'Кредит под залог страховок',
      generalConsultation: 'Общая финансовая консультация'
    },
    loansPage: {
      heroSubtitle: 'Нужен кредит на покупку квартиры или кредит на любые цели? Для покупки автомобиля? Поездки за границу? Помощи детям? Ремонта дома или даже для покрытия банковского овердрафта?',
      heroCallout: 'Clal Страхование и Финансы предлагает различные варианты финансирования под ваши нужды и на льготных условиях - краткосрочные, долгосрочные, по необходимости, под залог пенсионных накоплений или под залог жилой квартиры.',
      allLoansTitle: 'Все кредиты и ипотечные программы',
      ourProducts: 'Наши продукты:',
      card1Title: 'Ипотека',
      card1Desc: '"Clal Страхование и Финансы" предлагает вам иной подход к ипотеческому финансированию с акцентом на доступность, удобство и профессиональный сервис на конкурентных условиях.',
      card1Product1: 'Ипотека',
      card1Product2: 'Обратная ипотека',
      card2Title: 'Кредиты под сберегательные фонды',
      card2Desc: 'Кредит с широким выбором вариантов на льготных условиях без поручителей, залогов, комиссий и независимо от состояния счета.',
      card2Product1: 'Кредиты под сберегательные фонды',
      card3Title: 'Пенсионные кредиты',
      card3Desc: 'Привязанный или непривязанный к индексу кредит на любые цели на удобных для вас условиях; любые виды кредитов могут быть погашены в любое время без штрафов.',
      card3Product1: 'Пенсионные кредиты',
      card4Title: 'Кредиты под залог страховок',
      card4Desc: 'Система кредитования Clal Страхование и Финансы дает вам возможность получить кредит с широким выбором вариантов и на оптимальных условиях - без поручителей.',
      card4Product1: 'Кредиты под залог страховок',
      faqTitle: 'Вопросы и ответы по ипотеке',
      faqs: [
        {
          id: 1,
          question: "Кто имеет право на обратную ипотеку в возрасте 55 лет и старше?",
          answer: "Любой владелец жилой недвижимости, зарегистрированной на его имя, в возрасте 55 лет и старше. Подтверждение доходов, выплаты по прошлым долгам или декларация о здоровье не требуются. Сама недвижимость служит единственным залогом, а средства могут быть использованы на любые цели, такие как прибавка к пенсии, помощь детям, ремонт дома или лечение."
        },
        {
          id: 2,
          question: "Какое жилье может служить залогом для нас?",
          answer: "Жилая недвижимость в полной собственности заемщиков (квартира в многоквартирном доме, частный дом или спаренный дом), зарегистрированная по закону в Земельном реестре (Табу), Управлении по земельным ресурсам Израиля или утвержденной жилищной компании. Объект должен соответствовать условиям компании и пройти оценку сертифицированным оценщиком от нашего имени."
        },
        {
          id: 3,
          question: "Какую сумму кредита вы можете получить?",
          answer: "Сумма кредита определяется на основе оценочной стоимости недвижимости в сочетании с возрастом самого молодого заемщика. С увеличением возраста заемщиков процент одобренного финансирования увеличивается (обычно от 15% до 50% от стоимости заложенного дома)."
        },
        {
          id: 4,
          question: "Можно ли увеличить сумму кредита в будущем?",
          answer: "Да, безусловно. Если стоимость недвижимости выросла за годы или вы достигли возраста, позволяющего получить более высокий процент финансирования, вы можете подать запрос на увеличение кредитного лимита или получение единовременной прибавки после повторной оценки оценщиком и одобрения компании."
        },
        {
          id: 5,
          question: "Какова процентная ставка по кредиту?",
          answer: "Процентная ставка определяется в зависимости от выбранного направления (например, фиксированная или переменная ставка, привязанная к индексу потребительских цен или непривязанная) и на основе рыночных условий на момент выдачи кредита. Clal предлагает привлекательные и конкурентоспособные процентные ставки, адаптированные под финансовый профиль клиента."
        },
        {
          id: 6,
          question: "Когда выплачивается кредит?",
          answer: "При обратной ипотеке окончательное погашение обычно производится только после ухода из жизни заемщиков (или последнего оставшегося в живых), либо если заемщики решат переехать на постоянное место жительства (например, в дом престарелых) и продать дом. При обычных кредитах погашение производится ежемесячно путем текущих платежей в счет основного долга и процентов."
        },
        {
          id: 7,
          question: "Остается ли дом в вашей собственности?",
          answer: "Да, полное право собственности на недвижимость остается за вами на 100% на протяжении всего срока ипотеки или кредита. Вы вправе продолжать жить в нем, делать ремонт или сдавать в аренду. В пользу Clal регистрируется только залоговое удержание/предупредительная отметка до погашения кредита."
        },
        {
          id: 8,
          question: "Есть ли ежемесячные выплаты по погашению?",
          answer: "При классической обратной ипотеке обязательства по ежемесячному погашению нет, а проценты добавляются к основному долгу (сложные проценты). Тем не менее, вы можете выбрать вариант частичного ежемесячного погашения (выплата только процентов каждый месяц) для сохранения стабильного баланса долга."
        },
        {
          id: 9,
          question: "Можем ли мы платить проценты в течение срока кредита?",
          answer: "Да. Вы можете выбрать вариант ежемесячных текущих платежей только по процентам (льготный период / балун). Это предотвращает рост накопленного долга и позволяет завещать наследникам недвижимость с гораздо меньшим остатком долга."
        },
        {
          id: 10,
          question: "Для дополнительных вопросов и информационного центра",
          answer: "Центр обслуживания и информации Clal к вашим услугам по любому вопросу. Вы можете связаться с нами, заполнив контактную форму на сайте, обратившись напрямую к представителю или поговорив с нашими экспертами по телефону. Мы будем рады предложить индивидуальное решение."
        }
      ],
      legalDisclaimer1: 'Предоставление кредита осуществляется на исключительное усмотрение компании, определяемое время от времени и на дату фактического получения кредита, в соответствии с условиями договора кредита и применимым законодательством. Невыплата кредита может привести к начислению пени и исполнительному производству.',
      legalDisclaimer2: 'Уведомление о получении кредитного рейтинга: Настоящим сообщаем вам, что в целях проверки вашего соответствия и рассмотрения возможности сделки, Clal намерена обратиться в Бюро кредитных историй для получения кредитного отчета о вас. Для этого Бюро направит запрос в Банк Израиля на получение кредитных данных о вас из Реестра кредитных данных Банка Израиля.'
    }
  }
};
