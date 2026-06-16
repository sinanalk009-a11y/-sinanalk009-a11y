export interface Concept {
  id: string;
  name: string;
  description: string;
  priority: 'must-do' | 'high' | 'medium' | 'low';
  years: number[];
  chapter?: string;
}

export interface SubjectConcepts {
  key: string;
  name: string;
  icon: string;
  color: string;
  yearsNote?: string;
  concepts: Concept[];
}

export const CONCEPT_FREQUENCY: SubjectConcepts[] = [
  {
    key: 'algebra',
    name: 'Algebra (Math I)',
    icon: '📐',
    color: '#6366F1',
    concepts: [
      { id: 'alg-1', name: 'Quadratic Equations', description: 'Factorisation, Formula method, Nature of roots (Δ = b²−4ac), word problems', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '2' },
      { id: 'alg-2', name: 'Arithmetic Progression (AP)', description: 'nth term: aₙ = a+(n−1)d; Sum: Sₙ = n/2[2a+(n−1)d]; word problems', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '3' },
      { id: 'alg-3', name: 'Statistics — Mean/Median/Mode', description: 'Direct method, Step Deviation, Assumed Mean; Ogive curves', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '6' },
      { id: 'alg-4', name: 'Probability', description: 'Classical definition, P(A) formula, mutually exclusive, P(A or B), sample space', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '5' },
      { id: 'alg-5', name: 'Linear Equations in Two Variables', description: 'Graphical and algebraic (substitution/elimination), word problems', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '1' },
      { id: 'alg-6', name: 'Financial Mathematics', description: 'GST (CGST, SGST, IGST); Simple and Compound Interest; EMI concepts', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '9' },
      { id: 'alg-7', name: 'Geometric Progression (GP)', description: 'nth term: aₙ = ar^(n−1); Sum formula for finite GP; examples', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '3' },
      { id: 'alg-8', name: 'Circle Theorems', description: 'Arc length, chord properties, inscribed angle theorem, tangent properties', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '3' },
      { id: 'alg-9', name: 'Co-ordinate Geometry', description: 'Distance formula, midpoint, Section formula, equation of line (slope-intercept, two-point)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '5' },
      { id: 'alg-10', name: 'Straight Line Graphs & Slopes', description: 'Slope of line from graph, y = mx + c, collinearity condition, parallel/perpendicular lines', priority: 'high', years: [2019,2020,2022,2023,2024,2025], chapter: '5' },
      { id: 'alg-11', name: 'Mensuration (Area / Volume)', description: 'Cuboid, Cylinder, Cone, Sphere, Hemisphere; surface area and volume; frustum introduced', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '7' },
      { id: 'alg-12', name: 'Trigonometric Identities', description: 'sin²θ + cos²θ = 1; tan, cot, sec, cosec identities; heights and distances', priority: 'high', years: [2019,2020,2022,2023,2025,2026], chapter: '6' },
      { id: 'alg-13', name: 'Polynomials & Remainder Theorem', description: 'Factor theorem, division algorithm, relationship between roots and coefficients', priority: 'medium', years: [2019,2020,2022,2023], chapter: '3' },
      { id: 'alg-14', name: 'Indices and Surds', description: 'Laws of indices, rationalising the denominator, surd operations', priority: 'medium', years: [2022,2023,2026], chapter: '1' },
    ],
  },
  {
    key: 'geometry',
    name: 'Geometry (Math II)',
    icon: '📏',
    color: '#8B5CF6',
    concepts: [
      { id: 'geo-1', name: 'Similarity of Triangles', description: 'AA, SAS, SSS criteria; ratios of areas; properties of similar triangles', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-2', name: 'Pythagoras Theorem & Converse', description: 'Proof of Pythagoras; converse; apply in numerical questions', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-3', name: 'Circle — Tangent Properties', description: 'Tangent perpendicular to radius; two tangents from external point are equal', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-4', name: 'Constructions', description: 'Division of segment in given ratio; tangent to circle from external point; inscribed/circumscribed circles', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-5', name: 'Trigonometry — Heights & Distances', description: 'Angle of elevation/depression; sin/cos/tan values; two-step problems', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-6', name: 'Coordinate Geometry — Equations of Lines', description: 'Slope-point form, two-point form, double intercept form, equation of perpendicular bisector', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-7', name: 'Areas of Plane Figures', description: 'Trapezoid area; area using co-ordinates; derivation of circle area', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-8', name: 'Surface Area & Volume', description: 'Cylinder, Cone, Sphere, Hemisphere; combinations; conversion between shapes', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-9', name: 'Basic Proportionality Theorem (BPT)', description: 'Basic Proportionality Theorem and its converse; used to prove results with parallel lines', priority: 'must-do', years: [2019,2022,2023,2024,2025] },
      { id: 'geo-10', name: 'Apollonius Theorem (Median)', description: 'AB² + AC² = 2(AM² + BM²) where M is midpoint of BC; finding median length', priority: 'high', years: [2019,2020,2023,2024,2025] },
      { id: 'geo-11', name: 'Special Right Triangles', description: '30-60-90 ratios (1:√3:2); 45-45-90 ratios (1:1:√2); diagonal of square', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'geo-12', name: 'Tangent-Secant Angle Theorem', description: 'External angle = ½|difference of arcs|; chord-chord angle = ½(sum of arcs)', priority: 'high', years: [2022,2023,2024,2025,2026] },
      { id: 'geo-13', name: 'Incircle Proof', description: 'A(ΔABC) = s·r where s = semi-perimeter, r = inradius', priority: 'medium', years: [2019,2020] },
      { id: 'geo-14', name: 'Collinearity using Area Method', description: 'Area of triangle = 0 → points are collinear; verification problems', priority: 'medium', years: [2019,2020,2022,2023] },
      { id: 'geo-15', name: 'Frustum (bucket-shaped solid)', description: 'New and growing trend; volume and surface area of frustum', priority: 'low', years: [2026] },
    ],
  },
  {
    key: 'science1',
    name: 'Science & Tech I (Phy+Chem)',
    icon: '⚗️',
    color: '#F59E0B',
    concepts: [
      { id: 'sci1-1', name: 'Gravitation', description: 'Newton\'s law (F=Gm₁m₂/d²); g=GM/R²; Free fall equations; Escape velocity; Weight vs Mass', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '1' },
      { id: 'sci1-2', name: 'Periodic Classification of Elements', description: 'Dobereiner, Mendeleev, Modern Periodic Table; blocks (s/p/d/f); atomic radius trends; valency', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '2' },
      { id: 'sci1-3', name: 'Chemical Reactions and Equations', description: 'Types of reactions; balancing; oxidation/reduction; redox; exothermic/endothermic', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '3' },
      { id: 'sci1-4', name: 'Carbon Compounds and Hydrocarbons', description: 'Alkanes/Alkenes/Alkynes; IUPAC names; functional groups; homologous series; saturated vs unsaturated', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '4' },
      { id: 'sci1-5', name: 'Refraction of Light and Lenses', description: 'Snell\'s Law; critical angle & TIR; prism & VIBGYOR; lens image table; eye defects; power of lens', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '6' },
      { id: 'sci1-6', name: 'Space Mission and Satellites', description: 'Geostationary orbit (35,780 km); PSLV/GSLV; INSAT/IRS; NavIC; space debris', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '9' },
      { id: 'sci1-7', name: 'Electromagnetism', description: 'Electric motor & generator; Fleming\'s LHR/RHR; Ohm\'s Law; Power=VI=I²R; Series vs parallel', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '7,8' },
      { id: 'sci1-8', name: 'Heat', description: 'Q=mcΔT; calorimetry (heat lost=heat gained); temperature-time graph; Hope\'s apparatus (4°C); latent heat', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '5' },
      { id: 'sci1-9', name: 'Metallurgy', description: 'Alloys (bronze, brass, Nichrome); ore concentration methods; corrosion prevention; electroplating', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '8' },
      { id: 'sci1-10', name: 'Ionic Compounds', description: 'Properties of ionic compounds; why NaCl is ionic; electrostatic force between ions', priority: 'medium', years: [2023,2024,2026] },
      { id: 'sci1-11', name: 'Simple & Compound Microscope', description: 'Uses (watch repair vs minute objects); lens used = convex; magnification', priority: 'medium', years: [2020,2022,2023,2024] },
      { id: 'sci1-12', name: 'Hydrogenation of Vegetable Oil', description: 'Nickel catalyst converts vegetable oil to Vanaspati ghee; addition reaction', priority: 'low', years: [2026] },
    ],
  },
  {
    key: 'science2',
    name: 'Science & Tech II (Biology)',
    icon: '🔬',
    color: '#10B981',
    concepts: [
      { id: 'sci2-1', name: 'Cell Division', description: 'Mitosis (4 stages: P/M/A/T); Meiosis (gamete formation); chromosome structure; spindle fibres in Metaphase', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '2' },
      { id: 'sci2-2', name: 'Heredity & Variation / DNA', description: 'Central Dogma (DNA→mRNA→Protein); transcription; translation; mutation; DNA fingerprinting; XX/XY', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '3' },
      { id: 'sci2-3', name: 'Reproduction', description: 'Asexual (binary fission, budding, fragmentation); human reproductive system; menstrual cycle (28 days)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '1' },
      { id: 'sci2-4', name: 'Animal Classification', description: 'Phyla (Porifera to Echinodermata); Chordates; key identifications (earthworm=Annelida; cockroach=Arthropoda)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '9' },
      { id: 'sci2-5', name: 'Biotechnology', description: 'Commercial applications; biofertilizers (Rhizobium); GM crops (Bt cotton); biofuels; enzymes vs chemicals', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '7' },
      { id: 'sci2-6', name: 'Disaster Management', description: 'Natural vs man-made; NDRF (est. 2005, Delhi HQ, 12 battalions); first aid box; mock drill; objectives', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '10' },
      { id: 'sci2-7', name: 'Energy Sources', description: 'Renewable vs Non-renewable; hydroelectric (Koyna=1960MW); nuclear fission vs fusion; Tarapur', priority: 'high', years: [2019,2020,2022,2023,2024,2025,2026], chapter: '4' },
      { id: 'sci2-8', name: 'Evolution', description: 'Darwin\'s Natural Selection; Lamarck; evidence (fossils, homologous/analogous, vestigial); connecting links; carbon dating', priority: 'high', years: [2020,2022,2023,2024,2025,2026], chapter: '8' },
      { id: 'sci2-9', name: 'Biodiversity and Conservation', description: 'IUCN Red List; threatened species categories; Wildlife Protection Act 1972; in-situ vs ex-situ conservation', priority: 'high', years: [2019,2020,2022,2023,2024,2025], chapter: '6' },
      { id: 'sci2-10', name: 'Ecosystem and Food Chain', description: 'Food chain; trophic levels (producer → apex consumer); effect of removing one link', priority: 'high', years: [2019,2020,2022,2023,2025,2026] },
      { id: 'sci2-11', name: 'Health and Diseases', description: 'Social health; cyber crimes; addiction; Maharashtra = first state with separate cyber crime unit', priority: 'medium', years: [2020,2022,2023,2024,2025,2026] },
      { id: 'sci2-12', name: 'Tissue Culture / Stem Cells', description: 'Stem cells uses (4); tissue culture process; Dolly the sheep (Scotland); applications', priority: 'medium', years: [2022,2023,2025] },
      { id: 'sci2-13', name: 'Aerobic & Anaerobic Respiration', description: 'Aerobic: 38 ATP + CO₂ + H₂O; anaerobic; lactic acid in muscles (why tired after exercise)', priority: 'medium', years: [2020,2022,2025] },
      { id: 'sci2-14', name: 'Body Symmetry (Bilateral, Radial)', description: 'Identifying bilateral vs radial symmetry from pictures; Platyhelminthes = bilateral', priority: 'low', years: [2025,2026] },
      { id: 'sci2-15', name: 'Vitamins (Types & Solubility)', description: 'Fat-soluble (A, D, E, K) vs water-soluble (B, C); deficiency diseases', priority: 'low', years: [2024] },
    ],
  },
  {
    key: 'history',
    name: 'History & Political Science',
    icon: '📜',
    color: '#F43F5E',
    concepts: [
      { id: 'hist-1', name: 'Historiography (Types of Historical Writing)', description: 'Colonial, Orientalist, Nationalist, Marxist, Subaltern, Feminist; key scholars (Herodotus, Marx, Foucault, Voltaire)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-2', name: 'Sources of History', description: 'Sohagaura Copper Plate (Mauryan/Brahmi); Bakhar types; first newspapers (Hickey, Tilak\'s Kesari, Deenbandhu)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-3', name: 'Heritage and Museums', description: 'UNESCO World Heritage Sites; Nehru Memorial Museum (Delhi); National Library (Kolkata); Louvre (Mona Lisa)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-4', name: 'Media — Newspapers, TV, Radio', description: 'Doordarshan; Akashwani/AIR; Bharat Ek Khoj (Nehru, Shyam Benegal); role in freedom struggle', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-5', name: 'Folk Arts and Culture', description: 'Dashavatara (Konkan); Bharud (Saint Eknath); Keertan (Saint Namdev); Powada (historical ballad)', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-6', name: 'Sports History', description: 'Dhyan Chand (Wizard of Hockey; 1928/1932/1936 gold; 29 Aug = National Sports Day); Olympic origins', priority: 'must-do', years: [2019,2022,2023,2024,2025,2026] },
      { id: 'hist-7', name: 'Tourism', description: 'Types (religious, adventure, eco-tourism); Thomas Cook; professional opportunities; eco-tourism in Brazil', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-8', name: 'Democracy (Political Science)', description: 'Universal Adult Franchise; 73rd & 74th Amendment; challenges; Parliament & basic structure; corruption', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-9', name: 'Electoral Process', description: 'Step-by-step process; Election Commission role; recognition of national party norms', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-10', name: 'Social Movements and Issues', description: 'Farmers\', Women\'s, Workers\' movements; Consumer Protection Act 1986; Right to Information Act; Water/Green/White Revolution', priority: 'must-do', years: [2019,2020,2022,2023,2024,2025,2026] },
      { id: 'hist-11', name: 'Archaeology and Architecture', description: 'Archaeological Survey of India (Alexander Cunningham); Islamic Architecture; Mathura School of Art (Kushana)', priority: 'high', years: [2022,2024,2026] },
      { id: 'hist-12', name: 'Libraries and Archives (Long Answer)', description: 'Library management; Bharatiya Samskruti Kosh; research journals; importance of archives', priority: 'high', years: [2019,2022,2023,2024,2025] },
      { id: 'hist-13', name: 'Marathi Theatre', description: 'Vishnudas Bhave (pioneer); Ekach Pyala (Ram Ganesh Gadkari); Natasamrat (Vijay Tendulkar)', priority: 'medium', years: [2019,2022,2023,2024] },
      { id: 'hist-14', name: 'Applied History / Foucault', description: 'History connecting to modern fields; Foucault\'s "Archaeology of Knowledge" method', priority: 'medium', years: [2022,2023,2024,2025,2026] },
      { id: 'hist-15', name: 'Coalition Politics', description: 'Coalition leads to instability (True/False with reasoning); effects on governance', priority: 'low', years: [2024,2025,2026] },
    ],
  },
  {
    key: 'geography',
    name: 'Geography (India & Brazil)',
    icon: '🌍',
    color: '#0EA5E9',
    yearsNote: '5 years of data (2022–2026)',
    concepts: [
      { id: 'geog-1', name: 'India — Location and Extent', description: 'Lat 8°4\'N–37°6\'N; Long 68°7\'E–97°25\'E; IST=82°30\'E; Tropic of Cancer; Arabian Sea west, Bay of Bengal east', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-2', name: 'India — Vegetation and Climate', description: 'Tropical Evergreen/Deciduous/Thorny/Himalayan; SW Monsoon (Jun–Sep); NE Monsoon (Oct–Dec); perennial Himalayan rivers', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-3', name: 'India — Population and Settlements', description: 'India ranks 2nd; high-density states (UP, Bihar); factors for dense vs sparse; most urbanised = Goa', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-4', name: 'Brazil — Physical Features and Location', description: 'Brazil = 5th largest; Amazon River; Pantanal; Pico de Neblina; Trans-Amazonian Highway; roadways = main transport', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-5', name: 'Brazil — Climate and Vegetation', description: 'Evergreen Amazon (max oxygen); Nordeste "Polygono das Sêcas" (thorny bush); trade winds; football = popular sport', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-6', name: 'Brazil — Population and Settlements', description: 'Concentration in eastern coastal areas (scientific reason); Amazon = sparse; Manaus (Negro + Amazon confluence)', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-7', name: 'India–Brazil Economic Comparison (Graphs)', description: 'Primary/Secondary/Tertiary sector %; life expectancy; literacy rate; both = developing, mixed economies', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-8', name: 'Map Work — India', description: 'Lakshadweep, Kanyakumari, Chilka Lake, Tropic of Cancer, IST meridian, major rivers, cold desert (Ladakh)', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-9', name: 'Map Work — Brazil', description: 'Pico de Neblina, Sao Francisco River, Marajo Island, Brasilia capital, Rio de Janeiro, Sao Paulo, Amazon forest', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-10', name: 'Draw a Bar/Line Graph', description: 'Given data: draw graph + answer 3 questions; topics: literacy/urban population/life expectancy/tourism', priority: 'must-do', years: [2022,2023,2024,2025,2026] },
      { id: 'geog-11', name: 'Eco-Tourism', description: 'Definition; examples in India (Western Ghats, NE states) and Brazil (Amazon); sustainable tourism practices', priority: 'high', years: [2022,2023,2024,2025] },
      { id: 'geog-12', name: 'Natural Vegetation — Deciduous Forests', description: 'Why deciduous forests shed leaves (scientific reason); distribution map; uses of timber', priority: 'high', years: [2022,2023,2024,2025] },
      { id: 'geog-13', name: 'Transport and Communication in Brazil', description: 'Road transport (Trans-Amazonian Highway); river transport in Amazon; air transport; internet connectivity', priority: 'medium', years: [2022,2023,2025] },
      { id: 'geog-14', name: 'Agriculture — India and Brazil', description: 'India: rice, wheat, cotton; Brazil: coffee, sugarcane, soybeans; farming methods; food security', priority: 'medium', years: [2023,2024,2025] },
      { id: 'geog-15', name: 'India\'s Mineral Resources', description: 'Iron ore (Chhattisgarh, Goa), Bauxite (Odisha), Coal (Jharkhand); location-based MCQs', priority: 'low', years: [2022,2024] },
    ],
  },
];

export function getConceptById(id: string): Concept | undefined {
  for (const subject of CONCEPT_FREQUENCY) {
    const found = subject.concepts.find(c => c.id === id);
    if (found) return found;
  }
  return undefined;
}
