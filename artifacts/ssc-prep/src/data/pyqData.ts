export const PYQ_FREQUENCY: Record<string, Record<string, {
  years: string[];
  frequency: number;
  probability: 'VERY HIGH' | 'HIGH' | 'MEDIUM' | 'LOW';
}>> = {
  algebra: {
    "Linear Equations in Two Variables": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 24, probability: "VERY HIGH" },
    "Statistics": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 18, probability: "VERY HIGH" },
    "Quadratic Equations": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 12, probability: "HIGH" },
    "Arithmetic Progression": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 11, probability: "HIGH" },
    "Financial Planning": { years: ["2022","2023","2024","2025","2026"], frequency: 8, probability: "HIGH" },
    "Probability": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 7, probability: "MEDIUM" },
  },
  geometry: {
    "Circle": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 36, probability: "VERY HIGH" },
    "Similarity": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 20, probability: "VERY HIGH" },
    "Trigonometry": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 15, probability: "HIGH" },
    "Mensuration": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 12, probability: "HIGH" },
    "Coordinate Geometry": { years: ["2022","2023","2024","2025","2026"], frequency: 8, probability: "MEDIUM" },
    "Pythagoras Theorem": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 7, probability: "MEDIUM" },
    "Geometric Constructions": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 6, probability: "MEDIUM" },
  },
  science2: {
    "Nervous System & Sense Organs": { years: ["2022","2023","2024","2025","2026"], frequency: 9, probability: "VERY HIGH" },
    "Cell Biology & Biotechnology": { years: ["2022","2023","2024","2025","2026"], frequency: 9, probability: "VERY HIGH" },
    "Life Processes — Respiration & Excretion": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 8, probability: "HIGH" },
    "Life Processes — Nutrition": { years: ["2022","2023","2024","2025","2026"], frequency: 5, probability: "MEDIUM" },
    "Endocrine & Circulatory Systems": { years: ["2022","2023","2024","2025","2026"], frequency: 5, probability: "MEDIUM" },
    "Cell Division & Genetics": { years: ["2022","2023","2024","2025","2026"], frequency: 4, probability: "MEDIUM" },
  },
  history: {
    "India's Struggle for Independence": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 12, probability: "VERY HIGH" },
    "India After Independence": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 11, probability: "VERY HIGH" },
    "Historiography": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 10, probability: "HIGH" },
    "Democratic Institutions": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 9, probability: "HIGH" },
    "Period of Awakening": { years: ["2019","2020","2022","2023","2024","2025","2026"], frequency: 8, probability: "HIGH" },
    "Political Parties": { years: ["2022","2023","2024","2025","2026"], frequency: 6, probability: "MEDIUM" },
    "India and the World": { years: ["2022","2023","2024","2025","2026"], frequency: 5, probability: "MEDIUM" },
  },
  geography: {
    "Population & Human Settlement": { years: ["2022","2023","2024","2025","2026"], frequency: 9, probability: "VERY HIGH" },
    "Climate of India": { years: ["2022","2023","2024","2025","2026"], frequency: 8, probability: "VERY HIGH" },
    "Industries": { years: ["2022","2023","2024","2025","2026"], frequency: 7, probability: "HIGH" },
    "Transport & Trade": { years: ["2022","2023","2024","2025","2026"], frequency: 6, probability: "HIGH" },
    "India — Location & Physical Features": { years: ["2022","2023","2024","2025","2026"], frequency: 5, probability: "MEDIUM" },
    "Natural Resources — Water": { years: ["2022","2023","2024","2025","2026"], frequency: 5, probability: "MEDIUM" },
    "Economy — Agriculture": { years: ["2022","2023","2024","2025","2026"], frequency: 4, probability: "MEDIUM" },
  },
};

export const PYQ_PROBABILITY_COLOR: Record<string, string> = {
  'VERY HIGH': '#10B981',
  'HIGH': '#6366F1',
  'MEDIUM': '#F59E0B',
  'LOW': '#64748B',
};
