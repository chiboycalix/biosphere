// ============================================================
// quizData.js  —  75 Biology Quiz Questions
// Categories: cells | genetics | body_systems | taxonomy | general
// ============================================================

export const quizQuestions = [

  // ══════════════════════════════════════════
  // CELLS (20)
  // ══════════════════════════════════════════
  {
    id: 1, cat: 'cells', diff: 'easy',
    q: 'Which organelle is called the "powerhouse of the cell"?',
    opts: ['Nucleus', 'Ribosome', 'Mitochondria', 'Lysosome'],
    ans: 2,
    exp: 'Mitochondria generate most of the cell\'s ATP through cellular respiration — producing up to 36–38 ATP molecules per glucose in oxidative phosphorylation.'
  },
  {
    id: 2, cat: 'cells', diff: 'easy',
    q: 'What gives rough endoplasmic reticulum its "rough" appearance?',
    opts: ['Lipid droplets', 'Cristae folds', 'Attached ribosomes', 'Vesicle buds'],
    ans: 2,
    exp: 'Ribosomes studded on the cytoplasmic face of the rough ER give it a bumpy texture under electron microscopy — they\'re actively translating secretory proteins.'
  },
  {
    id: 3, cat: 'cells', diff: 'easy',
    q: 'Which organelle sorts and packages proteins for delivery to their correct destinations?',
    opts: ['Lysosome', 'Ribosome', 'Golgi apparatus', 'Smooth ER'],
    ans: 2,
    exp: 'The Golgi apparatus is the cell\'s "post office" — receiving proteins from the ER, applying finishing modifications, and routing them to lysosomes, the plasma membrane, or secretory vesicles.'
  },
  {
    id: 4, cat: 'cells', diff: 'medium',
    q: 'The nucleus communicates with the cytoplasm through structures called:',
    opts: ['Plasmodesmata', 'Nuclear pores', 'Tight junctions', 'Desmosomes'],
    ans: 1,
    exp: 'Nuclear pore complexes (~3,000–5,000 per nucleus) are massive protein structures that selectively regulate transport of molecules between nucleus and cytoplasm. Up to 1,000 molecules can pass through a single pore per second.'
  },
  {
    id: 5, cat: 'cells', diff: 'medium',
    q: 'Which organelle contains digestive enzymes at an internal pH of ~4.5?',
    opts: ['Peroxisome', 'Vacuole', 'Lysosome', 'Endosome'],
    ans: 2,
    exp: 'Lysosomes contain ~60 hydrolytic enzymes that only work at acidic pH (4.5–5.0). The neutral cytoplasm inactivates these enzymes if the lysosome ruptures — a safety mechanism.'
  },
  {
    id: 6, cat: 'cells', diff: 'easy',
    q: 'What is the primary structural component of plant cell walls?',
    opts: ['Chitin', 'Cellulose', 'Lignin', 'Starch'],
    ans: 1,
    exp: 'Cellulose microfibrils form the rigid framework of plant cell walls. Cellulose is also the most abundant organic polymer on Earth — all wood, cotton, and paper are primarily cellulose.'
  },
  {
    id: 7, cat: 'cells', diff: 'easy',
    q: 'Which organelle performs photosynthesis?',
    opts: ['Mitochondria', 'Ribosome', 'Chloroplast', 'Vacuole'],
    ans: 2,
    exp: 'Chloroplasts in plant and algal cells capture sunlight with chlorophyll and convert CO₂ + H₂O into glucose, releasing O₂. They evolved from cyanobacteria through endosymbiosis ~1.5 billion years ago.'
  },
  {
    id: 8, cat: 'cells', diff: 'medium',
    q: 'Where does the Krebs (citric acid) cycle primarily take place?',
    opts: ['Cytoplasm', 'Nucleus', 'Mitochondrial matrix', 'Smooth ER'],
    ans: 2,
    exp: 'The Krebs cycle runs in the mitochondrial matrix. Glycolysis (step 1) occurs in the cytoplasm. The electron transport chain (step 3) is on the inner mitochondrial membrane.'
  },
  {
    id: 9, cat: 'cells', diff: 'easy',
    q: 'Glycolysis — the first step of cellular respiration — occurs in the:',
    opts: ['Mitochondria', 'Cytoplasm', 'Nucleus', 'Golgi'],
    ans: 1,
    exp: 'Glycolysis happens in the cytoplasm, breaks one glucose into two pyruvate molecules, and nets 2 ATP. It requires no oxygen, making it the foundation of both aerobic and anaerobic respiration.'
  },
  {
    id: 10, cat: 'cells', diff: 'medium',
    q: 'Which organelle detoxifies hydrogen peroxide (H₂O₂) using the enzyme catalase?',
    opts: ['Lysosome', 'Smooth ER', 'Peroxisome', 'Golgi'],
    ans: 2,
    exp: 'Peroxisomes generate H₂O₂ during fatty acid oxidation but immediately break it down with catalase (H₂O₂ → H₂O + O₂). Without this, the reactive H₂O₂ would damage cellular components.'
  },
  {
    id: 11, cat: 'cells', diff: 'medium',
    q: 'The central vacuole in plant cells can occupy what maximum percentage of cell volume?',
    opts: ['10–20%', '30–50%', 'Up to 70%', 'Up to 90%'],
    ans: 3,
    exp: 'By filling with water, the central vacuole provides turgor pressure that keeps plant cells rigid. When vacuoles lose water, turgor drops — and the plant wilts.'
  },
  {
    id: 12, cat: 'cells', diff: 'medium',
    q: 'Ribosomes are composed of:',
    opts: ['DNA and protein', 'rRNA and protein', 'mRNA and tRNA', 'Lipids and protein'],
    ans: 1,
    exp: 'Ribosomes consist of ribosomal RNA (rRNA) and proteins in two subunits (60S + 40S = 80S in eukaryotes). The catalytic site is made of rRNA — making ribosomal peptidyl transferase a ribozyme!'
  },
  {
    id: 13, cat: 'cells', diff: 'hard',
    q: 'Which structure connects neighbouring plant cells, creating direct cytoplasmic continuity?',
    opts: ['Tight junctions', 'Gap junctions', 'Desmosomes', 'Plasmodesmata'],
    ans: 3,
    exp: 'Plasmodesmata are nanoscale (40–50 nm) channels through plant cell walls that connect the cytoplasms of adjacent cells — forming the "symplast." Tobacco mosaic virus exploits these to spread through plants.'
  },
  {
    id: 14, cat: 'cells', diff: 'medium',
    q: 'Which organelle has its own DNA, its own ribosomes, and reproduces by binary fission?',
    opts: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi'],
    ans: 2,
    exp: 'Mitochondria carry their own circular DNA genome (mtDNA, 37 genes) and are thought to have evolved from alpha-proteobacteria engulfed by early eukaryotic cells ~1.5–2 billion years ago — the endosymbiosis theory.'
  },
  {
    id: 15, cat: 'cells', diff: 'easy',
    q: 'The "fluid mosaic model" describes the structure of the:',
    opts: ['Nuclear envelope', 'Cell wall', 'Plasma membrane', 'Cytoskeleton'],
    ans: 2,
    exp: 'Proposed by Singer & Nicolson in 1972, the fluid mosaic model describes the plasma membrane as fluid phospholipids with a mosaic of embedded proteins that can move laterally in the bilayer.'
  },
  {
    id: 16, cat: 'cells', diff: 'medium',
    q: 'Proteins destined for secretion are first synthesised on ribosomes attached to:',
    opts: ['Free ribosomes in cytoplasm', 'Rough ER', 'Mitochondria', 'Nuclear envelope (outer)'],
    ans: 1,
    exp: 'A signal peptide on the growing protein recruits the ribosome to dock on the rough ER. The protein threads into the ER lumen for folding and initial processing before vesicle transport to the Golgi.'
  },
  {
    id: 17, cat: 'cells', diff: 'hard',
    q: 'Taxol (paclitaxel), a cancer drug, works by:',
    opts: ['Blocking DNA replication', 'Stabilising microtubules', 'Destroying lysosomes', 'Inhibiting ribosomes'],
    ans: 1,
    exp: 'Taxol locks microtubules in polymerised form, preventing the mitotic spindle from disassembling — so chromosomes cannot segregate to daughter cells, halting cancer cell division.'
  },
  {
    id: 18, cat: 'cells', diff: 'medium',
    q: 'Which cytoskeletal element forms the mitotic spindle that separates chromosomes during cell division?',
    opts: ['Actin microfilaments', 'Intermediate filaments', 'Microtubules', 'Collagen fibres'],
    ans: 2,
    exp: 'Microtubules (25 nm, made of tubulin dimers) form the mitotic spindle. Motor proteins (kinesin/dynein) pull kinetochore microtubules to drag chromosomes to opposite poles of the dividing cell.'
  },
  {
    id: 19, cat: 'cells', diff: 'hard',
    q: 'Which of these is a "membraneless organelle" — a phase-separated compartment with no lipid boundary?',
    opts: ['Lysosome', 'Nucleolus', 'Peroxisome', 'Golgi'],
    ans: 1,
    exp: 'The nucleolus has no membrane — it forms through liquid-liquid phase separation of RNA-binding proteins and rRNA. Stress granules and P-bodies are other examples of membraneless organelles.'
  },
  {
    id: 20, cat: 'cells', diff: 'hard',
    q: 'Botulinum toxin (Botox) works by cleaving __________, preventing neurotransmitter vesicle release.',
    opts: ['Tubulin', 'SNARE proteins', 'Clathrin', 'Dynein'],
    ans: 1,
    exp: 'SNARE proteins act as zippers that fuse vesicle membranes with target membranes. Botox cleaves SNARE proteins at the neuromuscular junction, blocking acetylcholine release and causing paralysis.'
  },

  // ══════════════════════════════════════════
  // GENETICS (15)
  // ══════════════════════════════════════════
  {
    id: 21, cat: 'genetics', diff: 'easy',
    q: 'In a heterozygous individual (Aa), what phenotype is typically expressed?',
    opts: ['Recessive (a) phenotype', 'Both a and A equally', 'Dominant (A) phenotype', 'Neither phenotype'],
    ans: 2,
    exp: 'In simple Mendelian dominance, the dominant allele (A) masks the recessive allele (a). An Aa individual shows the dominant phenotype. Only aa homozygotes show the recessive phenotype.'
  },
  {
    id: 22, cat: 'genetics', diff: 'easy',
    q: 'A classic Aa × Aa cross produces what phenotype ratio in offspring?',
    opts: ['1 dominant : 1 recessive', '1 : 2 : 1', '3 dominant : 1 recessive', 'All dominant'],
    ans: 2,
    exp: 'An Aa × Aa cross gives AA : Aa : aa genotype ratio of 1:2:1, but AA and Aa both show the dominant phenotype — giving a 3:1 phenotype ratio. This is Mendel\'s Law of Segregation in action.'
  },
  {
    id: 23, cat: 'genetics', diff: 'easy',
    q: 'In DNA, adenine (A) pairs with which complementary base?',
    opts: ['Cytosine (C)', 'Guanine (G)', 'Thymine (T)', 'Uracil (U)'],
    ans: 2,
    exp: 'A-T pairs are held by 2 hydrogen bonds; G-C pairs by 3. Uracil replaces thymine in RNA. The stronger G-C bonds make DNA regions rich in G-C more resistant to strand separation.'
  },
  {
    id: 24, cat: 'genetics', diff: 'easy',
    q: 'The process of copying DNA into mRNA is called:',
    opts: ['Translation', 'DNA replication', 'Transcription', 'Transduction'],
    ans: 2,
    exp: 'Transcription is performed by RNA polymerase II (for protein-coding genes), which reads the DNA template strand 3′→5′ to produce a complementary pre-mRNA strand 5′→3′.'
  },
  {
    id: 25, cat: 'genetics', diff: 'easy',
    q: 'A codon consists of how many nucleotide bases?',
    opts: ['1', '2', '3', '4'],
    ans: 2,
    exp: 'A codon is a triplet of 3 mRNA bases that specifies one amino acid (or stop). With 4 bases (A, U, G, C) and 3 positions, there are 4³ = 64 possible codons — more than enough to encode 20 amino acids.'
  },
  {
    id: 26, cat: 'genetics', diff: 'easy',
    q: 'Which ABO blood type is known as the "universal donor"?',
    opts: ['Type A', 'Type B', 'Type AB', 'Type O'],
    ans: 3,
    exp: 'Type O blood has no A or B antigens, so recipients of any blood type won\'t react to it. However, O individuals can only receive O blood, as their plasma contains both anti-A and anti-B antibodies.'
  },
  {
    id: 27, cat: 'genetics', diff: 'medium',
    q: 'When both alleles are fully expressed in a heterozygote (e.g., Type AB blood), this is called:',
    opts: ['Complete dominance', 'Incomplete dominance', 'Codominance', 'Epistasis'],
    ans: 2,
    exp: 'Codominance means both alleles are simultaneously and fully expressed. In Type AB blood, both the A and B antigens are present on red blood cells — neither is masked by the other.'
  },
  {
    id: 28, cat: 'genetics', diff: 'medium',
    q: 'Which RNA molecule carries amino acids to the ribosome during translation?',
    opts: ['mRNA', 'rRNA', 'tRNA', 'snRNA'],
    ans: 2,
    exp: 'Transfer RNA (tRNA) molecules have a 3-letter anticodon loop that base-pairs with the mRNA codon, and an acceptor stem that carries the corresponding amino acid — one for each of the 20 standard amino acids.'
  },
  {
    id: 29, cat: 'genetics', diff: 'medium',
    q: 'The codon AUG serves as the universal:',
    opts: ['Stop codon', 'Start codon (codes for Met)', 'Nonsense codon', 'Splice site'],
    ans: 1,
    exp: 'AUG is the start codon in nearly all organisms — it codes for methionine (Met) and signals where translation begins. The three stop codons (UAA, UAG, UGA) encode no amino acid and terminate translation.'
  },
  {
    id: 30, cat: 'genetics', diff: 'easy',
    q: 'How many chromosomes do human somatic (body) cells typically contain?',
    opts: ['23', '44', '46', '48'],
    ans: 2,
    exp: 'Human somatic cells are diploid (2n = 46), containing 23 pairs of homologous chromosomes. Gametes (sperm/egg) are haploid with 23 chromosomes. Down syndrome arises from trisomy of chromosome 21.'
  },
  {
    id: 31, cat: 'genetics', diff: 'medium',
    q: 'Sickle cell anaemia is caused by which type of mutation?',
    opts: ['Frameshift mutation', 'Nonsense mutation', 'Silent mutation', 'Missense mutation'],
    ans: 3,
    exp: 'Sickle cell anaemia is caused by a single nucleotide change (A→T) in the haemoglobin gene, converting a glutamic acid codon (GAG) to a valine codon (GTG) — a classic missense mutation.'
  },
  {
    id: 32, cat: 'genetics', diff: 'medium',
    q: 'DNA replication is "semiconservative," meaning each new double helix contains:',
    opts: ['Two wholly new strands', 'One original strand + one new strand', 'Two original strands', 'Random mix of old and new'],
    ans: 1,
    exp: 'In semiconservative replication (proven by Meselson & Stahl 1958), each original strand serves as a template. The result is two daughter double helices, each with one old and one new strand.'
  },
  {
    id: 33, cat: 'genetics', diff: 'hard',
    q: 'Mendel\'s Law of Independent Assortment applies ONLY when genes are on:',
    opts: ['The same chromosome', 'Different chromosomes (or far apart)', 'The X chromosome', 'Mitochondrial DNA'],
    ans: 1,
    exp: 'Genes on different chromosomes (or far apart on the same chromosome) sort independently into gametes. Genes close together on the same chromosome are "linked" and violate independent assortment.'
  },
  {
    id: 34, cat: 'genetics', diff: 'medium',
    q: 'Which base is in RNA but NOT DNA?',
    opts: ['Adenine', 'Guanine', 'Uracil', 'Cytosine'],
    ans: 2,
    exp: 'RNA uses uracil (U) where DNA uses thymine (T). Uracil lacks thymine\'s methyl group, making RNA less chemically stable — fitting for a short-lived messenger — while DNA\'s thymine provides greater stability.'
  },
  {
    id: 35, cat: 'genetics', diff: 'hard',
    q: 'CRISPR-Cas9 acts as "molecular scissors" by:',
    opts: ['Blocking mRNA translation', 'Cutting double-stranded DNA at specific sequences', 'Methylating gene promoters', 'Degrading RNA after transcription'],
    ans: 1,
    exp: 'Cas9 is a nuclease guided by a short RNA (gRNA) complementary to a target DNA sequence. It creates a precise double-strand break, allowing insertion, deletion, or correction of genetic sequences.'
  },

  // ══════════════════════════════════════════
  // BODY SYSTEMS (20)
  // ══════════════════════════════════════════
  {
    id: 36, cat: 'body_systems', diff: 'easy',
    q: 'Approximately how many times does the human heart beat per day?',
    opts: ['10,000', '50,000', '100,000', '1,000,000'],
    ans: 2,
    exp: 'At ~70 bpm resting, the heart beats ~100,800 times per day — about 3 billion times over an average lifespan, making it the most reliable muscle in the body.'
  },
  {
    id: 37, cat: 'body_systems', diff: 'easy',
    q: 'How long is the human small intestine?',
    opts: ['1–2 metres', '3–4 metres', '6 metres', '10 metres'],
    ans: 2,
    exp: 'The small intestine is ~6 m long and has ~200 m² of absorptive surface (thanks to villi and microvilli). This is roughly the area of a tennis court — all folded into your abdomen.'
  },
  {
    id: 38, cat: 'body_systems', diff: 'easy',
    q: 'What role does the diaphragm play in breathing?',
    opts: ['Filters air entering the lungs', 'Contracts to expand lung volume and draw air in', 'Produces mucus to trap particles', 'Opens the epiglottis valve'],
    ans: 1,
    exp: 'When the diaphragm contracts, it flattens downward, increasing chest cavity volume, reducing pressure — causing air to rush into the lungs. Relaxation reverses this and expels air.'
  },
  {
    id: 39, cat: 'body_systems', diff: 'easy',
    q: 'How many bones does the adult human skeleton have?',
    opts: ['150', '206', '270', '350'],
    ans: 1,
    exp: 'Adults have 206 bones. Newborns have ~270, but many fuse during development (e.g., skull plates, sacral vertebrae). The smallest bone is the stapes (ear, 3 mm); the largest is the femur.'
  },
  {
    id: 40, cat: 'body_systems', diff: 'easy',
    q: 'Which gland is known as the "master gland" of the endocrine system?',
    opts: ['Thyroid', 'Adrenal', 'Pituitary', 'Pancreas'],
    ans: 2,
    exp: 'The pituitary gland (pea-sized, at the base of the brain) controls all other endocrine glands by secreting tropic hormones — it directs thyroid, adrenal, and reproductive hormone production.'
  },
  {
    id: 41, cat: 'body_systems', diff: 'easy',
    q: 'Where does gas exchange occur in the lungs?',
    opts: ['Bronchi', 'Trachea', 'Bronchioles', 'Alveoli'],
    ans: 3,
    exp: 'Alveoli are tiny air sacs (~0.2 mm) with walls just one cell thick. Their enormous collective surface area (~70 m²) and thin walls allow O₂ and CO₂ to diffuse rapidly between air and blood.'
  },
  {
    id: 42, cat: 'body_systems', diff: 'medium',
    q: 'Myelinated nerve fibres can transmit signals at speeds of up to:',
    opts: ['5 m/s', '30 m/s', '120 m/s', '500 m/s'],
    ans: 2,
    exp: 'A-alpha fibres (proprioception, motor neurons) conduct at up to 120 m/s thanks to myelin sheath saltatory conduction. Pain signals (C-fibres, unmyelinated) travel at just 0.5–2 m/s — explaining delayed pain response.'
  },
  {
    id: 43, cat: 'body_systems', diff: 'easy',
    q: 'Where are red blood cells produced in adults?',
    opts: ['Spleen', 'Lymph nodes', 'Thymus', 'Bone marrow'],
    ans: 3,
    exp: 'Red bone marrow produces ~2 million red blood cells (RBCs) every second via haematopoiesis. Each RBC lives ~120 days, then is broken down by the spleen and liver.'
  },
  {
    id: 44, cat: 'body_systems', diff: 'medium',
    q: 'Which hormone RAISES blood glucose levels?',
    opts: ['Insulin only', 'Glucagon', 'Both glucagon and cortisol', 'Thyroxine'],
    ans: 2,
    exp: 'Glucagon (alpha cells) triggers glycogenolysis/gluconeogenesis in the liver, raising blood glucose. Cortisol also raises blood glucose. Insulin (beta cells) opposes these by driving glucose into cells.'
  },
  {
    id: 45, cat: 'body_systems', diff: 'medium',
    q: 'Why do vaccines provide lasting protection?',
    opts: ['They kill all pathogens immediately', 'They build memory B and T cells for rapid future response', 'They permanently boost white blood cell count', 'They neutralise toxins in the blood'],
    ans: 1,
    exp: 'Vaccination generates immunological memory — long-lived memory B cells produce antibodies faster and in greater quantity on re-exposure. Memory T cells provide rapid cellular immunity.'
  },
  {
    id: 46, cat: 'body_systems', diff: 'medium',
    q: 'Which blood vessel type is the site of O₂/CO₂ and nutrient exchange with tissues?',
    opts: ['Arteries', 'Veins', 'Capillaries', 'Venules'],
    ans: 2,
    exp: 'Capillaries (~8 µm wide, just big enough for one RBC) have walls one cell thick. Their huge network slows blood flow, maximising time and surface area for diffusion of gases and nutrients to tissues.'
  },
  {
    id: 47, cat: 'body_systems', diff: 'medium',
    q: 'The cerebellum is responsible for:',
    opts: ['Language and speech', 'Visual processing', 'Motor coordination and balance', 'Emotional memory'],
    ans: 2,
    exp: 'The cerebellum (~10% of brain volume but ~80% of all neurons) fine-tunes voluntary movement, balance, and learned motor sequences. Damage causes ataxia — uncoordinated, lurching movements.'
  },
  {
    id: 48, cat: 'body_systems', diff: 'easy',
    q: 'The wave of smooth muscle contraction that propels food through the gut is called:',
    opts: ['Ultrafiltration', 'Peristalsis', 'Dialysis', 'Chemotaxis'],
    ans: 1,
    exp: 'Peristalsis is the coordinated, rhythmic contraction and relaxation of circular and longitudinal smooth muscle in the oesophagus, stomach and intestines — it moves food in one direction even without gravity.'
  },
  {
    id: 49, cat: 'body_systems', diff: 'medium',
    q: 'The human brain weighs about 2% of body mass but uses what proportion of the body\'s energy?',
    opts: ['5%', '10%', '20%', '40%'],
    ans: 2,
    exp: 'The brain consumes ~20% of the body\'s resting energy (primarily glucose). Neurons cannot store glucose — they rely on constant supply. A 10-second interruption in blood flow causes unconsciousness.'
  },
  {
    id: 50, cat: 'body_systems', diff: 'easy',
    q: 'Which hormone triggers the "fight-or-flight" response?',
    opts: ['Insulin', 'Oxytocin', 'Melatonin', 'Adrenaline (epinephrine)'],
    ans: 3,
    exp: 'Adrenaline, released by the adrenal medulla within milliseconds of stress, raises heart rate, dilates airways, redirects blood to muscles, and mobilises glucose — preparing the body for immediate action.'
  },
  {
    id: 51, cat: 'body_systems', diff: 'medium',
    q: 'The human gut microbiome contains approximately how many bacterial cells?',
    opts: ['1 billion', '10 billion', '100 billion', '100 trillion'],
    ans: 3,
    exp: 'The gut microbiome contains ~100 trillion bacteria (mostly in the large intestine), collectively weighing ~1.5 kg. These bacteria synthesise vitamin K, train immune cells, and influence mood via the gut-brain axis.'
  },
  {
    id: 52, cat: 'body_systems', diff: 'hard',
    q: 'Cardiac muscle is unique because it is:',
    opts: ['Voluntary and striated', 'Involuntary and smooth', 'Involuntary AND striated', 'Voluntary and smooth'],
    ans: 2,
    exp: 'Cardiac muscle is striated like skeletal muscle (organised sarcomeres for power) but involuntary like smooth muscle. It\'s also myogenic — it generates its own electrical impulse without nerve input.'
  },
  {
    id: 53, cat: 'body_systems', diff: 'medium',
    q: 'Which structure in the brain controls basic life functions like breathing and heart rate?',
    opts: ['Cerebral cortex', 'Limbic system', 'Brainstem', 'Cerebellum'],
    ans: 2,
    exp: 'The brainstem (medulla oblongata, pons, midbrain) controls all autonomic functions essential for survival. Brainstem death is legally recognised as death in most countries.'
  },
  {
    id: 54, cat: 'body_systems', diff: 'hard',
    q: 'Red bone marrow produces approximately how many red blood cells per second?',
    opts: ['10,000', '100,000', '2 million', '10 million'],
    ans: 2,
    exp: 'Your body produces ~2 million RBCs per second — about 170 billion per day — to replace those that complete their 120-day lifespan. During bleeding or high altitude, this rate can increase dramatically.'
  },
  {
    id: 55, cat: 'body_systems', diff: 'hard',
    q: 'The thymus is most active during which life phase, and what does it produce?',
    opts: ['Old age; B cells', 'Infancy/childhood; mature T cells', 'Adolescence; platelets', 'Adulthood; antibodies'],
    ans: 1,
    exp: 'The thymus is largest in childhood and shrinks after puberty (thymic involution). Immature T cells (thymocytes) migrate here from bone marrow and learn to distinguish self from non-self — those that attack self-proteins are deleted.'
  },

  // ══════════════════════════════════════════
  // TAXONOMY (10)
  // ══════════════════════════════════════════
  {
    id: 56, cat: 'taxonomy', diff: 'easy',
    q: 'Who developed binomial nomenclature — the two-part naming system for species?',
    opts: ['Charles Darwin', 'Carl Linnaeus', 'Gregor Mendel', 'Louis Pasteur'],
    ans: 1,
    exp: 'Carl Linnaeus systematised biological naming in "Systema Naturae" (1758), assigning every known species a genus + species epithet (e.g., Homo sapiens). This system is still universally used today.'
  },
  {
    id: 57, cat: 'taxonomy', diff: 'easy',
    q: 'In the taxonomic hierarchy, which level is most specific?',
    opts: ['Kingdom', 'Order', 'Genus', 'Species'],
    ans: 3,
    exp: 'From most general to most specific: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species. Species is most specific — ideally, members of a species can interbreed to produce fertile offspring.'
  },
  {
    id: 58, cat: 'taxonomy', diff: 'easy',
    q: 'Which domains contain prokaryotes (organisms WITHOUT a membrane-bound nucleus)?',
    opts: ['Eukarya only', 'Bacteria only', 'Archaea only', 'Both Bacteria and Archaea'],
    ans: 3,
    exp: 'Bacteria and Archaea are both prokaryotes, but they\'re very different biochemically. Archaea have unique membrane lipids, and many are extremophiles. The two domains diverged early in the history of life.'
  },
  {
    id: 59, cat: 'taxonomy', diff: 'easy',
    q: 'Which is the correct scientific name for modern humans?',
    opts: ['Homo erectus', 'Homo habilis', 'Homo sapiens', 'Homo neanderthalensis'],
    ans: 2,
    exp: 'Homo sapiens ("wise man") first appeared in Africa ~300,000 years ago. We\'re the only surviving member of the genus Homo. Neanderthals (H. neanderthalensis) went extinct ~40,000 years ago but interbred with our ancestors.'
  },
  {
    id: 60, cat: 'taxonomy', diff: 'easy',
    q: 'Which kingdom contains organisms with cell walls made of chitin?',
    opts: ['Plantae', 'Animalia', 'Fungi', 'Protista'],
    ans: 2,
    exp: 'Fungi cell walls are made of chitin (a nitrogen-containing polysaccharide) — different from plant walls (cellulose) and bacterial walls (peptidoglycan). This difference is exploited by antifungal drugs.'
  },
  {
    id: 61, cat: 'taxonomy', diff: 'medium',
    q: 'Despite living in the ocean, blue whales belong to which class?',
    opts: ['Pisces (fish)', 'Reptilia', 'Mammalia', 'Amphibia'],
    ans: 2,
    exp: 'Blue whales are mammals: they breathe air with lungs, are warm-blooded, nurse calves with milk, and have hair (bristles near the lips). They evolved from land mammals that returned to the sea ~54 million years ago.'
  },
  {
    id: 62, cat: 'taxonomy', diff: 'medium',
    q: 'Which species is most closely related to humans based on DNA comparison?',
    opts: ['Gorillas', 'Chimpanzees', 'Orangutans', 'Gibbons'],
    ans: 1,
    exp: 'Chimpanzees (Pan troglodytes) share ~98.7% of human DNA — our closest living relatives. Bonobos (P. paniscus) are equally close. We shared a common ancestor with chimps ~6–7 million years ago.'
  },
  {
    id: 63, cat: 'taxonomy', diff: 'medium',
    q: 'In binomial nomenclature, scientific names are written with:',
    opts: ['Both words capitalised', 'Both words lowercase', 'Genus capitalised, species lowercase', 'Species capitalised, genus lowercase'],
    ans: 2,
    exp: 'Convention: Genus is capitalised (Panthera), species epithet is lowercase (leo). The full name is italicised in print. Example: Panthera leo (African lion).'
  },
  {
    id: 64, cat: 'taxonomy', diff: 'hard',
    q: 'Which kingdom\'s members digest food EXTERNALLY and then absorb the resulting molecules?',
    opts: ['Plantae', 'Animalia', 'Protista', 'Fungi'],
    ans: 3,
    exp: 'Fungi secrete digestive enzymes (amylases, proteases, lipases) into the environment, breaking down organic matter outside their bodies, then absorbing small molecules. This is called extracellular digestion — making fungi nature\'s primary decomposers.'
  },
  {
    id: 65, cat: 'taxonomy', diff: 'hard',
    q: 'The "three-domain system" (Bacteria, Archaea, Eukarya) was proposed by:',
    opts: ['Carl Linnaeus', 'Charles Darwin', 'Carl Woese', 'Ernst Haeckel'],
    ans: 2,
    exp: 'Carl Woese proposed the three-domain system in 1990, based on ribosomal RNA (16S rRNA) sequence analysis. This revealed that Archaea are as different from Bacteria as they are from Eukaryotes.'
  },

  // ══════════════════════════════════════════
  // GENERAL BIOLOGY (10)
  // ══════════════════════════════════════════
  {
    id: 66, cat: 'general', diff: 'easy',
    q: 'What is ATP and why is it important?',
    opts: ['A structural protein in the cytoskeleton', 'The cell\'s universal energy currency (adenosine triphosphate)', 'A type of ribonucleic acid', 'A lipid in the cell membrane'],
    ans: 1,
    exp: 'ATP (adenosine triphosphate) stores energy in its phosphate bonds. Hydrolysis to ADP releases ~7.3 kcal/mol, powering nearly every energy-consuming process: muscle contraction, protein synthesis, active transport.'
  },
  {
    id: 67, cat: 'general', diff: 'easy',
    q: 'Robert Hooke coined the word "cell" in 1665 after observing:',
    opts: ['Bacteria under a microscope', 'Blood cells in a sample', 'Cork slices with tiny empty chambers', 'A living plant cell dividing'],
    ans: 2,
    exp: 'Hooke examined thin slices of cork and saw tiny, box-like compartments he named "cells" (cellulae in Latin) because they resembled monks\' rooms in a monastery. He published this in Micrographia (1665).'
  },
  {
    id: 68, cat: 'general', diff: 'medium',
    q: 'Which process produces ATP WITHOUT oxygen?',
    opts: ['Oxidative phosphorylation', 'The Calvin cycle', 'Anaerobic respiration (fermentation)', 'The Krebs cycle'],
    ans: 2,
    exp: 'Fermentation produces ATP (net 2 per glucose) without oxygen. Yeast produce ethanol + CO₂; muscles produce lactic acid. It\'s inefficient vs aerobic respiration (36–38 ATP) but fast — crucial for intense exercise.'
  },
  {
    id: 69, cat: 'general', diff: 'easy',
    q: 'Osmosis is the movement of:',
    opts: ['Glucose across membranes', 'Proteins through nuclear pores', 'Water across a semipermeable membrane', 'Ions through protein channels'],
    ans: 2,
    exp: 'Osmosis is diffusion of water from a low-solute (hypotonic) solution to a high-solute (hypertonic) solution across a semipermeable membrane. It requires no energy and drives plant turgor pressure.'
  },
  {
    id: 70, cat: 'general', diff: 'medium',
    q: 'Viruses are considered non-living primarily because:',
    opts: ['They have no DNA', 'They cannot reproduce independently', 'They have no proteins', 'They are too small to see'],
    ans: 1,
    exp: 'Viruses lack the cellular machinery for metabolism and reproduction — they must hijack a host cell\'s ribosomes, enzymes, and energy. They sit at the boundary between chemistry and life.'
  },
  {
    id: 71, cat: 'general', diff: 'easy',
    q: 'Which molecule carries genetic instructions from the nucleus to the ribosome?',
    opts: ['tRNA', 'rRNA', 'mRNA', 'DNA'],
    ans: 2,
    exp: 'Messenger RNA (mRNA) is transcribed from DNA in the nucleus, exported through nuclear pores, and translated by ribosomes in the cytoplasm (or on the rough ER for secretory proteins).'
  },
  {
    id: 72, cat: 'general', diff: 'medium',
    q: 'What does "eukaryote" literally mean?',
    opts: ['No nucleus', 'True nucleus', 'Many cells', 'Single cell'],
    ans: 1,
    exp: '"Eukaryote" comes from Greek eu- (true/good) + karyon (kernel/nucleus). All plants, animals, fungi, and protists are eukaryotes. "Prokaryote" (pro = before) refers to the simpler organisms that preceded them.'
  },
  {
    id: 73, cat: 'general', diff: 'easy',
    q: 'Movement of molecules from HIGH to LOW concentration without energy input is called:',
    opts: ['Active transport', 'Osmosis (water only)', 'Passive diffusion', 'Endocytosis'],
    ans: 2,
    exp: 'Passive diffusion requires no ATP — molecules move down their concentration gradient until equilibrium. O₂ and CO₂ diffuse across membranes this way. Lipid-soluble molecules pass most easily through the phospholipid bilayer.'
  },
  {
    id: 74, cat: 'general', diff: 'medium',
    q: 'Which experiment definitively proved that DNA — not protein — is the genetic material?',
    opts: ['Mendel\'s pea experiments (1866)', 'The Hershey-Chase experiment (1952)', 'Watson & Crick\'s X-ray study (1953)', 'Hooke\'s microscopy (1665)'],
    ans: 1,
    exp: 'Hershey & Chase used bacteriophages labelled with radioactive ³⁵S (protein) and ³²P (DNA), showing only ³²P (DNA) entered bacteria during infection. This proved DNA is the genetic material.'
  },
  {
    id: 75, cat: 'general', diff: 'hard',
    q: 'The endosymbiosis theory proposes that chloroplasts and mitochondria evolved from:',
    opts: ['Viruses that integrated into early cells', 'Free-living bacteria engulfed by early eukaryotes', 'Fragments of the nucleus', 'Condensed pieces of the cell membrane'],
    ans: 1,
    exp: 'Proposed by Lynn Margulis (1967), endosymbiosis posits that ~1.5–2 billion years ago, alpha-proteobacteria (mitochondria) and cyanobacteria (chloroplasts) were engulfed and became permanent organelles. Evidence: their own DNA, double membranes, and binary fission reproduction.'
  }
];

export const catMeta = {
  cells:        { label: 'Cell Biology',   emoji: '🔬', color: '#4ade80' },
  genetics:     { label: 'Genetics & DNA', emoji: '🧬', color: '#a78bfa' },
  body_systems: { label: 'Body Systems',   emoji: '🫀', color: '#fb7185' },
  taxonomy:     { label: 'Taxonomy',       emoji: '🌳', color: '#fbbf24' },
  general:      { label: 'General Bio',    emoji: '🌿', color: '#22d3ee' }
};
