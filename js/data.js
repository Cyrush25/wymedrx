/* ═══════════════════════════════════════════════════════════
   WYMEDRX — data.js
   All product definitions, categorization, metadata
   Images live in imgs/ folder, one per product.
═══════════════════════════════════════════════════════════ */

window.PRODUCTS = [
  /* ─── WYVITA RANGE ─── */
  {
    id: 'wyvita_syrup',
    name: 'WyVita™ Syrup',
    form: 'Syrup · 200ml',
    category: 'PED',
    catLabel: 'Pediatrics',
    range: 'wyvita',
    emoji: '🍇',
    img: 'imgs/wyvita_syrup.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-ped',
    composition: 'Multivitamin, Multimineral and Amino Acids Syrup',
    tags: ['33 Nutrients', 'Amino Acids', 'Sugar Free'],
    desc: "India's most trusted nutritional syrup with 33 powerful nutrients — 12 Vitamins, 10 Minerals, and 7 Essential Amino Acids. The only nutritional syrup with Magnesium & Copper advantage, aligned with latest ICMR-NIN guidelines.",
    highlights: [
      '33 Powerful Nutrients — most comprehensive in category',
      '7 Essential Amino Acids (L-Lysine, L-Leucine, DL-Methionine & more)',
      'Magnesium & Copper advantage over all competitors',
      'Sugar-free, Mixed Fruit Flavour — 200ml',
      'As per ICMR-NIN latest guidelines',
      '18 Month Shelf Life'
    ],
    indications: [
      'Nutritional Deficiency',
      'General Weakness',
      'Fatigue & Convalescence',
      'Growth Support in Children',
      'Post-illness Recovery',
      'Immunity Building'
    ],
    nutrients: {
      vitamins: ['Vitamin A', 'Vitamin B1', 'Vitamin B2', 'Vitamin B3', 'Vitamin B5', 'Vitamin B6', 'Biotin', 'Folic Acid', 'Vitamin B12', 'Vitamin C', 'Vitamin D', 'Vitamin E'],
      minerals: ['Magnesium', 'Manganese', 'Zinc', 'Iron', 'Iodine', 'Copper', 'Potassium', 'Selenium', 'Chromium', 'Molybdenum'],
      amino: ['L-Lysine', 'L-Leucine', 'DL-Methionine', 'L-Histidine', 'L-Isoleucine', 'L-Phenylalanine', 'L-Tryptophan'],
      others: ['Choline', 'Lycopene', 'Taurine', 'Inositol']
    }
  },
  {
    id: 'wyvita_drop',
    name: 'WyVita™ Drop',
    form: 'Oral Drops',
    category: 'PED',
    catLabel: 'Pediatrics',
    range: 'wyvita',
    emoji: '💧',
    img: 'imgs/wyvita_drop.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-ped',
    composition: 'Multivitamin, Multimineral with DHA and L-Lysine',
    tags: ['DHA', 'L-Lysine', 'Brain Development'],
    desc: 'Specialized oral drops for infants and young children providing essential multivitamins, minerals, DHA for brain and eye development, and L-Lysine for healthy growth.',
    highlights: [
      'DHA for brain and eye development',
      'L-Lysine for healthy growth and immunity',
      'Essential vitamins and minerals in drop format',
      'Easy-to-administer for infants and toddlers',
      'Sugar-free formulation',
      'Precisely calibrated drop dosing'
    ],
    indications: ['Infant Nutritional Support', 'Brain Development', 'Growth Deficiency', 'Immune System Building', 'Vitamin & Mineral Gaps']
  },
  {
    id: 'wyvita_tablet',
    name: 'WyVita™ Tablet',
    form: 'Tablet',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'wyvita',
    emoji: '💊',
    img: 'imgs/wyvita_tablet.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'Multivitamin, Multimineral with Grape Seed Extract Tablets',
    tags: ['22 Nutrients', '100% RDA', 'Grape Seed Extract'],
    desc: 'Best-in-class multivitamin tablet with 22 powerful nutrients at 100% RDA. Features Grape Seed Extract with ORAC Value 1,08,130 — surpassing all competing brands with 9 vitamins, 9 minerals, and 4 antioxidants.',
    highlights: [
      '22 Powerful Nutrients — highest in its category',
      '100% RDA for all vitamins and minerals',
      'Grape Seed Extract ORAC Value: 1,08,130',
      'Pure, pharma-grade, stabilized nutrients',
      'Separately coated for maximum bioavailability',
      'WHO-GMP Certified plant · 18 Month Expiry'
    ],
    indications: ['Nutritional Deficiency', 'Fatigue', 'Convalescence', 'Diabetes Management', 'Hypertension Support', 'General Weakness'],
    nutrients: {
      vitamins: ['Vit A 900mcg', 'Vit C 75mg', 'Vit D 15mcg', 'Vit E 10mg', 'B1 1.4mg', 'B2 1.1mg', 'B3 18mg', 'B5 5mg', 'B6 1.3mg', 'B7 40mg', 'B9 200mcg', 'B12 1mcg'],
      minerals: ['Chromium 200mcg', 'Zinc 11mg', 'Selenium 55mcg', 'Iodine 50mcg'],
      others: ['Grape Seed Extract (ORAC 1,08,130)', 'Antioxidant Blend']
    }
  },
  {
    id: 'wyvitad3',
    name: 'WyVita D3™',
    form: 'Softgel Capsule',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'wyvita',
    emoji: '☀️',
    img: 'imgs/wyvitad3.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'Cholecalciferol 60,000 IU Softgel Capsules',
    tags: ['Vitamin D3', '60K IU', 'Bone Health'],
    desc: 'High-quality Cholecalciferol 60,000 IU softgel capsules to achieve and maintain optimum Vitamin D levels. Superior accuracy and bioavailability — the trusted choice for Vitamin D deficiency.',
    highlights: [
      '60,000 IU Cholecalciferol per capsule',
      'High Quality · Better Accuracy formulation',
      'Optimizes bone health and calcium absorption',
      'Reduces cardiometabolic disorders',
      'Essential during pregnancy and lactation',
      'Builds immunity and immune function'
    ],
    indications: ['Vitamin D Deficiency', 'Bone Health & Osteoporosis', 'Calcium Absorption', 'Pregnancy Support', 'Immunity Building', 'Cardiometabolic Disorders']
  },
  {
    id: 'calxt',
    name: 'WyVita CAL-XT™',
    form: 'Tablet · 5-in-1',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'wyvita',
    emoji: '🤰',
    img: 'imgs/calxt.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'Calcium Carbonate 1250mg + Vitamin D3 2000 IU + Methylcobalamin 1500mcg + L-Methylfolate Calcium 1000mcg + Pyridoxal-5-Phosphate 20mg Tablets',
    tags: ['Pregnancy', '5-in-1', 'Therapeutic Dose'],
    desc: 'The definitive 5-in-1 pregnancy supplement at therapeutic doses — designed specifically for pregnancy and lactation. Lowers risk of adverse gestational outcomes and improves maternal & foetal bone mass.',
    highlights: [
      '5-in-1 tablet with full therapeutic doses',
      'Calcium Carbonate 1250mg for bone health',
      'Methylcobalamin 1500mcg — active B12 form',
      'L-Methylfolate 1000mcg — active, superior folate',
      'Pyridoxal-5-Phosphate 20mg — active B6 form',
      'Lowers risk of adverse gestational outcomes'
    ],
    indications: ['Pregnancy', 'Lactation', 'Maternal Bone Health', 'Foetal Development', 'Gestational Nutritional Deficiency', 'Neural Tube Defect Prevention'],
    nutrients: {
      vitamins: ['Vitamin D3 2000 IU', 'Methylcobalamin 1500 mcg', 'L-Methylfolate Calcium 1000 mcg', 'Pyridoxal-5-Phosphate 20 mg'],
      minerals: ['Calcium Carbonate 1250 mg']
    }
  },

  /* ─── DIGIRITE RANGE ─── */
  {
    id: 'digirite_syrup',
    name: 'Digirite™ Syrup',
    form: 'Syrup · 200ml · Sugar Free',
    category: 'PED',
    catLabel: 'Pediatrics',
    range: 'other',
    emoji: '🌿',
    img: 'imgs/digirite_syrup.png',
    headerClass: 'pcard-header-dige',
    badgeClass: 'badge-ped',
    composition: 'Pepsin 10mg + Fungal Diastase 50mg + Dil Oil 2mg + Caraway Oil 2mg + Anise Oil 2mg + Simethicone 40mg per 5ml',
    tags: ['5 Enzymes', 'Sugar Free', 'Indigestion'],
    desc: "Hits indigestion the tastiest way! 5 digestive enzymes in a 200ml sugar-free, mixed fruit flavoured syrup. Fungal Diastase digests granular starch over a wide range of pH; Pepsin breaks down complex proteins.",
    highlights: [
      '5 digestive enzyme combination in one syrup',
      'Fungal Diastase — digests starch across wide pH range',
      'Pepsin — breaks down complex proteins effectively',
      'Essential digestive oils: Dil, Caraway, Anise',
      'Simethicone 40mg for gas and bloating relief',
      'Sugar-free · 200ml · Economical pricing'
    ],
    indications: ['Indigestion', 'Functional Dyspepsia', 'Bloating & Flatulence', 'Post-meal Discomfort', 'Gastric Distension']
  },
  {
    id: 'digirite_drop',
    name: 'Digirite™ Drop',
    form: 'Oral Drops',
    category: 'PED',
    catLabel: 'Pediatrics',
    range: 'other',
    emoji: '🔬',
    img: 'imgs/digirite_drop.png',
    headerClass: 'pcard-header-dige',
    badgeClass: 'badge-ped',
    composition: 'Pepsin 10mg + Fungal Diastase 50mg + Dil Oil 2mg + Caraway Oil 2mg + Anise Oil 2mg + Simethicone 40mg Drops',
    tags: ['Infant Digestion', 'Colic', 'Drops'],
    desc: 'Digestive enzyme drops formulated for infants and young children — addressing colic, bloating, and digestive discomfort in the most vulnerable patients with precision dosing.',
    highlights: [
      'Infant-safe enzyme formulation',
      'Fungal Diastase for efficient starch digestion',
      'Simethicone for effective infant colic and gas relief',
      'Essential herbal oils for digestive comfort',
      'Easy-to-measure drop format for precise dosing',
      'Sugar-free — safe for infants'
    ],
    indications: ['Infant Colic', 'Gas & Bloating', 'Digestive Discomfort', 'Functional Dyspepsia', 'Post-feed Regurgitation']
  },

  /* ─── APERITE ─── */
  {
    id: 'aperite',
    name: 'Aperite™ Syrup',
    form: 'Syrup',
    category: 'PED',
    catLabel: 'Pediatrics',
    range: 'other',
    emoji: '⭐',
    img: 'imgs/aperite.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-ped',
    composition: 'Tricholine Citrate 275mg + Sorbitol 70% w/v + Cyproheptadine Hydrochloride 2mg Syrup',
    tags: ['Appetite', 'Liver Protection', 'Non-Hormonal'],
    desc: 'A non-hormonal appetite stimulating agent that induces a sense of wellbeing, protects the liver, and regularizes hepato-digestive functions. Effective in patients with loss of appetite and slower rate of growth with weight.',
    highlights: [
      'Non-Hormonal Appetite Stimulating Agent',
      'Cyproheptadine: H1 antihistaminic, mild anticholinergic',
      'Tricholine Citrate: Liver protective agent',
      'Regulates Hepato-Digestive functions',
      'Effective for Alimentary Tract disturbances',
      'Induces a sense of wellbeing'
    ],
    indications: ['Loss of Appetite', 'Anorexia Nervosa', 'Weight Loss', 'Slow Growth in Children', 'Nervosa Liver Disease', 'Constipation']
  },

  /* ─── PANDOFINE RANGE ─── */
  {
    id: 'pandofine40',
    name: 'Pandofine 40™',
    form: 'Tablet',
    category: 'GP',
    catLabel: 'General Physician',
    range: 'pandofine',
    emoji: '🟦',
    img: 'imgs/pandofine40.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-gp',
    composition: 'Pantoprazole 40mg Tablet',
    tags: ['PPI', 'Gastritis', 'GERD'],
    desc: 'The most trusted proton pump inhibitor — Pantoprazole 40mg with >95% Patient Satisfaction Quotient. Safe as placebo for 3 years. The #TRUSTED choice for APD patients.',
    highlights: [
      '>95% Patient Satisfaction Quotient (PSQ)',
      'Safe as placebo for 3 consecutive years',
      'For APD patients aged 40+ with comorbidity',
      'Excellent safety and efficacy profile',
      '#TRUSTED across gastroenterology practice',
      'Broad coverage — gastritis to peptic ulcer'
    ],
    indications: ['Gastritis', 'GERD', 'Peptic Ulcer Disease', 'Acid Peptic Disease', 'Heartburn', 'Zollinger-Ellison Syndrome']
  },
  {
    id: 'pandofinedsr',
    name: 'Pandofine DSR™',
    form: 'Gastro-Resistant Capsule',
    category: 'GP',
    catLabel: 'General Physician',
    range: 'pandofine',
    emoji: '🔵',
    img: 'imgs/pandofinedsr.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-gp',
    composition: 'Pantoprazole 40mg + Domperidone 30mg SR Gastro Resistant Capsule',
    tags: ['GERD', 'SOS Benefits', 'Prokinetic'],
    desc: 'Feel the difference with SOS Benefits — Stability, Optimal Absorption, Superior Release. Barrier-coated pellets with 100% protection from heat and water vapour. Uniform sized and colored pellets prevent dose dumping.',
    highlights: [
      'Barrier Coating — 100% protection from heat & moisture',
      'Uniform Sized and Colored Pantoprazole Pellets',
      'Sustained Release Domperidone pellets',
      'High Speed Pantoprazole + Delayed Speed Domperidone',
      'Prevents dose dumping and non-uniform absorption',
      'Superior stability vs. competitor brands'
    ],
    indications: ['GERD', 'Gastroparesis', 'Reflux Esophagitis', 'Nausea with Acid Disorders', 'Functional Dyspepsia', 'Delayed Gastric Emptying']
  },
  {
    id: 'pandofinels',
    name: 'Pandofine LS™',
    form: 'SR Capsule',
    category: 'GP',
    catLabel: 'General Physician',
    range: 'pandofine',
    emoji: '🟩',
    img: 'imgs/pandofinels.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-gp',
    composition: 'Pantoprazole 40mg + Levosulpiride 75mg SR Capsule',
    tags: ['GERD', 'Dyspepsia', 'Prokinetic'],
    desc: 'Revives Motility, Controls Acidity — PPI with prokinetic combination that reduces the risk of SIBO by enhancing intestinal motility (P-value 0.018). Pantoprazole binds both 813 & 822 Cysteine sites for superior acid suppression.',
    highlights: [
      'PPI + Prokinetic reduces SIBO risk (P-value = 0.018)',
      'Pantoprazole binds both 813 & 822 Cysteine sites',
      'Higher acid suppression vs other PPIs',
      'Levosulpiride: most preferred prokinetic in India',
      'Ideal for GERD with functional dyspepsia',
      'SR capsule for prolonged, sustained action'
    ],
    indications: ['GERD with Dyspepsia', 'Functional Dyspepsia', 'Delayed Gastric Emptying', 'SIBO Prevention', 'Reflux with Motility Issues']
  },
  {
    id: 'pandofineo',
    name: 'Pandofine O™',
    form: 'Tablet',
    category: 'GP',
    catLabel: 'General Physician',
    range: 'pandofine',
    emoji: '🟨',
    img: 'imgs/pandofineo.png',
    headerClass: 'pcard-header-ped',
    badgeClass: 'badge-gp',
    composition: 'Pantoprazole 40mg + Ondansetron 4mg Tablet',
    tags: ['Nausea', 'Vomiting', 'GERD'],
    desc: '...cool down heartburn. Chemically the most stable PPI combined with Ondansetron for complete management of hyperacidity associated nausea and vomiting. Pantoprazole is more stable in higher pH conditions vs other PPIs.',
    highlights: [
      'Pantoprazole: chemically most stable PPI',
      'More stable in higher pH conditions',
      'Ondansetron: manages nausea/vomiting centrally',
      'Complete solution for hyperacidity + nausea',
      'Trusted choice in Gastric Ulcer management',
      'Effective for vomiting with acid peptic disorders'
    ],
    indications: ['Hyperacidity with Nausea & Vomiting', 'GERD with Vomiting', 'Gastric Ulcer', 'Chronic Acute Gastritis', 'Acid Peptic Disorders']
  },

  /* ─── EVEELITE RANGE ─── */
  {
    id: 'eveelite',
    name: 'EveElite™',
    form: 'Vaginal Suppository',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'eveelite',
    emoji: '🌸',
    img: 'imgs/eveelite.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'Boric Acid + Aloe Vera + Tea Tree Oil Vaginal Tablet Suppository',
    tags: ['Vaginal Health', 'pH Balance', 'Natural'],
    desc: 'Natural and gentle solution for her intimate health — addressing the root cause of yeast infections. Supports vaginal health & pH balance, helps eliminate itching & vaginal odour, promotes healthy vaginal yeast balance.',
    highlights: [
      'Boric Acid + Aloe Vera + Tea Tree Oil formula',
      'Supports vaginal health and pH balance',
      'Helps eliminate itching and vaginal odour',
      'Promotes healthy vaginal yeast balance',
      'Natural way to balance vaginal flora',
      'Usage: 1 tablet vaginally, 30 min before bedtime'
    ],
    indications: ['Vaginal Yeast Infections (Candida)', 'Vaginal Itching & Burning', 'Vaginal Odour', 'Vaginal Discharge', 'pH Imbalance', 'Minor Bacterial Infections']
  },
  {
    id: 'eveelitewash',
    name: 'EveElite Wash™',
    form: 'Intimate Wash · 100ml',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'eveelite',
    emoji: '💧',
    img: 'imgs/eveelitewash.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'pH 3.5 Female Hygiene Wash — Unique formula of Lactic Acid for External Intimate Cleansing and pH Balancing · Liquid Wash',
    tags: ['pH 3.5', 'Lactic Acid', 'Expert Hygiene'],
    desc: 'Expert Intimate Hygiene — pH 3.5 liquid wash uniquely formulated with Lactic Acid to maintain the ideal acidic vaginal environment for healthy flora. Significantly lower pH than water and soap for optimal intimate care.',
    highlights: [
      'pH 3.5 — clinically ideal vaginal pH',
      'Unique Lactic Acid formula for pH maintenance',
      'Supports and balances healthy vaginal flora',
      'Provides rapid relief from itching and irritation',
      'Soothes vaginal soft tissue gently',
      '100ml convenient and hygienic bottle'
    ],
    indications: ['Daily Intimate Hygiene', 'pH Maintenance', 'Vaginal Odour Prevention', 'Infection Prevention', 'Post-Menstrual Hygiene']
  },
  {
    id: 'eveeliteFCM',
    name: 'EveElite FCM™',
    form: 'Injection · 500mg/10ml',
    category: 'GYN',
    catLabel: 'Gynecology',
    range: 'eveelite',
    emoji: '💉',
    img: 'imgs/eveeliteFCM.png',
    headerClass: 'pcard-header-gyn',
    badgeClass: 'badge-gyn',
    composition: 'Ferric Carboxymaltose Injection 500mg/10ml — For IV Injection/Infusion. Do Not Refrigerate.',
    tags: ['IDA', 'Anemia', '100% Pure Iron'],
    desc: 'Essential Iron... Delivered Directly. 100% Pure Ferric Iron with 100% assay purity. Safe and effective correction of IDA caused by chronic AUB within 6 weeks — 36% Hb rise, 4x Ferritin rise, 2x Serum Iron rise.',
    highlights: [
      '100% Pure Ferric Iron (100% Assay w/w)',
      'Significant Hb Rise: 36% increase',
      'Ferritin Rise: 4x improvement',
      'Serum Iron Rise: 2x improvement',
      'Post-Partum Anemia: 91.4% achieved >12 g/dL',
      'Safe correction in 6 weeks for AUB-related IDA'
    ],
    indications: ['Iron Deficiency Anemia (IDA)', 'Abnormal Uterine Bleeding (AUB)', 'Post-Partum Anemia', 'Moderate to Severe Anemia', 'Pregnancy-related IDA', 'Iron Replacement Therapy']
  },

  /* ─── CORTIRITE ─── */
  {
    id: 'cortirite',
    name: 'Cortirite-6™',
    form: 'Tablet',
    category: 'GP',
    catLabel: 'General Physician',
    range: 'other',
    emoji: '🎯',
    img: 'imgs/cortirite.png',
    headerClass: 'pcard-header-gp',
    badgeClass: 'badge-gp',
    composition: 'Deflazacort 6mg Tablets',
    tags: ['Corticosteroid', 'Anti-inflammatory', 'Targeted'],
    desc: 'Safe & Superior Corticosteroid therapy with targeted action. Deflazacort 6mg — excellent antiallergic and anti-inflammatory agent. Less diabetogenic than Prednisolone. Produces significant action in the shortest period of time.',
    highlights: [
      'Excellent Antiallergic & Anti-Inflammatory action',
      'Significant action in shortest period of time',
      'Less Diabetogenic than Prednisolone',
      'Well absorbed and well tolerated',
      'Safe in severe allergic reactions',
      'Targeted action with proven clinical efficacy'
    ],
    indications: ['Severe Allergic Reactions', 'Inflammatory Conditions', 'Allergic Asthma', 'Rheumatic Disorders', 'Autoimmune Conditions', 'Acute Skin Disorders']
  }
];

/* ─── FEATURED IDs ─── */
window.FEATURED_IDS = [
  'wyvita_syrup', 'wyvita_tablet', 'calxt', 'digirite_syrup', 'aperite', 'eveeliteFCM'
];

/* ─── HELPERS ─── */
window.getProduct = (id) => window.PRODUCTS.find(p => p.id === id);
window.getByCategory = (cat) => window.PRODUCTS.filter(p => p.category === cat);
window.getByRange = (range) => window.PRODUCTS.filter(p => p.range === range);