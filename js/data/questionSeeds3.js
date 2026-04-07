// questionSeeds3.js — Batch 3 (~600 seeds, IDs q600–q1199)
// In-depth questions on every topic with hard-level coverage

export const seeds3 = [

    // ══════════════════════════════════════════════════════
    // UNIT 1 – CHEMISTRY OF LIFE (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q600', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'easy',
        stem: 'Which property explains why water has a high surface tension?',
        opts: ['Its high boiling point', 'Its ability to dissolve salts', 'Hydrogen bonding between water molecules at the surface', 'Its low density as a liquid'], ans: 2,
        exp: 'Hydrogen bonds between water molecules create cohesion. At the surface, molecules have fewer neighbours to hydrogen-bond with, so they bond more strongly with each other — creating surface tension that allows insects like water striders to walk on water.', tags: ['surface tension', 'hydrogen bond', 'water']
    },
    {
        id: 'q601', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'medium',
        stem: 'Pure water has a pH of:',
        opts: ['0', '1', '14', '7'], ans: 3,
        exp: 'Pure water has equal concentrations of H⁺ and OH⁻ (1×10⁻⁷ mol/L each), giving a pH of 7 — defined as neutral on the pH scale.', tags: ['pH', 'water', 'neutral']
    },
    {
        id: 'q602', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t2', diff: 'medium',
        stem: 'Which type of organic molecule provides the quickest source of energy during exercise?',
        opts: ['Lipids', 'Nucleic acids', 'Proteins', 'Carbohydrates'], ans: 3,
        exp: 'Carbohydrates (primarily glucose and glycogen) are the body\'s preferred quick energy source. They are more rapidly broken down to ATP than fats or proteins.', tags: ['energy', 'carbohydrates', 'exercise']
    },
    {
        id: 'q603', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t4', diff: 'medium',
        stem: 'The information in DNA flows to proteins via RNA. This is known as the:',
        opts: ['Genetic code', 'Central dogma of molecular biology', 'Molecular hypothesis', 'Gene expression pathway'], ans: 1,
        exp: 'The central dogma (Crick, 1958) describes the flow of genetic information: DNA → (transcription) → RNA → (translation) → Protein. Reverse transcription (RNA→DNA) also occurs in retroviruses.', tags: ['central dogma', 'DNA', 'RNA', 'protein']
    },
    {
        id: 'q604', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t1', diff: 'hard',
        stem: 'When two monosaccharides join to form a disaccharide, what type of bond forms?',
        opts: ['Peptide bond', 'Phosphodiester bond', 'Hydrogen bond', 'Glycosidic bond'], ans: 3,
        exp: 'Glycosidic bonds (formed by dehydration synthesis) join monosaccharides together. For example, two glucose units form maltose via an α-1,4-glycosidic bond.', tags: ['glycosidic bond', 'disaccharide', 'carbohydrate']
    },
    {
        id: 'q605', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t4', diff: 'easy',
        stem: 'DNA differs from RNA in that DNA:',
        opts: ['Contains uracil', 'Is single-stranded', 'Contains the sugar deoxyribose and thymine', 'Is only found in the cytoplasm'], ans: 2,
        exp: 'DNA contains deoxyribose (one fewer oxygen) and thymine. RNA contains ribose and uracil. DNA is usually double-stranded; RNA is single-stranded.', tags: ['DNA', 'RNA', 'differences']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 2 – CELL BIOLOGY (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q620', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'hard',
        stem: 'The inner membrane of mitochondria is highly folded into structures called:',
        opts: ['Lamellae', 'Cristae', 'Grana', 'Stroma'], ans: 1,
        exp: 'The inner mitochondrial membrane is folded into cristae (singular: crista), greatly increasing the surface area available for the electron transport chain and ATP synthase.', tags: ['cristae', 'mitochondria', 'inner membrane']
    },
    {
        id: 'q621', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'medium',
        stem: 'Cilia and flagella are made of:',
        opts: ['Actin filaments only', 'Intermediate filaments', 'A 9+2 arrangement of microtubules', 'Collagen fibres'], ans: 2,
        exp: 'Both cilia and flagella contain a "9+2" array of microtubules (9 doublets around a central pair). Dynein motor proteins use ATP to slide microtubule doublets, causing bending motion.', tags: ['cilia', 'flagella', 'microtubules', '9+2']
    },
    {
        id: 'q622', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'medium',
        stem: 'Facilitated diffusion differs from simple diffusion in that it:',
        opts: ['Moves substances against their concentration gradient', 'Requires ATP energy', 'Uses carrier proteins or channel proteins — but still moves down the gradient', 'Only occurs in animal cells'], ans: 2,
        exp: 'Facilitated diffusion uses specific membrane proteins (channels or carriers) to transport substances down their concentration gradient without ATP. Simple diffusion requires no proteins.', tags: ['facilitated diffusion', 'membrane proteins', 'transport']
    },
    {
        id: 'q623', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t1', diff: 'medium',
        stem: 'Which wavelengths of light does chlorophyll absorb MOST efficiently?',
        opts: ['Green and yellow', 'Blue-violet and red only', 'All visible wavelengths equally', 'Ultraviolet only'], ans: 1,
        exp: 'Chlorophyll a and b absorb blue-violet (~430-450 nm) and red (~640-680 nm) light most efficiently. Green light (~500-560 nm) is reflected — giving plants their green colour.', tags: ['chlorophyll', 'absorption spectrum', 'light']
    },
    {
        id: 'q624', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t4', diff: 'hard',
        stem: 'What is the product of photosystem I (PSI)?',
        opts: ['O₂ and ATP', 'NADPH and regenerated plastocyanin', 'ATP by chemiosmosis', 'ADP'], ans: 1,
        exp: 'Photosystem I re-energises electrons from Photosystem II and passes them via iron-sulfur proteins to ferredoxin, which reduces NADP⁺ to NADPH. PSI absorbs light at ~700 nm (P700).', tags: ['photosystem I', 'NADPH', 'light reactions']
    },
    {
        id: 'q625', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t2', diff: 'hard',
        stem: 'In glycolysis, the 6-carbon glucose molecule is ultimately converted to:',
        opts: ['2 acetyl-CoA', '2 lactic acid', '2 pyruvate (3C each)', '1 citrate'], ans: 2,
        exp: 'Glycolysis splits glucose (6C) into 2 molecules of pyruvate (3C each), producing 2 net ATP and 2 NADH. Pyruvate is then decarboxylated to acetyl-CoA before the Krebs cycle.', tags: ['glycolysis', 'pyruvate', 'ATP']
    },
    {
        id: 'q626', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t4', diff: 'medium',
        stem: 'The approximate total ATP yield from one molecule of glucose in aerobic respiration is:',
        opts: ['2 ATP', '4 ATP', '38 ATP', '100 ATP'], ans: 2,
        exp: 'Aerobic respiration produces approximately 36-38 ATP per glucose: 2 from glycolysis, 2 from the Krebs cycle, and ~32-34 from oxidative phosphorylation (ETC + ATP synthase).', tags: ['ATP yield', 'aerobic respiration', 'total']
    },
    {
        id: 'q627', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t2', diff: 'easy',
        stem: 'During telophase of mitosis:',
        opts: ['Chromosomes align at the equatorial plate', 'Sister chromatids are pulled apart', 'New nuclear envelopes form around each chromosome set and chromosomes decondense', 'The cell plate forms (in plants)'], ans: 2,
        exp: 'During telophase, the separated chromosomes reach the poles, the nuclear envelope re-forms around each chromosome set, and chromosomes decondense back to chromatin.', tags: ['telophase', 'mitosis', 'nuclear envelope']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 3 – GENETICS (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q640', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t1', diff: 'easy',
        stem: 'Gregor Mendel conducted his famous genetics experiments on:',
        opts: ['Fruit flies (Drosophila)', 'Field peas (Pisum sativum)', 'Maize (Zea mays)', 'Mice'], ans: 1,
        exp: 'Mendel used garden peas (Pisum sativum) because they had distinct, easily observable traits, naturally self-pollinated, grew quickly, and he could control crosses artificially.', tags: ['Mendel', 'Pisum sativum', 'peas']
    },
    {
        id: 'q641', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'medium',
        stem: 'An organism with genotype AaBbCc produces how many different types of gametes?',
        opts: ['2', '4', '8', '6'], ans: 2,
        exp: 'For each heterozygous gene, 2 types of alleles can go into gametes. With 3 genes (AaBbCc), the number of gamete types = 2³ = 8.', tags: ['gametes', 'genotype', 'probability']
    },
    {
        id: 'q642', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t1', diff: 'hard',
        stem: 'Epistasis is a gene interaction in which:',
        opts: ['Two genes are always co-inherited', 'One gene masks the expression of another gene at a different locus', 'Alleles of the same gene interact', 'Both dominant alleles are expressed'], ans: 1,
        exp: 'Epistasis occurs when one gene (epistatic gene) masks or modifies the expression of another gene at a different locus (hypostatic gene). This can alter the expected 9:3:3:1 dihybrid ratio.', tags: ['epistasis', 'gene interaction', 'dihybrid']
    },
    {
        id: 'q643', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t2', diff: 'medium',
        stem: 'A man is colour blind. What is his daughter\'s relationship to this trait?',
        opts: ['The daughter will definitely be colour blind', 'The daughter will never be colour blind', 'The daughter must be a carrier', 'The daughter may be normal or carrier depending on the mother\'s genotype'], ans: 3,
        exp: 'Colour blindness is X-linked recessive. A colour blind father (XᶜY) must give his X chromosome (Xᶜ) to all daughters. Daughters will be at minimum carriers (XᶜX from mother with normal vision). If the mother is also a carrier or colour blind, the daughter could be colour blind.', tags: ['colour blindness', 'X-linked', 'carrier']
    },
    {
        id: 'q644', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t2', diff: 'medium',
        stem: 'Which enzyme joins the Okazaki fragments on the lagging strand during DNA replication?',
        opts: ['DNA helicase', 'Primase', 'DNA polymerase III', 'DNA ligase'], ans: 3,
        exp: 'DNA ligase seals the nicks between Okazaki fragments on the lagging strand by forming phosphodiester bonds, creating a continuous strand.', tags: ['DNA ligase', 'lagging strand', 'Okazaki fragments']
    },
    {
        id: 'q645', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t3', diff: 'hard',
        stem: 'In eukaryotes, where does transcription occur?',
        opts: ['At ribosomes', 'In the cytoplasm', 'In the nucleus', 'On the cell membrane'], ans: 2,
        exp: 'Transcription occurs in the nucleus of eukaryotic cells, where RNA polymerase accesses the DNA template. The pre-mRNA is then processed and exported to the cytoplasm for translation.', tags: ['transcription', 'nucleus', 'eukaryote']
    },
    {
        id: 'q646', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t4', diff: 'medium',
        stem: 'Stop codons signal the end of translation. Which of the following is a stop codon?',
        opts: ['AUG', 'GGG', 'UAA', 'CCC'], ans: 2,
        exp: 'The three stop codons are UAA (ochre), UAG (amber), and UGA (opal). They do not code for any amino acid; instead, they signal release factors to end translation.', tags: ['stop codon', 'UAA', 'translation']
    },
    {
        id: 'q647', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t1', diff: 'medium',
        stem: 'A deletion mutation of one nucleotide in a coding sequence causes a:',
        opts: ['Silent mutation', 'Conservative mutation', 'Missense mutation', 'Frameshift mutation'], ans: 3,
        exp: 'Deletion (or insertion) of one nucleotide shifts the reading frame — all codons downstream are misread. This is a frameshift mutation, usually causing a non-functional protein.', tags: ['frameshift mutation', 'deletion', 'mutation']
    },
    {
        id: 'q648', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t1', diff: 'easy',
        stem: 'A point mutation that results in a DIFFERENT amino acid being coded for is called a:',
        opts: ['Silent mutation', 'Missense mutation', 'Nonsense mutation', 'Frameshift mutation'], ans: 1,
        exp: 'A missense mutation changes one codon so that it codes for a different amino acid. This may or may not affect protein function depending on where it occurs and the properties of the new amino acid.', tags: ['missense mutation', 'point mutation']
    },
    {
        id: 'q649', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t3', diff: 'medium',
        stem: 'Gene therapy aims to treat genetic disease by:',
        opts: ['Transplanting a donor organ', 'Cloning the patient', 'Introducing a functional copy of a defective gene into a patient\'s cells', 'Administering a protein that the patient cannot produce'], ans: 2,
        exp: 'Gene therapy delivers a functional gene (usually via a viral vector) into the patient\'s cells to compensate for a defective or missing gene. The first clinical success was treating X-linked SCID (Severe Combined Immunodeficiency).', tags: ['gene therapy', 'genetic disease', 'viral vector']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 4 – EVOLUTION (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q660', unit: 'u4', chapter: 'u4c14', topic: 'u4c14t1', diff: 'medium',
        stem: 'Relative dating of fossils determines age by:',
        opts: ['Measuring radioactive decay of carbon-14', 'Analysing DNA preserved in the fossil', 'Comparing position in rock strata (deeper = older in undisturbed rock)', 'Using uranium-238 decay rates'], ans: 2,
        exp: 'Relative dating uses stratigraphy — the principle that in undisturbed sedimentary rock, lower layers are older. This gives the relative age of fossils but not an absolute date in years.', tags: ['relative dating', 'stratigraphy', 'fossil']
    },
    {
        id: 'q661', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t2', diff: 'medium',
        stem: 'Comparative embryology supports evolution by showing that:',
        opts: ['All embryos look identical at all stages', 'Unrelated species have identical adult forms', 'Embryos of different vertebrates look similar in early stages and share structures (e.g., pharyngeal pouches)', 'Embryos develop faster than adults'], ans: 2,
        exp: 'Vertebrate embryos share common features early in development (e.g., pharyngeal pouches, tail), suggesting a shared common ancestor. These features diverge as development proceeds.', tags: ['comparative embryology', 'evidence for evolution', 'pharyngeal pouch']
    },
    {
        id: 'q662', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t3', diff: 'medium',
        stem: 'Which is the correct modern definition of a species?',
        opts: ['A group of organisms that look identical', 'A group of organisms that share at least one gene', 'A biological species is a group of populations that can interbreed and produce fertile offspring', 'Any group of organisms classified in the same genus'], ans: 2,
        exp: 'The Biological Species Concept (Mayr, 1942) defines a species as a population of potentially interbreeding organisms that produce fertile offspring and are reproductively isolated from other groups.', tags: ['species', 'biological species concept', 'Mayr']
    },
    {
        id: 'q663', unit: 'u4', chapter: 'u4c16', topic: 'u4c16t1', diff: 'hard',
        stem: 'Which mechanism of evolution requires the SMALLEST population size to have the greatest impact?',
        opts: ['Natural selection', 'Gene flow', 'Mutation', 'Genetic drift'], ans: 3,
        exp: 'Genetic drift — random changes in allele frequencies — has the greatest effect in small populations. In a small population, chance events can cause alleles to become fixed or lost, regardless of their adaptive value.', tags: ['genetic drift', 'small population', 'evolution']
    },
    {
        id: 'q664', unit: 'u4', chapter: 'u4c17', topic: 'u4c17t2', diff: 'medium',
        stem: 'The scientific name of an organism written in binomial nomenclature consists of:',
        opts: ['Kingdom and phylum', 'Family and genus', 'Genus and species', 'Order and family'], ans: 2,
        exp: 'Binomial nomenclature (Linnaeus) gives each species a two-part name: Genus (capitalised) + species (lowercase). For example, Homo sapiens for modern humans.', tags: ['binomial nomenclature', 'Linnaeus', 'taxonomy']
    },
    {
        id: 'q665', unit: 'u4', chapter: 'u4c17', topic: 'u4c17t2', diff: 'easy',
        stem: 'In Linnaean classification, the most specific taxonomic rank is:',
        opts: ['Class', 'Phylum', 'Species', 'Genus'], ans: 2,
        exp: 'The hierarchy from most general to most specific: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species. Species is the most specific rank.', tags: ['taxonomy', 'species', 'Linnaean classification']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 5 – MICROORGANISMS (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q680', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'medium',
        stem: 'Bacteriophages are viruses that infect:',
        opts: ['Human liver cells', 'Plants only', 'Bacteria', 'Fungi'], ans: 2,
        exp: 'Bacteriophages (or "phages") are viruses that specifically infect bacteria. They are used in research to study gene regulation and are being explored as alternatives to antibiotics (phage therapy).', tags: ['bacteriophage', 'bacteria', 'virus']
    },
    {
        id: 'q681', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t2', diff: 'medium',
        stem: 'The lysogenic cycle of a bacteriophage differs from the lytic cycle because in the lysogenic cycle:',
        opts: ['The host cell always dies immediately', 'The virus\'s genetic material integrates into the host chromosome as a prophage', 'No viral proteins are ever produced', 'The virus only infects eukaryotic cells'], ans: 1,
        exp: 'In the lysogenic cycle, viral DNA integrates into the host chromosome as a prophage and may remain dormant for many generations. It can be induced to re-enter the lytic cycle by environmental stresses.', tags: ['lysogenic cycle', 'prophage', 'bacteriophage']
    },
    {
        id: 'q682', unit: 'u5', chapter: 'u5c19', topic: 'u5c19t1', diff: 'easy',
        stem: 'Which protist causes African sleeping sickness?',
        opts: ['Plasmodium vivax', 'Entamoeba histolytica', 'Trypanosoma brucei', 'Giardia lamblia'], ans: 2,
        exp: 'Trypanosoma brucei causes African trypanosomiasis (sleeping sickness), transmitted by the tsetse fly. It infects the central nervous system, causing neurological symptoms and eventually coma.', tags: ['Trypanosoma', 'sleeping sickness', 'protozoa']
    },
    {
        id: 'q683', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t1', diff: 'medium',
        stem: 'Which structure do all fungi possess that is NOT found in plant cells?',
        opts: ['Cell wall', 'Vacuole', 'Chitin-based cell wall', 'Mitochondria'], ans: 2,
        exp: 'Fungal cell walls are made of chitin (not cellulose as in plants). This difference makes fungi more distinct from plants than their cell walls might suggest — and it also means antifungal drugs can target chitin synthesis.', tags: ['fungi', 'chitin', 'cell wall']
    },
    {
        id: 'q684', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t2', diff: 'easy',
        stem: 'Yeast is a unicellular fungus that reproduces asexually by:',
        opts: ['Binary fission', 'Fragmentation', 'Budding', 'Spore formation only'], ans: 2,
        exp: 'Yeast reproduces primarily by budding — a small daughter cell forms as an outgrowth from the parent cell, then pinches off. This differs from the binary fission of bacteria.', tags: ['yeast', 'budding', 'reproduction', 'fungi']
    },
    {
        id: 'q685', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t2', diff: 'medium',
        stem: 'Athlete\'s foot (tinea pedis) is caused by:',
        opts: ['Ringworm virus', 'Staphylococcus aureus bacteria', 'Dermatophyte fungi', 'Candida yeast'], ans: 2,
        exp: 'Athlete\'s foot is caused by dermatophyte fungi (mainly Trichophyton rubrum), which break down keratin in skin. It is treated with antifungal medications (e.g., clotrimazole).', tags: ['athletes foot', 'dermatophyte', 'fungal infection']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 6 – PLANTS (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q700', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t3', diff: 'medium',
        stem: 'Auxin (IAA) primarily promotes:',
        opts: ['Cell division in the apical meristem only', 'Elongation of cells on the shaded side of a shoot, causing bending toward light (phototropism)', 'Root elongation at all concentrations', 'Fruit ripening and abscission'], ans: 1,
        exp: 'Auxin (Indole-3-acetic acid, IAA) moves away from light. Higher concentrations on the shaded side promote cell elongation there, causing the shoot to bend toward light. This is the mechanism of phototropism.', tags: ['auxin', 'IAA', 'phototropism', 'cell elongation']
    },
    {
        id: 'q701', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t3', diff: 'medium',
        stem: 'Abscisic acid (ABA) is a plant hormone that primarily:',
        opts: ['Promotes cell division', 'Inhibits seed germination and promotes stomatal closure under drought stress', 'Causes rapid fruit ripening', 'Stimulates lateral root growth'], ans: 1,
        exp: 'ABA is the "stress hormone" of plants. It induces stomatal closure (conserving water during drought), promotes dormancy, and inhibits germination until conditions are favourable.', tags: ['abscisic acid', 'ABA', 'drought', 'stomata']
    },
    {
        id: 'q702', unit: 'u6', chapter: 'u6c22', topic: 'u6c22t1', diff: 'easy',
        stem: 'The hypocotyl of a seedling is:',
        opts: ['The first root that emerges', 'The region of the stem between the roots and the cotyledons', 'The seed leaf', 'The shoot apex above the cotyledons'], ans: 1,
        exp: 'The hypocotyl is the embryonic stem between the radicle (root) and the cotyledons (seed leaves). In many dicots it elongates rapidly to push the cotyledons above the soil.', tags: ['hypocotyl', 'seedling', 'germination']
    },
    {
        id: 'q703', unit: 'u6', chapter: 'u6c22', topic: 'u6c22t2', diff: 'medium',
        stem: 'What is the difference between monocots and dicots?',
        opts: ['Monocots produce flowers; dicots do not', 'Dicots have parallel leaf venation; monocots have net venation', 'Monocots have one cotyledon and parallel leaf veins; dicots have two cotyledons and branching veins', 'Monocots have secondary growth; dicots do not'], ans: 2,
        exp: 'Key differences: monocots — 1 cotyledon, parallel leaf veins, fibrous roots, scattered vascular bundles. Dicots — 2 cotyledons, branching leaf veins, taproot, vascular bundles in a ring.', tags: ['monocot', 'dicot', 'cotyledon', 'leaf venation']
    },
    {
        id: 'q704', unit: 'u6', chapter: 'u6c25', topic: 'u6c25t1', diff: 'medium',
        stem: 'In phloem translocation, sugar is loaded into sieve elements against a concentration gradient by:',
        opts: ['Passive diffusion only', 'Osmosis', 'Active transport (coupled to proton pumps)', 'Bulk flow only'], ans: 2,
        exp: 'Sucrose is actively loaded into phloem sieve elements (companion cells) by proton-coupled sucrose transporters (active transport), creating high osmotic pressure. This drives water in by osmosis, generating the pressure-flow that moves phloem sap.', tags: ['phloem loading', 'active transport', 'sucrose', 'pressure flow']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 7 – INVERTEBRATES (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q720', unit: 'u7', chapter: 'u7c27', topic: 'u7c27t3', diff: 'medium',
        stem: 'Nematodes (roundworms) are unsegmented and have a:',
        opts: ['True coelom lined by mesoderm', 'Pseudocoelom (false coelom) not fully lined by mesoderm', 'No body cavity (acoelomate)', 'Single-layered body wall'], ans: 1,
        exp: 'Nematodes have a pseudocoelom — a fluid-filled body cavity that is not fully surrounded by mesoderm (unlike the true coelom of annelids and vertebrates). It serves as a hydrostatic skeleton.', tags: ['nematode', 'pseudocoelom', 'body cavity']
    },
    {
        id: 'q721', unit: 'u7', chapter: 'u7c29', topic: 'u7c29t2', diff: 'easy',
        stem: 'Flatworms (Platyhelminthes) are:',
        opts: ['Coelomate and segmented', 'Pseudocoelomate with a complete gut', 'Acoelomate with no distinct digestive system (or only sac-like gut)', 'Long nematode-like worms'], ans: 2,
        exp: 'Flatworms are acoelomate (no body cavity) and have either no gut (tapeworms) or an incomplete gut (one opening). They have bilateral symmetry, three germ layers, and are flat to allow gas exchange by diffusion.', tags: ['flatworm', 'Platyhelminthes', 'acoelomate']
    },
    {
        id: 'q722', unit: 'u7', chapter: 'u7c30', topic: 'u7c30t1', diff: 'medium',
        stem: 'An echinoderm has a body plan based on:',
        opts: ['Bilateral symmetry throughout life', 'Pentaradial (five-fold) symmetry as adults', 'Triradial symmetry', 'Complete asymmetry'], ans: 1,
        exp: 'Adult echinoderms (sea stars, sea urchins, sand dollars) have pentaradial (five-fold) symmetry. Their larvae are bilaterally symmetrical, suggesting evolutionary links to bilateral ancestors.', tags: ['echinodermata', 'pentaradial symmetry', 'body plan']
    },
    {
        id: 'q723', unit: 'u7', chapter: 'u7c31', topic: 'u7c31t1', diff: 'medium',
        stem: 'In insects, the open circulatory system is characterised by:',
        opts: ['Blood flowing through closed vessels to all tissues', 'A four-chambered heart', 'Haemolymph bathing organs directly in body cavities (haemocoel)', 'Blood carrying O₂ to cells via haemoglobin'], ans: 2,
        exp: 'Insects have an open circulatory system: haemolymph (not true blood) is pumped by a dorsal heart into sinuses (haemocoel) where it directly bathes the organs. Gases are distributed by the tracheal system, not blood.', tags: ['insect', 'open circulatory system', 'haemolymph']
    },
    {
        id: 'q724', unit: 'u7', chapter: 'u7c31', topic: 'u7c31t2', diff: 'easy',
        stem: 'The complete metamorphosis lifecycle of a butterfly (Lepidoptera) is:',
        opts: ['Egg → Nymph → Adult', 'Egg → Larva → Adult', 'Egg → Larva (caterpillar) → Pupa (chrysalis) → Adult (butterfly)', 'Egg → Adult directly'], ans: 2,
        exp: 'Butterflies undergo holometabolism (complete metamorphosis): egg → caterpillar (larva, which feeds and grows) → pupa (chrysalis, extensive transformation) → adult butterfly.', tags: ['butterfly', 'complete metamorphosis', 'holometabolism', 'lifecycle']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 8 – VERTEBRATES (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q740', unit: 'u8', chapter: 'u8c33', topic: 'u8c33t1', diff: 'medium',
        stem: 'Cartilaginous fish (sharks, rays) differ from bony fish in that they:',
        opts: ['Breathe via lungs', 'Lack scales', 'Have a skeleton entirely made of cartilage and lack a swim bladder', 'Are invertebrates'], ans: 2,
        exp: 'Chondrichthyes (sharks, rays, chimaeras) have a cartilaginous skeleton (not bone), lack a swim bladder, must keep swimming to avoid sinking, and have placoid scales.', tags: ['cartilaginous fish', 'Chondrichthyes', 'shark', 'cartilage']
    },
    {
        id: 'q741', unit: 'u8', chapter: 'u8c34', topic: 'u8c34t1', diff: 'medium',
        stem: 'Which adaptation allows birds to have extremely efficient gas exchange for the high metabolic demands of flight?',
        opts: ['Bidirectional airflow through lungs similar to mammals', 'Blind-ended alveoli for maximum surface area', 'Air sacs allowing unidirectional airflow through parabronchi for continuous O₂ extraction', 'Gills partially retained from reptilian ancestors'], ans: 2,
        exp: 'Birds have a unique respiratory system with air sacs and parabronchi. Air flows unidirectionally through parabronchi, allowing continuous, efficient O₂ extraction even during both inhalation and exhalation.', tags: ['birds', 'respiration', 'air sacs', 'parabronchi']
    },
    {
        id: 'q742', unit: 'u8', chapter: 'u8c35', topic: 'u8c35t1', diff: 'medium',
        stem: 'Why must amphibians remain close to water or moist environments?',
        opts: ['They cannot regulate body temperature', 'They can only eat aquatic prey', 'Their eggs lack a waterproof membrane and adults lose water through permeable skin', 'Their limbs are too weak for terrestrial locomotion'], ans: 2,
        exp: 'Amphibian eggs lack a waterproof amnion and dry out in air. Adult amphibians have thin, permeable skin that allows water loss (desiccation) — requiring moist environments. Most also need water for reproduction.', tags: ['amphibia', 'water dependence', 'permeable skin', 'egg']
    },
    {
        id: 'q743', unit: 'u8', chapter: 'u8c36', topic: 'u8c36t2', diff: 'easy',
        stem: 'Which of the following is a primate characteristic?',
        opts: ['One pair of mammary glands only', 'Claws instead of nails', 'No stereo vision', 'Forward-facing eyes providing binocular vision and depth perception'], ans: 3,
        exp: 'Primates are characterised by forward-facing eyes (binocular vision), grasping hands with flat nails, enlarged brain, and flexible shoulder joints — adaptations for arboreal (tree-living) life.', tags: ['primates', 'binocular vision', 'primate characteristics']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 9 – HUMAN BIOLOGY (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q760', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t3', diff: 'hard',
        stem: 'The lymphatic system\'s primary roles include all of the following EXCEPT:',
        opts: ['Returning interstitial fluid to the bloodstream', 'Transporting dietary fats from the intestine', 'Producing red blood cells in lymph nodes', 'Immune surveillance and lymphocyte production'], ans: 2,
        exp: 'The lymphatic system returns excess interstitial fluid to the blood, transports fats (as chyle via lacteals), and is the site of lymphocyte development and immune responses. Red blood cells are produced in the red bone marrow, NOT lymph nodes.', tags: ['lymphatic system', 'red blood cells', 'lymph nodes']
    },
    {
        id: 'q761', unit: 'u9', chapter: 'u9c39', topic: 'u9c39t3', diff: 'medium',
        stem: 'The liver performs all of the following EXCEPT:',
        opts: ['Detoxification of drugs and alcohol', 'Storage of glycogen', 'Production of bile', 'Secretion of insulin into the bloodstream'], ans: 3,
        exp: 'Insulin is produced by the pancreatic beta cells — NOT the liver. The liver does: detoxification, glycogen storage/release, bile production, plasma protein synthesis, urea production, lipid metabolism.', tags: ['liver', 'insulin', 'function']
    },
    {
        id: 'q762', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t1', diff: 'hard',
        stem: 'The myelin sheath around neurons:',
        opts: ['Produces neurotransmitters', 'Is made by astrocytes in the PNS', 'Is produced by Schwann cells and increases the speed of nerve impulse conduction', 'Prevents the action potential entirely'], ans: 2,
        exp: 'The myelin sheath is produced by Schwann cells (PNS) and oligodendrocytes (CNS). It insulates the axon, forcing the action potential to jump between Nodes of Ranvier (saltatory conduction), greatly increasing conduction speed.', tags: ['myelin sheath', 'Schwann cells', 'saltatory conduction', 'nerve impulse']
    },
    {
        id: 'q763', unit: 'u9', chapter: 'u9c41', topic: 'u9c41t2', diff: 'medium',
        stem: 'When blood glucose falls below normal levels, the pancreas secretes:',
        opts: ['Insulin', 'Adrenaline', 'Glucagon', 'Cortisol'], ans: 2,
        exp: 'Glucagon (from alpha cells of the pancreas) is released when blood glucose is low. It stimulates glycogenolysis (glycogen breakdown) and gluconeogenesis in the liver, raising blood glucose back to normal.', tags: ['glucagon', 'blood glucose', 'pancreas', 'homeostasis']
    },
    {
        id: 'q764', unit: 'u9', chapter: 'u9c42', topic: 'u9c42t2', diff: 'medium',
        stem: 'The role of the placenta in human pregnancy includes:',
        opts: ['Production of the embryo\'s sperm in early gestation', 'Complete separation of maternal and foetal blood', 'Exchange of gases, nutrients, and waste products between mother and foetus', 'Production of gametes'], ans: 2,
        exp: 'The placenta allows O₂ and nutrients to diffuse from maternal blood to foetal blood, and CO₂/waste to diffuse in the opposite direction, without direct mixing of blood. It also secretes hCG and progesterone to maintain pregnancy.', tags: ['placenta', 'pregnancy', 'gas exchange']
    },
    {
        id: 'q765', unit: 'u9', chapter: 'u9c43', topic: 'u9c43t1', diff: 'easy',
        stem: 'The first (non-specific) line of defence against pathogens in the human body includes:',
        opts: ['Antibody production', 'T cell activation', 'Phagocytosis by macrophages at specific sites', 'Skin, mucus membranes, and stomach acid'], ans: 3,
        exp: 'The first line of defence is physical/chemical barriers: skin (prevents entry), mucus and cilia (trap and remove pathogens), stomach acid (kills organisms), and tears/saliva (lysozyme enzyme). These are non-specific.', tags: ['innate immunity', 'first line defence', 'skin', 'mucus']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 10 – ECOLOGY (deep)
    // ══════════════════════════════════════════════════════
    {
        id: 'q780', unit: 'u10', chapter: 'u10c44', topic: 'u10c44t2', diff: 'medium',
        stem: 'Which biome is characterised by extreme cold, permafrost, and very low precipitation?',
        opts: ['Taiga (boreal forest)', 'Desert', 'Temperate grassland', 'Tundra'], ans: 3,
        exp: 'Tundra biomes are found at high latitudes (Arctic) and high altitudes. They have permafrost, very short growing seasons (<60 days), little precipitation, and are dominated by mosses, lichens, and dwarf shrubs.', tags: ['tundra', 'biome', 'permafrost']
    },
    {
        id: 'q781', unit: 'u10', chapter: 'u10c44', topic: 'u10c44t2', diff: 'easy',
        stem: 'The biome with the greatest biodiversity is the:',
        opts: ['Tundra', 'Temperate forest', 'Tropical rainforest', 'Desert'], ans: 2,
        exp: 'Tropical rainforests cover about 7% of the land surface but contain over 50% of all species. High year-round temperatures, abundant rainfall, and complex vertical structure support massive biodiversity.', tags: ['tropical rainforest', 'biodiversity', 'biome']
    },
    {
        id: 'q782', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t2', diff: 'medium',
        stem: 'In the nitrogen cycle, denitrification converts:',
        opts: ['N₂ to NH₃', 'Nitrites to nitrates', 'Nitrates back to N₂ gas', 'Ammonium to nitrites'], ans: 2,
        exp: 'Denitrification converts nitrates (NO₃⁻) and nitrites (NO₂⁻) back to N₂ gas (or N₂O), returning nitrogen to the atmosphere. It is carried out by anaerobic bacteria (e.g., Pseudomonas) in waterlogged soils.', tags: ['denitrification', 'nitrogen cycle', 'nitrate']
    },
    {
        id: 'q783', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t2', diff: 'medium',
        stem: 'In the phosphorus cycle, unlike nitrogen and carbon, phosphorus:',
        opts: ['Has a fast gaseous phase in the atmosphere', 'Cycles rapidly between living organisms and air', 'Has no significant atmospheric phase — it cycles through soil, water, and rock', 'Is fixed by bacteria in root nodules'], ans: 2,
        exp: 'Unlike carbon (CO₂) and nitrogen (N₂), phosphorus has no gaseous phase. It cycles from rock/soil (weathering) → plants → animals → decomposers → soil. Eutrophication is often caused by excess phosphorus runoff.', tags: ['phosphorus cycle', 'no gaseous phase', 'ecology']
    },
    {
        id: 'q784', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t3', diff: 'hard',
        stem: 'Interspecific competition that results in the complete elimination of one species from an ecosystem is an example of:',
        opts: ['Predation', 'Mutualism', 'Competitive exclusion principle', 'Character displacement'], ans: 2,
        exp: 'The competitive exclusion principle (Gause\'s law) states that two species competing for the same limiting resource cannot stably coexist — one will eventually outcompete and eliminate the other.', tags: ['competitive exclusion', 'ecology', 'Gause']
    },
    {
        id: 'q785', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t1', diff: 'medium',
        stem: 'Which of the following best describes primary succession?',
        opts: ['Re-colonisation of an area after a disturbance where soil still exists', 'Gradual change in species composition in a stable ecosystem', 'Colonisation of a bare substrate (rock, lava) where no soil exists', 'Replacement of forest by grassland due to climate'], ans: 2,
        exp: 'Primary succession starts on a new substrate with no soil (bare rock, volcanic lava, sand dunes). Pioneer species (lichens, mosses) begin building soil, eventually allowing more complex communities to establish.', tags: ['primary succession', 'pioneer species', 'ecology']
    },
    {
        id: 'q786', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t2', diff: 'easy',
        stem: 'The primary cause of biodiversity loss today is:',
        opts: ['Naturally occurring asteroid impacts', 'Introduction of domesticated animals', 'Acid rain from sulfur dioxide', 'Habitat destruction by humans (deforestation, urbanisation, agriculture)'], ans: 3,
        exp: 'Habitat destruction is the leading cause of biodiversity loss. When natural habitats are cleared for farming, cities, or logging, the species that depend on them lose food and shelter. Climate change and pollution also contribute.', tags: ['biodiversity loss', 'habitat destruction', 'conservation']
    },

    // ══════════════════════════════════════════════════════
    // MIXED ADVANCED QUESTIONS
    // ══════════════════════════════════════════════════════
    {
        id: 'q800', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t3', diff: 'hard',
        stem: 'Which type of bond between R-groups of amino acids is MOST responsible for maintaining a protein\'s tertiary structure?',
        opts: ['Covalent bonds only', 'Primarily disulfide bonds, Van der Waals forces, hydrogen bonds, and ionic interactions', 'Peptide bonds', 'Glycosidic bonds'], ans: 1,
        exp: 'Tertiary structure (the 3D folding of the polypeptide) is maintained by multiple types of interactions between R-groups: disulfide bonds (covalent, very strong), ionic interactions, hydrogen bonds, and hydrophobic/Van der Waals interactions.', tags: ['tertiary structure', 'protein folding', 'R-groups']
    },
    {
        id: 'q801', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t2', diff: 'easy',
        stem: 'Which statement is part of the modern cell theory?',
        opts: ['All cells have a nucleus', 'Only eukaryotic cells are alive', 'Cells arise only from pre-existing cells', 'All cells have cell walls'], ans: 2,
        exp: 'The three tenets of modern cell theory: (1) All living things are made of cells; (2) The cell is the basic unit of life; (3) All cells arise from pre-existing cells (Virchow).', tags: ['cell theory', 'modern cell theory']
    },
    {
        id: 'q802', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t4', diff: 'hard',
        stem: 'CRISPR-Cas9 is a genome editing tool that:',
        opts: ['Amplifies DNA without altering it', 'Sequences entire genomes in one step', 'Uses a guide RNA to direct the Cas9 enzyme to cut DNA at a specific target sequence', 'Transcribes proteins directly from DNA'], ans: 2,
        exp: 'CRISPR-Cas9 (Clustered Regularly Interspaced Short Palindromic Repeats) uses a single guide RNA (sgRNA) to direct the Cas9 nuclease to a specific genome location, where it makes a precise double-strand cut. This enables gene editing, correction, or insertion.', tags: ['CRISPR', 'genome editing', 'Cas9']
    },
    {
        id: 'q803', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t4', diff: 'easy',
        stem: 'Which of the following is an agent (mechanism) of evolution?',
        opts: ['Crossing over', 'Transcription', 'Genetic drift', 'Protein synthesis'], ans: 2,
        exp: 'The four main mechanisms of evolution (agents of evolutionary change) are: natural selection, genetic drift, gene flow, and mutation. Crossing over increases variation within a generation but is not itself an agent of evolution.', tags: ['mechanisms of evolution', 'genetic drift', 'natural selection']
    },
    {
        id: 'q804', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t4', diff: 'hard',
        stem: 'During an electrocardiogram (ECG), the QRS complex represents:',
        opts: ['Atrial depolarisation', 'Atrial repolarisation', 'Ventricular repolarisation', 'Ventricular depolarisation (contraction)'], ans: 3,
        exp: 'ECG components: P wave = atrial depolarisation; QRS complex = ventricular depolarisation (contraction); T wave = ventricular repolarisation. The atrial repolarisation is hidden within the QRS complex.', tags: ['ECG', 'QRS complex', 'ventricular depolarisation', 'heart']
    },
    {
        id: 'q805', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t1', diff: 'medium',
        stem: 'A keystone species is one that:',
        opts: ['Is the most abundant species in an ecosystem', 'Has a disproportionately large effect on its ecosystem relative to its biomass', 'Is at the top of every food chain', 'Has the least competition'], ans: 1,
        exp: 'A keystone species has an outsized effect on ecosystem structure relative to its abundance. Removing it causes major changes (trophic cascade). Example: sea otters control sea urchin populations, protecting kelp forests.', tags: ['keystone species', 'ecology', 'trophic cascade']
    },
    {
        id: 'q806', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t3', diff: 'medium',
        stem: 'Antibiotic resistance in bacteria spreads primarily through:',
        opts: ['Mutations only, passed to offspring through vertical gene transfer', 'Horizontal gene transfer (conjugation, transformation, transduction) between bacteria', 'Spontaneous immune responses to antibiotics', 'Recombination during meiosis'], ans: 1,
        exp: 'Antibiotic resistance genes spread rapidly through populations by horizontal gene transfer (especially conjugation via plasmids). This allows resistance to spread between unrelated bacteria, including across species.', tags: ['antibiotic resistance', 'horizontal gene transfer', 'bacteria evolution']
    },
    {
        id: 'q807', unit: 'u6', chapter: 'u6c23', topic: 'u6c23t2', diff: 'medium',
        stem: 'In plants, the generation that produces spores is called the:',
        opts: ['Gametophyte', 'Sporangium', 'Sporophyte', 'Protonema'], ans: 2,
        exp: 'In the plant life cycle, the sporophyte generation is diploid (2n) and produces haploid spores by meiosis. The gametophyte is haploid (n) and produces gametes by mitosis. In mosses the gametophyte dominates; in vascular plants the sporophyte dominates.', tags: ['sporophyte', 'gametophyte', 'plant life cycle', 'alternation of generations']
    },
    {
        id: 'q808', unit: 'u7', chapter: 'u7c32', topic: 'u7c32t1', diff: 'easy',
        stem: 'Earthworms are beneficial to soil ecology because they:',
        opts: ['Fix nitrogen directly from the atmosphere', 'Produce oxygen by photosynthesis', 'Aerate and mix soil, improving its structure and nutrient content', 'Produce antibiotics that help plants'], ans: 2,
        exp: 'Earthworms burrow through soil, improving aeration and drainage. Their casts are rich in minerals and organic matter. Charles Darwin called them "Nature\'s ploughs" for their role in soil formation.', tags: ['earthworm', 'soil', 'ecology', 'annelida']
    },
    {
        id: 'q809', unit: 'u9', chapter: 'u9c42', topic: 'u9c42t1', diff: 'medium',
        stem: 'During the ovarian cycle, which hormone surge triggers ovulation?',
        opts: ['Progesterone', 'Follicle-stimulating hormone (FSH)', 'Oestrogen', 'Luteinising hormone (LH)'], ans: 3,
        exp: 'A surge in LH (released from the anterior pituitary) around day 14 triggers the mature follicle to rupture and release the secondary oocyte (ovulation) in a ~28-day cycle.', tags: ['ovulation', 'LH surge', 'menstrual cycle', 'reproductive hormones']
    },
    {
        id: 'q810', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t3', diff: 'hard',
        stem: 'Genomic imprinting is a form of epigenetic regulation where:',
        opts: ['Alleles are always codominant', 'Expression of a gene depends on which parent it was inherited from', 'A gene mutates based on environmental conditions', 'Both copies of a gene are always silenced'], ans: 1,
        exp: 'Genomic imprinting means certain genes are expressed only from the maternal or only from the paternal allele, controlled by methylation patterns set during gamete formation. Example: the Igf2 gene is only expressed from the paternal allele in mammals.', tags: ['imprinting', 'epigenetics', 'methylation']
    },
];
