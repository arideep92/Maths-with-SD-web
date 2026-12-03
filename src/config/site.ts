export const siteConfig = {
  brand: {
    name: "MATHS WITH SD",
    shortName: "SD",
    tagline: "Think. Explore. Solve.",
  },
  hero: {
    headline: "Mathematics, Made Clear.",
    subline:
      "Concept-focused mathematics coaching for school boards and competitive examinations.",
    primaryCta: "View Courses",
    secondaryCta: "Meet Soumen Das",
  },
  storytelling: {
    chapters: [
      {
        id: "geometry",
        title: "Geometry",
        caption: "Explore dimensions and shapes.",
        formula: "V - E + F = 2",
      },
      {
        id: "algebra",
        title: "Algebra",
        caption: "Find the patterns behind equations.",
        formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      },
      {
        id: "calculus",
        title: "Calculus",
        caption: "Understand how quantities change.",
        formula: "\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)",
      },
    ],
  },
  approach: {
    heading: "How Classes Work",
    intro: "Students learn why a method holds before applying formulas to exam problems.",
    principles: [
      {
        title: "Concept Before Formula",
        description:
          "Every rule is derived in class so students understand the logic behind each step.",
      },
      {
        title: "Separate Board Batches",
        description:
          "CISCE (ICSE & ISC), CBSE, and West Bengal Board syllabi differ and are taught separately.",
      },
      {
        title: "Structured Problem Practice",
        description:
          "Guided questions train students to work through unfamiliar problems step by step.",
      },
    ],
  },
  teacher: {
    name: "Soumen Das",
    monogram: "SD",
    portraitPath: "/assets/images/teacher/soumen-das.webp",
    qualification: "B.Tech in Computer Science and Engineering",
    university: "Jadavpur University",
    headline: "Conceptual Understanding Over Memorization.",
    philosophy:
      "Every problem becomes approachable when the underlying idea is clear. Classes emphasize logical reasoning, step-by-step derivation, and independent problem-solving so students know why a method works rather than relying on memorized shortcuts.",
    highlights: [
      {
        title: "First-Principles Derivations",
        detail: "Theorems are unpacked logically before applying formulas.",
      },
      {
        title: "Board-Aligned Clarity",
        detail: "Dedicated tracks matching CISCE, CBSE, WBBSE & entrance formats.",
      },
      {
        title: "Step-by-Step Guidance",
        detail: "Calm, patient doubt resolution so students think independently.",
      },
    ],
    profileRows: [
      {
        label: "Name",
        value: "Soumen Das",
      },
      {
        label: "Qualification",
        value: "B.Tech in Computer Science and Engineering, Jadavpur University",
      },
      {
        label: "Primary Focus",
        value: "CISCE: ICSE (Classes 9–10) & ISC (Classes 11–12)",
      },
      {
        label: "Boards & Exams",
        value: "CBSE, WBBSE, WBCHSE (where offered), WBJEE, JEE Main & JEE Advanced",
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
      "Message on WhatsApp with the student's class, board, and target exam for batch details.",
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
