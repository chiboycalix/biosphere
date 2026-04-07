// ============================================================
// systemsData.js — Human Body Systems Dataset
// ============================================================

export const bodySystemsData = [
  {
    id: "circulatory",
    name: "Circulatory System",
    emoji: "❤️",
    color: "#ef4444",
    description: "The cardiovascular system is a closed-loop transport network that delivers oxygen, nutrients, and hormones to every cell while removing carbon dioxide and metabolic waste. The heart beats ~100,000 times/day, pumping ~5 liters of blood per minute at rest.",
    stats: [
      { value: "100,000", label: "Heartbeats/Day" },
      { value: "60,000 mi", label: "Vessel Length" },
      { value: "5 L/min", label: "Cardiac Output" }
    ],
    organs: [
      { name: "Heart", role: "Pumps blood through the body; beats 60–100 times per minute", svgId: "heart" },
      { name: "Arteries", role: "Carry oxygenated blood away from the heart under high pressure", svgId: "arteries" },
      { name: "Veins", role: "Return deoxygenated blood to the heart; contain valves to prevent backflow", svgId: "veins" },
      { name: "Capillaries", role: "Microscopic vessels where oxygen and nutrient exchange with tissues occurs", svgId: null },
      { name: "Blood", role: "Contains red blood cells (O₂ transport), white blood cells (immunity), and platelets", svgId: null },
      { name: "Spleen", role: "Filters old red blood cells and stores immune cells", svgId: "spleen" }
    ],
    funFact: "Your blood vessels, laid end to end, would circle Earth 2.5 times."
  },
  {
    id: "respiratory",
    name: "Respiratory System",
    emoji: "🫁",
    color: "#3b82f6",
    description: "The respiratory system exchanges gases between the body and the environment — inhaling O₂ for cellular respiration and exhaling CO₂ waste. The lungs have ~500 million alveoli, providing ~70 m² of gas exchange surface — roughly the size of a tennis court.",
    stats: [
      { value: "500M", label: "Alveoli" },
      { value: "70 m²", label: "Surface Area" },
      { value: "20,000", label: "Breaths/Day" }
    ],
    organs: [
      { name: "Lungs", role: "Site of gas exchange between air and blood; left lung has 2 lobes, right has 3", svgId: "lungs" },
      { name: "Trachea", role: "Windpipe; cartilage rings keep it open; cilia move mucus upward", svgId: "trachea" },
      { name: "Bronchi & Bronchioles", role: "Branching airways that distribute air throughout the lung tissue", svgId: null },
      { name: "Alveoli", role: "Microscopic air sacs with very thin walls for rapid O₂/CO₂ diffusion", svgId: null },
      { name: "Diaphragm", role: "Dome-shaped muscle that drives breathing by contracting and relaxing", svgId: "diaphragm" },
      { name: "Nasal Passages", role: "Filter, warm, and humidify incoming air; lined with mucus and cilia", svgId: null }
    ],
    funFact: "A single breath cycle (inhale + exhale) takes about 4 seconds at rest."
  },
  {
    id: "digestive",
    name: "Digestive System",
    emoji: "🍽️",
    color: "#f59e0b",
    description: "The digestive system breaks down food into absorbable nutrients through mechanical and chemical digestion, then absorbs them into the bloodstream. The small intestine alone is ~6 meters long and lined with microvilli that create ~200 m² of absorptive surface.",
    stats: [
      { value: "9 m", label: "GI Length" },
      { value: "200 m²", label: "Absorptive Area" },
      { value: "1.5 L", label: "Saliva/Day" }
    ],
    organs: [
      { name: "Mouth", role: "Mechanical digestion (chewing) and amylase begins starch breakdown in saliva", svgId: null },
      { name: "Esophagus", role: "Muscular tube that propels food to stomach via peristalsis", svgId: "esophagus" },
      { name: "Stomach", role: "Churns food with HCl (pH 2) and pepsin to create chyme; kills most bacteria", svgId: "stomach" },
      { name: "Small Intestine", role: "~6 m of nutrient absorption; villi and microvilli maximize surface area", svgId: "small-intestine" },
      { name: "Large Intestine", role: "Absorbs remaining water; houses 100 trillion gut microbiome bacteria", svgId: "large-intestine" },
      { name: "Liver", role: "Produces bile for fat digestion; detoxifies blood; stores glycogen", svgId: "liver" },
      { name: "Pancreas", role: "Produces digestive enzymes and bicarbonate; also makes insulin and glucagon", svgId: "pancreas" }
    ],
    funFact: "Your gut microbiome — ~100 trillion bacteria — collectively weighs about 1.5 kg."
  },
  {
    id: "nervous",
    name: "Nervous System",
    emoji: "🧠",
    color: "#8b5cf6",
    description: "The nervous system is the body's electrical signaling network, coordinating all voluntary and involuntary responses. The brain contains ~86 billion neurons forming ~100 trillion synapses. Nerve signals travel at speeds up to 120 m/s along myelinated axons.",
    stats: [
      { value: "86B", label: "Neurons" },
      { value: "100 trillion", label: "Synapses" },
      { value: "120 m/s", label: "Signal Speed" }
    ],
    organs: [
      { name: "Brain", role: "Central processing unit; ~1.4 kg; consumes 20% of body's energy despite being 2% of body weight", svgId: "brain" },
      { name: "Spinal Cord", role: "Highway between brain and body; also controls reflex arcs independently", svgId: "spinal-cord" },
      { name: "Neurons", role: "Specialized cells that transmit electrical signals; axons can be up to 1 m long (sciatic nerve)", svgId: null },
      { name: "Peripheral Nerves", role: "Bundles of axons connecting CNS to muscles and sensory organs throughout the body", svgId: null },
      { name: "Cerebellum", role: "Coordinates movement and balance; contains ~80% of the brain's neurons", svgId: null },
      { name: "Hypothalamus", role: "Regulates temperature, hunger, thirst, sleep, and hormonal release", svgId: null }
    ],
    funFact: "The human brain generates about 12–25 watts of electrical power — enough to power an LED light bulb."
  },
  {
    id: "skeletal",
    name: "Skeletal System",
    emoji: "🦴",
    color: "#e2f0eb",
    description: "The skeletal system provides mechanical support, protects organs, enables movement, produces blood cells, and stores minerals. Adults have 206 bones, but newborns have ~270 because many fuse during development. Bone is stronger than concrete by weight.",
    stats: [
      { value: "206", label: "Bones (Adult)" },
      { value: "2M/s", label: "RBCs Produced" },
      { value: "30%", label: "Body's Calcium" }
    ],
    organs: [
      { name: "Bones", role: "Provide structural support; cortical bone outside, trabecular (spongy) bone inside", svgId: "skeleton" },
      { name: "Bone Marrow", role: "Red marrow produces 2 million red blood cells every second", svgId: null },
      { name: "Cartilage", role: "Covers joint surfaces to reduce friction; forms ears, nose, and intervertebral discs", svgId: null },
      { name: "Tendons", role: "Connect muscle to bone; made of dense collagen fibers", svgId: null },
      { name: "Ligaments", role: "Connect bone to bone; stabilize joints", svgId: null },
      { name: "Joints", role: "Points where bones meet; synovial fluid lubricates movable joints", svgId: null }
    ],
    funFact: "Bone is a composite material — collagen provides flexibility, hydroxyapatite (calcium phosphate mineral) provides hardness. The combination makes it tougher than either component alone."
  },
  {
    id: "immune",
    name: "Immune System",
    emoji: "🛡️",
    color: "#10b981",
    description: "The immune system is the body's multi-layered defense against pathogens, abnormal cells, and foreign substances. It distinguishes 'self' from 'non-self' using molecular recognition, and remembers past infections to mount faster responses upon re-exposure (immunological memory).",
    stats: [
      { value: "2B+", label: "Antibody Types" },
      { value: "2 trillion", label: "Lymphocytes" },
      { value: "15%", label: "Blood is WBCs" }
    ],
    organs: [
      { name: "White Blood Cells", role: "Diverse cell types that patrol, attack, and coordinate the immune response", svgId: null },
      { name: "Lymph Nodes", role: "Filter lymph fluid; sites where B and T cells activate against pathogens", svgId: "lymph" },
      { name: "Thymus", role: "Where T-cells mature and learn to distinguish self from non-self", svgId: "thymus" },
      { name: "Spleen", role: "Filters blood; removes old RBCs; houses immune cells for rapid response", svgId: "spleen" },
      { name: "Bone Marrow", role: "Produces all blood cells including B cells which migrate to lymphoid tissue", svgId: null },
      { name: "Antibodies", role: "Y-shaped proteins made by B cells that neutralize specific pathogens", svgId: null }
    ],
    funFact: "Your immune system can theoretically generate over 10 billion unique antibody sequences — far more than the number of species of pathogens that exist."
  },
  {
    id: "endocrine",
    name: "Endocrine System",
    emoji: "🔬",
    color: "#f472b6",
    description: "The endocrine system uses chemical messengers (hormones) secreted into the bloodstream to regulate metabolism, growth, reproduction, sleep, mood, and nearly every long-term body process. Hormones work at extraordinarily low concentrations — a few picograms per milliliter of blood.",
    stats: [
      { value: "50+", label: "Hormones" },
      { value: "pg/mL", label: "Working Conc." },
      { value: "8 glands", label: "Major Glands" }
    ],
    organs: [
      { name: "Pituitary Gland", role: "\"Master gland\" — controls all other endocrine glands; size of a pea", svgId: "pituitary" },
      { name: "Hypothalamus", role: "Links nervous and endocrine systems; controls pituitary via releasing hormones", svgId: null },
      { name: "Thyroid Gland", role: "Regulates metabolism with T3 and T4 hormones; shaped like a butterfly", svgId: "thyroid" },
      { name: "Adrenal Glands", role: "Produce cortisol (stress), aldosterone (blood pressure), and adrenaline (fight-or-flight)", svgId: "adrenal" },
      { name: "Pancreas", role: "Produces insulin (lowers glucose) and glucagon (raises glucose) from islets of Langerhans", svgId: "pancreas" },
      { name: "Gonads (Ovaries/Testes)", role: "Produce sex hormones: estrogen, progesterone (ovaries); testosterone (testes)", svgId: null }
    ],
    funFact: "Adrenaline (epinephrine) can begin altering heart rate and blood flow within 1–2 seconds of release — one of the fastest hormonal responses in the body."
  },
  {
    id: "muscular",
    name: "Muscular System",
    emoji: "💪",
    color: "#fb923c",
    description: "The muscular system enables all body movement — from voluntary locomotion to involuntary heartbeat and digestion. The body has ~600 named muscles in three types: skeletal (voluntary), cardiac (involuntary, heart), and smooth (involuntary, gut walls and blood vessels).",
    stats: [
      { value: "600+", label: "Muscles" },
      { value: "40%", label: "Body Weight" },
      { value: "3 types", label: "Muscle Types" }
    ],
    organs: [
      { name: "Skeletal Muscles", role: "Voluntary muscles that attach to bones via tendons; enable all deliberate movement", svgId: "muscles" },
      { name: "Cardiac Muscle", role: "Involuntary; forms the heart wall (myocardium); never fatigues; synchronized by gap junctions", svgId: null },
      { name: "Smooth Muscle", role: "Lines organs and blood vessels; controls digestion, blood pressure, breathing airways", svgId: null },
      { name: "Sarcomeres", role: "Structural units of muscle contraction — actin and myosin filaments that slide past each other", svgId: null },
      { name: "Myosin", role: "Motor protein that pulls actin filaments, generating the force of contraction", svgId: null },
      { name: "Neuromuscular Junction", role: "Where a motor neuron meets a muscle fiber; acetylcholine triggers muscle action potential", svgId: null }
    ],
    funFact: "The hardest-working muscle in your body is the heart — it never takes a break, beating ~3 billion times over an average lifespan."
  }
];
