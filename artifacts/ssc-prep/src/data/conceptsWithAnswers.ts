// Concepts with full model answers, glass swipe cards data
export interface ConceptCard {
  id: string;
  subject: string;
  chapter: string;
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  keywords: string[];
  marks: number;
  type: "definition" | "formula" | "application" | "diagram" | "theory";
  difficulty: "Easy" | "Medium" | "Hard";
  pyqYear?: string[];
}

export const CONCEPT_CARDS: ConceptCard[] = [
  // ALGEBRA
  { id:"alg_c1", subject:"algebra", chapter:"Linear Equations",
    question:"What is the substitution method for solving simultaneous equations?",
    shortAnswer:"Express one variable from one equation, substitute into the other.",
    detailedAnswer:"Step 1: From one equation, isolate one variable (e.g. x = 5 − y).\nStep 2: Substitute this expression into the other equation.\nStep 3: Solve the resulting single-variable equation.\nStep 4: Back-substitute to find the other variable.\nStep 5: Verify both values satisfy both equations.\n\nExample: x + y = 5 and 2x + 3y = 12\n→ x = 5 − y → 2(5−y) + 3y = 12 → y = 2, x = 3 ✓",
    keywords:["substitute","isolate","verify","single variable"],
    marks:4, type:"application", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"alg_c2", subject:"algebra", chapter:"Linear Equations",
    question:"State Cramer's Rule and write the formulas for x and y.",
    shortAnswer:"x = Dx/D, y = Dy/D where D is the main determinant.",
    detailedAnswer:"For equations a₁x + b₁y = c₁ and a₂x + b₂y = c₂:\nD = |a₁ b₁| = a₁b₂ − a₂b₁\n     |a₂ b₂|\nDx = |c₁ b₁| = c₁b₂ − c₂b₁\n      |c₂ b₂|\nDy = |a₁ c₁| = a₁c₂ − a₂c₁\n      |a₂ c₂|\nThen: x = Dx/D, y = Dy/D\nCondition: D ≠ 0 for unique solution.",
    keywords:["determinant","D","Dx","Dy","Cramer"],
    marks:4, type:"formula", difficulty:"Hard", pyqYear:["2023","2024","2025"] },

  { id:"alg_c3", subject:"algebra", chapter:"Quadratic Equations",
    question:"Write the quadratic formula and explain the discriminant.",
    shortAnswer:"x = (−b ± √(b²−4ac)) / 2a. Discriminant Δ = b²−4ac.",
    detailedAnswer:"Quadratic Formula: x = (−b ± √Δ) / 2a where Δ = b²−4ac\n\nNature of Roots:\n• Δ > 0 → Two distinct real roots\n• Δ = 0 → Two equal real roots (x = −b/2a)\n• Δ < 0 → No real roots\n\nExample: 2x²−7x+3=0\na=2, b=−7, c=3\nΔ = 49−24 = 25\nx = (7±5)/4 → x = 3 or x = 1/2",
    keywords:["discriminant","delta","roots","nature","formula"],
    marks:3, type:"formula", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"alg_c4", subject:"algebra", chapter:"Quadratic Equations",
    question:"What are the relations between roots and coefficients?",
    shortAnswer:"Sum of roots α+β = −b/a. Product of roots αβ = c/a.",
    detailedAnswer:"For ax²+bx+c=0 with roots α and β:\n• Sum: α + β = −b/a\n• Product: α × β = c/a\n\nDerived results:\n• α² + β² = (α+β)² − 2αβ\n• α³ + β³ = (α+β)³ − 3αβ(α+β)\n• (α−β)² = (α+β)² − 4αβ\n\nForming equation from roots:\nx² − (α+β)x + αβ = 0",
    keywords:["sum","product","alpha","beta","roots","coefficients"],
    marks:3, type:"formula", difficulty:"Medium", pyqYear:["2023","2024","2025"] },

  { id:"alg_c5", subject:"algebra", chapter:"Arithmetic Progression",
    question:"Write the formula for nth term and sum of n terms of an A.P.",
    shortAnswer:"tₙ = a + (n−1)d and Sₙ = n/2 × [2a + (n−1)d]",
    detailedAnswer:"For A.P. with first term a, common difference d:\n\nNth term: tₙ = a + (n−1)d\nAlso: tₙ = Sₙ − Sₙ₋₁\n\nSum of n terms:\nSₙ = n/2 × [2a + (n−1)d]\nOr: Sₙ = n/2 × (first term + last term)\n\nImportant: d = t₂−t₁ = t₃−t₂ (constant difference)\n\nExample: A.P. 2, 7, 12, 17...\na=2, d=5\nt₁₀ = 2+9×5 = 47\nS₁₀ = 10/2×(4+45) = 245",
    keywords:["nth term","sum","AP","common difference","first term"],
    marks:3, type:"formula", difficulty:"Easy", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"alg_c6", subject:"algebra", chapter:"Financial Planning",
    question:"Explain GST. What is the difference between CGST, SGST and IGST?",
    shortAnswer:"GST is tax on goods/services. Intrastate: CGST+SGST each half. Interstate: IGST full rate.",
    detailedAnswer:"GST = Goods and Services Tax\n\nIntrastate transaction (within same state):\n• CGST = GST rate / 2 (Central share)\n• SGST = GST rate / 2 (State share)\nTotal = CGST + SGST = GST rate\n\nInterstate transaction (different states):\n• IGST = Full GST rate\n\nGSTIN: 15 alphanumeric digits\n• First 2 = State code\n• Next 10 = PAN number\n• Position 13 = Entity number\n• Position 14 = Z\n• Position 15 = Check digit\n\nExample: Item costs ₹10,000, GST 18%\nCGST = 9% = ₹900, SGST = 9% = ₹900\nTotal = ₹11,800",
    keywords:["GST","CGST","SGST","IGST","intrastate","interstate","GSTIN"],
    marks:3, type:"definition", difficulty:"Easy", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"alg_c7", subject:"algebra", chapter:"Statistics",
    question:"Write the formula for Median of grouped data and explain each symbol.",
    shortAnswer:"Median = L + [(n/2 − cf) / f] × h",
    detailedAnswer:"Median formula for grouped data:\nMedian = L + [(n/2 − cf) / f] × h\n\nWhere:\nL = Lower boundary of median class\nn = Total frequency (Σf)\ncf = Cumulative frequency BEFORE median class\nf = Frequency of median class\nh = Class width (size of class interval)\n\nSteps:\n1. Find n = Σf\n2. Find n/2\n3. Build cumulative frequency table\n4. Median class = class where cf first exceeds n/2\n5. Apply formula\n\nNote: For mode, formula is L + [(f₁−f₀)/(2f₁−f₀−f₂)] × h",
    keywords:["median","L","cf","cumulative","frequency","class","h"],
    marks:4, type:"formula", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"alg_c8", subject:"algebra", chapter:"Probability",
    question:"Define sample space, event, and probability. Give the formula.",
    shortAnswer:"P(A) = n(A) / n(S) where n(A) = favourable outcomes, n(S) = total outcomes.",
    detailedAnswer:"Sample Space (S): Set of all possible outcomes of an experiment\nEvent (A): Any subset of the sample space\n\nClassical Probability: P(A) = n(A) / n(S)\n\nImportant values:\n• 0 ≤ P(A) ≤ 1\n• P(sure event) = 1\n• P(impossible event) = 0\n• P(A') = 1 − P(A)\n\nCommon sample spaces:\n• 1 coin: S = {H, T}, n(S) = 2\n• 2 coins: S = {HH, HT, TH, TT}, n(S) = 4\n• 1 die: S = {1,2,3,4,5,6}, n(S) = 6\n• 2 dice: n(S) = 36\n• Card deck: n(S) = 52",
    keywords:["sample space","event","probability","favourable","outcomes"],
    marks:2, type:"definition", difficulty:"Easy", pyqYear:["2022","2023","2024","2025"] },

  // GEOMETRY
  { id:"geo_c1", subject:"geometry", chapter:"Circle",
    question:"State and prove: Tangent at any point of a circle is perpendicular to the radius.",
    shortAnswer:"Radius OP ⊥ tangent AB at point of contact P. Proved by contradiction.",
    detailedAnswer:"Theorem: The tangent at any point of a circle is perpendicular to the radius drawn to the point of contact.\n\nGiven: Circle with centre O, tangent AB at point P\nTo prove: OP ⊥ AB\n\nProof (by contradiction):\nAssume OP is not perpendicular to AB.\nDraw OQ ⊥ AB where Q is on AB.\nThen OQ < OP (perpendicular is shortest distance)\nBut Q is outside the circle (as AB is tangent, touches only at P)\nSo OQ > radius = OP\nThis contradicts OQ < OP.\nTherefore our assumption is wrong.\nHence OP ⊥ AB. ∎\n\nCorollary: Only one tangent can be drawn at any point on a circle.",
    keywords:["tangent","radius","perpendicular","contradiction","contact"],
    marks:4, type:"theory", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"geo_c2", subject:"geometry", chapter:"Circle",
    question:"What is the tangent-secant theorem? Write the relation.",
    shortAnswer:"If PAB is secant and PT is tangent from P, then PT² = PA × PB",
    detailedAnswer:"Tangent-Secant Theorem:\nIf from an external point P, a tangent PT and a secant PAB are drawn to a circle,\nthen: PT² = PA × PB\n\nWhere:\n• PT = length of tangent\n• PA = distance from P to near intersection A\n• PB = distance from P to far intersection B\n\nChord intersection theorem (internal):\nIf two chords AB and CD intersect at P inside a circle:\nPA × PB = PC × PD\n\nTwo-tangent theorem:\nIf two tangents PA and PB are drawn from external point P:\nPA = PB (tangents from external point are equal)\n\nAlso: OP bisects angle APB and angle AOB",
    keywords:["tangent","secant","external point","PA×PB","PT²"],
    marks:3, type:"formula", difficulty:"Hard", pyqYear:["2023","2024","2025","2026"] },

  { id:"geo_c3", subject:"geometry", chapter:"Similarity",
    question:"State the Basic Proportionality Theorem (BPT) with its converse.",
    shortAnswer:"If DE∥BC in △ABC, then AD/DB = AE/EC.",
    detailedAnswer:"Basic Proportionality Theorem (Thales' Theorem):\nIf a line is drawn parallel to one side of a triangle, it divides the other two sides proportionally.\n\nIf DE ∥ BC in △ABC, then:\nAD/DB = AE/EC\nAlso: AD/AB = AE/AC\n\nConverse of BPT:\nIf a line divides two sides of a triangle proportionally, it is parallel to the third side.\nIf AD/DB = AE/EC, then DE ∥ BC\n\nTests for Similarity:\n• AA test: Two angles equal → triangles similar\n• SAS test: Ratio of two sides equal + included angle equal\n• SSS test: All three sides in same ratio\n\nIf △ABC ~ △PQR, then:\nAB/PQ = BC/QR = AC/PR\nArea of △ABC / Area of △PQR = (AB/PQ)²",
    keywords:["BPT","parallel","proportional","similar","AA","SAS","SSS"],
    marks:4, type:"theory", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"geo_c4", subject:"geometry", chapter:"Trigonometry",
    question:"Write the trigonometric ratios and the three Pythagorean identities.",
    shortAnswer:"sin θ=O/H, cos θ=A/H, tan θ=O/A. sin²+cos²=1, 1+tan²=sec², 1+cot²=cosec²",
    detailedAnswer:"Trigonometric Ratios (for right-angled triangle):\n• sin θ = Opposite/Hypotenuse\n• cos θ = Adjacent/Hypotenuse\n• tan θ = Opposite/Adjacent = sinθ/cosθ\n• cosec θ = 1/sinθ\n• sec θ = 1/cosθ\n• cot θ = 1/tanθ\n\nStandard Values:\nθ:    0°  30°    45°    60°    90°\nsin:  0   1/2   1/√2   √3/2   1\ncos:  1   √3/2  1/√2   1/2    0\ntan:  0   1/√3   1     √3     ∞\n\nPythagorean Identities:\n1. sin²θ + cos²θ = 1\n2. 1 + tan²θ = sec²θ\n3. 1 + cot²θ = cosec²θ\n\nAngle of Elevation: angle above horizontal\nAngle of Depression: angle below horizontal",
    keywords:["sin","cos","tan","identity","elevation","depression","ratio"],
    marks:3, type:"formula", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"geo_c5", subject:"geometry", chapter:"Mensuration",
    question:"Write formulas for Volume and Surface Area of Cylinder, Cone and Sphere.",
    shortAnswer:"Cylinder: V=πr²h, CSA=2πrh. Cone: V=⅓πr²h, CSA=πrl. Sphere: V=⁴⁄₃πr³, SA=4πr²",
    detailedAnswer:"CYLINDER (radius r, height h):\n• Volume = πr²h\n• CSA (Curved) = 2πrh\n• TSA (Total) = 2πr(h+r)\n\nCONE (radius r, height h, slant l):\n• Slant height l = √(r²+h²)\n• Volume = (1/3)πr²h\n• CSA = πrl\n• TSA = πr(l+r)\n\nSPHERE (radius r):\n• Volume = (4/3)πr³\n• Surface Area = 4πr²\n\nHEMISPHERE:\n• Volume = (2/3)πr³\n• CSA = 2πr²\n• TSA = 3πr²\n\nFRUSTUM (radii R, r, height h):\n• Slant l = √[h² + (R−r)²]\n• Volume = (πh/3)(R²+Rr+r²)\n• CSA = π(R+r)l",
    keywords:["cylinder","cone","sphere","volume","CSA","TSA","slant","frustum"],
    marks:3, type:"formula", difficulty:"Easy", pyqYear:["2022","2023","2024","2025","2026"] },

  // SCIENCE I
  { id:"sc1_c1", subject:"science1", chapter:"Gravitation",
    question:"State Newton's Law of Universal Gravitation and write the formula.",
    shortAnswer:"Every mass attracts every other mass. F = Gm₁m₂/r²",
    detailedAnswer:"Newton's Law of Universal Gravitation:\nEvery object in the universe attracts every other object with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them.\n\nF = Gm₁m₂/r²\n\nWhere:\nF = gravitational force (N)\nG = 6.67 × 10⁻¹¹ N m² kg⁻² (Universal gravitational constant)\nm₁, m₂ = masses of objects (kg)\nr = distance between centres (m)\n\nAcceleration due to gravity:\ng = GM/R²  (at Earth's surface)\ng ≈ 9.8 m/s²\n\nKepler's Laws:\n1st: Orbits are ellipses with Sun at focus\n2nd: Equal areas in equal time (conservation of angular momentum)\n3rd: T² ∝ a³ (T = period, a = semi-major axis)",
    keywords:["gravitation","F","G","m1","m2","r","Kepler","g"],
    marks:3, type:"formula", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"sc1_c2", subject:"science1", chapter:"Effects of Electric Current",
    question:"State Ohm's Law. What are the conditions for it to hold?",
    shortAnswer:"V = IR. Conditions: temperature constant, wire uniform, no chemical change.",
    detailedAnswer:"Ohm's Law: The current flowing through a conductor is directly proportional to the potential difference across it, provided temperature and other physical conditions remain constant.\n\nV = IR\nWhere: V = potential difference (Volts), I = current (Amperes), R = resistance (Ohms Ω)\n\nResistance in Series: R_total = R₁ + R₂ + R₃\n• Same current through all\n• Voltages add up\n\nResistance in Parallel: 1/R_total = 1/R₁ + 1/R₂ + 1/R₃\n• Same voltage across all\n• Currents add up\n\nHeating Effect (Joule's Law):\nH = I²Rt (heat produced in Joules)\n\nPower: P = VI = I²R = V²/R (Watts)\n\nMagnetic Effect: Moving charge creates magnetic field (basis of motors, generators)",
    keywords:["Ohm","V=IR","series","parallel","resistance","heating","current"],
    marks:3, type:"formula", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"sc1_c3", subject:"science1", chapter:"Refraction of Light",
    question:"State Snell's Law. What is total internal reflection?",
    shortAnswer:"n₁sinθ₁ = n₂sinθ₂. TIR occurs when angle > critical angle in denser medium.",
    detailedAnswer:"Snell's Law: n₁ sin θ₁ = n₂ sin θ₂\nWhere n = refractive index, θ = angle with normal\n\nRefractive index: n = speed of light in vacuum / speed in medium = c/v\nAlso: n = sin i / sin r (for vacuum to medium)\n\nTotal Internal Reflection (TIR):\n• Occurs when light goes from denser to rarer medium\n• Angle of incidence > Critical angle\n• Critical angle: sin C = 1/n\n\nApplications of TIR:\n• Optical fibre (internet cables)\n• Diamond sparkle (high n ≈ 2.42)\n• Periscope prism\n• Mirage in desert\n\nLens Formula: 1/v − 1/u = 1/f\nMagnification: m = v/u = height of image/height of object\nPower of lens: P = 1/f (in Dioptres, f in metres)",
    keywords:["Snell","refraction","TIR","critical angle","optical fibre","lens"],
    marks:3, type:"formula", difficulty:"Hard", pyqYear:["2023","2024","2025","2026"] },

  { id:"sc1_c4", subject:"science1", chapter:"Periodic Classification",
    question:"What is Mendeleev's Periodic Law? What are the main features of Modern Periodic Table?",
    shortAnswer:"Properties of elements are periodic functions of their atomic masses (Mendeleev) / atomic numbers (Modern).",
    detailedAnswer:"Mendeleev's Periodic Law:\nProperties of elements are periodic functions of their atomic masses.\n\nModern Periodic Law:\nProperties of elements are periodic functions of their atomic numbers.\n\nModern Periodic Table:\n• 18 Groups (vertical columns)\n• 7 Periods (horizontal rows)\n• Period 1: 2 elements\n• Periods 2,3: 8 elements each\n• Periods 4,5: 18 elements each\n• Period 6: 32 elements\n\nPeriodic Trends (left to right in period):\n• Atomic radius: Decreases\n• Electronegativity: Increases\n• Ionisation energy: Increases\n• Metallic character: Decreases\n\nGroup 1: Alkali metals (Na, K...)\nGroup 17: Halogens (F, Cl, Br...)\nGroup 18: Noble gases (He, Ne, Ar...)",
    keywords:["Mendeleev","atomic number","period","group","electronegativity","ionisation"],
    marks:3, type:"definition", difficulty:"Easy", pyqYear:["2022","2023","2024","2025"] },

  // SCIENCE II
  { id:"sc2_c1", subject:"science2", chapter:"Nervous System",
    question:"What is a neuron? Draw and label its parts.",
    shortAnswer:"Neuron is structural & functional unit of nervous system. Parts: Cell body, Dendrites, Axon, Synaptic knob.",
    detailedAnswer:"Neuron (Nerve Cell):\nStructural and functional unit of the nervous system.\n\nParts of a Neuron:\n1. Cell Body (Cyton/Soma): Contains nucleus, cytoplasm\n2. Dendrites: Short branched projections that receive impulses\n3. Axon: Long thread-like projection that conducts impulses away from cell body\n4. Myelin Sheath: Fatty covering on axon (insulation, speeds conduction)\n5. Nodes of Ranvier: Gaps in myelin sheath\n6. Synaptic Knob: Terminal end, releases neurotransmitters\n\nTypes of Neurons:\n• Sensory: Carry impulses from sense organs to brain\n• Motor: Carry impulses from brain to muscles/glands\n• Relay/Association: Connect sensory and motor neurons\n\nSynapse: Junction between two neurons\nNeurotransmitters: Chemical messengers (e.g. acetylcholine)\n\nReflex Arc: Receptor → Sensory nerve → Spinal cord → Motor nerve → Effector",
    keywords:["neuron","dendrites","axon","synapse","myelin","reflex arc"],
    marks:4, type:"diagram", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"sc2_c2", subject:"science2", chapter:"Cell Biology",
    question:"What is DNA? Explain its structure briefly.",
    shortAnswer:"DNA = Deoxyribonucleic Acid. Double helix of nucleotides. Each nucleotide has sugar + phosphate + nitrogenous base.",
    detailedAnswer:"DNA (Deoxyribonucleic Acid):\nCarrier of genetic information in living organisms.\n\nStructure (Watson-Crick Model, 1953):\n• Double helix — two strands twisted around each other\n• Each strand is a chain of nucleotides\n• Each nucleotide = Deoxyribose sugar + Phosphate group + Nitrogenous base\n\nNitrogenous Bases:\nPurines: Adenine (A), Guanine (G)\nPyrimidines: Thymine (T), Cytosine (C)\n\nBase Pairing (complementary):\nA pairs with T (2 hydrogen bonds)\nG pairs with C (3 hydrogen bonds)\n\nDNA → mRNA → Protein (Central Dogma)\n\nGene: Specific segment of DNA that codes for a protein\n\nDNA Replication: Semi-conservative (each new DNA has one old + one new strand)\n\nApplications:\n• Genetic fingerprinting\n• PCR (Polymerase Chain Reaction)\n• Gene therapy\n• GMO (Genetically Modified Organisms)",
    keywords:["DNA","double helix","nucleotide","base pair","A-T","G-C","gene","replication"],
    marks:4, type:"diagram", difficulty:"Hard", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"sc2_c3", subject:"science2", chapter:"Life Processes",
    question:"What is photosynthesis? Write the equation and explain the process.",
    shortAnswer:"6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂. Occurs in chloroplasts.",
    detailedAnswer:"Photosynthesis: The process by which green plants synthesize food (glucose) using sunlight, carbon dioxide and water.\n\nEquation:\n6CO₂ + 6H₂O + Sunlight (chlorophyll) → C₆H₁₂O₆ + 6O₂\n\nLocation: Chloroplasts (specifically in thylakoid membranes and stroma)\n\nTwo Stages:\n1. Light Reactions (in thylakoid):\n   • Sunlight absorbed by chlorophyll\n   • Water splits: 2H₂O → 4H⁺ + 4e⁻ + O₂ (photolysis)\n   • ATP and NADPH produced\n\n2. Calvin Cycle/Dark Reactions (in stroma):\n   • CO₂ fixed using ATP and NADPH\n   • Glucose synthesized\n\nFactors affecting Photosynthesis:\n• Light intensity\n• CO₂ concentration\n• Temperature\n• Water availability\n• Chlorophyll content",
    keywords:["photosynthesis","chlorophyll","CO2","glucose","light","Calvin cycle"],
    marks:3, type:"theory", difficulty:"Medium", pyqYear:["2022","2023","2024","2025"] },

  { id:"sc2_c4", subject:"science2", chapter:"Endocrine System",
    question:"What is a hormone? Name the main endocrine glands and their hormones.",
    shortAnswer:"Chemical messengers secreted by ductless glands directly into blood.",
    detailedAnswer:"Hormone: Chemical messengers secreted by endocrine glands directly into the bloodstream to regulate body functions.\n\nMain Endocrine Glands and Hormones:\n\nPituitary Gland (Master gland):\n• GH (Growth Hormone) — controls growth\n• TSH — stimulates thyroid\n• ADH — water reabsorption\n\nThyroid Gland:\n• Thyroxine — regulates metabolism\n• Deficiency: Goitre, Cretinism\n\nAdrenal Gland:\n• Adrenaline (Epinephrine) — fight or flight\n• Cortisol — stress response\n\nPancreas:\n• Insulin (beta cells) — lowers blood sugar\n• Glucagon (alpha cells) — raises blood sugar\n• Deficiency of insulin: Diabetes mellitus\n\nTestes: Testosterone (male characteristics)\nOvaries: Oestrogen, Progesterone (female characteristics)",
    keywords:["hormone","pituitary","thyroid","insulin","adrenaline","endocrine","ductless"],
    marks:4, type:"definition", difficulty:"Medium", pyqYear:["2023","2024","2025"] },

  // HISTORY
  { id:"his_c1", subject:"history", chapter:"Freedom Struggle",
    question:"What were the causes of the Non-Cooperation Movement (1920)?",
    shortAnswer:"Launched by Gandhi against British rule. Causes: Rowlatt Act, Jallianwala Bagh massacre, Khilafat issue.",
    detailedAnswer:"Non-Cooperation Movement (1920-22):\nLaunched by Mahatma Gandhi under Indian National Congress.\n\nCauses:\n1. Rowlatt Act (1919): Detention without trial — 'Black Act'\n2. Jallianwala Bagh Massacre (April 1919): General Dyer ordered firing on peaceful gathering in Amritsar — 379+ killed\n3. Khilafat Issue: British treatment of Turkish Caliph (Sultan)\n4. Broken promises: British had promised self-governance after WWI\n\nProgramme:\n• Surrender of titles and honours\n• Boycott of civil services, courts, schools\n• Boycott of foreign goods (use Swadeshi)\n• Non-payment of taxes\n\nWithdrawal: Chauri Chaura incident (Feb 1922) — mob burned police station, killing 22 policemen. Gandhi called off movement.\n\nSignificance: First mass movement involving all sections of society.",
    keywords:["Non-Cooperation","Rowlatt","Jallianwala","Gandhi","Khilafat","Chauri Chaura"],
    marks:4, type:"theory", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },

  { id:"his_c2", subject:"history", chapter:"Constitution",
    question:"What are Fundamental Rights? Name the six categories.",
    shortAnswer:"Basic rights guaranteed by Constitution (Part III, Articles 12-35). Six: Right to Equality, Freedom, Against Exploitation, Religion, Culture/Education, Constitutional Remedies.",
    detailedAnswer:"Fundamental Rights (Part III of Indian Constitution, Articles 12-35):\nGuaranteed to every citizen. Cannot be taken away except in national emergency.\n\n6 Categories:\n1. Right to Equality (Art 14-18):\n   • Equality before law\n   • No discrimination on race, religion, caste, sex\n   • Abolition of untouchability\n\n2. Right to Freedom (Art 19-22):\n   • Freedom of speech, assembly, movement\n   • Protection against arrest without reason\n\n3. Right Against Exploitation (Art 23-24):\n   • No forced labour\n   • No child labour (below 14 in factories/mines)\n\n4. Right to Freedom of Religion (Art 25-28):\n   • Freedom to practice any religion\n\n5. Cultural and Educational Rights (Art 29-30):\n   • Minorities can preserve culture\n   • Minorities can establish educational institutions\n\n6. Right to Constitutional Remedies (Art 32):\n   • 'Heart and soul of Constitution' — Dr Ambedkar\n   • Can approach Supreme Court directly",
    keywords:["Fundamental Rights","equality","freedom","exploitation","religion","Ambedkar","Article"],
    marks:4, type:"definition", difficulty:"Easy", pyqYear:["2022","2023","2024","2025","2026"] },

  // GEOGRAPHY
  { id:"geo_d1", subject:"geography", chapter:"Climate",
    question:"Explain the factors that affect the climate of India.",
    shortAnswer:"Location, altitude, distance from sea, winds (monsoon), relief (mountains), ocean currents.",
    detailedAnswer:"Factors Affecting Climate of India:\n\n1. Latitude:\n• India lies between 8°N and 37°N\n• Tropic of Cancer divides: tropical south, subtropical north\n• South = hot all year; North = seasonal variation\n\n2. Altitude:\n• Hills/mountains are cooler (temperature decreases 6.5°C per 1000m rise)\n• Shimla cooler than Delhi though same latitude\n\n3. Distance from Sea:\n• Coastal areas: moderate climate (sea breeze effect)\n• Inland areas: extreme temperatures (continental climate)\n• Mumbai (coastal) vs Delhi (inland)\n\n4. Monsoon Winds:\n• South-West Monsoon (June-Sept): Brings most rainfall from Arabian Sea\n• North-East Monsoon (Oct-Dec): Brings rain to Tamil Nadu from Bay of Bengal\n\n5. Western Ghats:\n• Windward side (west): Heavy rainfall\n• Leeward side (Deccan): Rain shadow, less rainfall\n\n6. Ocean Currents:\n• Warm currents: increase temperature and rainfall\n• Cold currents: decrease temperature, less rainfall",
    keywords:["climate","latitude","altitude","monsoon","Western Ghats","relief","distance from sea"],
    marks:4, type:"theory", difficulty:"Medium", pyqYear:["2022","2023","2024","2025","2026"] },
];
