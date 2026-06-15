export interface Paper {
  id: string;
  year: string;
  subject: string;
  subjectKey: string;
  totalMarks: number;
  duration: string;
  currentSyllabus: boolean;
  type: 'board' | 'predicted';
  isPredicted: boolean;
  predictedBasis?: string;
  exemptedNote?: string;
  outdatedWarning?: string;
  rtl?: boolean;
  script?: string;
  fullText: string;
}

export const PREDICTED_PAPERS_2026: Paper[] = [
  {
    id: "2026_algebra",
    year: "2026",
    subject: "Algebra",
    subjectKey: "algebra",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 official board paper structure, MSBSHSE blueprint, and chapter-frequency analysis. Linear Equations, Statistics, AP and Probability high probability for 2026.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

ALGEBRA (MATHEMATICS PAPER I)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All questions are compulsory.
2. Use of calculator is NOT allowed.
3. The numbers to the right of the questions indicate full marks.
4. In case of MCQs [Q. No. 1(A)], only the FIRST attempt will be evaluated and will be given credit.
5. For each MCQ, write the correct alternative — (A), (B), (C) or (D) — along with the sub-question number.

--------------------------------------------------------------------------------

Q.1                                                                  [8]

Q.1 (A) Choose the correct alternative:                              [4]

(i)  What is the degree of the determinant |2  5|
                                           |1  3|  ?
     (A) 0     (B) 1     (C) 2     (D) 3

(ii) Which of the following is a quadratic equation?
     (A) x³ + 2x = 5          (B) x(x + 3) = x² + 5
     (C) 2x² – 5x + 3 = 0    (D) 1/x = x – 2

(iii) The common difference of the A.P.  3, 3, 3, 3, ... is ______.
      (A) 1     (B) 3     (C) 0     (D) –3

(iv) Which of the following cannot represent a probability?
     (A) 0.85     (B) 4/3     (C) 75%     (D) 0

Q.1 (B) Solve the following sub-questions:                           [4]

(i)  If 3x + y = 10 and x + 3y = 14, find the value of x + y.      [1]

(ii) Find the first term (a) of the A.P. whose nth term is          [1]
     tn = 5n – 2.

(iii) How many digits are there in a PAN card number?               [1]
      (State YES/NO: Is PAN an alphanumeric code?)

(iv) A die is thrown once. Write the sample space S.                [1]

--------------------------------------------------------------------------------

Q.2                                                                  [12]

Q.2 (A) Complete and write any TWO activities from the following:   [4]

(i)  Complete the following activity to find the sum of first 25 terms
     of the A.P.: 7, 10, 13, ...

     Activity:
     a = 7,  d = ___,  n = 25
     Sn = n/2 [2a + (n–1)d]
     S25 = 25/2 [2 × ___ + (25 – 1) × ___]
         = 25/2 [___ + ___]
         = 25/2 × ___
         = ___

(ii) Complete the following activity to form the quadratic equation
     whose roots are 3 and –5:

     Activity:
     Sum of roots = 3 + (–5) = ___
     Product of roots = 3 × (–5) = ___
     Quadratic equation: x² – (sum)x + (product) = 0
     ∴ Equation: _______________

(iii) Priyanka has invested ₹ 18,000 and purchased shares of FV ₹ 100
      at a premium of ₹ 80. Complete the following activity to find the
      number of shares she purchased.

      Activity:
      FV = ₹ 100,  Premium = ₹ ___
      MV = FV + Premium = 100 + ___ = ₹ ___
      Number of shares = Total Investment / MV = 18,000 / ___ = ___ shares

Q.2 (B) Solve any FOUR sub-questions:                               [8]

(i)  Solve the following pair of linear equations:                  [2]
     2x + 3y = 13
     5x – 2y = 4

(ii) Solve by factorisation:                                         [2]
     p² + 5p – 24 = 0

(iii) Find the 25th term of the A.P.: 5, 8, 11, 14, ...            [2]

(iv) A company declared a dividend of 12% on shares of FV ₹ 50.   [2]
     Ramesh has 200 such shares. Find his total dividend income.

(v)  The following table shows daily income of 50 workers.          [2]
     Find the mean income.

     Daily Income (₹) | No. of Workers
     150 – 200         |     6
     200 – 250         |    10
     250 – 300         |    18
     300 – 350         |    12
     350 – 400         |     4

--------------------------------------------------------------------------------

Q.3                                                                  [9]

Q.3 (A) Complete and write any ONE activity:                        [3]

(i)  Smt. Savita purchased 50 shares of FV ₹ 100 at MV ₹ 150.
     The company paid a dividend of 8%. Complete the activity to find
     the rate of return on her investment.

     Activity:
     FV = ₹ 100,  MV = ₹ 150
     Sum invested = MV × No. of shares = ___ × ___ = ₹ ___
     Dividend per share = FV × (rate/100) = ___ × ___ = ₹ ___
     Total dividend = 50 × ___ = ₹ ___
     Rate of return = (Dividend / Sum invested) × 100 = (___ / ___) × 100 = ____%

                              OR

(ii) Three-digit numbers are formed using digits 1, 2, 4 WITHOUT
     repetition. Complete the activity to find the probability that
     the number formed is EVEN.

     Activity:
     S = {124, 142, 214, ___, 412, ___},  n(S) = ___
     Event A: Number is even.
     A = {124, ___, ___},  n(A) = ___
     P(A) = n(A) / n(S) = ___ / ___ = ___

Q.3 (B) Solve any ONE sub-question:                                 [3]

(i)  The product of two consecutive positive even integers is 168. [3]
     Find the integers.

                              OR

(ii) Draw the graphs of x + 2y = 6 and 2x – y = 2 on the same     [3]
     coordinate plane. Find the point of intersection.
     State whether the lines are parallel, coincident or intersecting.

--------------------------------------------------------------------------------

Q.4                                                                  [8]

Solve any TWO sub-questions:

(i)  The first term of an A.P. is 6 and the last term is 66.        [4]
     The sum of all its terms is 432. Find the number of terms and
     the common difference.

(ii) A tap fills a tank in 6 hours and another tap fills it in      [4]
     8 hours. If both taps are opened together, in how many hours
     will the tank be filled? Also, if a third pipe can empty the
     tank in 12 hours and all three are opened simultaneously,
     find the net time to fill the tank.

(iii) The following frequency distribution gives the marks of 80   [4]
      students. Draw a histogram and frequency polygon on the same
      graph. Find the mode.

      Marks   | No. of Students
      0 – 10  |     5
      10 – 20 |    10
      20 – 30 |    20
      30 – 40 |    25
      40 – 50 |    15
      50 – 60 |     5

--------------------------------------------------------------------------------

Q.5                                                                  [3]

Solve any ONE sub-question:

(i)  The cost of 4 kg of sugar and 3 kg of oil is ₹ 360.           [3]
     The cost of 2 kg of sugar and 5 kg of oil is ₹ 340.
     Find the cost per kg of sugar and oil separately.

                              OR

(ii) The following table shows the ages of patients admitted to a   [3]
     hospital in a month. Find: (a) Median age. (b) Mean age.

     Age (years) | No. of Patients
     10 – 20     |     6
     20 – 30     |    11
     30 – 40     |    21
     40 – 50     |    23
     50 – 60     |    14
     60 – 70     |     5

================================================================================
                    — END OF ALGEBRA PAPER —`,
  },
  {
    id: "2026_geometry",
    year: "2026",
    subject: "Geometry",
    subjectKey: "geometry",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Circle and Similarity appear in EVERY paper since 2022. Trigonometry and Mensuration are high-mark sections. Coordinate Geometry always in Q2.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

GEOMETRY (MATHEMATICS PAPER II)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All questions are compulsory.
2. Use of calculator is NOT allowed.
3. The numbers to the right of the questions indicate full marks.
4. In case of MCQs [Q. No. 1(A)], only the FIRST attempt will be evaluated.
5. Draw proper figures wherever necessary.
6. Marks of construction should be CLEAR. Do not erase them.
7. Diagram is ESSENTIAL for writing proof of a theorem.

--------------------------------------------------------------------------------

Q.1                                                                  [8]

Q.1 (A) Choose the correct alternative:                              [4]

(i)  In a right-angled triangle, if the two legs are 8 cm and 15 cm,
     the hypotenuse is ______.
     (A) 12 cm    (B) 17 cm    (C) 23 cm    (D) 20 cm

(ii) ∠ACB is an inscribed angle in a circle with centre O.
     If ∠ACB = 48°, then the intercepted arc AXB measures ______.
     (A) 48°    (B) 24°    (C) 96°    (D) 192°

(iii) The distance of the point (5, 12) from the origin is ______.
      (A) 13     (B) 17     (C) 7     (D) 60

(iv) If the radius of the base of a cone is 7 cm and perpendicular
     height is 24 cm, then the slant height is ______.
     (A) 25 cm    (B) 31 cm    (C) 17 cm    (D) 30 cm

Q.1 (B) Solve any TWO sub-questions:                                [4]

(i)  In ∆ABC, B–D–C and BD = 6, BC = 18.                           [2]
     Find: (a) A(∆ABD) : A(∆ADC)   (b) A(∆ABD) : A(∆ABC)

(ii) Find the midpoint of the segment joining A(–4, 6) and B(8, –2). [2]
     Also find the length of AB.

(iii) Two tangents PA and PB are drawn from external point P to a   [2]
      circle. If ∠APB = 70°, find the angle subtended by chord AB
      at the centre O. Also state what ∠PAB equals.

--------------------------------------------------------------------------------

Q.2                                                                  [12]

Q.2 (A) Complete and write any TWO activities:                      [4]

(i)  In ∆PQR, ST ∥ QR where S is on PQ and T is on PR.
     PS = 3, SQ = 5, PT = 4.5. Find TR.

     Activity: By BPT,
     PS / SQ = PT / TR
     ___ / ___ = 4.5 / TR
     TR = (4.5 × ___) / ___ = ___

(ii) A metallic sphere of radius 6 cm is melted and recast into a
     cylinder of radius 3 cm. Complete the activity to find the height.

     Activity:
     Volume of sphere = (4/3)πr³ = (4/3) × π × ___ = ___π cm³
     Volume of cylinder = πR²h = π × ___ × h
     Setting equal: ___π = π × ___ × h → h = ___ cm

(iii) Prove that tangents drawn from an external point are EQUAL.
      Given: Circle with centre O. P is external. PA and PB are tangents.
      In △OAP and △OBP:
      OA = OB (_____)
      OP = OP (_____)
      ∠OAP = ∠OBP = 90° (_____)
      ∴ △OAP ≅ △OBP by (_____ test) ∴ PA = PB  (_____)

Q.2 (B) Solve any TWO sub-questions:                               [4]

(i)  Construct a tangent to a circle of radius 3.5 cm from a point  [2]
     5.5 cm away from the centre. Write steps of construction.

(ii) In the figure, chord AB ∥ chord CD. ∠AOB = 80°.              [2]
     Find ∠COD and ∠CAB.

(iii) Find the ratio in which point P(3, 5) divides the line segment [2]
      joining A(–1, 1) and B(7, 9). Verify your answer.

Q.2 (C) Solve any ONE sub-question:                                [4]

(i)  (a) In △ABC, bisector of ∠A meets BC at D.                    [4]
         If AB = 8, AC = 12, BC = 15, find BD and DC.
     (b) Verify: BD/DC = AB/AC.

                              OR

(ii) ABCD is a cyclic quadrilateral. ∠A = 75°, ∠B = 85°.          [4]
     Find ∠C and ∠D. State the property used.
     Also, if arc BC = 100°, find the inscribed angle that subtends it.

--------------------------------------------------------------------------------

Q.3                                                                  [9]

Q.3 (A) Complete and write any ONE activity:                       [3]

(i)  A toy is made of a cone fixed on top of a cylinder. Both have
     base radius 3.5 cm. Height of cylinder = 10 cm, slant height
     of cone = 6 cm.

     Activity:
     CSA of cylinder = 2πrh = 2 × (22/7) × ___ × ___ = ___
     CSA of cone = πrl = (22/7) × ___ × ___ = ___
     Area of base = πr² = (22/7) × ___ = ___
     Total surface area = ___

                              OR

(ii) Construct △PQR such that PQ = 6 cm, ∠Q = 50°, QR = 5.5 cm.   [3]
     Construct the circumcircle of △PQR. Write steps of construction.

Q.3 (B) Solve any ONE sub-question:                                [3]

(i)  Prove: In a right-angled triangle, the square of the hypotenuse [3]
     equals the sum of squares of the other two sides.
     (Write Given, To Prove, Construction, Proof.)

                              OR

(ii) The vertices of △ABC are A(1, 4), B(5, 4) and C(3, 0).       [3]
     Find: (a) Centroid G  (b) Area of △ABC  (c) Length of median AD.

--------------------------------------------------------------------------------

Q.4                                                                  [8]

Solve any TWO sub-questions:

(i)  (a) The angle of elevation of the top of a tower from a point  [4]
         30 m away from its foot is 60°. Find the height of the tower.
     (b) From the same point, angle of depression of a boat is 30°.
         If the tower is 30√3 m tall, find the horizontal distance.
         (Use √3 = 1.73)

(ii) A sphere of radius 9 cm is melted and recast into a cone with  [4]
     base radius 6 cm. Find the height of the cone.
     Also find the total surface area of the cone. (Use π = 3.14)

(iii) Prove: The ratio of areas of two similar triangles equals the  [4]
      ratio of squares of their corresponding sides.
      Application: If △ABC ~ △DEF, AB = 5 cm, DE = 7 cm,
      Area(△ABC) = 50 cm², find Area(△DEF).

--------------------------------------------------------------------------------

Q.5                                                                  [3]

Solve any ONE sub-question:

(i)  A wooden article was made by scooping out a hemisphere from     [3]
     each end of a solid cylinder. Height of cylinder = 10 cm,
     base radius = 3.5 cm. Find: (a) Total surface area. (b) Volume.
     (Use π = 22/7)

                              OR

(ii) A circle with centre O is inscribed in △PQR.                   [3]
     PQ = 16 cm, QR = 12 cm, PR = 10 cm. Find the radius of the
     inscribed circle using r × s = Area, where s = semi-perimeter.

================================================================================
                   — END OF GEOMETRY PAPER —`,
  },
  {
    id: "2026_science1",
    year: "2026",
    subject: "Science I",
    subjectKey: "science1",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 paper pattern. Periodic Table, Electricity and Refraction are high-probability sections. Chemical Reactions appear every year.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

SCIENCE AND TECHNOLOGY — PART 1 (Physics & Chemistry)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All questions are compulsory.
2. Use of calculator is NOT allowed.
3. The numbers to the right of the questions indicate full marks.
4. In case of MCQs [Q. No. 1(A)], only the FIRST attempt will be evaluated.
5. Scientifically correct, labelled diagrams should be drawn wherever necessary.

--------------------------------------------------------------------------------

Q.1                                                                  [10]

Q.1 (A) Choose the correct alternative:                              [5]

(i)  Elements in the same group of the Modern Periodic Table have   [1]
     the same number of ______ in their outermost shell.
     (A) Protons     (B) Neutrons
     (C) Electrons   (D) Nucleons

(ii) The process by which a nucleus emits an alpha or beta particle [1]
     and energy spontaneously is called ______.
     (A) Nuclear fission    (B) Nuclear fusion
     (C) Radioactivity      (D) Chain reaction

(iii) Which of the following is used as the filament in an electric  [1]
      bulb?
      (A) Copper     (B) Nichrome     (C) Tungsten     (D) Silver

(iv) A ray of light bends as it passes from one medium to another.  [1]
     This phenomenon is called ______.
     (A) Reflection         (B) Refraction
     (C) Dispersion         (D) Scattering

(v)  The reaction: CaO + H₂O → Ca(OH)₂ + Heat is an example of    [1]
     ______ reaction.
     (A) Decomposition     (B) Displacement
     (C) Exothermic        (D) Endothermic

Q.1 (B) Answer the following sub-questions:                          [5]

(i)  State whether TRUE or FALSE:                                    [1]
     The valency of carbon is 4. Hence it forms four covalent bonds.

(ii) Find the ODD ONE OUT and give reason:                           [1]
     Concave mirror, Convex mirror, Concave lens, Plane mirror

(iii) Why does a star appear to twinkle?                             [1]

(iv) Match the following:                                            [1]
     Column A                    Column B
     (a) Electromagnetic         (1) Converts AC to DC
         induction
     (b) Rectifier               (2) Produces electricity from
                                      magnetism

(v)  Name the phenomenon when water contracts from 0°C to 4°C.      [1]

--------------------------------------------------------------------------------

Q.2                                                                  [10]

Q.2 (A) Give scientific reasons (any TWO):                           [4]

(i)  Atomic radius decreases from left to right across a period      [2]
     in the Modern Periodic Table.

(ii) Copper wire is preferred for electrical transmission lines.     [2]

(iii) In some countries, ethanol is blended with petrol as a fuel.  [2]

Q.2 (B) Answer the following (any THREE):                            [6]

(i)  Name and state the principle used to measure the specific heat  [2]
     capacity of a substance.

(ii) State any THREE methods used to prevent rusting of iron.        [2]
     Which method is most effective and why?

(iii) What is electromagnetic induction? State Faraday's law of EMI. [2]
      Give ONE application of electromagnetic induction.

(iv) Write the differences between a motor and a generator          [2]
     (any THREE differences).

--------------------------------------------------------------------------------

Q.3                                                                  [9]

Q.3 (A) Complete and write any ONE activity:                        [3]

(i)  A bulb rated 60W – 220V is used for 8 hours a day.
     Complete the following activity:

     Resistance of bulb = V²/P = (_____)² / _____ = _____ Ω
     Current through bulb = P/V = _____ / _____ = _____ A
     Energy used per day = P × t = _____ × _____ = _____ kWh
     Cost (at ₹5 per unit) = _____ × 5 = ₹ _____

                              OR

(ii) The saponification reaction:
     Oils/Fats + NaOH → _______ + Glycerol
     The process is called _______.
     What are micelles? Draw a diagram of a micelle.
     Explain how soap removes oily dirt.

Q.3 (B) Solve any ONE sub-question:                                [3]

(i)  A ray of light travels from air to glass. Angle of incidence   [3]
     is 45° and refractive index of glass is 1.5.
     Find the angle of refraction. (sin 45° = 0.707)
     Also draw a ray diagram showing the bending of light.

                              OR

(ii) (a) Balance the following chemical equations:                  [3]
         (i)  Al + O₂ → Al₂O₃
         (ii) H₂SO₄ + NaOH → Na₂SO₄ + H₂O
         (iii) C + O₂ → CO₂
     (b) Identify the type of each reaction above.

--------------------------------------------------------------------------------

Q.4                                                                  [8]

Solve any TWO sub-questions:

(i)  (a) Draw a neat labelled diagram of the human eye.             [4]
     (b) Explain how the eye forms an image.
     (c) State the defect 'myopia'. What causes it? How is it corrected?
     (d) What is the near point and far point of a normal human eye?

(ii) (a) State the Modern Periodic Law.                             [4]
     (b) How do the following change across a period (left to right)?
         (i) Atomic radius   (ii) Electronegativity
         (iii) Metallic character   (iv) Ionization energy
     (c) Elements A, B, C are in Period 3. A forms an acidic oxide,
         B forms a basic oxide, C is a noble gas. Identify each.

(iii) (a) What is refraction through a glass slab? Draw diagram.   [4]
      (b) What is total internal reflection? State conditions.
      (c) Name TWO devices that use total internal reflection.
      (d) What is the critical angle? If refractive index of water = 4/3,
          find the critical angle. (sin⁻¹ 0.75 ≈ 48.6°)

--------------------------------------------------------------------------------

Q.5                                                                  [3]

Solve any ONE sub-question:

(i)  (a) What is the pH scale?                                      [3]
     (b) Complete the table:
         Substance     | pH  | Acidic/Basic/Neutral | Colour of Litmus
         Lemon juice   |  2  |                      |
         Pure water    |  7  |                      |
         Blood         | 7.4 |                      |
         Baking soda   |  9  |                      |
         NaOH solution | 13  |                      |
     (c) What is neutralisation? Write: HCl + NaOH → ?

                              OR

(ii) (a) What are allotropes?                                       [3]
     (b) Name the allotropes of carbon.
     (c) Describe the structure of diamond and graphite. Draw diagrams.
     (d) Give TWO uses each of diamond and graphite.
     (e) What is Buckminsterfullerene? Give its molecular formula.

================================================================================
             — END OF SCIENCE AND TECHNOLOGY PART 1 PAPER —`,
  },
  {
    id: "2026_science2",
    year: "2026",
    subject: "Science II",
    subjectKey: "science2",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 board pattern. Genetics, Cell Division, Nervous System, and Ecology are high-frequency topics. Photosynthesis always features.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

SCIENCE AND TECHNOLOGY — PART 2 (Biology & Environmental Science)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All questions are compulsory.
2. The numbers to the right of the questions indicate full marks.
3. In case of MCQs [Q. No. 1(A)], only the FIRST attempt will be evaluated.
4. Scientifically correct, labelled diagrams must be drawn wherever necessary.

--------------------------------------------------------------------------------

Q.1                                                                  [10]

Q.1 (A) Choose the correct alternative:                              [5]

(i)  A molecule of glucose is completely oxidised in aerobic         [1]
     respiration. The number of molecules of water (H₂O) produced is:
     (A) 2     (B) 4     (C) 6     (D) 12

(ii) Spindle fibres begin to appear during the ______ stage of      [1]
     karyokinesis.
     (A) Prophase    (B) Metaphase    (C) Anaphase    (D) Telophase

(iii) Which of the following is NOT a greenhouse gas?               [1]
      (A) CO₂     (B) CH₄     (C) O₂     (D) N₂O

(iv) The anti-codon is a part of ______.                             [1]
     (A) mRNA     (B) tRNA     (C) rRNA     (D) DNA

(v)  Incomplete combustion of fuels leads to formation of ______.   [1]
     (A) CO₂     (B) CO     (C) NO₂     (D) SO₂

Q.1 (B) Answer the following sub-questions:                          [5]

(i)  State whether TRUE or FALSE:                                    [1]
     Mitosis results in genetically identical daughter cells.

(ii) Find the ODD ONE OUT:                                           [1]
     Photosynthesis, Aerobic respiration, Fermentation, Anaerobic respiration

(iii) Name the functional unit of the human kidney.                  [1]

(iv) Match the following:                                            [1]
     Column A           Column B
     (a) Insulin         (1) Adrenal gland
     (b) Adrenaline      (2) Pancreas

(v)  What is the full form of DNA?                                   [1]

--------------------------------------------------------------------------------

Q.2                                                                  [10]

Q.2 (A) Give scientific reasons (any TWO):                           [4]

(i)  Green plants are called producers in an ecosystem.             [2]

(ii) Meiosis is essential for sexually reproducing organisms.       [2]

(iii) The ozone layer is important for life on Earth.               [2]

Q.2 (B) Answer the following (any THREE):                            [6]

(i)  Differentiate between aerobic and anaerobic respiration        [2]
     (any THREE points). Write equations for both.

(ii) What is biodiversity? State any THREE threats to biodiversity  [2]
     in India. Name any two wildlife sanctuaries in Maharashtra.

(iii) Explain the structure of DNA. Name the four nitrogenous        [2]
      bases. State the base-pairing rule.

(iv) What is the nitrogen cycle? Name any FOUR steps in the         [2]
     nitrogen cycle and the bacteria involved.

--------------------------------------------------------------------------------

Q.3                                                                  [9]

Q.3 (A) Complete and write any ONE activity:                        [3]

(i)  Complete the following activity for PHOTOSYNTHESIS:

     Word equation:
     Carbon dioxide + Water → ________ + Oxygen
     (in the presence of ________ and ________)

     Activity:
     (a) Chemical equation: 6CO₂ + 6H₂O → ________ + 6O₂
     (b) Name the organelle where photosynthesis occurs: _________
     (c) Name the two stages: __________ and __________
     (d) Which pigment absorbs sunlight? _________
     (e) What happens in the light reaction? __________

                              OR

(ii) Observe the food chain and complete the activity:
     Grass → Grasshopper → Frog → Snake → Eagle

     (a) Which organism is the producer? ____________
     (b) Name the secondary consumer: ____________
     (c) Which trophic level has maximum energy? ____________
     (d) What would happen if the frog population was destroyed?

Q.3 (B) Solve any ONE sub-question:                                [3]

(i)  (a) What is heredity?                                          [3]
     (b) Define: dominant gene, recessive gene, genotype, phenotype.
     (c) A Tall plant (TT) is crossed with a Dwarf plant (tt).
         Show F₁ and F₂ generations using a Punnett square.
         What is the phenotype ratio in F₂?

                              OR

(ii) (a) What is the ozone layer? Where is it located?              [3]
     (b) Name the chemicals responsible for ozone depletion.
     (c) Effects of ozone depletion on: human health, aquatic life, environment.
     (d) Name the international agreement for ozone protection.

--------------------------------------------------------------------------------

Q.4                                                                  [8]

Solve any TWO sub-questions:

(i)  (a) Draw a well-labelled diagram of the human digestive system. [4]
     (b) State the function of: Mouth, Stomach, Small Intestine,
         Large Intestine, Liver.
     (c) What is the role of enzymes in digestion? Name any TWO.
     (d) What is peristalsis? Where does it occur?

(ii) (a) Draw a labelled diagram of a neuron.                       [4]
     (b) State the functions of: cerebrum, cerebellum, medulla oblongata.
     (c) What is a reflex action? Give TWO examples.
     (d) Draw the arc of a spinal reflex action and label it.

(iii) (a) What are the causes and effects of WATER POLLUTION?        [4]
      (b) What is eutrophication? Explain the process.
      (c) What is biomagnification? Give an example.
      (d) State FOUR measures to control water pollution.

--------------------------------------------------------------------------------

Q.5                                                                  [3]

Solve any ONE sub-question:

(i)  (a) What is reproduction? Differentiate asexual vs sexual      [3]
         reproduction (any THREE points).
     (b) Draw a labelled diagram of the human female reproductive system.
     (c) What is the menstrual cycle? Briefly explain its stages.
     (d) Define: fertilisation, zygote, gestation.

                              OR

(ii) (a) What is an ecosystem? Give TWO examples.                   [3]
     (b) Explain energy flow in an ecosystem. State the '10% law'.
     (c) Differentiate between a food chain and a food web.
         Draw a food web with at least 6 organisms.
     (d) What is the role of decomposers in an ecosystem?

================================================================================
           — END OF SCIENCE AND TECHNOLOGY PART 2 PAPER —`,
  },
  {
    id: "2026_history",
    year: "2026",
    subject: "History & Political Science",
    subjectKey: "history",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 pattern. Historiography, heritage, and Maharashtra-specific history are high-frequency. Political Science section covers Fundamental Rights and Parliament consistently.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

HISTORY AND POLITICAL SCIENCE (SOCIAL SCIENCES PART I)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All activities / questions are compulsory.
2. Figures to the right indicate full marks.
3. Question Nos. 1 to 5 are based on HISTORY.
4. Question Nos. 6 to 9 are based on POLITICAL SCIENCE.
5. In Q. Nos. 2(A) and 8(B), write answers using PEN only.

--------------------------------------------------------------------------------
PART A — HISTORY                                                    [20 Marks]
--------------------------------------------------------------------------------

Q.1                                                                  [6]

Q.1 (A) Choose the correct option and complete the sentences:        [3]

(i)  The Sanskrit text 'Hitopadesh' was translated into German by __[1]
     (a) James Mill            (b) Friedrich Max Muller
     (c) Mountstuart Elphinstone   (d) Sir John Marshall

(ii) The earliest museum in the world was discovered in excavations  [1]
     at the city of ______.
     (a) Delhi   (b) Harappa   (c) Ur   (d) Kolkata

(iii) In Maharashtra, ______ is considered to be the first          [1]
      Keertankar.
      (a) Tukaram   (b) Sant Dnyaneshwar
      (c) Namdev    (d) Eknath

Q.1 (B) Find the incorrect pair in each set and rewrite correctly:  [3]

(i)  (a) Raigadala Jevha Jag Yete — Vasant Kanetkar               [1]
     (b) Tilak ani Agarkar — Vishram Bedekar
     (c) Sashtang Namaskar — Acharya Atre
     (d) Ekach Pyala — Annasaheb Kirloskar

(ii) (a) Leopold von Ranke — The Secret of World History            [1]
     (b) Michel Foucault — Archaeology of Knowledge
     (c) Karl Marx — Das Kapital
     (d) Rene Descartes — Reason in History

(iii) (a) 'Prabhakar'  — Acharya P. K. Atre                       [1]
      (b) 'Darpan'     — Balshastri Jambhekar
      (c) 'Deenbandhu' — Krishnarao Bhalekar
      (d) 'Kesari'     — Bal Gangadhar Tilak

--------------------------------------------------------------------------------

Q.2                                                                  [8]

Q.2 (A) Complete the following activity (any TWO):                  [4]

(i)  Complete the concept map: "Libraries in India"                 [2]
     Kolkata → _______________
     Delhi → _______________
     Hyderabad → _______________
     Mumbai → _______________

(ii) Complete the concept map: "Types of Tourism"                   [2]
     Box 1: ___________   Box 2: ___________
     Box 3: ___________   Box 4: ___________

(iii) Complete the concept map: "Hill Stations in Maharashtra"      [2]
      Box 1: ___________   Box 2: ___________
      Box 3: ___________   Box 4: ___________

Q.2 (B) Write short notes on any TWO:                               [4]

(i)  Applied History                                                [2]
(ii) Maratha Style of Painting                                      [2]
(iii) Sthalakosh (Gazetteer)                                        [2]

--------------------------------------------------------------------------------

Q.3 Explain the following statements with reasons (any TWO):         [4]

(i)  Foucault called his method "the archaeology of knowledge."     [2]

(ii) Bakhar is an important type of historical document.            [2]

(iii) The study of heritage management is important in modern times.[2]

--------------------------------------------------------------------------------

Q.4 Answer the following questions (any TWO):                        [4]

(i)  What is 'Applied History'? Give any FOUR examples of how       [2]
     history is applied in modern society.

(ii) Explain any FOUR types of historical sources. Give one example.[2]

(iii) What are the functions of a museum?                           [2]
      Name any TWO famous museums in India.
      How do museums contribute to the study of history?

--------------------------------------------------------------------------------

Q.5 Answer in detail (any ONE):                                      [4]

(i)  Describe the development of historiography in the West.        [4]
     Include: (a) What is historiography?
     (b) Contribution of Leopold von Ranke.
     (c) Contribution of Karl Marx.
     (d) Postmodernist approach to history.

                              OR

(ii) Describe any FOUR aspects of Indian History portrayed through  [4]
     films, serials, or performing arts. Give specific examples.

--------------------------------------------------------------------------------
PART B — POLITICAL SCIENCE                                          [20 Marks]
--------------------------------------------------------------------------------

Q.6 Choose the correct option and complete the sentences:            [2]

(i)  In Maharashtra, ______ seats are reserved for women in         [1]
     local self-governing institutions.
     (a) 25%    (b) 33%    (c) 50%    (d) 40%

(ii) The Right to Information (RTI) Act was passed in India in ____.[1]
     (a) 2003    (b) 2005    (c) 2007    (d) 2009

--------------------------------------------------------------------------------

Q.7 State whether the following statements are TRUE or FALSE.        [4]
    Give REASONS (any FOUR):

(i)  Secrecy in government working has INCREASED due to RTI Act.
(ii) Coalition politics always leads to political instability.
(iii) The Election Commission holds re-elections only under special circumstances.
(iv) The President of India is the constitutional head of the country.
(v)  Women are given 33% reservation in Panchayati Raj institutions under 73rd Amendment.

--------------------------------------------------------------------------------

Q.8                                                                  [6]

Q.8 (A) Complete the following (any THREE):                         [3]

(i)  The main function of the Supreme Court of India is ____________.
(ii) The Preamble to the Indian Constitution begins with: "We, the People of India ___."
(iii) Fundamental Rights are mentioned in Part _______ of the Constitution.
(iv) The term of a member of the Rajya Sabha is _______ years.

Q.8 (B) Complete the concept map on Fundamental Rights (Art. 12–35):[3]
     Box 1: Right to Equality (Art. 14–18)
     Box 2: ____________________________
     Box 3: ____________________________
     Box 4: Right Against Exploitation (Art. 23–24)
     Box 5: ____________________________
     Box 6: Right to Constitutional Remedies (Art. 32)

--------------------------------------------------------------------------------

Q.9 Answer in detail (any TWO):                                      [8]

(i)  Explain the structure of the Parliament of India.              [4]
     Include: (a) Composition of both Houses.
     (b) Powers of Lok Sabha vs Rajya Sabha.
     (c) How a bill becomes law.
     (d) What is a joint sitting of Parliament?

(ii) Explain the concept and importance of Local Self-Government.   [4]
     Include: (a) 73rd and 74th Constitutional Amendments.
     (b) Structure and functions of Gram Panchayat.
     (c) Importance of women's reservation.
     (d) What is Gram Sabha?

(iii) What is the role of the Judiciary in India?                   [4]
      Include: (a) Structure of court system.
      (b) What is Judicial Review? Why important?
      (c) What is Public Interest Litigation (PIL)?
      (d) State any TWO landmark judgments.

================================================================================
             — END OF HISTORY AND POLITICAL SCIENCE PAPER —`,
  },
  {
    id: "2026_geography",
    year: "2026",
    subject: "Geography",
    subjectKey: "geography",
    totalMarks: 40,
    duration: "2 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 pattern. India-Brazil comparison, map-marking, double bar graph, and climate are consistently tested. Disaster management appears frequently.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

GEOGRAPHY (SOCIAL SCIENCES PART II)
Time: 2 Hours                                                    Max. Marks: 40

GENERAL INSTRUCTIONS:
1. All questions / activities are compulsory.
2. Figures to the right indicate full marks.
3. For Q. No. 4(A), use the supplied outline map of Brazil.
4. For Q. No. 6(A), use the graph paper supplied.
5. Use of stencil is allowed for maps.
6. Draw neat diagrams and sketches wherever necessary.
7. Pencil/Colour Pencil is allowed ONLY for diagrams and maps.

--------------------------------------------------------------------------------

Q.1 Complete the following sentences by choosing the appropriate      [4]
    alternatives and rewrite:

(i)  India and Brazil both have ______ type of government.          [1]
     (a) Military     (b) Communist
     (c) Republic     (d) Presidential

(ii) The Himalayas block ______ winds blowing from the north,       [1]
     making India's climate mild.
     (a) Hot and humid     (b) Very cold
     (c) Hot and dry       (d) Monsoon

(iii) The economy of Brazil is mainly dependent on ______ activities.[1]
      (a) Primary   (b) Secondary   (c) Tertiary   (d) Quaternary

(iv) Area-wise, Brazil ranks ______ largest country in the world.   [1]
     (a) Third   (b) Fourth   (c) Fifth   (d) Sixth

--------------------------------------------------------------------------------

Q.2 Find the ODD ONE OUT and state the reason:                       [4]

(i)  Amazon, Paraguay, Uruguay, Ganga                               [1]

(ii) Agriculture, Mining, Tourism, Fishing                           [1]

(iii) Questionnaire, Camera, Computer, Notebook                     [1]
      (Materials for a field visit)

(iv) Availability of water, Unfavourable climate, Fertile land,     [1]
     Favourable climate

--------------------------------------------------------------------------------

Q.3 State whether the following sentences are RIGHT or WRONG.        [4]
    Rewrite the WRONG sentences correctly (any FOUR):

(i)  India and Brazil experience the same seasons at the same time.
(ii) The proportion of youth in India's population is high.
(iii) Manaus is a port on the confluence of the Negro and Amazon rivers.
(iv) The sex ratio is high in Brazil.
(v)  Brazil is the only country in South America without an Amazon River tributary.

--------------------------------------------------------------------------------

Q.4                                                                  [8]

Q.4 (A) Mark the following in the OUTLINE MAP OF BRAZIL (any FOUR): [4]

        1. Amazon River
        2. Marajo Island
        3. Capital of Brazil (Brasilia)
        4. Pico da Neblina
        5. Parana River
        6. Atlantic Ocean (on the eastern coast)

Q.4 (B) Write short notes on any TWO:                               [4]

(i)  Types of industries in India.                                  [2]
(ii) Land use pattern in Brazil.                                    [2]
(iii) Urbanisation and its effects on the environment.              [2]

--------------------------------------------------------------------------------

Q.5 Explain the following (any TWO):                                 [4]

(i)  What is soil erosion? State its causes and THREE measures      [2]
     to prevent it.

(ii) Describe the concept of sustainable development. Why is it     [2]
     especially important for developing nations like India?

(iii) Explain the distribution of population in India.              [2]
      State any FOUR factors that influence population distribution.

--------------------------------------------------------------------------------

Q.6                                                                  [8]

Q.6 (A) Study the following table and draw a DOUBLE BAR GRAPH.      [4]
        Answer the questions below.

        Production of Rice and Wheat in India (in million tonnes):

        Year  | Rice | Wheat
        ------|------|------
        2019  | 117  | 103
        2020  | 120  | 107
        2021  | 124  | 109
        2022  | 130  | 112
        2023  | 135  | 115

        Questions:
        (a) In which year was rice production the highest?
        (b) What was the total production of wheat from 2019 to 2023?
        (c) State ONE conclusion from the data.

Q.6 (B) Answer in detail (any ONE):                                 [4]

Option 1:
     Describe the CLIMATE of India:
     (a) Factors affecting India's climate.
     (b) Monsoon — cause and impact.
     (c) How does the Himalayan range protect India's climate?
     (d) Compare rainfall distribution in different regions.

                              OR

Option 2:
     Describe the ECONOMY AND AGRICULTURE of Brazil:
     (a) Major crops grown in Brazil.
     (b) Type of agriculture practiced.
     (c) Importance of coffee and sugarcane in Brazil's export economy.
     (d) Compare Brazilian agriculture with Indian agriculture (any TWO points).

--------------------------------------------------------------------------------

Q.7 Answer in detail (any TWO):                                      [8]

(i)  Describe the concept of DISASTER MANAGEMENT in India.          [4]
     Include: (a) Types of natural disasters.
     (b) Causes and effects of EARTHQUAKES in India.
     (c) Precautions before, during and after an earthquake.
     (d) Name any TWO earthquake-prone zones in India.

(ii) Explain the POPULATION of India and Brazil comparatively.      [4]
     Include: (a) Current population of each country.
     (b) Literacy rate of each country.
     (c) Sex ratio of India vs Brazil.
     (d) Urban vs rural — which is more urbanised?

(iii) Explain the concept of MAP SCALE.                              [4]
      Include: (a) What is map scale? Why important?
      (b) THREE types of scale with examples.
      (c) If scale = 1:50,000 and map distance = 6 cm, find actual distance.
      (d) Difference between large-scale and small-scale map.

================================================================================
                    — END OF GEOGRAPHY PAPER —`,
  },
  {
    id: "2026_english",
    year: "2026",
    subject: "English",
    subjectKey: "english",
    totalMarks: 80,
    duration: "3 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    predictedBasis: "Based on 2023–2025 paper structure (6 sections). Writing skills, grammar and comprehension passages appear every year. Poetry and story-writing always in Q5–Q6.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION, PUNE
SSC EXAMINATION — MARCH 2026

ENGLISH (FIRST LANGUAGE)
Time: 3 Hours                                                    Max. Marks: 80

GENERAL INSTRUCTIONS:
1. All questions are compulsory.
2. Use of dictionary is NOT allowed.
3. The numbers to the right of the questions indicate full marks.
4. 15 minutes extra time has been given to read the question paper.

--------------------------------------------------------------------------------
SECTION I — LANGUAGE STUDY (GRAMMAR)                              [10 Marks]
--------------------------------------------------------------------------------

Q.1 (A) Do as directed (any FOUR):                                     [8]

(1) Rewrite the following sentences in the ways instructed:           [2]
    (i)  She works hard every day.
         (Rewrite in Past Perfect Tense.)
    (ii) The teacher gave him a prize.
         (Begin the sentence with: He _____)

(2) Do as directed:                                                   [2]
    (i)  Pick out the gerund from the following sentence:
         Swimming in the river is dangerous.
    (ii) Identify the type of clause:
         I know the boy who won the competition.

(3) Arrange the following words in alphabetical order:                [2]
    remarkable, research, region, resolve

(4) Complete the word-chain of ADJECTIVES.                            [2]
    Add four words, each beginning with the last letter of the previous word:
    bright, t_____, l_____, e_____, _____

(5) Punctuate the following sentences:                                [2]
    (i)  its a beautiful morning isnt it
    (ii) the teacher asked have you finished your homework

Q.1 (B) Do as directed (any ONE):                                     [2]

(1) Rewrite using degrees of comparison as instructed:                [2]
    Iron is a very useful metal.
    (i) (Comparative degree — use 'more useful than')
    (ii) (Positive degree — use 'as useful as')

                              OR

(2) Make two sentences using the word 'light' — once as a NOUN and   [2]
    once as a VERB, without changing the spelling.

--------------------------------------------------------------------------------
SECTION II — TEXTUAL PASSAGES (Reading Skills, Vocabulary, Grammar)[20 Marks]
--------------------------------------------------------------------------------

Q.2 (A) Read the following passage and do the activities:            [10]

   | Cities around the world are facing an invisible crisis — the rise of
   | urban heat islands. A city becomes an urban heat island when its
   | temperature is significantly higher than the surrounding rural areas.
   | Buildings, roads, pavements, and parking lots absorb sunlight and
   | release it as heat. At the same time, the natural landscape — trees,
   | grass, and water bodies — that once cooled cities has been replaced by
   | concrete and asphalt. The result is that cities can be up to 5°C hotter
   | than nearby countryside.
   |
   | The consequences are serious. Higher temperatures increase energy
   | consumption as people use more air-conditioning. The poor are most
   | affected since they often cannot afford cooling. Heat-related illnesses
   | and deaths increase during heatwaves in cities. Air quality worsens
   | because heat speeds up the formation of ground-level ozone.
   |
   | Solutions exist. Planting trees and creating green roofs can reduce
   | temperatures by providing shade and releasing moisture. Painting roofs
   | white reflects sunlight. Replacing asphalt with permeable, lighter-
   | coloured surfaces helps. Cities like Melbourne and Singapore have adopted
   | ambitious urban cooling strategies. The lesson for the world is simple:
   | nature-based solutions are not luxuries but necessities.

A1. Complete the following web:                                       [2]
    (Write FOUR consequences of urban heat islands)

A2. State whether the following statements are TRUE or FALSE:         [2]
    (i)  Cities are always cooler than rural areas.
    (ii) White roofs help reduce urban heat.
    (iii) Poor people are less affected by heat islands.
    (iv) Green roofs help reduce urban temperatures.

A3. Find words from the passage that mean:                            [2]
    (i) allowing liquid to pass through (para 3)
    (ii) very determined and enthusiastic (para 3)

A4. Do as directed:                                                   [2]
    (i)  "Cities like Melbourne and Singapore have adopted cooling strategies."
         (Rewrite in the Passive Voice.)
    (ii) "Planting trees can reduce temperatures."
         (Identify the gerund phrase.)

A5. Personal Response:                                               [2]
    What ONE step can students take to reduce the urban heat effect
    in their city? Write in 2–3 sentences.

Q.2 (B) Read the following passage and do the activities:            [10]

   | The concept of zero, one of humanity's greatest intellectual
   | achievements, was developed in India. Ancient Indian mathematicians
   | understood that zero was not merely the absence of a number, but
   | a number in itself. The first recorded use of zero as a placeholder
   | was found in the Bakhshali manuscript, dated to around the 3rd or
   | 4th century AD. Brahmagupta, a 7th-century Indian mathematician,
   | was the first to formally define the rules for arithmetic operations
   | involving zero.
   |
   | The Indian concept of zero traveled to the Arab world, where scholars
   | adopted and transmitted it to Europe. Without zero, modern mathematics,
   | computer science, and digital technology would be impossible. Every
   | computer ultimately operates on strings of 0s and 1s — a direct legacy
   | of India's mathematical genius.

B1. Answer in ONE sentence each:                                      [2]
    (i)  Who first formally defined rules for arithmetic with zero?
    (ii) How did zero reach Europe?

B2. Do as directed (any THREE):                                       [3]
    (i)  Fill in the blank with the correct modal:
         You _________ wear a helmet while riding a motorcycle.
    (ii) Add a suitable prefix to make the antonym:
         complete, possible, regular, honest
    (iii) Use the correct form of the word given in brackets:
          The students were (award) prizes for their performance.
    (iv) Spot the error and rewrite:
         She don't know the answer to this question.

B3. Fill in the blanks with the correct words from the options:      [3]
    Every student _________ (has/have) the right to quality education.
    The government has taken many _________ (initiative/initiatives) to
    improve schools. Teachers _________ (play/plays) a vital role in
    shaping the nation. A good teacher not only imparts knowledge but
    also _________ (inspire/inspires) students to think.

B4. Personal Response:                                               [2]
    Why do you think the invention of zero was so important?
    Write 2–3 sentences giving your opinion.

--------------------------------------------------------------------------------
SECTION IV — WRITING SKILLS                                        [15 Marks]
--------------------------------------------------------------------------------

Q.4 (A) Write a LETTER (any ONE):                                    [5]

Option 1:
    Write a letter to the Principal of your school requesting him/her
    to start an Eco-Club to promote environmental awareness.

                             OR

Option 2:
    Write a letter to the Editor of a reputed daily newspaper expressing
    your concern about the misuse of social media by teenagers and
    suggesting measures to address it.

Q.4 (B) Write a REPORT or VIEW (any ONE):                           [5]

Option 1:
    Your school organized a 'Digital Literacy Drive' for students in a
    surrounding village. Write a REPORT for the school magazine.
    (Word limit: 120–150 words)

                             OR

Option 2:
    "Using mobile phones in school should be strictly banned."
    Write your VIEW agreeing OR disagreeing with valid reasons.
    (Word limit: 120–150 words)

Q.4 (C) Information Transfer — Non-Verbal to Verbal:                [5]

Study the data and write a paragraph of 80–100 words.

Co-curricular activities at Vidyaniketan High School, Pune:
    Activity         | Boys | Girls | Total
    -----------------|------|-------|------
    Cricket / Sports | 60   |  20   |  80
    Music / Dance    | 15   |  55   |  70
    Science Club     | 35   |  40   |  75
    Art & Craft      | 10   |  45   |  55
    Debate Club      | 28   |  32   |  60

Include: Which activity has maximum/minimum participation?
What difference exists between boys and girls? One conclusion.

--------------------------------------------------------------------------------
SECTION V — TEXTUAL POEM + WRITING                                 [15 Marks]
--------------------------------------------------------------------------------

Q.5 Read the following extract and do the activities:                [5]

                   IF — Rudyard Kipling (Extract)

    If you can keep your head when all about you
        Are losing theirs and blaming it on you,
    If you can trust yourself when all men doubt you,
        But make allowance for their doubting too;
    If you can wait and not be tired by waiting,
        Or being lied about, don't deal in lies,
    Or being hated, don't give way to hate,
        And yet don't look too good, nor talk too wise:

(i)  What does the poet mean by "keep your head"?                    [1]
(ii) Identify ONE figure of speech from the extract with an example. [1]
(iii) What qualities does the poet admire in a person?               [1]
(iv) Write the rhyme scheme of the first four lines.                 [1]
(v)  What is the central theme of this poem?                         [1]

Q.6 Writing Activities:                                              [10]

Q.6 (A) Write a SHORT STORY beginning with:                          [5]
    "Riya opened the old wooden box she found in the attic. Inside was a
    letter dated 1942. As she read it, her hands began to tremble..."
    (Word limit: 150–200 words. Give your story a suitable title.)

                             OR

    Write a story based on the outline:
    A student finds a wallet with ₹5000 — debates whether to keep it —
    finds the owner's ID — returns it — unexpected reward — learns life lesson.

Q.6 (B) Write a PARAGRAPH on any ONE topic:                         [5]

    (i)  "Water Conservation — Our Responsibility"
    (ii) "The Importance of Sports in a Student's Life"
    (iii) "India's Growing Role in the World"

--------------------------------------------------------------------------------
SECTION VI — TEXTUAL PASSAGE + GRAMMAR & WRITING                   [10 Marks]
--------------------------------------------------------------------------------

Q.7 (A) Read the extract and complete the activities (any TWO):     [4]

                    A TIGER IN THE HOUSE (adapted)

    "Timothy, the tiger cub, was brought home by my grandfather. He was
    very small when he arrived, and he was put in the care of a mongrel
    dog, who was to become one of his closest friends. Timothy ate and
    slept with the dog and became very fond of him. When not asleep, the
    two would follow each other around the house, Timothy frisking and
    tumbling about on the grass."

(i)  Who looked after Timothy when he was a cub?                     [2]
(ii) Describe the relationship between Timothy and the dog.          [2]
(iii) What does the word 'frisking' suggest about Timothy's nature?  [2]

Q.7 (B) Vocabulary and Grammar:                                      [6]

(i)  Match the words in Column A with their meanings in Column B:   [2]
    (a) mongrel — (1) jumping about playfully
    (b) frisking — (2) a mixed-breed dog
    (c) fond — (3) having affection for
    (d) tumbling — (4) rolling or falling in a playful way

(ii) Do as directed:                                                  [2]
    (a) My grandfather brought the cub home.
        (Rewrite in Passive Voice.)
    (b) Identify the tense:
        "Timothy was eating and sleeping with the dog."

(iii) Write a description of your favourite animal in 4–5 sentences. [2]
      Use at least ONE adjective, ONE adverb, and ONE comparison.

================================================================================
                    — END OF ENGLISH PAPER —`,
  },
  {
    id: "2026_hindi",
    year: "2026",
    subject: "Hindi",
    subjectKey: "hindi",
    totalMarks: 80,
    duration: "3 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    outdatedWarning: "⚠️ These Hindi predictions are based on the 2025 pattern and have NOT been updated for 2026. Use for practice and reference only — do not rely on these as the actual 2026 paper.",
    predictedBasis: "Based on 2025 board pattern. Updated 2026 predictions not yet available.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION
BOARD QUESTION PAPER — PREDICTED (Practice Only — Based on 2025 Pattern)
Hindi (Second Language)
Time: 3 Hours    Max. Marks: 80

⚠️  OUTDATED PREDICTION — FOR PRACTICE ONLY
These questions are modelled on the 2025 board paper pattern.
2026-specific predictions are not yet available for Hindi.
Use this paper to practise and familiarise with the format.

विभाग १ — गद्यखंड (गद्यांश पर आधारित प्रश्न)

Q.1  निम्नलिखित गद्यांश पढ़कर प्रश्नों के उत्तर दीजिए:    [15]
     (Read the passage and answer the questions — format follows official board pattern)

विभाग २ — पद्यखंड (पद्यांश पर आधारित प्रश्न)

Q.2  निम्नलिखित पद्यांश पढ़कर प्रश्नों के उत्तर दीजिए:    [10]
     (Poetry comprehension questions — follows official board pattern)

विभाग ३ — भाषाभ्यास

Q.3  कोई तीन कीजिए:                                         [9]
     (a) विलोम शब्द लिखिए
     (b) पर्यायवाची शब्द लिखिए
     (c) मुहावरे का वाक्यप्रयोग कीजिए
     (d) वाक्य को निर्देशानुसार परिवर्तित कीजिए

विभाग ४ — लेखन

Q.4  निम्नलिखित में से किसी एक विषय पर निबंध लिखिए:         [10]
     (i)  विज्ञान: वरदान या अभिशाप
     (ii) पर्यावरण प्रदूषण
     (iii) आदर्श विद्यार्थी

Q.5  पत्रलेखन (कोई एक):                                     [5]
     (i)  प्रधानाचार्य को पत्र
     (ii) मित्र को पत्र

विभाग ५ — वाचन

Q.6  अपठित गद्यांश पढ़कर प्रश्नों के उत्तर दीजिए:           [10]

⚠️ Note: The above is a general structure. Actual 2026 passages and specific
   questions will differ. Refer to official MSBSHSE resources for exact predictions.`,
  },
  {
    id: "2026_marathi",
    year: "2026",
    subject: "Marathi",
    subjectKey: "marathi",
    totalMarks: 80,
    duration: "3 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    outdatedWarning: "⚠️ These Marathi predictions are based on the 2025 pattern and have NOT been updated for 2026. Use for practice and reference only — do not rely on these as the actual 2026 paper.",
    predictedBasis: "Based on 2025 board pattern. Updated 2026 predictions not yet available.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION
BOARD QUESTION PAPER — PREDICTED (Practice Only — Based on 2025 Pattern)
Marathi (First Language)
Time: 3 Hours    Max. Marks: 80

⚠️  OUTDATED PREDICTION — FOR PRACTICE ONLY
These questions are modelled on the 2025 board paper pattern.
2026-specific predictions are not yet available for Marathi.
Use this paper to practise and familiarise with the format.

विभाग १ — गद्य विभाग

Q.1  खालील उताऱ्याच्या आधारे प्रश्नांची उत्तरे लिहा:         [15]
     (गद्यांश वाचून उत्तरे द्या — अधिकृत बोर्ड पॅटर्ननुसार)

विभाग २ — पद्य विभाग

Q.2  खालील काव्यपंक्ती वाचून प्रश्नांची उत्तरे लिहा:         [10]
     (कवितेवर आधारित प्रश्न — अधिकृत बोर्ड पॅटर्ननुसार)

विभाग ३ — स्थूलवाचन

Q.3  (a) व्याकरण (कोणतेही तीन करा):                         [9]
         (i)  समानार्थी शब्द
         (ii) विरुद्धार्थी शब्द
         (iii) म्हणींचा वाक्यात उपयोग
         (iv) वाक्य रूपांतर

विभाग ४ — लेखन विभाग

Q.4  खालीलपैकी कोणत्याही एका विषयावर निबंध लिहा:            [10]
     (i)  माझा आवडता ऋतू
     (ii) पर्यावरण रक्षण
     (iii) आदर्श विद्यार्थी

Q.5  पत्रलेखन (कोणतेही एक):                                 [5]
     (i)  मुख्याध्यापकांना पत्र
     (ii) मित्राला पत्र

⚠️ टीप: वरील फक्त सामान्य रचना आहे. प्रत्यक्ष 2026 उतारे आणि प्रश्न वेगळे असू शकतात.
   अचूक माहितीसाठी MSBSHSE च्या अधिकृत संसाधनांचा संदर्भ घ्या.`,
  },
  {
    id: "2026_urdu",
    year: "2026",
    subject: "اردو",
    subjectKey: "urdu",
    totalMarks: 80,
    duration: "3 hours",
    currentSyllabus: true,
    type: "predicted",
    isPredicted: true,
    rtl: true,
    outdatedWarning: "⚠️ These Urdu predictions are based on the 2025 pattern and have NOT been updated for 2026. Use for practice and reference only — do not rely on these as the actual 2026 paper.",
    predictedBasis: "Based on 2025 board pattern. Updated 2026 predictions not yet available.",
    fullText: `MAHARASHTRA STATE BOARD OF SECONDARY AND HIGHER SECONDARY EDUCATION
متوقع سوال نامہ — 2026 (صرف مشق کے لیے — 2025 کے نمونے پر مبنی)
اردو (پہلی زبان)
وقت: 3 گھنٹے                                               کل نمبر: 80

⚠️  پرانی پیشگوئی — صرف مشق کے لیے
یہ سوالات 2025 بورڈ امتحان کے نمونے پر تیار کیے گئے ہیں۔
اردو کے لیے 2026 کی خاص پیشگوئیاں ابھی دستیاب نہیں ہیں۔
مشق اور طریقے کو سمجھنے کے لیے استعمال کریں۔

حصہ اول — نثر

سوال 1: درج ذیل اقتباس پڑھ کر سوالوں کے جواب دیجیے:      [15]
         (نثری اقتباس پر مبنی سوالات)

حصہ دوم — شاعری

سوال 2: درج ذیل اشعار پڑھ کر سوالوں کے جواب دیجیے:        [10]
         (شاعری پر مبنی سوالات)

حصہ سوم — زبان و قواعد

سوال 3: (کوئی تین کیجیے):                                  [9]
         (الف) متضاد الفاظ
         (ب) مترادف الفاظ
         (ج) محاوروں کا جملوں میں استعمال
         (د) جملوں کی تبدیلی

حصہ چہارم — تحریری مہارتیں

سوال 4: مضمون نگاری (کوئی ایک):                             [10]
         (i)  سائنس: نعمت یا زحمت
         (ii) ماحولیاتی آلودگی
         (iii) آدرش طالب علم

سوال 5: خط نویسی (کوئی ایک):                               [5]
         (i)  پرنسپل کو درخواست
         (ii) دوست کو خط

⚠️ نوٹ: یہ صرف عمومی ڈھانچہ ہے۔ اصل 2026 کے سوالات مختلف ہو سکتے ہیں۔`,
  },
];
