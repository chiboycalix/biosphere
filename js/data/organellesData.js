// ============================================================
// organellesData.js — Complete Cell Organelle Dataset
// Modeled after Zperiod's elementsData.js structure
// ============================================================

export const organellesData = [
  // ─── GENETIC CONTROL ────────────────────────────────────────
  {
    id: 1,
    symbol: "Nu",
    name: "Nucleus",
    category: "control",
    found: "both",
    size: "5–10 µm diameter",
    analogy: { emoji: "🏛️", title: "City Hall", body: "The nucleus is the command center of the cell — like a city hall that holds all the blueprints (DNA) and issues all major orders for running the city (cell)." },
    description: "The nucleus is the largest organelle in most eukaryotic cells and serves as the control center. It houses the cell's genetic material (DNA) and coordinates activities like growth, metabolism, protein synthesis, and cell division.",
    functions: [
      "Stores and protects the cell's DNA",
      "Controls gene expression and protein production",
      "Replicates DNA before cell division",
      "Contains the nucleolus, which manufactures ribosomal RNA",
      "Regulates the cell cycle and apoptosis"
    ],
    facts: [
      "The nucleus was the first organelle to be discovered — Robert Brown identified it in plant cells in 1831.",
      "The human genome contains ~3.2 billion base pairs packed into a nucleus just 6 micrometers wide.",
      "DNA in a single human cell, if stretched out, would be about 2 meters long.",
      "The nucleus communicates with the cytoplasm through ~3,000–4,000 nuclear pore complexes."
    ],
    discoveredBy: "Robert Brown",
    discoveredYear: 1831,
    keywords: ["DNA", "gene expression", "cell division", "chromatin"]
  },
  {
    id: 2,
    symbol: "Nl",
    name: "Nucleolus",
    category: "control",
    found: "both",
    size: "1–3 µm diameter",
    analogy: { emoji: "🏭", title: "Ribosome Factory", body: "The nucleolus is a factory within the city hall — it's the specialized department that manufactures the machinery (ribosomes) used throughout the city (cell)." },
    description: "A dense, membrane-less structure within the nucleus, the nucleolus is the site of ribosomal RNA (rRNA) synthesis and ribosome assembly. Cells with high protein production demands often have large, prominent nucleoli.",
    functions: [
      "Transcribes ribosomal RNA (rRNA) genes",
      "Assembles ribosomal subunits (small 40S and large 60S)",
      "Exports pre-ribosomal particles to the cytoplasm",
      "Responds to cellular stress signals",
      "Participates in cell cycle regulation"
    ],
    facts: [
      "The nucleolus disappears during cell division and reforms after chromosomes segregate.",
      "A cell can have one or several nucleoli depending on its metabolic activity.",
      "Cancer cells often have enlarged nucleoli because they produce proteins rapidly.",
      "The nucleolus has no surrounding membrane — it's a phase-separated condensate held together by RNA–protein interactions."
    ],
    discoveredBy: "Felice Fontana",
    discoveredYear: 1774,
    keywords: ["rRNA", "ribosome assembly", "transcription"]
  },
  {
    id: 3,
    symbol: "NE",
    name: "Nuclear Envelope",
    category: "control",
    found: "both",
    size: "~40 nm thick double membrane",
    analogy: { emoji: "🛡️", title: "City Walls & Gates", body: "The nuclear envelope is the fortified walls around the city hall. The nuclear pores are the guarded gates that strictly control what gets in (proteins, enzymes) and what goes out (mRNA, ribosome subunits)." },
    description: "The nuclear envelope is a double lipid bilayer that surrounds and protects the nucleus. It is perforated by nuclear pore complexes that selectively regulate transport between the nucleus and cytoplasm.",
    functions: [
      "Physically separates nuclear contents from the cytoplasm",
      "Regulates transport of molecules via nuclear pore complexes",
      "Provides attachment points for chromatin organization",
      "Connected to the rough endoplasmic reticulum on its outer layer",
      "Disassembles and reforms during cell division"
    ],
    facts: [
      "Each nuclear pore complex is made of ~120 proteins and weighs ~120 megadaltons — one of the largest protein structures in the cell.",
      "A nucleus can have 2,000–5,000 nuclear pores.",
      "Up to 1,000 molecules can transit a single nuclear pore per second.",
      "The inner nuclear membrane is lined by the nuclear lamina — a meshwork of intermediate filaments that gives the nucleus its shape."
    ],
    discoveredBy: "Hartmann & Stier",
    discoveredYear: 1914,
    keywords: ["nuclear pore", "transport", "double membrane", "lamina"]
  },
  {
    id: 4,
    symbol: "Cr",
    name: "Chromatin",
    category: "control",
    found: "both",
    size: "~2 nm fiber, compacts to ~700 nm",
    analogy: { emoji: "📚", title: "Filing System", body: "Chromatin is like the filing system inside city hall — DNA (documents) wrapped around histone proteins (file folders), organized as either open files (euchromatin, active genes) or tightly packed archives (heterochromatin, silenced genes)." },
    description: "Chromatin is the complex of DNA and histone proteins found within the nucleus. It controls gene accessibility and expression by switching between condensed (heterochromatin) and relaxed (euchromatin) states.",
    functions: [
      "Packages ~2 m of DNA into a nucleus just 6 µm wide",
      "Regulates gene expression through chromatin remodeling",
      "Condenses into visible chromosomes before cell division",
      "Protects DNA from damage and entanglement",
      "Histones carry epigenetic marks (acetylation, methylation) that tune gene activity"
    ],
    facts: [
      "Chromatin packaging involves 146 base pairs of DNA wrapped ~1.65 times around an octamer of 8 histone proteins, forming a nucleosome.",
      "If you unraveled all the DNA from all cells in a human body and laid it end to end, it would reach the Sun and back ~300 times.",
      "Epigenetic marks on histones can be inherited by daughter cells and even across generations.",
      "Chromatin accessibility is a key target in cancer therapy — many drugs work by altering histone modifications."
    ],
    discoveredBy: "Walther Flemming",
    discoveredYear: 1882,
    keywords: ["DNA", "histone", "epigenetics", "chromosome", "nucleosome"]
  },

  // ─── PROTEIN PROCESSING ─────────────────────────────────────
  {
    id: 5,
    symbol: "Rb",
    name: "Ribosome",
    category: "processing",
    found: "both",
    size: "~25 nm diameter",
    analogy: { emoji: "🔩", title: "Protein Assembly Robot", body: "Ribosomes are the assembly robots on the factory floor — they read the instruction tape (mRNA) and snap amino acid pieces together into complete protein machines." },
    description: "Ribosomes are molecular machines that translate messenger RNA (mRNA) into protein. They consist of two subunits (large and small) made of RNA and protein. Cells can contain millions of ribosomes — the more protein a cell produces, the more ribosomes it needs.",
    functions: [
      "Reads mRNA codons in the 5' → 3' direction",
      "Catalyzes peptide bond formation between amino acids (peptidyl transferase activity)",
      "Works with tRNA molecules that carry amino acids",
      "Free ribosomes make cytosolic proteins; ER-bound ribosomes make secreted/membrane proteins",
      "A single ribosome can add ~20 amino acids per second"
    ],
    facts: [
      "Liver cells each contain about 13 million ribosomes.",
      "The ribosome's catalytic activity is carried out by RNA (rRNA), not protein — making it a ribozyme.",
      "Prokaryotic ribosomes (70S) differ slightly from eukaryotic ones (80S), which is why antibiotics can selectively kill bacteria.",
      "The 2009 Nobel Prize in Chemistry was awarded for determining the atomic structure of the ribosome."
    ],
    discoveredBy: "George Palade",
    discoveredYear: 1955,
    keywords: ["translation", "mRNA", "protein synthesis", "tRNA", "codon"]
  },
  {
    id: 6,
    symbol: "rER",
    name: "Rough ER",
    category: "processing",
    found: "both",
    size: "Extends through cell cytoplasm",
    analogy: { emoji: "🏗️", title: "Protein Processing Plant", body: "Rough ER is a processing plant where newly made proteins are immediately quality-checked, folded, and modified before they are sent for packaging and shipping." },
    description: "The rough endoplasmic reticulum (rER) is a network of membranes studded with ribosomes. Proteins destined for secretion, the plasma membrane, or the endomembrane system are synthesized here and undergo initial folding and glycosylation.",
    functions: [
      "Site of synthesis for secreted and membrane-bound proteins",
      "Folds and quality-checks newly synthesized proteins",
      "Adds initial N-linked oligosaccharides (glycosylation)",
      "Ships proteins to the Golgi apparatus in transport vesicles",
      "Produces membrane lipids"
    ],
    facts: [
      "Cells specialized in secretion — like pancreatic acinar cells (which make digestive enzymes) — are packed with rER.",
      "Misfolded proteins in the rER trigger the Unfolded Protein Response (UPR), which can cause cell death if unresolved.",
      "The rER membrane is continuous with the outer nuclear envelope.",
      "\"Rough\" refers to the ribosomes attached to its cytoplasmic face — it has a bumpy texture under electron microscopy."
    ],
    discoveredBy: "Keith Porter",
    discoveredYear: 1945,
    keywords: ["protein folding", "glycosylation", "secretory pathway", "endoplasmic reticulum"]
  },
  {
    id: 7,
    symbol: "sER",
    name: "Smooth ER",
    category: "processing",
    found: "both",
    size: "Variable, often near ER networks",
    analogy: { emoji: "⚗️", title: "Chemical Lab & Detox Center", body: "Smooth ER is the cell's chemical lab and detox center — it synthesizes lipids and steroid hormones, and processes toxins and drugs so they can be safely eliminated." },
    description: "The smooth endoplasmic reticulum lacks ribosomes and specializes in lipid synthesis, steroid hormone production, carbohydrate metabolism, and detoxification. In muscle cells, it stores calcium ions as the sarcoplasmic reticulum.",
    functions: [
      "Synthesizes phospholipids, cholesterol, and steroids",
      "Detoxifies drugs, alcohol, and metabolic byproducts (liver cells)",
      "Stores and releases calcium ions for muscle contraction",
      "Metabolizes glycogen to glucose",
      "Transports products to the Golgi via vesicles"
    ],
    facts: [
      "Liver cells are filled with smooth ER — drinking alcohol causes liver cells to rapidly multiply their smooth ER membrane to handle detox.",
      "Steroid-secreting cells (adrenal cortex, gonads) are dominated by smooth ER.",
      "The sarcoplasmic reticulum — a specialized form of smooth ER in muscle cells — releases Ca²⁺ to trigger every muscle contraction.",
      "Unlike rough ER, smooth ER appears tubular rather than sheet-like under electron microscopy."
    ],
    discoveredBy: "Keith Porter",
    discoveredYear: 1945,
    keywords: ["lipid synthesis", "detoxification", "calcium storage", "steroids"]
  },
  {
    id: 8,
    symbol: "GA",
    name: "Golgi Apparatus",
    category: "processing",
    found: "both",
    size: "1–3 µm stacked cisternae",
    analogy: { emoji: "📦", title: "Post Office & Packaging Center", body: "The Golgi apparatus is the cell's post office — it receives protein packages from the rough ER, applies finishing modifications (stamps and labels), then routes them to the correct destinations inside or outside the cell." },
    description: "The Golgi apparatus is a stacked system of membrane-bound cisternae that processes, modifies, and sorts proteins and lipids received from the ER. It is the central hub of the secretory pathway, adding sugars, cleaving signal sequences, and directing cargo to the correct cellular address.",
    functions: [
      "Receives vesicles from the rER at its cis face",
      "Modifies N-linked glycans and adds O-linked sugars",
      "Sorts proteins to lysosomes, plasma membrane, or secretory vesicles",
      "Synthesizes complex polysaccharides (e.g., in plant cell walls)",
      "Packages hormones and enzymes for secretion"
    ],
    facts: [
      "Named after Camillo Golgi, who first described it in 1898 using a silver-staining technique that won him the 1906 Nobel Prize.",
      "The Golgi has a distinct polarity: cis face receives cargo from ER, trans face dispatches it to destinations.",
      "Plant cells have many smaller Golgi stacks (dictyosomes) scattered throughout the cytoplasm.",
      "Vesicles departing the Golgi wear protein coats (COPI, COPII, clathrin) that act like zip codes to route them correctly."
    ],
    discoveredBy: "Camillo Golgi",
    discoveredYear: 1897,
    keywords: ["glycosylation", "sorting", "secretory pathway", "cisternae", "vesicles"]
  },

  // ─── ENERGY & METABOLISM ────────────────────────────────────
  {
    id: 9,
    symbol: "Mi",
    name: "Mitochondria",
    category: "energy",
    found: "both",
    size: "0.5–10 µm",
    analogy: { emoji: "⚡", title: "Power Plant", body: "Mitochondria are the cell's power plants — they burn fuel (glucose, fatty acids) through cellular respiration to generate ATP, the universal energy currency that powers almost every cellular process." },
    description: "Often called the 'powerhouse of the cell,' mitochondria perform cellular respiration — converting glucose and oxygen into ATP, CO₂, and water. They have a unique double membrane, their own circular DNA, and reproduce by binary fission, evidence of their ancient bacterial origin (endosymbiosis).",
    functions: [
      "Generates ATP via oxidative phosphorylation (up to 36–38 ATP per glucose)",
      "Runs the citric acid (Krebs) cycle in the matrix",
      "Executes programmed cell death (apoptosis)",
      "Regulates cellular calcium levels",
      "Produces heat (thermogenesis) in brown fat tissue"
    ],
    facts: [
      "A single heart muscle cell can contain over 5,000 mitochondria, taking up 40% of cell volume.",
      "Mitochondria have their own DNA (mtDNA) encoding 37 genes — inherited exclusively from the mother.",
      "The inner membrane is highly folded into cristae, dramatically increasing surface area for ATP synthesis.",
      "Mitochondria evolved from alpha-proteobacteria engulfed by a host cell ~1.5–2 billion years ago.",
      "When a mitochondrion fuses its inner membranes, a single ATP synthase molecule rotates at ~100 Hz."
    ],
    discoveredBy: "Richard Altmann",
    discoveredYear: 1890,
    keywords: ["ATP", "cellular respiration", "Krebs cycle", "endosymbiosis", "mtDNA", "cristae"]
  },
  {
    id: 10,
    symbol: "Cp",
    name: "Chloroplast",
    category: "energy",
    found: "plant",
    size: "3–10 µm length",
    analogy: { emoji: "☀️", title: "Solar Power Station", body: "Chloroplasts are solar power stations — they capture light energy from the sun and convert it into chemical energy (glucose) using carbon dioxide and water. Every food calorie you eat ultimately traces back to a chloroplast." },
    description: "Chloroplasts are double-membraned organelles in plant and algal cells that perform photosynthesis. They contain a third internal membrane system — the thylakoids — stacked into grana, where the light reactions occur. Like mitochondria, they have their own DNA and likely evolved from cyanobacteria.",
    functions: [
      "Captures photons with chlorophyll and carotenoids",
      "Runs the light reactions in thylakoid membranes (splits water, produces O₂)",
      "Performs the Calvin cycle in the stroma (fixes CO₂ into G3P)",
      "Synthesizes fatty acids and some amino acids",
      "Produces chlorophyll, starch, and some lipids for the whole plant"
    ],
    facts: [
      "A single leaf cell can contain 50–100 chloroplasts.",
      "Chloroplasts descended from cyanobacteria engulfed ~1.5 billion years ago — they still have circular DNA that encodes ~80 genes.",
      "The process that chloroplasts use to fix CO₂ (by enzyme RuBisCO) is the most abundant protein on Earth.",
      "Chloroplasts can move around in a cell to maximize or minimize light exposure.",
      "Without chloroplasts, atmospheric oxygen on Earth would disappear within a few thousand years."
    ],
    discoveredBy: "Hugo von Mohl",
    discoveredYear: 1837,
    keywords: ["photosynthesis", "chlorophyll", "Calvin cycle", "thylakoid", "grana", "stroma", "endosymbiosis"]
  },
  {
    id: 11,
    symbol: "Px",
    name: "Peroxisome",
    category: "energy",
    found: "both",
    size: "0.1–1 µm diameter",
    analogy: { emoji: "🏭", title: "Waste Treatment Facility", body: "Peroxisomes are industrial waste treatment units — they specialize in breaking down dangerous molecules like hydrogen peroxide and very long fatty acid chains that can't be handled by mitochondria." },
    description: "Peroxisomes are small, single-membrane organelles that contain oxidative enzymes. They detoxify harmful substances (especially H₂O₂, which they immediately break down with catalase) and perform beta-oxidation of very long-chain fatty acids.",
    functions: [
      "Breaks down very long-chain fatty acids (>22 carbons)",
      "Detoxifies hydrogen peroxide with catalase enzyme",
      "Synthesizes bile acids and plasmalogens",
      "Metabolizes uric acid and amino acids",
      "Participates in purine catabolism"
    ],
    facts: [
      "Defects in peroxisome biogenesis cause Zellweger syndrome, a severe developmental disorder.",
      "Peroxisomes generate their own H₂O₂ as a byproduct of oxidation but immediately destroy it — avoiding cellular damage.",
      "Unlike mitochondria and chloroplasts, peroxisomes can form by budding off the ER or by self-replication.",
      "Liver and kidney cells are especially rich in peroxisomes due to their detox roles."
    ],
    discoveredBy: "Christian de Duve",
    discoveredYear: 1967,
    keywords: ["fatty acid oxidation", "catalase", "detoxification", "hydrogen peroxide"]
  },

  // ─── TRANSPORT & STORAGE ────────────────────────────────────
  {
    id: 12,
    symbol: "Ly",
    name: "Lysosome",
    category: "transport",
    found: "both",
    size: "0.1–1.2 µm diameter",
    analogy: { emoji: "🗑️", title: "Recycling Plant", body: "Lysosomes are the cell's recycling and waste disposal system — they break down old organelles, foreign particles, and cellular debris into reusable molecular components." },
    description: "Lysosomes are membrane-bound organelles filled with ~60 hydrolytic enzymes kept at pH 4.5–5.0 (acidic). They digest cellular waste, foreign materials, and old organelles through autophagy, protecting the cell from its own digestive enzymes.",
    functions: [
      "Degrades engulfed bacteria, viruses, and debris (phagocytosis pathway)",
      "Performs autophagy — digests damaged organelles",
      "Recycles macromolecules: proteins → amino acids, lipids → fatty acids",
      "Maintains cellular quality control",
      "Releases recycled building blocks back to cytoplasm"
    ],
    facts: [
      "Lysosomal enzymes only work at acidic pH — if lysosomes rupture, the neutral cytoplasm inactivates them, preventing self-digestion.",
      "Lysosomes were discovered by Christian de Duve, who also discovered peroxisomes — he called them 'suicide bags'.",
      "Tay-Sachs disease occurs because a lysosomal enzyme (hexosaminidase A) is missing, causing GM2 ganglioside to accumulate fatally in neurons.",
      "There are ~50 different lysosomal storage disorders caused by single enzyme defects."
    ],
    discoveredBy: "Christian de Duve",
    discoveredYear: 1955,
    keywords: ["autophagy", "hydrolytic enzymes", "phagocytosis", "ph 4.5", "recycling"]
  },
  {
    id: 13,
    symbol: "Va",
    name: "Vacuole",
    category: "transport",
    found: "both",
    size: "Up to 90% of plant cell volume",
    analogy: { emoji: "🛢️", title: "Storage Tank", body: "The vacuole is a large storage tank — in plant cells it stores water to maintain turgor pressure (keeping plants rigid), along with nutrients, pigments, and waste compounds." },
    description: "Vacuoles are membrane-bound storage organelles. In plant cells, the central vacuole can occupy up to 90% of cell volume, providing turgor pressure, storing nutrients and pigments, and compartmentalizing toxic waste. Animal cells have smaller vacuoles used for temporary storage and digestion.",
    functions: [
      "Maintains turgor pressure in plant cells (prevents wilting)",
      "Stores water, ions, sugars, and organic acids",
      "Contains anthocyanins (pigments giving flowers their color)",
      "Stores waste products and toxins away from cytoplasm",
      "Controls cell size during growth by expanding with water uptake"
    ],
    facts: [
      "When a plant wilts, it's because vacuoles lose water — turgor pressure drops and cells collapse.",
      "The red/blue/purple colors of many fruits and flowers come from anthocyanin pigments stored in vacuoles.",
      "Vacuoles in some plants store calcium oxalate crystals as a defense against herbivores.",
      "Yeast vacuoles are equivalent to animal lysosomes — they're the main site of vacuolar degradation."
    ],
    discoveredBy: "Félix Dujardin",
    discoveredYear: 1835,
    keywords: ["turgor pressure", "tonoplast", "central vacuole", "water storage", "anthocyanin"]
  },
  {
    id: 14,
    symbol: "Vs",
    name: "Vesicle",
    category: "transport",
    found: "both",
    size: "30 nm – 1 µm diameter",
    analogy: { emoji: "📬", title: "Mail Delivery Van", body: "Vesicles are tiny delivery vans that shuttle cargo between organelles — carrying proteins from the ER to the Golgi, hormones from the Golgi to the cell surface, and waste to lysosomes." },
    description: "Vesicles are small, membrane-bound spheres that transport cargo throughout the cell. They bud off from donor membranes, travel along cytoskeletal tracks, and fuse with target membranes. Their protein coats (COPII, COPI, clathrin) encode their destination.",
    functions: [
      "Transports proteins from rER to Golgi (COPII vesicles)",
      "Returns Golgi-to-ER escaped proteins (COPI vesicles)",
      "Delivers proteins to lysosome or plasma membrane (clathrin-coated vesicles)",
      "Secretes hormones, neurotransmitters, and enzymes (secretory vesicles)",
      "Mediates endocytosis — bringing external material into the cell"
    ],
    facts: [
      "A single neuron can fire thousands of vesicle-fusion events per second to release neurotransmitters.",
      "SNARE proteins act like 'locks and keys' — ensuring vesicles only fuse with the correct recipient membrane.",
      "Botulinum toxin (Botox) works by cleaving SNARE proteins that release acetylcholine vesicles at nerve–muscle junctions.",
      "Exosomes are a type of extracellular vesicle released by cells — they carry signals and microRNA used in cell communication."
    ],
    discoveredBy: "George Palade",
    discoveredYear: 1952,
    keywords: ["SNARE", "COPII", "clathrin", "exocytosis", "endocytosis", "trafficking"]
  },
  {
    id: 15,
    symbol: "En",
    name: "Endosome",
    category: "transport",
    found: "both",
    size: "0.1–1 µm diameter",
    analogy: { emoji: "📥", title: "Incoming Mail Sorting Room", body: "Endosomes are the sorting room for everything the cell takes in — they receive endocytosed cargo and route it either for recycling back to the membrane or destruction in lysosomes." },
    description: "Endosomes are intracellular sorting compartments that receive cargo from the plasma membrane via endocytosis. Early endosomes sort incoming material; late endosomes (which mature into multivesicular bodies) route unneeded cargo to lysosomes for degradation.",
    functions: [
      "Receives cargo from the plasma membrane after endocytosis",
      "Sorts ligands and receptors: recycles receptors or sends them for degradation",
      "Matures from early → late endosome → multivesicular body (MVB)",
      "Fuses with lysosomes for cargo degradation",
      "Acts as a signaling platform for hormone and growth-factor receptors"
    ],
    facts: [
      "Early endosomes maintain a pH of ~6.0–6.5; late endosomes further acidify to ~5.0–5.5, helping release receptor-bound ligands.",
      "Viruses like SARS-CoV-2 hijack the endosomal system to gain entry into host cells.",
      "LDL (bad cholesterol) particles are taken up by receptor-mediated endocytosis and processed in endosomes.",
      "Multivesicular bodies fuse with the plasma membrane to release their internal vesicles as exosomes."
    ],
    discoveredBy: "Ira Mellman",
    discoveredYear: 1983,
    keywords: ["endocytosis", "sorting", "receptor recycling", "MVB", "pH gradient"]
  },

  // ─── STRUCTURAL ─────────────────────────────────────────────
  {
    id: 16,
    symbol: "CM",
    name: "Cell Membrane",
    category: "structural",
    found: "both",
    size: "~7–10 nm thick",
    analogy: { emoji: "🚧", title: "City Border with Customs", body: "The cell membrane is the city's outer border with a sophisticated customs authority — it strictly controls the import and export of everything, using protein gates, pumps, and channels to let in what's needed and keep out what's dangerous." },
    description: "The cell membrane (plasma membrane) is a fluid phospholipid bilayer embedded with proteins. It acts as a selectively permeable barrier, regulating what enters and exits the cell. The fluid mosaic model describes it as a dynamic, ever-changing structure with diffusing lipids and proteins.",
    functions: [
      "Acts as a selective barrier (semipermeable)",
      "Contains channel and carrier proteins for transport",
      "Hosts receptors for hormones, growth factors, and neurotransmitters",
      "Maintains cell shape and connects to the extracellular matrix",
      "Creates the electrochemical gradient used by neurons and muscles"
    ],
    facts: [
      "The entire surface of a human cheek cell membrane contains ~100 million phospholipid molecules.",
      "Phospholipids flip-flop across the bilayer at a rate — one molecule crosses from inner to outer leaflet about once per billion nanoseconds.",
      "Cholesterol increases membrane fluidity at low temperatures and decreases it at high temperatures — acting as a biological thermostat.",
      "The fluid mosaic model was proposed by S.J. Singer and G.L. Nicolson in 1972."
    ],
    discoveredBy: "Carl Nageli & C. Cramer",
    discoveredYear: 1855,
    keywords: ["phospholipid bilayer", "fluid mosaic", "selective permeability", "receptor", "transport protein"]
  },
  {
    id: 17,
    symbol: "Ck",
    name: "Cytoskeleton",
    category: "structural",
    found: "both",
    size: "Spans entire cytoplasm",
    analogy: { emoji: "🏗️", title: "Steel Framework", body: "The cytoskeleton is the cell's steel framework and highway system — it provides structural support, enables movement (cell locomotion, chromosome segregation), and acts as tracks for vesicle and organelle transport." },
    description: "The cytoskeleton is a dynamic network of three protein polymers: microfilaments (actin, 7 nm), intermediate filaments (10 nm), and microtubules (25 nm). Together they maintain cell shape, enable movement, anchor organelles, and form the mitotic spindle during cell division.",
    functions: [
      "Maintains and changes cell shape",
      "Enables cell migration (actin-based lamellipodia and filopodia)",
      "Forms the mitotic spindle to segregate chromosomes",
      "Serves as tracks for motor proteins (kinesin, dynein, myosin)",
      "Anchors organelles and the nucleus in position"
    ],
    facts: [
      "Actin filaments can grow and shrink within seconds, allowing rapid cell shape changes.",
      "Kinesin motor proteins 'walk' along microtubules carrying cargo — each step moves the protein ~8 nm and consumes one ATP.",
      "Intermediate filaments are the most mechanically strong component — they're made of proteins like keratin, vimentin, and neurofilaments.",
      "Taxol, a cancer drug, works by stabilizing microtubules and preventing them from depolymerizing — blocking cancer cell division."
    ],
    discoveredBy: "Keith Porter",
    discoveredYear: 1953,
    keywords: ["actin", "microtubule", "intermediate filament", "kinesin", "dynein", "mitotic spindle"]
  },
  {
    id: 18,
    symbol: "Ce",
    name: "Centriole",
    category: "structural",
    found: "animal",
    size: "~0.5 µm long, 0.2 µm wide",
    analogy: { emoji: "⚙️", title: "Mitosis Coordinator", body: "Centrioles are the specialized gear that organizes cell division — they form the centrosome, which nucleates the mitotic spindle and ensures each daughter cell receives exactly the right number of chromosomes." },
    description: "Centrioles are cylindrical structures made of 9 triplet microtubules arranged in a ring. Pairs of centrioles form the centrosome, which organizes the mitotic spindle during cell division. Centrioles also form the basal bodies of cilia and flagella.",
    functions: [
      "Forms the centrosome, the main microtubule-organizing center (MTOC)",
      "Organizes the bipolar mitotic spindle during cell division",
      "Acts as basal body that templates cilia and flagella formation",
      "Maintains spindle positioning and ensures proper chromosome segregation",
      "Helps establish cell polarity"
    ],
    facts: [
      "Centrioles are made of exactly 9 sets of triplet microtubules arranged in a 9+0 pattern.",
      "Plant cells lack centrioles but can still organize a functional mitotic spindle using acentrosomal pathways.",
      "Centrioles duplicate exactly once per cell cycle, just before DNA replication, so each daughter cell gets one centrosome.",
      "Defects in centriole number cause structural problems: extra centrioles are found in most cancer cells and may contribute to chromosome instability."
    ],
    discoveredBy: "Theodor Boveri",
    discoveredYear: 1888,
    keywords: ["centrosome", "mitotic spindle", "basal body", "cilia", "flagella", "microtubule"]
  },
  {
    id: 19,
    symbol: "CW",
    name: "Cell Wall",
    category: "structural",
    found: "plant",
    size: "Primary: 100–200 nm; Secondary: up to µm",
    analogy: { emoji: "🧱", title: "Brick Outer Wall", body: "The cell wall is like an outer brick wall around the plant cell — it provides rigid mechanical support and protection, while gaps (plasmodesmata) allow communication between neighboring cells." },
    description: "Plant cell walls are rigid structures outside the plasma membrane, composed primarily of cellulose microfibrils embedded in a matrix of hemicellulose, pectin, and structural proteins. They provide structural support, resist osmotic pressure, and protect against pathogens.",
    functions: [
      "Provides mechanical strength and rigidity",
      "Prevents cell lysis under high osmotic pressure (works with vacuolar turgor)",
      "Defines cell shape and limits cell expansion direction",
      "Filters large molecules entering/exiting the cell",
      "Act as a first line of defense against pathogens"
    ],
    facts: [
      "Cellulose is the most abundant organic polymer on Earth — all wood, cotton, and paper are primarily cellulose.",
      "The primary cell wall is flexible (allows growth); secondary cell walls are thickened with lignin for strength (wood).",
      "The middle lamella (pectin layer) glues neighboring cell walls together — it's what allows fruit to soften as pectin is degraded on ripening.",
      "Fungi have cell walls made of chitin (not cellulose) — making antifungal drugs that target chitin synthesis selectively toxic to fungi."
    ],
    discoveredBy: "Robert Hooke",
    discoveredYear: 1665,
    keywords: ["cellulose", "lignin", "pectin", "turgor", "plasmodesmata", "hemicellulose"]
  },
  {
    id: 20,
    symbol: "Pd",
    name: "Plasmodesmata",
    category: "structural",
    found: "plant",
    size: "~40–50 nm diameter channels",
    analogy: { emoji: "🚇", title: "Underground Tunnel Network", body: "Plasmodesmata are like underground subway tunnels connecting neighboring plant cells — they allow direct transport of molecules, signals, viruses, and even RNA between cells without leaving the plant's interior." },
    description: "Plasmodesmata are nanoscale membrane-lined channels that perforate plant cell walls, directly linking the cytoplasms of adjacent cells. This creates the symplast — a connected cytoplasmic network through which small molecules, signaling proteins, and even viral genomes can travel.",
    functions: [
      "Enables direct cytoplasmic continuity between adjacent cells (symplast)",
      "Transports nutrients, sugars (sucrose), and ions from cell to cell",
      "Relays developmental and stress signaling molecules",
      "Propagates viral infections (viruses like TMV use them to spread)",
      "Regulates its own permeability via callose deposition"
    ],
    facts: [
      "A single leaf cell may have 1,000–10,000 plasmodesmata connecting it to neighboring cells.",
      "Tobacco mosaic virus (TMV) encodes a movement protein that widens plasmodesmata to spread throughout the plant.",
      "Florigen, the flowering signal, travels through plasmodesmata from leaves to the shoot apex to trigger flowering.",
      "Plasmodesmata have no structural equivalent in animal cells — but gap junctions serve a similar function."
    ],
    discoveredBy: "Eduard Tangl",
    discoveredYear: 1879,
    keywords: ["symplast", "cell communication", "tobacco mosaic virus", "callose", "plant-specific"]
  },

  // ─── FLUID ENVIRONMENTS ─────────────────────────────────────
  {
    id: 21,
    symbol: "Cy",
    name: "Cytoplasm",
    category: "fluid",
    found: "both",
    size: "Entire cell interior (~1–100 µm)",
    analogy: { emoji: "🌊", title: "City Infrastructure & Medium", body: "The cytoplasm is the entire water-based medium filling the city — it dissolves chemicals, allows diffusion of signals, supports organelles, and provides the medium in which all cellular chemistry happens." },
    description: "The cytoplasm refers to all cell contents excluding the nucleus — it includes the cytosol (aqueous solution), organelles, and the cytoskeleton. It is the stage on which cellular life plays out, providing a reaction medium for thousands of simultaneous metabolic processes.",
    functions: [
      "Provides the aqueous medium for cellular reactions",
      "Houses organelles and maintains their position",
      "Contains dissolved enzymes for glycolysis and other metabolic pathways",
      "Enables cytoplasmic streaming in plant cells to distribute nutrients",
      "Acts as a buffer, maintaining appropriate ionic concentrations"
    ],
    facts: [
      "The cytoplasm is about 70% water by weight.",
      "Glycolysis — the first stage of cellular respiration — occurs entirely in the cytoplasm.",
      "The cytoplasm is not uniform — it has distinct phase-separated droplets (membraneless organelles like P-bodies and stress granules).",
      "Cytoplasmic streaming in Chara algae cells can move the cytoplasm at speeds of 80–100 µm/second."
    ],
    discoveredBy: "Rudolf von Kölliker",
    discoveredYear: 1850,
    keywords: ["cytosol", "glycolysis", "aqueous medium", "cytoplasmic streaming", "metabolic reactions"]
  },
  {
    id: 22,
    symbol: "Np",
    name: "Nucleoplasm",
    category: "fluid",
    found: "both",
    size: "Fills the nuclear interior",
    analogy: { emoji: "💧", title: "Headquarters Interior", body: "The nucleoplasm is the interior workspace of the nucleus — a viscous fluid that bathes the chromosomes, allows transcription factor mobility, and transmits signals from nuclear pores to chromatin." },
    description: "The nucleoplasm is the gel-like, aqueous interior of the nucleus. It suspends chromosomes, transcription machinery, and RNA-processing complexes. Its viscosity and composition influence gene expression kinetics.",
    functions: [
      "Suspends and supports chromosomes and nuclear bodies",
      "Provides medium for transcription and RNA processing",
      "Allows diffusion of transcription factors to gene promoters",
      "Contains ionic concentrations and pH regulated separately from cytoplasm",
      "Houses Cajal bodies, nuclear speckles, and PML bodies"
    ],
    facts: [
      "The nucleoplasm has a specialized composition — it's more viscous than cytoplasm, partly due to dissolved chromatin.",
      "Nuclear speckles within the nucleoplasm are storage sites for splicing factors.",
      "Transcription occurs in discrete 'transcription factories' — clusters of active RNA polymerase II in the nucleoplasm.",
      "The nucleoplasm is physically separated from the cytoplasm by the nuclear envelope — maintaining a different ion balance."
    ],
    discoveredBy: "Various (characterized progressively)",
    discoveredYear: 1870,
    keywords: ["nuclear bodies", "transcription", "RNA processing", "Cajal bodies", "nuclear speckles"]
  }
];

// Category metadata
export const categoryMeta = {
  control: { label: "Genetic Control", color: "var(--cat-control)", description: "Houses and regulates the genome" },
  processing: { label: "Protein Processing", color: "var(--cat-processing)", description: "Synthesizes, folds, and ships proteins" },
  energy: { label: "Energy & Metabolism", color: "var(--cat-energy)", description: "Powers the cell's work" },
  transport: { label: "Transport & Storage", color: "var(--cat-transport)", description: "Moves, sorts, and stores cargo" },
  structural: { label: "Structural", color: "var(--cat-structural)", description: "Provides shape, support, and boundaries" },
  fluid: { label: "Fluid Environments", color: "var(--cat-fluid)", description: "Aqueous compartments for cellular chemistry" }
};
