/** All entries are replaceable sample content — never present as final. */
export const sampleCourses = [
  {
    id: "course-rock-intro",
    sample: true,
    titles: {
      fa: "آشنایی با سنگ‌نوردی طبیعی (نمونه)",
      en: "Intro to rock climbing (sample)",
      ar: "مقدمة في التسلق على الصخر (نموذج)",
      fr: "Introduction à l’escalade sur rocher (exemple)",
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
      fa: "مبانی دیواره و باشگاه (نمونه)",
      en: "Wall and gym fundamentals (sample)",
      ar: "أساسيات الجدار والصالة (نموذج)",
      fr: "Bases mur et salle (exemple)",
      de: "Grundlagen Wand und Halle (Beispiel)",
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
    id: "course-sport-lead",
    sample: true,
    titles: {
      fa: "لید روی مسیرهای ورزشی (نمونه)",
      en: "Lead on sport routes (sample)",
      ar: "لييد على مسارات رياضية (نموذج)",
      fr: "Tête en voies sportives (exemple)",
      de: "Vorstieg an Sportrouten (Beispiel)",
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
      fa: "روز سنگ آموزشی نمونه",
      en: "Sample training crag day",
      ar: "يوم صخر تدريبي نموذجي",
      fr: "Journée falaise formative (exemple)",
      de: "Beispiel-Ausbildungstag am Fels",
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
      en: "Sport-routes weekend (sample)",
      ar: "عطلة نهاية أسبوع مسارات رياضية (نموذج)",
      fr: "Week-end voies sportives (exemple)",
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
      fa: "کلینیک تکنیک روی دیواره (نمونه)",
      en: "Wall technique clinic (sample)",
      ar: "عيادة تقنية على الجدار (نموذج)",
      fr: "Clinique technique au mur (exemple)",
      de: "Technik-Klinik an der Wand (Beispiel)",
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
      fa: "گزارش نمونه: روز سنگ آموزشی",
      en: "Sample report: training crag day",
      ar: "تقرير نموذجي: يوم صخر تدريبي",
      fr: "Compte rendu exemple : journée falaise formative",
      de: "Beispielbericht: Ausbildungstag am Fels",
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
      de: "Beispiel-News: Neuaufbau der Einheitenseite",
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
      fa: "سنگ‌نوردی ورزشی — شرح نمونه",
      en: "Sport climbing — sample blurb",
      ar: "تسلق رياضي — وصف نموذجي",
      fr: "Escalade sportive — texte exemple",
      de: "Sportklettern — Beispieltext",
    },
  },
] as const;
