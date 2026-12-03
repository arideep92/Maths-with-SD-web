export type CourseCategory = "school" | "competitive";

export interface CourseItem {
  id: string;
  category: CourseCategory;
  badge: string;
  title: string;
  classes: string;
  board: string;
  isPrimaryFocus?: boolean;
  availabilityNote?: string;
  syllabusFocus: string[];
  differentiation: string;
}

export const courseCategories: {
  id: CourseCategory;
  label: string;
  subtitle: string;
}[] = [
  {
    id: "school",
    label: "School Mathematics",
    subtitle:
      "Structured strictly by board syllabus—ICSE, ISC, CBSE, WBBSE, and WBCHSE are taught with dedicated paper patterns and proof standards.",
  },
  {
    id: "competitive",
    label: "Competitive Examinations",
    subtitle:
      "Focused on speed, multi-concept synthesis, elimination strategies, and objective rigor—distinct from school-board descriptive exams.",
  },
];

export const courses: CourseItem[] = [
  {
    id: "icse-9",
    category: "school",
    badge: "Primary Focus • CISCE",
    title: "ICSE Class 9 Mathematics",
    classes: "Class 9",
    board: "ICSE (CISCE)",
    isPrimaryFocus: true,
    syllabusFocus: [
      "Compound Interest, Expansions & Factorisation",
      "Congruent Triangles, Mid-point & Pythagoras Theorems",
      "Coordinate Geometry, Trigonometrical Ratios & Mensuration",
    ],
    differentiation:
      "Built around CISCE's proof-heavy geometry and commercial arithmetic depth rather than generic NCERT pacing.",
  },
  {
    id: "icse-10",
    category: "school",
    badge: "Primary Focus • Board Exam",
    title: "ICSE Class 10 Mathematics",
    classes: "Class 10",
    board: "ICSE (CISCE)",
    isPrimaryFocus: true,
    syllabusFocus: [
      "GST, Banking, Shares & Dividends",
      "Quadratic Equations, Ratio, Matrices & AP/GP",
      "Similarity, Loci, Circle Theorems, Trigonometry & Ogives",
    ],
    differentiation:
      "Explicitly trains CISCE Section A compulsory breadth and Section B step-marking accuracy.",
  },
  {
    id: "isc-11",
    category: "school",
    badge: "Primary Focus • CISCE",
    title: "ISC Class 11 Mathematics",
    classes: "Class 11",
    board: "ISC (CISCE)",
    isPrimaryFocus: true,
    syllabusFocus: [
      "Sets, Relations, Functions & Complex Numbers",
      "Permutations, Combinations, Binomial & Straight Lines",
      "Limits, Derivatives, Conic Sections & 3D Coordinates",
    ],
    differentiation:
      "Bridges the leap from Class 10 arithmetic to ISC's rigorous calculus and analytical geometry framework.",
  },
  {
    id: "isc-12",
    category: "school",
    badge: "Primary Focus • Board Exam",
    title: "ISC Class 12 Mathematics",
    classes: "Class 12",
    board: "ISC (CISCE)",
    isPrimaryFocus: true,
    syllabusFocus: [
      "Inverse Trig, Determinants, Matrices & Continuity",
      "Indefinite/Definite Integrals & Differential Equations",
      "Vectors, 3D Lines/Planes, Bayes' Theorem & Linear Programming",
    ],
    differentiation:
      "Aligned to ISC Section A (core) plus Section B/C pathways with clear board-level derivation discipline.",
  },
  {
    id: "cbse-9-12",
    category: "school",
    badge: "NCERT & Exemplar",
    title: "CBSE Mathematics (Classes 9–12)",
    classes: "Classes 9–12",
    board: "CBSE",
    syllabusFocus: [
      "Classes 9–10: Real Numbers, Polynomials, Triangles & Case Studies",
      "Classes 11–12: NCERT + Exemplar Calculus, Algebra & Vectors",
      "Competency-based Assertion–Reason & Case-Study Training",
    ],
    differentiation:
      "Follows CBSE's NCERT-first competency pattern—kept separate from CISCE commercial/matrix modules.",
  },
  {
    id: "wbbse-9-10",
    category: "school",
    badge: "Madhyamik Track",
    title: "WBBSE Classes 9–10",
    classes: "Classes 9–10",
    board: "WBBSE (Madhyamik)",
    syllabusFocus: [
      "Arithmetic (Simple/Compound Interest & Partnership)",
      "Madhyamik Geometric Theorems, Riders & Constructions",
      "Mensuration (Sphere, Cone, Cylinder) & Trigonometry",
    ],
    differentiation:
      "Tailored to WBBSE Ganit Prakash theorem-proof requirements and Madhyamik marking conventions.",
  },
  {
    id: "wbchse-11-12",
    category: "school",
    badge: "HS Track • Where Offered",
    title: "WBCHSE Classes 11–12",
    classes: "Classes 11–12",
    board: "WBCHSE",
    availabilityNote: "Offered subject to active batch availability",
    syllabusFocus: [
      "Classical Algebra, Trigonometry & Coordinate Geometry",
      "Calculus (Limits, Differentiation, Definite Integration)",
      "Vectors, 3D Geometry & Probability",
    ],
    differentiation:
      "Follows West Bengal Council of Higher Secondary Education curriculum and semester/HS exam structure.",
  },
  {
    id: "wbjee-math",
    category: "competitive",
    badge: "Engineering Entrance",
    title: "WBJEE Mathematics",
    classes: "Class 11–12 & Aspirants",
    board: "WBJEE",
    syllabusFocus: [
      "Category I, II & Multi-correct Category III Question Strategy",
      "High-yield Calculus, Matrices, Conics & Complex Numbers",
      "100-mark Paper Speed & Negative-Marking Calibration",
    ],
    differentiation:
      "Unlike school board proofs, WBJEE demands 75 questions in 120 minutes—trained via pattern recognition and rapid verification.",
  },
  {
    id: "jee-main",
    category: "competitive",
    badge: "NTA Objective",
    title: "JEE Main Mathematics",
    classes: "Class 11–12 & Aspirants",
    board: "JEE Main",
    syllabusFocus: [
      "Single-Choice & Numerical Value Problem Solving",
      "Vector-3D, Definite Integrals, Series & Probability",
      "Cross-topic Algebra + Calculus Synthesis",
    ],
    differentiation:
      "Emphasizes multi-chapter connections and numerical precision beyond standard Class 11–12 textbook exercises.",
  },
  {
    id: "jee-advanced",
    category: "competitive",
    badge: "Subject to Availability",
    title: "JEE Advanced Mathematics",
    classes: "Aspirants",
    board: "JEE Advanced",
    availabilityNote: "Offered subject to actual batch availability",
    syllabusFocus: [
      "Non-routine Inequalities, Functional Equations & Conics",
      "Matrix-Match, Paragraph & Multi-Correct Reasoning",
      "Deep First-Principles Problem Decomposition",
    ],
    differentiation:
      "Focused purely on unscripted mathematical insight and multi-step analytical proof construction.",
  },
];
