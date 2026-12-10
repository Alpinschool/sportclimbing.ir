/** All entries are replaceable sample content — never present as final. */
export const sampleCourses = [
  {
    id: "course-rock-intro",
    sample: true,
    titles: {
      fa: "آشنایی با سنگ‌نوردی (نمونه)",
      en: "Intro to rock climbing (sample)",
      ar: "مقدمة في تسلق الصخور (نموذج)",
      fr: "Introduction à l’escalade (exemple)",
      de: "Einführung Felsklettern (Beispiel)",
    },
    levels: {
      fa: "مقدماتی — نمونه · قیمت اعلام‌نشده",
      en: "Beginner — sample · price TBD",
      ar: "مبتدئ — نموذج · السعر غير معلن",
      fr: "Débutant — exemple · prix à confirmer",
      de: "Anfänger — Beispiel · Preis offen",
    },
  },
  {
    id: "course-wall-fundamentals",
    sample: true,
    titles: {
      fa: "مبانی دیواره (نمونه)",
      en: "Wall climbing fundamentals (sample)",
      ar: "أساسيات التسلق على الجدار (نموذج)",
      fr: "Bases de l’escalade en salle (exemple)",
      de: "Grundlagen Hallenklettern (Beispiel)",
    },
    levels: {
      fa: "مقدماتی تا متوسط — نمونه",
      en: "Beginner to intermediate — sample",
      ar: "مبتدئ إلى متوسط — نموذج",
      fr: "Débutant à intermédiaire — exemple",
      de: "Anfänger bis Fortgeschritten — Beispiel",
    },
  },
  {
    id: "course-sport-routes",
    sample: true,
    titles: {
      fa: "مسیرهای ورزشی (نمونه)",
      en: "Sport climbs (sample)",
      ar: "المسارات الرياضية (نموذج)",
      fr: "Voies sportives (exemple)",
      de: "Sportrouten (Beispiel)",
    },
    levels: {
      fa: "متوسط — نمونه · تاریخ اعلام‌نشده",
      en: "Intermediate — sample · date TBD",
      ar: "متوسط — نموذج · التاريخ غير معلن",
      fr: "Intermédiaire — exemple · date à confirmer",
      de: "Fortgeschritten — Beispiel · Termin offen",
    },
  },
] as const;

export const samplePrograms = [
  {
    id: "prog-crag-day",
    sample: true,
    titles: {
      fa: "روز آموزشی نمونه (سنگ‌نوردی)",
      en: "Sample training day (rock climbing)",
      ar: "يوم تدريبي نموذجي (تسلق الصخور)",
      fr: "Journée formative exemple (escalade)",
      de: "Beispiel-Ausbildungstag (Felsklettern)",
    },
    dates: {
      fa: "تاریخ نمونه — اعلام نشده",
      en: "Sample date — not confirmed",
      ar: "تاريخ نموذجي — غير مؤكد",
      fr: "Date exemple — non confirmée",
      de: "Beispieldatum — nicht bestätigt",
    },
  },
  {
    id: "prog-sport-weekend",
    sample: true,
    titles: {
      fa: "آخر هفته مسیرهای ورزشی (نمونه)",
      en: "Sport climbs weekend (sample)",
      ar: "عطلة نهاية أسبوع للمسارات الرياضية (نموذج)",
      fr: "Week-end de voies sportives (exemple)",
      de: "Sportrouten-Wochenende (Beispiel)",
    },
    dates: {
      fa: "فصل نمونه — اعلام نشده",
      en: "Sample season — not confirmed",
      ar: "موسم نموذجي — غير مؤكد",
      fr: "Saison exemple — non confirmée",
      de: "Beispielsaison — nicht bestätigt",
    },
  },
] as const;

export const sampleEvents = [
  {
    id: "event-clinic",
    sample: true,
    titles: {
      fa: "کلینیک تکنیک دیواره (نمونه)",
      en: "Wall climbing technique clinic (sample)",
      ar: "عيادة تقنية للتسلق على الجدار (نموذج)",
      fr: "Clinique technique d’escalade en salle (exemple)",
      de: "Technik-Klinik Hallenklettern (Beispiel)",
    },
    dates: {
      fa: "زمان نمونه",
      en: "Sample timing",
      ar: "توقيت نموذجي",
      fr: "Horaire exemple",
      de: "Beispielzeit",
    },
  },
] as const;

export const sampleReports = [
  {
    id: "rep-1",
    sample: true,
    titles: {
      fa: "گزارش نمونه: روز آموزشی",
      en: "Sample report: training day",
      ar: "تقرير نموذجي: يوم تدريبي",
      fr: "Compte rendu exemple : journée formative",
      de: "Beispielbericht: Ausbildungstag",
    },
    summaries: {
      fa: "خلاصه نمونه — جزئیات واقعی پس از اجرای برنامه منتشر می‌شود.",
      en: "Sample summary — real details publish after a completed program.",
      ar: "ملخص نموذجي — التفاصيل الحقيقية بعد إتمام البرنامج.",
      fr: "Résumé exemple — détails réels après une course réalisée.",
      de: "Beispielzusammenfassung — echte Details nach Abschluss.",
    },
  },
] as const;

export const sampleNews = [
  {
    id: "news-1",
    sample: true,
    titles: {
      fa: "خبر نمونه: بازطراحی سایت واحد",
      en: "Sample news: unit site rebuild",
      ar: "خبر نموذجي: إعادة بناء موقع الوحدة",
      fr: "Actu exemple : reconstruction du site de l’unité",
      de: "Beispiel-News: Neuaufbau der Einheitsseite",
    },
    dates: {
      fa: "تاریخ نمونه",
      en: "Sample date",
      ar: "تاريخ نموذجي",
      fr: "Date exemple",
      de: "Beispieldatum",
    },
  },
] as const;

export const sampleInstructors = [
  {
    id: "inst-1",
    sample: true,
    names: {
      fa: "مربی نمونه الف",
      en: "Sample instructor A",
      ar: "مدرب نموذجي أ",
      fr: "Encadrant exemple A",
      de: "Beispiel-Ausbilder A",
    },
    roles: {
      fa: "واحد سنگ‌نوردی ورزشی — شرح نمونه",
      en: "Sport climbing unit — sample blurb",
      ar: "وحدة التسلق الرياضي — وصف نموذجي",
      fr: "unité d’escalade sportive — texte exemple",
      de: "Sportkletter-Einheit — Beispieltext",
    },
  },
] as const;
