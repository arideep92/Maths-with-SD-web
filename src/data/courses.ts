export type CourseCategory = "school" | "competitive";

export interface CourseItem {
  id: string;
  category: CourseCategory;
  shortLabel: string;
  badge: string;
  title: string;
  classes: string;
  board: string;
  isPrimaryFocus?: boolean;
  availabilityNote?: string;
  summary: string;
  syllabusFocus: string[];
  differentiation: string;
}

export const courses: CourseItem[] = [
  {
    id: "cisce-9-12",
    category: "school",
    shortLabel: "ICSE & ISC (CISCE)",
    badge: "Primary Focus",
    title: "ICSE & ISC Mathematics",
    classes: "Classes 9 to 12",
    board: "CISCE",
    isPrimaryFocus: true,
    summary:
      "Core CISCE focus across ICSE (9–10) and ISC (11–12), building theorem fluency and clean working steps.",
    syllabusFocus: [
      "ICSE (9–10): Commercial arithmetic, algebra, matrices, circle theorems, trigonometry, and mensuration",
      "ISC (11–12): Functions, complex numbers, conics, calculus, differential equations, vectors, and 3D geometry",
      "Section A compulsory breadth and Section B/C board paper alignment",
    ],
    differentiation:
      "Follows the CISCE syllabus and step-marking structure separately from NCERT and state boards.",
  },
  {
    id: "cbse-9-12",
    category: "school",
    shortLabel: "CBSE",
    badge: "NCERT & Exemplar",
    title: "CBSE Mathematics",
    classes: "Classes 9 to 12",
    board: "CBSE",
    summary:
      "NCERT concepts, Exemplar problems, assertion-reason questions, and case studies for Classes 9 to 12.",
    syllabusFocus: [
      "Classes 9–10: Number systems, polynomials, triangles, trigonometry, and case-study sets",
      "Classes 11–12: Calculus, algebra, linear programming, vectors, and 3D geometry",
      "Competency-based NCERT Exemplar practice",
    ],
    differentiation:
      "Structured strictly around the CBSE NCERT curriculum separately from CISCE.",
  },
  {
    id: "wbbse-9-10",
    category: "school",
    shortLabel: "WBBSE",
    badge: "Madhyamik",
    title: "WBBSE Mathematics",
    classes: "Classes 9 to 10",
    board: "WBBSE",
    summary:
      "Madhyamik preparation centered on Ganit Prakash theorem proofs, riders, constructions, and arithmetic.",
    syllabusFocus: [
      "Simple and compound interest, partnership arithmetic",
      "Madhyamik geometric theorems, riders, and compass constructions",
      "Mensuration (sphere, cone, cylinder) and trigonometry",
    ],
    differentiation:
      "Focused directly on WBBSE Madhyamik marking rules and theorem proofs.",
  },
  {
    id: "wbchse-11-12",
    category: "school",
    shortLabel: "WBCHSE",
    badge: "Where Offered",
    title: "WBCHSE Mathematics",
    classes: "Classes 11 to 12",
    board: "WBCHSE",
    availabilityNote: "Offered subject to confirmed batch availability.",
    summary:
      "Higher Secondary syllabus covering classical algebra, coordinate geometry, calculus, vectors, and probability.",
    syllabusFocus: [
      "Classical algebra, trigonometry, and coordinate geometry",
      "Limits, differentiation, and definite integration",
      "Vectors, 3D geometry, and probability",
    ],
    differentiation:
      "Follows the West Bengal Council of Higher Secondary Education curriculum.",
  },
  {
    id: "wbjee-math",
    category: "competitive",
    shortLabel: "WBJEE",
    badge: "Entrance Exam",
    title: "WBJEE Mathematics",
    classes: "Classes 11–12 & Aspirants",
    board: "WBJEE",
    summary:
      "Speed and accuracy training tailored for Category I, II, and III MCQs in the 100-mark WBJEE paper.",
    syllabusFocus: [
      "Category I, II, and multi-correct Category III strategy",
      "High-weightage calculus, matrices, conics, and complex numbers",
      "Timed 120-minute pacing across 75 questions",
    ],
    differentiation:
      "Trains fast objective solving distinct from descriptive board exams.",
  },
  {
    id: "jee-main",
    category: "competitive",
    shortLabel: "JEE Main",
    badge: "Entrance Exam",
    title: "JEE Main Mathematics",
    classes: "Classes 11–12 & Aspirants",
    board: "JEE Main",
    summary:
      "NTA single-choice and numerical-value problem solving connecting concepts across chapters.",
    syllabusFocus: [
      "Single-choice and numerical-value accuracy",
      "Vector-3D, definite integrals, sequences, and probability",
      "Multi-chapter algebra and calculus synthesis",
    ],
    differentiation:
      "Targets mixed-topic problems beyond standard school textbook exercises.",
  },
  {
    id: "jee-advanced",
    category: "competitive",
    shortLabel: "JEE Advanced",
    badge: "Subject to Availability",
    title: "JEE Advanced Mathematics",
    classes: "Aspirants",
    board: "JEE Advanced",
    availabilityNote: "Offered subject to actual batch availability.",
    summary:
      "Deep analytical sessions on non-routine problems, inequalities, functional equations, and multi-correct logic.",
    syllabusFocus: [
      "Non-routine inequalities, functional equations, and conics",
      "Matrix-match, paragraph, and multi-correct reasoning",
      "First-principles problem decomposition",
    ],
    differentiation:
      "Focused purely on non-standard analytical problems rather than routine drills.",
  },
];
