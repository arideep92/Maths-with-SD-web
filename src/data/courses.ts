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
      "Core focus across ICSE (9–10) and ISC (11–12), aligned to CISCE theorem proofs and step marking.",
    syllabusFocus: [
      "ICSE (9–10): Commercial arithmetic, algebra, matrices, circle theorems, trigonometry, mensuration",
      "ISC (11–12): Functions, complex numbers, conics, calculus, vectors, 3D geometry, probability",
    ],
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
      "Follows the NCERT syllabus, Exemplar problems, assertion-reason questions, and case studies.",
    syllabusFocus: [
      "Classes 9–10: Real numbers, polynomials, triangles, trigonometry, statistics",
      "Classes 11–12: Calculus, algebra, vectors, 3D geometry, linear programming",
    ],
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
      "Madhyamik preparation following Ganit Prakash arithmetic, geometry theorems, and constructions.",
    syllabusFocus: [
      "Interest, partnership arithmetic, and algebraic problems",
      "Madhyamik geometric theorems, riders, mensuration, and trigonometry",
    ],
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
      "Higher Secondary mathematics covering algebra, coordinate geometry, calculus, and vectors.",
    syllabusFocus: [
      "Algebra, trigonometry, and coordinate geometry",
      "Limits, differentiation, integration, vectors, and probability",
    ],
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
      "Objective speed and accuracy practice for Category I, II, and III MCQs in the WBJEE paper.",
    syllabusFocus: [
      "Calculus, matrices, conics, and complex numbers",
      "Timed strategy across 75 questions in 120 minutes",
    ],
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
      "Single-choice and numerical-value practice combining ideas across multiple Class 11–12 topics.",
    syllabusFocus: [
      "Mixed-chapter algebra, calculus, vectors, and 3D geometry",
      "Numerical accuracy and problem-selection discipline",
    ],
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
      "Analytical problem-solving sessions on non-routine questions and multi-correct logic.",
    syllabusFocus: [
      "Inequalities, functional equations, conics, and multi-concept calculus",
      "Matrix-match, paragraph, and multi-correct reasoning",
    ],
  },
];
