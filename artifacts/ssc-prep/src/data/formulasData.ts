export interface Formula {
  id: string;
  subject: string;
  chapter: string;
  title: string;
  formula: string;
  example?: string;
}

export const FORMULAS: Formula[] = [
  // ALGEBRA
  { id: "f1", subject: "algebra", chapter: "ALG1", title: "Simultaneous Equations — Substitution", formula: "From eq1 get x in terms of y, substitute in eq2", example: "2x+y=5, x-y=1 → x=2, y=1" },
  { id: "f2", subject: "algebra", chapter: "ALG1", title: "Cramer's Rule", formula: "x = Dx/D, y = Dy/D where D=|a1 b1; a2 b2|", example: "D = a1×b2 - a2×b1" },
  { id: "f3", subject: "algebra", chapter: "ALG2", title: "Quadratic Formula", formula: "x = (-b ± √(b²-4ac)) / 2a", example: "For x²-5x+6=0: a=1, b=-5, c=6" },
  { id: "f4", subject: "algebra", chapter: "ALG2", title: "Nature of Roots (Discriminant)", formula: "Δ = b²-4ac: Δ>0 two distinct, Δ=0 equal, Δ<0 no real roots" },
  { id: "f5", subject: "algebra", chapter: "ALG2", title: "Sum & Product of Roots", formula: "α+β = -b/a, α×β = c/a" },
  { id: "f6", subject: "algebra", chapter: "ALG3", title: "nth Term of A.P.", formula: "tn = a + (n-1)d", example: "t₁=2, d=3 → t₅=14" },
  { id: "f7", subject: "algebra", chapter: "ALG3", title: "Sum of n Terms of A.P.", formula: "Sn = n/2 × (2a + (n-1)d) = n/2 × (a + tn)" },
  { id: "f8", subject: "algebra", chapter: "ALG5", title: "Probability", formula: "P(A) = n(A)/n(S)", example: "P(Head) = 1/2" },
  { id: "f9", subject: "algebra", chapter: "ALG6", title: "Mean (Direct Method)", formula: "x̄ = Σfi×xi / Σfi" },
  { id: "f10", subject: "algebra", chapter: "ALG6", title: "Mode (Grouped)", formula: "Mode = L + [(f₁-f₀)/(2f₁-f₀-f₂)] × h" },
  { id: "f11", subject: "algebra", chapter: "ALG6", title: "Median (Grouped)", formula: "Median = L + [(n/2-cf)/f] × h" },
  // GEOMETRY
  { id: "f12", subject: "geometry", chapter: "GEO1", title: "Basic Proportionality Theorem", formula: "If DE||BC then AD/DB = AE/EC" },
  { id: "f13", subject: "geometry", chapter: "GEO2", title: "Pythagoras Theorem", formula: "a² + b² = c² (c = hypotenuse)" },
  { id: "f14", subject: "geometry", chapter: "GEO3", title: "Tangent-Radius Theorem", formula: "Radius ⊥ Tangent at point of contact" },
  { id: "f15", subject: "geometry", chapter: "GEO3", title: "Angle in Semicircle", formula: "Angle in semicircle = 90°" },
  { id: "f16", subject: "geometry", chapter: "GEO5", title: "Distance Formula", formula: "d = √[(x₂-x₁)² + (y₂-y₁)²]" },
  { id: "f17", subject: "geometry", chapter: "GEO5", title: "Midpoint Formula", formula: "M = ((x₁+x₂)/2, (y₁+y₂)/2)" },
  { id: "f18", subject: "geometry", chapter: "GEO5", title: "Slope", formula: "m = (y₂-y₁)/(x₂-x₁) = tan θ" },
  { id: "f19", subject: "geometry", chapter: "GEO6", title: "Trigonometric Ratios", formula: "sin θ = opp/hyp, cos θ = adj/hyp, tan θ = opp/adj" },
  { id: "f20", subject: "geometry", chapter: "GEO6", title: "Pythagorean Identity", formula: "sin²θ + cos²θ = 1, sec²θ = 1 + tan²θ" },
  { id: "f21", subject: "geometry", chapter: "GEO7", title: "Volume of Cylinder", formula: "V = πr²h, CSA = 2πrh, TSA = 2πr(h+r)" },
  { id: "f22", subject: "geometry", chapter: "GEO7", title: "Volume of Cone", formula: "V = (1/3)πr²h, CSA = πrl, l = √(r²+h²)" },
  { id: "f23", subject: "geometry", chapter: "GEO7", title: "Volume of Sphere", formula: "V = (4/3)πr³, SA = 4πr²" },
  // SCIENCE I
  { id: "f24", subject: "science1", chapter: "SC1_1", title: "Newton's Law of Gravitation", formula: "F = Gm₁m₂/r²" },
  { id: "f25", subject: "science1", chapter: "SC1_1", title: "Acceleration due to gravity", formula: "g = GM/R², on surface g ≈ 9.8 m/s²" },
  { id: "f26", subject: "science1", chapter: "SC1_4", title: "Ohm's Law", formula: "V = IR" },
  { id: "f27", subject: "science1", chapter: "SC1_4", title: "Resistors in Series", formula: "R_total = R₁ + R₂ + R₃" },
  { id: "f28", subject: "science1", chapter: "SC1_4", title: "Resistors in Parallel", formula: "1/R_total = 1/R₁ + 1/R₂ + 1/R₃" },
  { id: "f29", subject: "science1", chapter: "SC1_6", title: "Snell's Law", formula: "n₁ sin θ₁ = n₂ sin θ₂" },
  { id: "f30", subject: "science1", chapter: "SC1_7", title: "Lens Formula", formula: "1/v - 1/u = 1/f, Magnification m = v/u" },
  // SCIENCE II
  { id: "f31", subject: "science2", chapter: "SC2_1", title: "Photosynthesis Equation", formula: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂" },
  { id: "f32", subject: "science2", chapter: "SC2_2", title: "Aerobic Respiration", formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP" },
  { id: "f33", subject: "science2", chapter: "SC2_2", title: "Anaerobic Respiration", formula: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP (in yeast)" },
];
