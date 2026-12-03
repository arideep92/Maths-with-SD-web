export const siteConfig = {
  brand: {
    name: "MATHS WITH SD",
    shortName: "SD",
    tagline: "Don't memorize mathematics. Understand it.",
    closingMotto: "Think. Explore. Solve.",
    storyLine: "Every problem has a story. Let's discover it.",
  },
  teacher: {
    displayName: "SD",
    title: "Mathematics Educator & Mentor",
    headline: "MATHS SHOULD MAKE SENSE. NOT JUST BE MEMORIZED.",
    portraitPath: "/assets/images/teacher/sd-studio-frame.webp",
    portraitIsPlaceholder: true,
    intro:
      "At Maths with SD, every theorem begins with a question: why does it work? Instead of rushing to formula sheets, sessions build visual intuition first—from geometric transformations in Class 9 to multivariable reasoning for ISC and competitive exams.",
    philosophy: [
      {
        title: "Concept Before Formula",
        description:
          "Formulas are derived from first principles so students can reconstruct any step even under exam pressure.",
      },
      {
        title: "Board-Specific Precision",
        description:
          "ICSE, ISC, CBSE, and West Bengal Board papers demand distinct presentation styles and syllabus depth—never a one-size-fits-all script.",
      },
      {
        title: "Curiosity & Independent Thinking",
        description:
          "Analytical discussion and visual counterexamples help students debug their own thinking rather than copying solved templates.",
      },
    ],
    // Leave unverified credentials explicitly flagged rather than fabricating degrees or years.
    credentials: [
      {
        label: "Educational Qualifications",
        value: "Verified academic credentials ready to be published here",
        verified: false,
      },
      {
        label: "Teaching Experience",
        value: "Verified teaching tenure & cohort milestones awaiting confirmation",
        verified: false,
      },
      {
        label: "Primary Specialization",
        value: "ICSE & ISC Mathematics (Classes 9–12), plus CBSE, WBBSE, WBJEE & JEE",
        verified: true,
      },
    ],
  },
  contact: {
    // Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 9198XXXXXXXX) in .env.local
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    location: process.env.NEXT_PUBLIC_CONTACT_LOCATION ?? "Kolkata, West Bengal",
    enquiryNote:
      "Batch schedules, seat availability, and fee structures are shared directly upon enquiry for each specific board and class.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  if (cleanNumber.length >= 10) {
    return `https://wa.me/${cleanNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
