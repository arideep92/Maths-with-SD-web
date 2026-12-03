export const siteConfig = {
  brand: {
    name: "MATHS WITH SD",
    shortName: "SD",
    tagline: "It's about understanding how everything connects.",
    closingMotto: "Think. Explore. Solve.",
    storyLine: "Every problem has a story. Let's discover it.",
  },
  hero: {
    headline: "MATHEMATICS IS NOT ABOUT MEMORIZING.",
    subline: "It's about understanding how everything connects.",
    primaryCta: "Explore Courses",
    secondaryCta: "Meet Your Teacher",
  },
  teacher: {
    displayName: "SD",
    title: "Mathematics Educator",
    headline: "GOOD TEACHING CHANGES HOW YOU THINK.",
    supportingLine:
      "I don't just teach students how to solve a problem. I help them understand why it works.",
    intro:
      "Classes at Maths with SD start with a clear question: why does a result hold? Instead of rushing straight to formula sheets, students work through visual geometry, structured examples, and step-by-step reasoning across school boards and entrance papers.",
    philosophy: [
      {
        title: "Concept Before Formula",
        description:
          "Formulas are derived in class so students know where every result comes from and can rebuild it during an exam.",
      },
      {
        title: "Board-Specific Teaching",
        description:
          "CISCE (ICSE & ISC), CBSE, and West Bengal Board papers test different depths and formats. Each track follows its own syllabus.",
      },
      {
        title: "Independent Problem Solving",
        description:
          "Guided questions and counterexamples help students spot mistakes on their own instead of copying fixed solutions.",
      },
    ],
    profileRows: [
      {
        label: "Primary Focus",
        value: "CISCE: ICSE (Classes 9 to 10) & ISC (Classes 11 to 12)",
      },
      {
        label: "Additional Boards",
        value: "CBSE, WBBSE & WBCHSE (where offered)",
      },
      {
        label: "Competitive Tracks",
        value: "WBJEE, JEE Main & JEE Advanced",
      },
      {
        label: "Teaching Approach",
        value: "Concept-driven lessons with structured practice",
      },
      {
        label: "Center Address",
        value:
          "SA-14, Canal Side Rd, AG Block, Sector 2, Bidhannagar, Kolkata, West Bengal 700091",
      },
    ],
  },
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    shortLocation: "Sector 2, Bidhannagar, Kolkata",
    location:
      process.env.NEXT_PUBLIC_CONTACT_LOCATION ||
      "SA-14, Canal Side Rd, AG Block, Sector 2, Bidhannagar, Kolkata, West Bengal 700091",
    mapsUrl: "https://maps.app.goo.gl/NDDujnMbtyKHC6A48",
    mapsEmbedUrl: "https://www.google.com/maps?q=22.5993324,88.4253361&z=17&output=embed",
    enquiryNote:
      "Reach out on WhatsApp with your class, board, and target exam to ask about current batches and schedules.",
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
