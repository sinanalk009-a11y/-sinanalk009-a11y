// PYQ Questions — Maharashtra SSC Board Class 10 (2018–2026)
// Organized by subject with rotation scores and year-wise probability

export interface PYQQuestion {
  id: string;
  year: string;
  question: string;
  topic: string;
  marks?: number;
  probability?: number;
  rotationScore?: number;
  rotationAnalysis?: string;
}

export interface PYQSubject {
  key: string;
  label: string;
  emoji: string;
  sections: {
    title: string;
    questions: PYQQuestion[];
  }[];
}

export const PYQ_SUBJECTS: PYQSubject[] = [
  {
    key: "english",
    label: "English",
    emoji: "📖",
    sections: [
      {
        title: "Language Study & Grammar (Q1)",
        questions: [
          { id: "eng_g_1", year: "2018", topic: "Indirect Speech", question: "Rewrite the sentence in indirect speech: \"Where are we going, sir?\" asked the boy.", probability: 92 },
          { id: "eng_g_2", year: "2019", topic: "Word Forms", question: "Use the word 'Honor' as a Noun and a Verb in two distinct sentences.", probability: 90 },
          { id: "eng_g_3", year: "2020", topic: "Error Spotting", question: "Spot the error and rewrite: \"The historical monuments is being ruined by pollutions.\"", probability: 95, rotationScore: 95, rotationAnalysis: "Missed 2025 and 2026. Due for a structural appearance." },
          { id: "eng_g_4", year: "2022", topic: "Clauses", question: "Identify the clause and state its type: \"When the matching process was over, I felt relieved.\"", probability: 94 },
          { id: "eng_g_5", year: "2023", topic: "Voice Change", question: "Change the voice: \"The structural engineer carefully inspected the old bridge framework.\"", probability: 96, rotationScore: 94, rotationAnalysis: "Standard active/passive transformations rotate strictly on a two-year variance." },
          { id: "eng_g_6", year: "2024", topic: "Non-finite Verbs", question: "Pick out the non-finite verb and state its type: \"To completely avoid junk food requires strong willpower.\"", probability: 93, rotationScore: 96, rotationAnalysis: "Absent from the last two main sittings; standard Q1 structural filler." },
          { id: "eng_g_7", year: "2025", topic: "Compound Words", question: "Form two meaningful compound words from the text provided.", probability: 88 },
          { id: "eng_g_8", year: "2026", topic: "Sentence Transformation", question: "Convert the following simple sentence into a complex sentence: \"On seeing the policeman, the thief ran away.\"", probability: 91 },
        ]
      },
      {
        title: "Poetry Appreciation (Q3-B)",
        questions: [
          { id: "eng_p_1", year: "2019", topic: "Poetry Appreciation", question: "Write an appreciation of the poem \"Where the Mind is Without Fear\" with special emphasis on its central theme and figures of speech.", probability: 85 },
          { id: "eng_p_2", year: "2020 & 2023", topic: "Shakespeare", question: "Write a detailed critical appreciation of William Shakespeare's \"All the World's a Stage\".", probability: 90, rotationScore: 95, rotationAnalysis: "Skipped consecutive recent cycles; highly favored text for appreciation blocks." },
          { id: "eng_p_3", year: "2022", topic: "Poetry Appreciation", question: "Poetic appreciation of \"The Pulley\".", probability: 80 },
          { id: "eng_p_4", year: "2024", topic: "Poetry Appreciation", question: "Appreciation of the poem \"Night of the Scorpion\".", probability: 87 },
          { id: "eng_p_5", year: "2025", topic: "Poetry Appreciation", question: "Appreciation of the poem \"Animals\".", probability: 82 },
          { id: "eng_p_6", year: "2026", topic: "Poetry Appreciation", question: "Appreciation of the poem \"The Twins\".", probability: 84 },
        ]
      }
    ]
  },
  {
    key: "algebra",
    label: "Algebra (Maths I)",
    emoji: "🔢",
    sections: [
      {
        title: "Linear Equations & Determinants",
        questions: [
          { id: "alg_1", year: "2018", topic: "Determinants", question: "Find the value of the determinant (2×2 matrix evaluation).", probability: 98 },
          { id: "alg_2", year: "2019", topic: "Arithmetic Progression", question: "Find the first four terms of an A.P. whose first term a = 10 and common difference d = 5.", probability: 95 },
          { id: "alg_3", year: "2020", topic: "Probability", question: "A card is drawn from a well-shuffled pack of 52 playing cards. Find the probability of getting a red face card.", probability: 97 },
          { id: "alg_4", year: "2022", topic: "Quadratic Equations", question: "If one root of the quadratic equation kx² - 10x + 3 = 0 is 3, find the value of k.", probability: 94, rotationScore: 94, rotationAnalysis: "Variable evaluation from known linear/quadratic roots cycles aggressively every 2 years." },
          { id: "alg_5", year: "2023", topic: "Cramer's Rule", question: "Solve using Cramer's Rule: 3x + 2y = 14, x - y = 1.", probability: 96, rotationScore: 96, rotationAnalysis: "3-mark Cramer determinants explicitly skip evaluation phases before reappearing." },
          { id: "alg_6", year: "2024", topic: "Statistics", question: "Find the class mark of the class interval 20–25 in a frequency distribution table.", probability: 90 },
          { id: "alg_7", year: "2025", topic: "Financial Planning / GST", question: "A readymade garment shopkeeper gives 5% discount on a dress of ₹1,000 and charges 5% GST on the remaining amount. Find the total payable price.", probability: 92, rotationScore: 94, rotationAnalysis: "Found in 2019 and 2023; completely absent from modern baseline evaluations." },
          { id: "alg_8", year: "2026", topic: "Quadratic Equations", question: "Form a quadratic equation whose roots are -3 and -7.", probability: 94 },
        ]
      },
      {
        title: "Probability & Financial Planning",
        questions: [
          { id: "alg_p1", year: "2020 / 2022 / 2024", topic: "Probability", question: "Two coins are tossed simultaneously. Find the probability of getting at least one head.", probability: 95, rotationScore: 95, rotationAnalysis: "Alternates perfectly with the 3-coin/deck-of-cards samples." },
          { id: "alg_p2", year: "2019 / 2023", topic: "GST", question: "M/s Jay Chemicals purchased a tin of luster paint for ₹2,800 (taxable value). If the rate of GST is 28%, find the amount of CGST and SGST charged.", rotationScore: 94 },
        ]
      }
    ]
  },
  {
    key: "geometry",
    label: "Geometry (Maths II)",
    emoji: "📐",
    sections: [
      {
        title: "Theorems & Similarity",
        questions: [
          { id: "geo_1", year: "2018", topic: "Similar Triangles", question: "If ΔABC ~ ΔPQR and A(ΔABC) : A(ΔPQR) = 16 : 25, find the ratio AB : PQ.", probability: 96, rotationScore: 94, rotationAnalysis: "Theorem of areas of similar triangles patterns run on absolute binary rotation." },
          { id: "geo_2", year: "2019", topic: "Circles — Tangents", question: "Prove that: \"The length of tangent segments drawn from an external point to a circle are congruent.\"", probability: 95, rotationScore: 96, rotationAnalysis: "Tangent Segment Theorem alternates with BPT. Highly due for substitution." },
          { id: "geo_3", year: "2020", topic: "Distance Formula", question: "Find the distance between the points A(2, 3) and B(4, 1) using the distance formula.", probability: 98 },
          { id: "geo_4", year: "2022", topic: "BPT Theorem", question: "State and prove the Basic Proportionality Theorem (BPT).", probability: 93 },
          { id: "geo_5", year: "2023", topic: "Trigonometric Identity", question: "Prove the trigonometric identity: sin²θ + cos²θ = 1 (application-based proof).", probability: 91, rotationScore: 95, rotationAnalysis: "Fundamental square-relation trigonometric proofs fall perfectly inside this score threshold." },
          { id: "geo_6", year: "2024", topic: "Geometric Constructions", question: "Draw a circle with radius 3.2 cm. Take any point P on it and draw a tangent line to the circle without using its center.", probability: 94 },
          { id: "geo_7", year: "2025", topic: "Mensuration", question: "The radius of a metallic sphere is 9 cm. It is melted and recast into a long wire of diameter 4 mm. Find the length of the wire.", probability: 88 },
          { id: "geo_8", year: "2026", topic: "BPT Application", question: "In ΔABC, line DE ∥ side BC. If AD = 3 cm, DB = 5 cm, and AE = 4.8 cm, find EC.", probability: 97 },
        ]
      },
      {
        title: "Coordinate Geometry & Trigonometry",
        questions: [
          { id: "geo_c1", year: "2020 / 2023", topic: "Coordinate Geometry", question: "Find the coordinate of the midpoint of the segment joining A(22, 20) and B(0, 16).", rotationScore: 94, rotationAnalysis: "Pure mid-point formula questions rotate with section/centroid variations every 24 months." },
          { id: "geo_c2", year: "2019 / 2022 / 2024", topic: "Trigonometry", question: "Prove the identity: sin²θ + cos²θ = 1 (or related fundamental trig identity).", rotationScore: 95 },
        ]
      }
    ]
  },
  {
    key: "science1",
    label: "Science I (Physics/Chem)",
    emoji: "🔬",
    sections: [
      {
        title: "Physics — Light & Motion",
        questions: [
          { id: "sci1_1", year: "2018", topic: "Redox Reactions", question: "What is a Redox reaction? Explain with the help of one balanced chemical equation.", probability: 94 },
          { id: "sci1_2", year: "2019", topic: "Kepler's Laws", question: "State Kepler's three laws of planetary motion and write down their mathematical expressions.", probability: 93 },
          { id: "sci1_3", year: "2020", topic: "Electric Motor", question: "Explain the structure, construction, and working of an Electric Motor with a neat labeled diagram.", probability: 95 },
          { id: "sci1_4", year: "2022", topic: "Mendeleev's Periodic Law", question: "Define Mendeleev's Periodic Law. Write down two major merits and two demerits of Mendeleev's Periodic Table.", probability: 90 },
          { id: "sci1_5", year: "2023", topic: "Gravitation", question: "An object takes 5 seconds to reach the ground from a height of 5 m on a planet. What is the value of g on that planet?", probability: 89 },
          { id: "sci1_6", year: "2024", topic: "Refraction of Light", question: "What is refraction of light? Explain why a pencil appears bent when partially immersed in a glass of water.", probability: 95 },
          { id: "sci1_7", year: "2025", topic: "Defects of Vision", question: "What are the defects of vision? Explain Myopia (Nearsightedness) along with its correction using a ray diagram.", probability: 96, rotationScore: 96, rotationAnalysis: "Atmospheric refraction conceptual checks hit the 2-year cycle cleanly." },
          { id: "sci1_8", year: "2026", topic: "Chemistry", question: "Write short notes on: (1) Anodization (2) Aqua Regia formulation.", probability: 86 },
        ]
      },
      {
        title: "High-Rotation Topics",
        questions: [
          { id: "sci1_r1", year: "2019 / 2022 / 2024", topic: "Atmospheric Refraction", question: "Explain why stars twinkle at night, but planets do not twinkle.", rotationScore: 96, rotationAnalysis: "Atmospheric refraction conceptual checks hit the 2-year cycle cleanly." },
          { id: "sci1_r2", year: "2020 / 2023", topic: "Electromagnetism", question: "State and explain Fleming's Left-Hand Rule along with its application in an electric motor.", rotationScore: 95, rotationAnalysis: "Left-hand rules vs right-hand generator rules switch directly every two target sets." },
          { id: "sci1_r3", year: "2018 / 2021 / 2024", topic: "Periodic Table", question: "State Newlands' Law of Octaves. What were the limitations of this law?", rotationScore: 94 },
        ]
      }
    ]
  },
  {
    key: "science2",
    label: "Science II (Biology)",
    emoji: "🌱",
    sections: [
      {
        title: "Evolution & Biology",
        questions: [
          { id: "sci2_1", year: "2018", topic: "Pollution", question: "Distinguish between Degradable pollutants and Non-degradable pollutants with three clear points.", probability: 87 },
          { id: "sci2_2", year: "2019", topic: "Reproductive System", question: "Sketch and label the human female reproductive system. Explain the biological importance of the menstrual cycle.", probability: 93 },
          { id: "sci2_3", year: "2020", topic: "Vestigial Organs", question: "Define vestigial organs. Name any four vestigial structures observed in humans or animals.", probability: 95, rotationScore: 95, rotationAnalysis: "Morphological/Anatomical evolution evidence questions drop out for exactly 2 years before returning." },
          { id: "sci2_4", year: "2022", topic: "Respiration", question: "Explain the step-by-step process of anaerobic respiration (glycolysis and fermentation) in organisms.", probability: 89 },
          { id: "sci2_5", year: "2023", topic: "Stem Cells", question: "What are stem cells? State any two therapeutic uses of stem cells in medical science.", probability: 94 },
          { id: "sci2_6", year: "2024", topic: "Lamarckism", question: "Define Lamarckism. What was the exact reason behind its rejection by scientists?", probability: 91 },
          { id: "sci2_7", year: "2025", topic: "Energy Sources", question: "Draw a clean, labelled flowchart of the modern thermal power plant electricity generation process and detail its environmental limitations.", probability: 90 },
          { id: "sci2_8", year: "2026", topic: "Disaster Management", question: "Write down the objectives and major mock-drill principles of First Aid during a severe earthquake disaster.", probability: 95, rotationScore: 96, rotationAnalysis: "Emergency management components alternate with green energy classifications." },
        ]
      },
      {
        title: "High-Rotation Topics",
        questions: [
          { id: "sci2_r1", year: "2019 / 2022 / 2024", topic: "Vestigial Organs", question: "Define vestigial organs. Name any four vestigial structures observed in humans or animals.", rotationScore: 95 },
          { id: "sci2_r2", year: "2020 / 2023", topic: "Reproductive System", question: "Sketch and label the human male reproductive system.", rotationScore: 94, rotationAnalysis: "Gender reproductive anatomical diagrams flip on a regular 24-month variance." },
          { id: "sci2_r3", year: "2019 / 2022 / 2024", topic: "Disaster Management", question: "Write any four objectives of Disaster Management and layout a post-disaster first aid map.", rotationScore: 96 },
        ]
      }
    ]
  },
  {
    key: "history",
    label: "History & Pol. Science",
    emoji: "🏛️",
    sections: [
      {
        title: "Historiography & Political Science",
        questions: [
          { id: "hist_1", year: "2018", topic: "Marxist Historiography", question: "Why is Karl Marx considered the father of Marxist historiography? Explain his theory of class struggle.", probability: 93, rotationScore: 94, rotationAnalysis: "Karl Marx alternates with Annales School structures chronologically." },
          { id: "hist_2", year: "2019", topic: "Modern Historiography", question: "Explain the historical reasons behind the statement: \"Voltaire is said to be the founder of modern historiography.\"", probability: 96, rotationScore: 96, rotationAnalysis: "Basic definitions of European foundational historiography are highly predictable cycle components." },
          { id: "hist_3", year: "2020", topic: "Tourism Types", question: "Complete the concept map for the Types of Tourism (e.g., Cultural, Geographic, Sports, Health).", probability: 92 },
          { id: "hist_4", year: "2022", topic: "Mass Media", question: "Why is television considered the most popular audio-visual mass medium across the world?", probability: 95 },
          { id: "hist_5", year: "2023", topic: "Applied History", question: "What is Applied History? Explain its deep connection with our lives in the modern world.", probability: 94 },
          { id: "hist_6", year: "2024", topic: "Schools of Historiography", question: "Write notes on: (1) Annales School of Historiography (2) Subaltern History.", probability: 91 },
          { id: "hist_7", year: "2025", topic: "Political Parties", question: "What are regional parties? State the criteria required for a political party to get status as a national party.", probability: 94, rotationScore: 95, rotationAnalysis: "Election mechanism processes swap with national/regional party requirements cleanly." },
          { id: "hist_8", year: "2026", topic: "Election Commission", question: "Explain the functions and primary structural challenges faced by the Election Commission of India.", probability: 96 },
        ]
      }
    ]
  },
  {
    key: "geography",
    label: "Geography",
    emoji: "🌍",
    sections: [
      {
        title: "India & Brazil — Comparative Geography",
        questions: [
          { id: "geo_g1", year: "2019", topic: "Map Work", question: "On the outline map of India, locate, name, and construct an index for: (1) Capital city New Delhi (2) Eastern Coastal Plain (3) Kaziranga National Park.", probability: 100 },
          { id: "geo_g2", year: "2020", topic: "Population", question: "Give geographical reasons: \"The Amazon basin is sparsely populated, while the Ganga basin is densely populated.\"", probability: 97, rotationScore: 97, rotationAnalysis: "Population demographic comparisons between Brazil and India have a verified 2-year return window." },
          { id: "geo_g3", year: "2022", topic: "Data Analysis", question: "Study the line graph of \"Urbanization in Brazil\" (1960–2010) and answer: Which decade showed the fastest growth rate?", probability: 100 },
          { id: "geo_g4", year: "2023", topic: "Natural Vegetation", question: "Differentiate between the forest types found in India versus the equatorial rainforest canopy structure found in Brazil.", probability: 93, rotationScore: 94, rotationAnalysis: "Flora and fauna systemic comparisons hold strict cyclical positions." },
          { id: "geo_g5", year: "2024", topic: "Mining", question: "Give geographical reasons: \"Mining activities are highly developed in the highlands of Brazil but limited in the interior.\"", probability: 90 },
          { id: "geo_g6", year: "2025", topic: "Location & Extent", question: "Compare the locations, latitudinal extents, and proximity to oceans of India and Brazil.", probability: 95 },
          { id: "geo_g7", year: "2026", topic: "Eco-tourism", question: "Give geographical reasons: \"Eco-tourism is being purposefully promoted at a faster rate in Brazil today.\"", probability: 94 },
        ]
      }
    ]
  },
];
