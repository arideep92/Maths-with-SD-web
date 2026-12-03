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
    shortLabel: "ICSE & ISC (Classes 9 to 12)",
    badge: "Primary Focus",
    title: "ICSE & ISC Mathematics (Classes 9 to 12)",
    classes: "Classes 9 to 12",
    board: "CISCE",
    isPrimaryFocus: true,
    summary:
      "Dedicated CISCE preparation across ICSE (Classes 9 to 10) and ISC (Classes 11 to 12), building theorem fluency, clean working steps, and higher-secondary analytical depth.",
    syllabusFocus: [
      "ICSE (Classes 9 to 10): Compound Interest, GST, Banking, Shares & Dividends, Algebra, Matrices, Triangle & Circle Theorems, Trigonometry, Mensuration, and Statistics",
      "ISC (Classes 11 to 12): Relations & Functions, Complex Numbers, Permutations & Binomial, Conics, Limits, Calculus, Differential Equations, Matrices, Vectors, 3D Geometry & Probability",
      "Full CISCE Section A compulsory coverage alongside Section B/C board paper practice",
    ],
    differentiation:
      "Follows the CISCE ICSE and ISC syllabi and step-by-step marking format separately from NCERT and state boards.",
  },
  {
    id: "cbse-9-12",
    category: "school",
    shortLabel: "CBSE (Classes 9 to 12)",
    badge: "NCERT & Exemplar",
    title: "CBSE Mathematics (Classes 9 to 12)",
    classes: "Classes 9 to 12",
    board: "CBSE",
    summary:
      "Covers NCERT concepts, Exemplar problems, assertion-reason questions, and case-study formats separately for Classes 9 to 12.",
    syllabusFocus: [
      "Classes 9 to 10: Real Numbers, Polynomials, Triangles, Trigonometry, and Case Studies",
      "Classes 11 to 12: NCERT and Exemplar Calculus, Algebra, Linear Programming, and Vectors",
      "Competency-based Assertion-Reason and Case-Study Practice",
    ],
    differentiation:
      "Follows the CBSE NCERT syllabus separately from CISCE commercial and matrix topics.",
  },
  {
    id: "wbbse-9-10",
    category: "school",
    shortLabel: "WBBSE (Classes 9 to 10)",
    badge: "Madhyamik",
    title: "WBBSE Classes 9 to 10",
    classes: "Classes 9 to 10",
    board: "WBBSE",
    summary:
      "Dedicated Madhyamik preparation grounded in Ganit Prakash theorems, riders, constructions, and arithmetic methods.",
    syllabusFocus: [
      "Arithmetic: Simple and Compound Interest, Partnership",
      "Madhyamik Geometric Theorems, Riders, and Constructions",
      "Mensuration (Sphere, Cone, Cylinder) and Trigonometry",
    ],
    differentiation:
      "Taught specifically around WBBSE Madhyamik marking rules and theorem proofs.",
  },
  {
    id: "wbchse-11-12",
    category: "school",
    shortLabel: "WBCHSE (Classes 11 to 12)",
    badge: "Where Offered",
    title: "WBCHSE Classes 11 to 12",
    classes: "Classes 11 to 12",
    board: "WBCHSE",
    availabilityNote: "Offered subject to active batch availability.",
    summary:
      "Higher Secondary mathematics covering classical algebra, coordinate geometry, calculus, vectors, and probability.",
    syllabusFocus: [
      "Classical Algebra, Trigonometry, and Coordinate Geometry",
      "Calculus: Limits, Differentiation, and Definite Integration",
      "Vectors, 3D Geometry, and Probability",
    ],
    differentiation:
      "Follows the West Bengal Council of Higher Secondary Education curriculum.",
  },
  {
    id: "wbjee-math",
    category: "competitive",
    shortLabel: "WBJEE Mathematics",
    badge: "Entrance Exam",
    title: "WBJEE Mathematics",
    classes: "Classes 11 to 12 & Aspirants",
    board: "WBJEE",
    summary:
      "Objective speed and accuracy training tailored for the 100-mark WBJEE Mathematics paper across Category I, II, and III questions.",
    syllabusFocus: [
      "Category I, II, and Multi-Correct Category III Question Strategy",
      "High-weightage Calculus, Matrices, Conics, and Complex Numbers",
      "Timed 120-minute Paper Pacing and Option Checking",
    ],
    differentiation:
      "Trains fast problem solving for 75 MCQs in 120 minutes, distinct from school descriptive exams.",
  },
  {
    id: "jee-main",
    category: "competitive",
    shortLabel: "JEE Main Mathematics",
    badge: "Entrance Exam",
    title: "JEE Main Mathematics",
    classes: "Classes 11 to 12 & Aspirants",
    board: "JEE Main",
    summary:
      "Prepares students for NTA single-choice and numerical-value questions that combine ideas across multiple chapters.",
    syllabusFocus: [
      "Single-Choice and Numerical Value Problem Solving",
      "Vector-3D, Definite Integrals, Sequences, and Probability",
      "Mixed-Chapter Algebra and Calculus Practice",
    ],
    differentiation:
      "Focuses on multi-topic problems and numerical accuracy beyond standard board textbooks.",
  },
  {
    id: "jee-advanced",
    category: "competitive",
    shortLabel: "JEE Advanced Mathematics",
    badge: "Subject to Availability",
    title: "JEE Advanced Mathematics",
    classes: "Aspirants",
    board: "JEE Advanced",
    availabilityNote: "Offered subject to actual batch availability.",
    summary:
      "Deep problem-solving sessions built around non-routine questions, inequalities, functional equations, and multi-correct logic.",
    syllabusFocus: [
      "Non-routine Inequalities, Functional Equations, and Conics",
      "Matrix-Match, Paragraph, and Multi-Correct Reasoning",
      "Stepwise Problem Breakdown from First Principles",
    ],
    differentiation:
      "Dedicated to non-standard analytical problems rather than routine exercises.",
  },
];
