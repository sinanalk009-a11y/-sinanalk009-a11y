export interface Chapter {
  id: string;
  name: string;
  marks: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pyqFreq: number;
  estimatedHours: number;
  keywords: string[];
}

export interface Subject {
  id: string;
  name: string;
  marks: number;
  duration: string;
  type: string;
  icon: string;
  color: string;
  priority: number;
  description: string;
  script?: string;
  rtl?: boolean;
  chapters: Chapter[];
  key: string;
}

export const SUBJECTS: Subject[] = [
  {
    id: "english", key: "english", name: "English", marks: 80, duration: "3 hours",
    type: "first_language", icon: "📖", color: "#6366F1",
    priority: 95, description: "First Language — English medium board paper",
    chapters: [
      { id: "ENG1", name: "Prose Comprehension", marks: 10, difficulty: "Medium", pyqFreq: 7, estimatedHours: 6, keywords: ["passage","comprehension","extract"] },
      { id: "ENG2", name: "Poetry Comprehension", marks: 10, difficulty: "Medium", pyqFreq: 5, estimatedHours: 5, keywords: ["poem","stanza","appreciation","figure of speech"] },
      { id: "ENG3", name: "Essay Writing", marks: 8, difficulty: "Easy", pyqFreq: 7, estimatedHours: 4, keywords: ["essay","article","composition"] },
      { id: "ENG4", name: "Letter Writing", marks: 7, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["letter","formal","application","complaint"] },
      { id: "ENG5", name: "Notice / Report Writing", marks: 5, difficulty: "Easy", pyqFreq: 4, estimatedHours: 2, keywords: ["notice","report","announcement"] },
      { id: "ENG6", name: "Grammar — Tenses & Voice", marks: 7, difficulty: "Medium", pyqFreq: 5, estimatedHours: 5, keywords: ["tense","voice","active","passive","narration"] },
      { id: "ENG7", name: "Grammar — Transformation", marks: 5, difficulty: "Medium", pyqFreq: 4, estimatedHours: 3, keywords: ["sentence","combine","transform","do as directed"] },
      { id: "ENG8", name: "Vocabulary", marks: 8, difficulty: "Easy", pyqFreq: 7, estimatedHours: 4, keywords: ["synonym","antonym","idiom","fill in blank"] },
      { id: "ENG9", name: "Summary Writing", marks: 5, difficulty: "Hard", pyqFreq: 4, estimatedHours: 3, keywords: ["summary","precis","gist"] },
      { id: "ENG10", name: "Dialogue Writing", marks: 5, difficulty: "Easy", pyqFreq: 3, estimatedHours: 2, keywords: ["dialogue","conversation"] },
    ]
  },
  {
    id: "hindi", key: "hindi", name: "Hindi", marks: 80, duration: "3 hours",
    type: "composite_language", icon: "📜", color: "#8B5CF6",
    priority: 88, description: "द्वितीय/तृतीय भाषा (Composite) — Devanagari script",
    script: "devanagari",
    chapters: [
      { id: "HIN1", name: "गद्य (Prose Comprehension)", marks: 14, difficulty: "Medium", pyqFreq: 7, estimatedHours: 5, keywords: ["गद्यांश","पाठ","प्रश्न"] },
      { id: "HIN2", name: "पद्य (Poetry)", marks: 12, difficulty: "Medium", pyqFreq: 7, estimatedHours: 4, keywords: ["कविता","काव्य","पंक्तियाँ"] },
      { id: "HIN3", name: "पूरक पठन (Supplementary Reading)", marks: 10, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["पूरक","पाठ"] },
      { id: "HIN4", name: "व्याकरण (Grammar)", marks: 20, difficulty: "Medium", pyqFreq: 7, estimatedHours: 8, keywords: ["व्याकरण","काल","वाक्य","संज्ञा","क्रिया","समास"] },
      { id: "HIN5", name: "रचना — पत्र लेखन (Letter Writing)", marks: 8, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["पत्र","औपचारिक","अनौपचारिक"] },
      { id: "HIN6", name: "रचना — निबंध (Essay)", marks: 8, difficulty: "Medium", pyqFreq: 7, estimatedHours: 3, keywords: ["निबंध","रचना"] },
      { id: "HIN7", name: "रचना — संवाद/अनुच्छेद", marks: 8, difficulty: "Easy", pyqFreq: 6, estimatedHours: 2, keywords: ["संवाद","अनुच्छेद"] },
    ]
  },
  {
    id: "marathi", key: "marathi", name: "Marathi", marks: 80, duration: "3 hours",
    type: "composite_language", icon: "📋", color: "#10B981",
    priority: 90, description: "मराठी — द्वितीय भाषा (Composite) — Devanagari script",
    script: "devanagari",
    chapters: [
      { id: "MAR1", name: "गद्य (Prose)", marks: 14, difficulty: "Medium", pyqFreq: 7, estimatedHours: 5, keywords: ["गद्यांश","उतारा"] },
      { id: "MAR2", name: "पद्य (Poetry)", marks: 12, difficulty: "Medium", pyqFreq: 7, estimatedHours: 4, keywords: ["कविता","काव्य"] },
      { id: "MAR3", name: "पूरक वाचन (Supplementary)", marks: 10, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["पूरक","वाचन"] },
      { id: "MAR4", name: "व्याकरण (Grammar)", marks: 20, difficulty: "Hard", pyqFreq: 7, estimatedHours: 8, keywords: ["व्याकरण","समास","अलंकार","वाक्य"] },
      { id: "MAR5", name: "पत्रलेखन (Letter Writing)", marks: 8, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["पत्र"] },
      { id: "MAR6", name: "निबंधलेखन (Essay)", marks: 8, difficulty: "Medium", pyqFreq: 7, estimatedHours: 3, keywords: ["निबंध"] },
      { id: "MAR7", name: "उताऱ्याचे शीर्षक / सारांश", marks: 8, difficulty: "Medium", pyqFreq: 6, estimatedHours: 2, keywords: ["सारांश","शीर्षक"] },
    ]
  },
  {
    id: "urdu", key: "urdu", name: "اردو", marks: 80, duration: "3 hours",
    type: "composite_language", icon: "✍️", color: "#F59E0B",
    priority: 85, description: "اردو — مرکب زبان (Composite) — Nastaliq script, RTL",
    script: "nastaliq", rtl: true,
    chapters: [
      { id: "URD1", name: "نثر (Prose Comprehension)", marks: 14, difficulty: "Medium", pyqFreq: 7, estimatedHours: 5, keywords: ["نثر","اقتباس"] },
      { id: "URD2", name: "نظم (Poetry)", marks: 12, difficulty: "Medium", pyqFreq: 7, estimatedHours: 4, keywords: ["نظم","شعر"] },
      { id: "URD3", name: "معاون مطالعہ (Supplementary)", marks: 10, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["معاون"] },
      { id: "URD4", name: "قواعد (Grammar)", marks: 20, difficulty: "Hard", pyqFreq: 7, estimatedHours: 8, keywords: ["قواعد","گرامر"] },
      { id: "URD5", name: "خط نویسی (Letter Writing)", marks: 8, difficulty: "Easy", pyqFreq: 7, estimatedHours: 3, keywords: ["خط"] },
      { id: "URD6", name: "مضمون نویسی (Essay)", marks: 8, difficulty: "Medium", pyqFreq: 7, estimatedHours: 3, keywords: ["مضمون"] },
      { id: "URD7", name: "خلاصہ / عنوان", marks: 8, difficulty: "Medium", pyqFreq: 6, estimatedHours: 2, keywords: ["خلاصہ"] },
    ]
  },
  {
    id: "algebra", key: "algebra", name: "Algebra", marks: 40, duration: "2 hours",
    type: "core", icon: "∑", color: "#6366F1",
    priority: 87, description: "Mathematics Part I — Algebra",
    chapters: [
      { id: "ALG1", name: "Linear Equations in Two Variables", marks: 8, difficulty: "Medium", pyqFreq: 24, estimatedHours: 8, keywords: ["linear","simultaneous","graphical","substitution","elimination"] },
      { id: "ALG2", name: "Quadratic Equations", marks: 7, difficulty: "Hard", pyqFreq: 5, estimatedHours: 7, keywords: ["quadratic","x²","roots","discriminant","formula method","factorisation"] },
      { id: "ALG3", name: "Arithmetic Progression", marks: 6, difficulty: "Medium", pyqFreq: 4, estimatedHours: 5, keywords: ["A.P.","common difference","nth term","sum of terms","tn","Sn"] },
      { id: "ALG4", name: "Financial Planning", marks: 6, difficulty: "Easy", pyqFreq: 4, estimatedHours: 5, keywords: ["GST","GSTIN","income tax","shares","dividend","brokerage","NAV","SIP"] },
      { id: "ALG5", name: "Probability", marks: 6, difficulty: "Easy", pyqFreq: 3, estimatedHours: 4, keywords: ["probability","sample space","event","P(A)","die","card","coin"] },
      { id: "ALG6", name: "Statistics", marks: 7, difficulty: "Medium", pyqFreq: 4, estimatedHours: 6, keywords: ["mean","median","mode","frequency","ogive","histogram","cumulative"] },
    ]
  },
  {
    id: "geometry", key: "geometry", name: "Geometry", marks: 40, duration: "2 hours",
    type: "core", icon: "△", color: "#8B5CF6",
    priority: 82, description: "Mathematics Part II — Geometry",
    chapters: [
      { id: "GEO1", name: "Similarity", marks: 8, difficulty: "Medium", pyqFreq: 20, estimatedHours: 8, keywords: ["similar","AA test","SAS","SSS","proportional","basic proportionality"] },
      { id: "GEO2", name: "Pythagoras Theorem", marks: 6, difficulty: "Easy", pyqFreq: 4, estimatedHours: 4, keywords: ["Pythagoras","hypotenuse","right angle","a²+b²"] },
      { id: "GEO3", name: "Circle", marks: 8, difficulty: "Hard", pyqFreq: 36, estimatedHours: 9, keywords: ["circle","tangent","chord","arc","cyclic","secant","inscribed angle"] },
      { id: "GEO4", name: "Geometric Constructions", marks: 5, difficulty: "Medium", pyqFreq: 4, estimatedHours: 5, keywords: ["construct","divide","tangent from external","scale factor"] },
      { id: "GEO5", name: "Coordinate Geometry", marks: 5, difficulty: "Medium", pyqFreq: 6, estimatedHours: 5, keywords: ["coordinate","slope","distance formula","midpoint","section formula","collinear"] },
      { id: "GEO6", name: "Trigonometry", marks: 6, difficulty: "Hard", pyqFreq: 6, estimatedHours: 7, keywords: ["sin","cos","tan","angle of elevation","depression","identity","height","distance"] },
      { id: "GEO7", name: "Mensuration", marks: 6, difficulty: "Medium", pyqFreq: 5, estimatedHours: 6, keywords: ["area","volume","surface area","cylinder","cone","sphere","hemisphere","frustum"] },
    ]
  },
  {
    id: "science1", key: "science1", name: "Science I", marks: 40, duration: "2 hours",
    type: "core", icon: "⚗️", color: "#F43F5E",
    priority: 80, description: "Science and Technology Part I — Physics & Chemistry",
    chapters: [
      { id: "SC1_1", name: "Gravitation", marks: 5, difficulty: "Medium", pyqFreq: 7, estimatedHours: 5, keywords: ["gravitation","g","orbital velocity","escape velocity","Kepler"] },
      { id: "SC1_2", name: "Periodic Classification", marks: 5, difficulty: "Easy", pyqFreq: 3, estimatedHours: 4, keywords: ["periodic table","period","group","Mendeleev","atomic number","electronegativity"] },
      { id: "SC1_3", name: "Chemical Reactions & Equations", marks: 5, difficulty: "Medium", pyqFreq: 2, estimatedHours: 5, keywords: ["chemical reaction","balancing","oxidation","reduction","displacement"] },
      { id: "SC1_4", name: "Effects of Electric Current", marks: 6, difficulty: "Hard", pyqFreq: 2, estimatedHours: 6, keywords: ["resistance","ohm","series","parallel","heating effect","magnetic","Fleming"] },
      { id: "SC1_5", name: "Heat", marks: 4, difficulty: "Easy", pyqFreq: 3, estimatedHours: 3, keywords: ["heat","specific heat","latent heat","conduction","convection","radiation"] },
      { id: "SC1_6", name: "Refraction of Light", marks: 5, difficulty: "Hard", pyqFreq: 1, estimatedHours: 5, keywords: ["refraction","refractive index","Snell","critical angle","total internal reflection","prism"] },
      { id: "SC1_7", name: "Lenses", marks: 4, difficulty: "Medium", pyqFreq: 2, estimatedHours: 4, keywords: ["convex","concave","focal length","image formation","power","eye defects","myopia"] },
      { id: "SC1_8", name: "Metallurgy", marks: 4, difficulty: "Easy", pyqFreq: 3, estimatedHours: 4, keywords: ["ore","metal","refining","alloy","corrosion","galvanisation","electrolysis"] },
      { id: "SC1_9", name: "Carbon Compounds", marks: 4, difficulty: "Medium", pyqFreq: 1, estimatedHours: 4, keywords: ["carbon","organic","hydrocarbon","alkane","alkene","functional group","alcohol","soap"] },
      { id: "SC1_10", name: "Space Missions", marks: 3, difficulty: "Easy", pyqFreq: 1, estimatedHours: 2, keywords: ["satellite","ISRO","Mangalyaan","Chandrayaan","orbit","launch vehicle"] },
    ]
  },
  {
    id: "science2", key: "science2", name: "Science II", marks: 40, duration: "2 hours",
    type: "core", icon: "🔬", color: "#10B981",
    priority: 83, description: "Science and Technology Part II — Biology",
    chapters: [
      { id: "SC2_1", name: "Life Processes — Nutrition", marks: 5, difficulty: "Medium", pyqFreq: 5, estimatedHours: 5, keywords: ["photosynthesis","chlorophyll","digestion","enzyme","nutrition"] },
      { id: "SC2_2", name: "Life Processes — Respiration & Excretion", marks: 5, difficulty: "Medium", pyqFreq: 8, estimatedHours: 5, keywords: ["respiration","breathing","kidney","nephron","excretion","ATP"] },
      { id: "SC2_3", name: "Muscular & Digestive Systems", marks: 4, difficulty: "Easy", pyqFreq: 1, estimatedHours: 3, keywords: ["muscle","tendon","voluntary","involuntary","cardiac","digestive","villus"] },
      { id: "SC2_4", name: "Nervous System & Sense Organs", marks: 5, difficulty: "Hard", pyqFreq: 9, estimatedHours: 6, keywords: ["neuron","nerve","brain","spinal cord","reflex","eye","ear","synapse"] },
      { id: "SC2_5", name: "Endocrine & Circulatory Systems", marks: 5, difficulty: "Hard", pyqFreq: 3, estimatedHours: 6, keywords: ["hormone","gland","insulin","thyroid","blood","heart","artery","vein","RBC"] },
      { id: "SC2_6", name: "Introduction to Microbiology", marks: 3, difficulty: "Easy", pyqFreq: 1, estimatedHours: 2, keywords: ["bacteria","virus","antibiotic","vaccine","pathogen","fermentation"] },
      { id: "SC2_7", name: "Cell Biology & Biotechnology", marks: 4, difficulty: "Hard", pyqFreq: 9, estimatedHours: 5, keywords: ["DNA","RNA","chromosome","gene","biotechnology","PCR"] },
      { id: "SC2_8", name: "Cell Division & Genetics", marks: 4, difficulty: "Hard", pyqFreq: 3, estimatedHours: 5, keywords: ["mitosis","meiosis","genetics","Mendel","dominant","recessive","heredity"] },
      { id: "SC2_9", name: "Social Health & Environment", marks: 3, difficulty: "Easy", pyqFreq: 3, estimatedHours: 2, keywords: ["environment","pollution","conservation","social health","addiction"] },
      { id: "SC2_10", name: "Disaster Management", marks: 2, difficulty: "Easy", pyqFreq: 2, estimatedHours: 2, keywords: ["disaster","earthquake","flood","cyclone","first aid","NDMA"] },
    ]
  },
  {
    id: "history", key: "history", name: "History & Pol. Sci.", marks: 40, duration: "2 hours",
    type: "core", icon: "🏛", color: "#F59E0B",
    priority: 90, description: "History and Political Science",
    chapters: [
      { id: "HIS1", name: "Historiography", marks: 5, difficulty: "Easy", pyqFreq: 7, estimatedHours: 4, keywords: ["historiography","source","primary","secondary","archaeological","manuscript"] },
      { id: "HIS2", name: "Period of Awakening", marks: 6, difficulty: "Medium", pyqFreq: 5, estimatedHours: 5, keywords: ["awakening","reform","Phule","Tilak","Gokhale","Ranade","widow","sati"] },
      { id: "HIS3", name: "India's Struggle for Independence", marks: 7, difficulty: "Medium", pyqFreq: 6, estimatedHours: 6, keywords: ["independence","Gandhi","Congress","Non-cooperation","Civil Disobedience","Quit India","1857"] },
      { id: "HIS4", name: "India After Independence", marks: 6, difficulty: "Easy", pyqFreq: 6, estimatedHours: 4, keywords: ["constitution","republic","Nehru","integration","five-year plan","green revolution"] },
      { id: "HIS5", name: "Democratic Institutions", marks: 5, difficulty: "Easy", pyqFreq: 6, estimatedHours: 4, keywords: ["parliament","Lok Sabha","Rajya Sabha","President","Prime Minister","Supreme Court","election"] },
      { id: "HIS6", name: "Political Parties", marks: 4, difficulty: "Easy", pyqFreq: 5, estimatedHours: 3, keywords: ["political party","election commission","coalition","democracy","opposition"] },
      { id: "HIS7", name: "Administrative Mechanism", marks: 4, difficulty: "Medium", pyqFreq: 3, estimatedHours: 3, keywords: ["IAS","IPS","civil service","collector","municipal","Gram Panchayat"] },
      { id: "HIS8", name: "India and the World", marks: 3, difficulty: "Easy", pyqFreq: 5, estimatedHours: 3, keywords: ["United Nations","NAM","Non-Aligned","Cold War","globalization","SAARC"] },
    ]
  },
  {
    id: "geography", key: "geography", name: "Geography", marks: 40, duration: "2 hours",
    type: "core", icon: "🗺️", color: "#06B6D4",
    priority: 85, description: "Geography — separate subject from 2022 onwards",
    chapters: [
      { id: "GEOG1", name: "India — Location & Physical Features", marks: 6, difficulty: "Easy", pyqFreq: 5, estimatedHours: 5, keywords: ["location","latitude","longitude","Himalayas","plains","plateau","Tropic of Cancer"] },
      { id: "GEOG2", name: "Climate of India", marks: 6, difficulty: "Medium", pyqFreq: 5, estimatedHours: 5, keywords: ["monsoon","rainfall","temperature","season","Western Ghats","cyclone"] },
      { id: "GEOG3", name: "Natural Resources — Land & Soil", marks: 5, difficulty: "Easy", pyqFreq: 1, estimatedHours: 3, keywords: ["soil","alluvial","black soil","laterite","red soil","erosion","conservation"] },
      { id: "GEOG4", name: "Natural Resources — Forest & Wildlife", marks: 5, difficulty: "Easy", pyqFreq: 3, estimatedHours: 3, keywords: ["forest","wildlife","national park","sanctuary","deforestation","conservation"] },
      { id: "GEOG5", name: "Natural Resources — Water", marks: 5, difficulty: "Medium", pyqFreq: 4, estimatedHours: 4, keywords: ["river","dam","irrigation","groundwater","drought","flood","Ganga","Godavari"] },
      { id: "GEOG6", name: "Natural Resources — Energy", marks: 4, difficulty: "Easy", pyqFreq: 2, estimatedHours: 3, keywords: ["solar","wind","nuclear","thermal","coal","petroleum","renewable","non-renewable"] },
      { id: "GEOG7", name: "Population & Human Settlement", marks: 5, difficulty: "Medium", pyqFreq: 5, estimatedHours: 4, keywords: ["population","census","density","migration","urban","rural","literacy","sex ratio"] },
      { id: "GEOG8", name: "Economy — Agriculture", marks: 4, difficulty: "Easy", pyqFreq: 3, estimatedHours: 3, keywords: ["crop","kharif","rabi","rice","wheat","sugarcane","cotton","irrigation","fertilizer"] },
      { id: "GEOG9", name: "Industries", marks: 4, difficulty: "Medium", pyqFreq: 5, estimatedHours: 4, keywords: ["iron","steel","textile","cotton","cement","chemical","IT","MIDC","SEZ"] },
      { id: "GEOG10", name: "Transport & Trade", marks: 2, difficulty: "Easy", pyqFreq: 4, estimatedHours: 2, keywords: ["road","railway","airport","port","trade","export","import","communication"] },
    ]
  },
];

export function getSubjectByKey(key: string): Subject | undefined {
  return SUBJECTS.find(s => s.key === key);
}

export function getTotalChapters(): number {
  return SUBJECTS.reduce((acc, s) => acc + s.chapters.length, 0);
}
