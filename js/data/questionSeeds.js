// ============================================================
// questionSeeds.js — ~2,500 seed questions for the generator
// Modern Biology (Nigerian Secondary School) — 10 Units, 47 Chapters
// ============================================================
// Format: { id, unit, chapter, topic, diff, stem, opts[4], ans(0-3), exp, tags[] }

export const seeds = [

    // ══════════════════════════════════════════════════════════
    // UNIT 1 – PRINCIPLES OF BIOLOGY
    // ══════════════════════════════════════════════════════════

    // ── Chapter 1: The Science of Life ──
    {
        id: 'q001', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t1', diff: 'easy',
        stem: 'Which of the following is NOT one of the seven themes of biology?',
        opts: ['Cell theory', 'Evolution', 'Homeostasis', 'Spontaneous generation'], ans: 3,
        exp: 'Spontaneous generation is a disproved idea (life arising from non-life). The themes of biology include cell theory, evolution, homeostasis, energy, heredity, structure/function, and science as a process.', tags: ['themes', 'intro']
    },
    {
        id: 'q002', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t1', diff: 'easy',
        stem: 'The maintenance of a stable internal environment in a living organism is called:',
        opts: ['Evolution', 'Metabolism', 'Homeostasis', 'Adaptation'], ans: 2,
        exp: 'Homeostasis is the ability of organisms to regulate internal conditions despite changes in the external environment.', tags: ['homeostasis', 'themes']
    },
    {
        id: 'q003', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t2', diff: 'easy',
        stem: 'Which of the following is a characteristic shared by ALL living things?',
        opts: ['Photosynthesis', 'Reproduction', 'Endothermy', 'Cell wall'], ans: 1,
        exp: 'All living organisms are capable of reproduction — producing offspring of the same kind. Not all organisms photosynthesise, are endothermic, or have cell walls.', tags: ['characteristics', 'life']
    },
    {
        id: 'q004', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t2', diff: 'medium',
        stem: 'Viruses are considered non-living primarily because they:',
        opts: ['Contain no genetic material', 'Are composed of proteins only', 'Cannot reproduce independently', 'Are too small to be seen'], ans: 2,
        exp: 'Viruses require a host cell\'s machinery to replicate. They cannot carry out metabolism or reproduce on their own — key criteria for life.', tags: ['virus', 'life']
    },
    {
        id: 'q005', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t3', diff: 'easy',
        stem: 'In a controlled experiment, what is the name of the factor that is deliberately changed?',
        opts: ['Control variable', 'Responding variable', 'Independent variable', 'Dependent variable'], ans: 2,
        exp: 'The independent (manipulated) variable is the one deliberately changed by the scientist. The dependent variable is the one measured in response.', tags: ['scientific method', 'experiment']
    },
    {
        id: 'q006', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t3', diff: 'medium',
        stem: 'Who first used the word "cell" after observing cork under a microscope?',
        opts: ['Antoni van Leeuwenhoek', 'Rudolf Virchow', 'Robert Hooke', 'Matthias Schleiden'], ans: 2,
        exp: 'Robert Hooke observed thin slices of cork in 1665 and named the box-like structures "cells", from the Latin cellula meaning small room.', tags: ['history', 'microscope', 'cell']
    },
    {
        id: 'q007', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t3', diff: 'hard',
        stem: 'Which scientist was first to observe living microorganisms using a high-powered lens?',
        opts: ['Robert Hooke', 'Rudolf Virchow', 'Louis Pasteur', 'Antoni van Leeuwenhoek'], ans: 3,
        exp: 'Antoni van Leeuwenhoek (1670s) ground his own lenses and was the first to observe living microorganisms including bacteria and protists.', tags: ['history', 'microscope']
    },

    // ── Chapter 2: Chemistry of Life ──
    {
        id: 'q010', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t1', diff: 'easy',
        stem: 'The smallest unit of an element is called a(n):',
        opts: ['Molecule', 'Ion', 'Atom', 'Compound'], ans: 2,
        exp: 'An atom is the smallest unit of an element that retains the chemical properties of that element.', tags: ['chemistry', 'atom']
    },
    {
        id: 'q011', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t1', diff: 'easy',
        stem: 'Which four elements make up approximately 96% of the mass of living organisms?',
        opts: ['Carbon, hydrogen, oxygen, nitrogen', 'Carbon, calcium, oxygen, sodium', 'Hydrogen, phosphorus, sulfur, iron', 'Carbon, nitrogen, calcium, potassium'], ans: 0,
        exp: 'Carbon (C), Hydrogen (H), Oxygen (O), and Nitrogen (N) collectively make up ~96% of living matter. CHON is a useful mnemonic.', tags: ['elements', 'CHON']
    },
    {
        id: 'q012', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t1', diff: 'medium',
        stem: 'A chemical bond formed by the SHARING of electrons between two atoms is called a:',
        opts: ['Ionic bond', 'Hydrogen bond', 'Covalent bond', 'Van der Waals force'], ans: 2,
        exp: 'Covalent bonds form when two atoms share electrons. Ionic bonds involve electron transfer. Hydrogen bonds and van der Waals forces are weaker interactions.', tags: ['chemical bonds', 'covalent']
    },
    {
        id: 'q013', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t2', diff: 'easy',
        stem: 'ATP is a molecule that stores and releases energy in cells. What does ATP stand for?',
        opts: ['Adenine triphosphate', 'Adenosine triphosphate', 'Adenosine triprotein', 'Adenine triprotein'], ans: 1,
        exp: 'ATP stands for Adenosine Triphosphate. It is the universal energy currency of cells, releasing energy when the terminal phosphate bond is hydrolysed.', tags: ['ATP', 'energy']
    },
    {
        id: 'q014', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'easy',
        stem: 'Water is described as a "universal solvent" because:',
        opts: ['It dissolves all substances', 'Its polarity allows it to dissolve many ionic and polar substances', 'It has a high boiling point', 'It forms covalent bonds with all molecules'], ans: 1,
        exp: 'Water\'s polarity (partial charges on O and H) allows it to surround and dissolve many ionic and polar substances, making it an excellent solvent for biological reactions.', tags: ['water', 'solvent']
    },
    {
        id: 'q015', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'medium',
        stem: 'A solution with a pH of 3 is described as:',
        opts: ['Neutral', 'Slightly acidic', 'Strongly acidic', 'Strongly basic'], ans: 2,
        exp: 'The pH scale ranges from 0 (most acidic) to 14 (most basic). pH 7 is neutral. pH 3 is strongly acidic, with H⁺ concentration 10,000 times greater than pH 7.', tags: ['pH', 'acid', 'base']
    },
    {
        id: 'q016', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'hard',
        stem: 'Which property of water allows it to resist large temperature changes, protecting organisms from thermal shock?',
        opts: ['High cohesion', 'Low density as ice', 'High specific heat capacity', 'High surface tension'], ans: 2,
        exp: 'Water\'s high specific heat capacity (4.18 J/g°C) means it absorbs a lot of heat before its temperature rises significantly — stabilising temperatures in organisms and aquatic environments.', tags: ['water', 'specific heat']
    },
    {
        id: 'q017', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t4', diff: 'easy',
        stem: 'Enzymes are biological catalysts. Which of the following correctly describes their role?',
        opts: ['They are consumed in reactions they catalyse', 'They increase the activation energy', 'They speed up reactions without being permanently altered', 'They raise the temperature of reactions'], ans: 2,
        exp: 'Enzymes are not consumed or permanently changed. They lower the activation energy of reactions, speeding them up, and can be reused.', tags: ['enzymes', 'catalyst']
    },
    {
        id: 'q018', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t4', diff: 'medium',
        stem: 'The specific region on an enzyme where the substrate binds is called the:',
        opts: ['Allosteric site', 'Active site', 'Binding groove', 'Cofactor site'], ans: 1,
        exp: 'The active site is the specific region of an enzyme that fits the substrate molecule (like a lock and key). When the substrate binds, it forms an enzyme-substrate complex.', tags: ['enzyme', 'active site']
    },
    {
        id: 'q019', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t4', diff: 'medium',
        stem: 'An enzyme is denatured after being placed at 85°C. Which statement is correct?',
        opts: ['The enzyme will recover when cooled to 37°C', 'The active site is permanently altered', 'The substrate concentration has changed', 'The enzyme becomes a better catalyst'], ans: 1,
        exp: 'Denaturation at high temperatures disrupts the hydrogen bonds and other interactions maintaining the enzyme\'s shape, permanently altering the active site so it can no longer bind the substrate.', tags: ['enzyme', 'denaturation', 'temperature']
    },

    // ── Chapter 3: Biochemistry ──
    {
        id: 'q020', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t1', diff: 'easy',
        stem: 'Large molecules built from repeating smaller units are called:',
        opts: ['Monomers', 'Isotopes', 'Polymers', 'Ions'], ans: 2,
        exp: 'Polymers are large molecules made of many repeating smaller units called monomers. For example, starch is a polymer of glucose monomers.', tags: ['polymers', 'monomers', 'biochemistry']
    },
    {
        id: 'q021', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t1', diff: 'medium',
        stem: 'The chemical reaction that joins two monomers together by removing a water molecule is called:',
        opts: ['Hydrolysis', 'Phosphorylation', 'Dehydration synthesis', 'Polymerisation'], ans: 2,
        exp: 'Dehydration synthesis (condensation reaction) joins monomers by removing a water molecule for each bond formed. The reverse, hydrolysis, uses water to break these bonds.', tags: ['dehydration synthesis', 'biochemistry']
    },
    {
        id: 'q022', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t2', diff: 'easy',
        stem: 'Which of the following is a monosaccharide?',
        opts: ['Starch', 'Cellulose', 'Maltose', 'Glucose'], ans: 3,
        exp: 'Glucose is a monosaccharide (simple sugar, C₆H₁₂O₆). Starch and cellulose are polysaccharides; maltose is a disaccharide.', tags: ['carbohydrates', 'glucose', 'monosaccharide']
    },
    {
        id: 'q023', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t2', diff: 'easy',
        stem: 'The storage form of glucose in ANIMALS is:',
        opts: ['Starch', 'Sucrose', 'Glycogen', 'Lactose'], ans: 2,
        exp: 'Animals store glucose as glycogen primarily in liver and muscle cells. Plants store glucose as starch.', tags: ['glycogen', 'storage', 'carbohydrates']
    },
    {
        id: 'q024', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t2', diff: 'medium',
        stem: 'Phospholipids are important in biology primarily because they:',
        opts: ['Store the most energy per gram', 'Make up the structural component of cell membranes', 'Carry genetic information', 'Act as enzymes'], ans: 1,
        exp: 'Phospholipids have a hydrophilic (water-loving) head and two hydrophobic (water-fearing) fatty acid tails. In water, they spontaneously form a bilayer — the basis of all cell membranes.', tags: ['phospholipid', 'membrane', 'lipids']
    },
    {
        id: 'q025', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t3', diff: 'easy',
        stem: 'What is the monomer (building block) of proteins?',
        opts: ['Fatty acid', 'Glucose', 'Amino acid', 'Nucleotide'], ans: 2,
        exp: 'Proteins are polymers of amino acids. There are 20 standard amino acids, each with a unique R-group that determines its properties.', tags: ['protein', 'amino acid']
    },
    {
        id: 'q026', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t3', diff: 'medium',
        stem: 'Two amino acids are joined by which type of bond?',
        opts: ['Phosphodiester bond', 'Glycosidic bond', 'Peptide bond', 'Hydrogen bond'], ans: 2,
        exp: 'Amino acids are linked by peptide bonds formed by dehydration synthesis between the amino group of one and the carboxyl group of the next.', tags: ['protein', 'peptide bond']
    },
    {
        id: 'q027', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t4', diff: 'easy',
        stem: 'Which base is found in RNA but NOT in DNA?',
        opts: ['Adenine', 'Guanine', 'Cytosine', 'Uracil'], ans: 3,
        exp: 'RNA contains uracil (U) instead of thymine (T). Both DNA and RNA contain adenine, guanine, and cytosine.', tags: ['RNA', 'DNA', 'bases']
    },
    {
        id: 'q028', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t4', diff: 'medium',
        stem: 'In the DNA molecule, adenine always pairs with:',
        opts: ['Cytosine', 'Guanine', 'Uracil', 'Thymine'], ans: 3,
        exp: 'In DNA, adenine pairs with thymine via 2 hydrogen bonds (A=T), while guanine pairs with cytosine via 3 hydrogen bonds (G≡C). This is known as Chargaff\'s rule.', tags: ['base pairing', 'DNA', 'Chargaff']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 2 – CELL BIOLOGY
    // ══════════════════════════════════════════════════════════

    // ── Chapter 4: Cell Structure ──
    {
        id: 'q040', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t1', diff: 'easy',
        stem: 'Who stated that "all cells come from pre-existing cells" (Omnis cellula e cellula)?',
        opts: ['Matthias Schleiden', 'Robert Hooke', 'Theodor Schwann', 'Rudolf Virchow'], ans: 3,
        exp: 'Rudolf Virchow (1855) stated "Omnis cellula e cellula" — every cell comes from a previous cell. This completed the modern cell theory.', tags: ['cell theory', 'Virchow']
    },
    {
        id: 'q041', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t2', diff: 'easy',
        stem: 'Which of the following is NOT part of the cell theory?',
        opts: ['All living organisms are composed of cells', 'The cell is the basic unit of life', 'All cells contain a nucleus', 'All cells come from pre-existing cells'], ans: 2,
        exp: 'Prokaryotic cells do not have a membrane-bound nucleus, so "all cells contain a nucleus" is incorrect. The three tenets of cell theory do not include this statement.', tags: ['cell theory']
    },
    {
        id: 'q042', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t3', diff: 'easy',
        stem: 'Which of the following is a PROKARYOTIC organism?',
        opts: ['Yeast', 'Paramecium', 'Bacterium', 'Amoeba'], ans: 2,
        exp: 'Bacteria are prokaryotes — they lack a membrane-bound nucleus. Yeast, Paramecium, and Amoeba are all eukaryotes.', tags: ['prokaryote', 'eukaryote']
    },
    {
        id: 'q043', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t3', diff: 'medium',
        stem: 'Which feature is found in PROKARYOTIC cells but NOT in eukaryotic cells?',
        opts: ['Ribosomes', 'Cell membrane', 'Nucleoid region', 'Cytoplasm'], ans: 2,
        exp: 'Prokaryotes have a nucleoid region — an area of cytoplasm where their single circular DNA strand is located — without a membrane surrounding it. Eukaryotes have a membrane-bound nucleus.', tags: ['prokaryote', 'nucleoid']
    },
    {
        id: 'q044', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'easy',
        stem: 'Which organelle is called the "powerhouse of the cell"?',
        opts: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'], ans: 2,
        exp: 'Mitochondria carry out cellular respiration, producing most of the cell\'s ATP. Their nickname "powerhouse of the cell" reflects their central role in energy production.', tags: ['mitochondria', 'organelle']
    },
    {
        id: 'q045', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'easy',
        stem: 'Where is protein synthesis carried out in the cell?',
        opts: ['Mitochondria', 'Nucleus', 'Golgi apparatus', 'Ribosome'], ans: 3,
        exp: 'Ribosomes are the site of protein synthesis (translation). They can be free in the cytoplasm or attached to the rough ER.', tags: ['ribosome', 'protein synthesis']
    },
    {
        id: 'q046', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'medium',
        stem: 'The Golgi apparatus is responsible for:',
        opts: ['Photosynthesis', 'DNA replication', 'Cellular respiration', 'Modifying, packaging, and shipping proteins'], ans: 3,
        exp: 'The Golgi apparatus receives proteins from the rough ER, modifies them (e.g., adds carbohydrate chains), and packages them into vesicles for transport to their destination.', tags: ['Golgi', 'organelle']
    },
    {
        id: 'q047', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'medium',
        stem: 'Which organelle is responsible for photosynthesis in plant cells?',
        opts: ['Mitochondrion', 'Vacuole', 'Chloroplast', 'Ribosome'], ans: 2,
        exp: 'Chloroplasts contain chlorophyll and other pigments needed to capture light energy and convert it into chemical energy (glucose) through photosynthesis.', tags: ['chloroplast', 'photosynthesis']
    },
    {
        id: 'q048', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'hard',
        stem: 'Which organelle contains its own DNA and is thought to have evolved from an ancient endosymbiotic bacterium?',
        opts: ['Nucleus', 'Ribosome', 'Golgi apparatus', 'Mitochondrion'], ans: 3,
        exp: 'Mitochondria contain circular DNA (like bacteria), divide by binary fission, and have 70S ribosomes. These features support the endosymbiotic theory — that mitochondria evolved from ancient proteobacteria engulfed by ancestral eukaryotes.', tags: ['mitochondria', 'endosymbiosis']
    },
    {
        id: 'q049', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'medium',
        stem: 'Which organelle breaks down worn-out organelles and cellular debris using digestive enzymes?',
        opts: ['Smooth ER', 'Peroxisome', 'Lysosome', 'Vacuole'], ans: 2,
        exp: 'Lysosomes contain hydrolytic enzymes (active at pH ~4.5) that break down cellular waste, pathogens, and old organelles in a process called autophagy.', tags: ['lysosome', 'organelle']
    },

    // ── Chapter 5: Cell Transport ──
    {
        id: 'q060', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'easy',
        stem: 'The movement of water across a selectively permeable membrane from a dilute to a concentrated solution is called:',
        opts: ['Active transport', 'Diffusion', 'Osmosis', 'Plasmolysis'], ans: 2,
        exp: 'Osmosis is the passive movement of water molecules through a selectively permeable membrane from a region of high water potential (low solute) to low water potential (high solute).', tags: ['osmosis', 'transport']
    },
    {
        id: 'q061', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'easy',
        stem: 'Movement of molecules from a region of HIGH concentration to LOW concentration WITHOUT using energy is called:',
        opts: ['Active transport', 'Osmosis', 'Facilitated diffusion', 'Passive transport / diffusion'], ans: 3,
        exp: 'Passive transport (including diffusion and facilitated diffusion) moves substances down their concentration gradient without using ATP.', tags: ['diffusion', 'passive transport']
    },
    {
        id: 'q062', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'medium',
        stem: 'A red blood cell placed in a hypertonic salt solution will:',
        opts: ['Remain the same', 'Burst due to water influx', 'Shrivel (crenate) as water leaves', 'Absorb salt through active transport'], ans: 2,
        exp: 'In a hypertonic solution, the external solute concentration is higher than inside the cell, so water moves out by osmosis, causing the cell to shrivel (crenation).', tags: ['osmosis', 'tonicity', 'red blood cell']
    },
    {
        id: 'q063', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'medium',
        stem: 'A plant cell placed in a hypotonic solution will:',
        opts: ['Shrink (undergo plasmolysis)', 'Burst', 'Become turgid as water enters', 'Show no change'], ans: 2,
        exp: 'In a hypotonic solution, water moves into the cell by osmosis. Plant cells don\'t burst because the cell wall provides turgor pressure, and the cell becomes firm (turgid).', tags: ['osmosis', 'plant cell', 'turgor']
    },
    {
        id: 'q064', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t2', diff: 'easy',
        stem: 'Active transport differs from passive transport because active transport:',
        opts: ['Moves substances down a concentration gradient', 'Requires no energy', 'Uses ATP to move substances against their concentration gradient', 'Occurs only in animal cells'], ans: 2,
        exp: 'Active transport requires ATP (energy) to move substances from low to high concentration — against the concentration gradient.', tags: ['active transport', 'ATP']
    },
    {
        id: 'q065', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t3', diff: 'medium',
        stem: 'The process by which white blood cells engulf and destroy bacteria is an example of:',
        opts: ['Pinocytosis', 'Exocytosis', 'Phagocytosis', 'Active transport'], ans: 2,
        exp: 'Phagocytosis ("cell eating") is a type of endocytosis in which large particles (such as bacteria) are engulfed by the cell membrane and enclosed in a vesicle.', tags: ['phagocytosis', 'endocytosis']
    },
    {
        id: 'q066', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t3', diff: 'medium',
        stem: 'A neuron releases neurotransmitters by fusing vesicles with the plasma membrane. This process is called:',
        opts: ['Endocytosis', 'Pinocytosis', 'Phagocytosis', 'Exocytosis'], ans: 3,
        exp: 'Exocytosis is the process by which cells secrete materials by fusing vesicles with the cell membrane, releasing contents to the outside.', tags: ['exocytosis', 'neurotransmitter']
    },

    // ── Chapter 6: Photosynthesis ──
    {
        id: 'q070', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t1', diff: 'easy',
        stem: 'What is the overall equation for photosynthesis?',
        opts: ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP', '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ + ATP', 'C₆H₁₂O₆ → 6CO₂ + 6H₂O + energy'], ans: 1,
        exp: 'The correct overall equation for photosynthesis is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Carbon dioxide and water are inputs; glucose and oxygen are products.', tags: ['photosynthesis', 'equation']
    },
    {
        id: 'q071', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t2', diff: 'medium',
        stem: 'Where do the light reactions of photosynthesis take place?',
        opts: ['Stroma of the chloroplast', 'Matrix of the mitochondrion', 'Thylakoid membranes', 'Cytoplasm'], ans: 2,
        exp: 'The light reactions occur on the thylakoid membranes inside the chloroplast. They use light energy to produce ATP, NADPH, and O₂ (from splitting water).', tags: ['light reactions', 'thylakoid', 'photosynthesis']
    },
    {
        id: 'q072', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t3', diff: 'medium',
        stem: 'Where does the Calvin cycle take place?',
        opts: ['Thylakoid membrane', 'Outer membrane of the chloroplast', 'Inner mitochondrial membrane', 'Stroma of the chloroplast'], ans: 3,
        exp: 'The Calvin cycle (dark reactions / light-independent reactions) takes place in the stroma — the fluid-filled space of the chloroplast outside the thylakoids.', tags: ['Calvin cycle', 'stroma', 'photosynthesis']
    },
    {
        id: 'q073', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t3', diff: 'medium',
        stem: 'In the Calvin cycle, CO₂ is initially fixed by which enzyme?',
        opts: ['Amylase', 'ATP synthase', 'Glycogen synthase', 'RuBisCO'], ans: 3,
        exp: 'RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) is the enzyme that catalyses the fixation of CO₂ during the Calvin cycle. It is the most abundant enzyme on Earth.', tags: ['Calvin cycle', 'RuBisCO', 'CO2 fixation']
    },
    {
        id: 'q074', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t1', diff: 'easy',
        stem: 'The primary pigment that absorbs light during photosynthesis is:',
        opts: ['Carotenoid', 'Xanthophyll', 'Chlorophyll', 'Phycobilin'], ans: 2,
        exp: 'Chlorophyll is the primary photosynthetic pigment, absorbing red and blue-violet light most strongly. Its green colour comes from reflected green light.', tags: ['chlorophyll', 'pigment', 'photosynthesis']
    },
    {
        id: 'q075', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t4', diff: 'medium',
        stem: 'Which of the following is a limiting factor of photosynthesis?',
        opts: ['Amount of DNA', 'Temperature of the cell nucleus', 'Concentration of ribosomes', 'Carbon dioxide concentration'], ans: 3,
        exp: 'The rate of photosynthesis can be limited by CO₂ concentration, light intensity, and temperature. These are the three main limiting factors.', tags: ['limiting factors', 'photosynthesis']
    },

    // ── Chapter 7: Cellular Respiration ──
    {
        id: 'q080', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t1', diff: 'easy',
        stem: 'The overall equation for aerobic respiration is:',
        opts: ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP', 'C₆H₁₂O₆ → 2 lactic acid + 2ATP', 'Glucose → 2 pyruvate + 2ATP (only)'], ans: 1,
        exp: 'Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (~36-38 ATP per glucose).', tags: ['respiration', 'equation', 'aerobic']
    },
    {
        id: 'q081', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t2', diff: 'easy',
        stem: 'In which part of the cell does glycolysis take place?',
        opts: ['Mitochondrial matrix', 'Nucleus', 'Inner mitochondrial membrane', 'Cytoplasm'], ans: 3,
        exp: 'Glycolysis occurs in the cytoplasm (cytosol) of the cell. It is the first stage of cellular respiration and does not require oxygen.', tags: ['glycolysis', 'cytoplasm']
    },
    {
        id: 'q082', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t2', diff: 'medium',
        stem: 'What is the net ATP yield from glycolysis?',
        opts: ['4 ATP', '38 ATP', '2 ATP', '32 ATP'], ans: 2,
        exp: 'Glycolysis produces 4 ATP but uses 2 ATP in the initial investment phase, giving a net gain of 2 ATP per glucose molecule.', tags: ['glycolysis', 'ATP']
    },
    {
        id: 'q083', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t3', diff: 'medium',
        stem: 'What is the product of pyruvate oxidation that enters the Krebs cycle?',
        opts: ['Citric acid', 'Acetyl-CoA', 'NADH', 'Oxaloacetate'], ans: 1,
        exp: 'Pyruvate (3C) is converted to acetyl-CoA (2C) and CO₂ in the mitochondrial matrix before entering the Krebs cycle.', tags: ['Krebs cycle', 'acetyl-CoA', 'pyruvate']
    },
    {
        id: 'q084', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t4', diff: 'medium',
        stem: 'What is the final electron acceptor in the electron transport chain?',
        opts: ['Carbon dioxide', 'NADH', 'Water', 'Oxygen'], ans: 3,
        exp: 'Oxygen (O₂) is the final electron acceptor in the electron transport chain. It accepts electrons and combines with H⁺ to form water (H₂O). This is why aerobic respiration requires oxygen.', tags: ['ETC', 'electron transport', 'oxygen']
    },
    {
        id: 'q085', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t4', diff: 'hard',
        stem: 'ATP synthesis in the mitochondria is driven by H⁺ flowing through ATP synthase — what is this process called?',
        opts: ['Active phosphorylation', 'Substrate-level phosphorylation', 'Chemiosmosis', 'Oxidative reduction'], ans: 2,
        exp: 'Chemiosmosis is the process by which H⁺ ions flow through ATP synthase down their electrochemical gradient, releasing energy used to synthesise ATP from ADP + Pᵢ.', tags: ['chemiosmosis', 'ATP synthase', 'ETC']
    },
    {
        id: 'q086', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t5', diff: 'easy',
        stem: 'Lactic acid fermentation occurs in:',
        opts: ['Yeast cells', 'Plant cells in sunlight', 'Human muscle cells during intense exercise', 'Bacteria in the mouth only'], ans: 2,
        exp: 'Lactic acid fermentation occurs in animal muscle cells when O₂ is insufficient. Pyruvate is reduced to lactate, regenerating NAD⁺ so glycolysis can continue.', tags: ['fermentation', 'lactic acid', 'anaerobic']
    },
    {
        id: 'q087', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t5', diff: 'medium',
        stem: 'Alcoholic fermentation produces which two products?',
        opts: ['Lactate + NADH', 'Lactate + CO₂', 'Ethanol + NADH', 'Ethanol + CO₂'], ans: 3,
        exp: 'Alcoholic fermentation (in yeast): pyruvate → acetaldehyde + CO₂, then acetaldehyde + NADH → ethanol + NAD⁺. Products are ethanol and CO₂.', tags: ['alcoholic fermentation', 'yeast', 'ethanol']
    },

    // ── Chapter 8: Cell Reproduction ──
    {
        id: 'q090', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t1', diff: 'easy',
        stem: 'The stage of the cell cycle during which DNA is replicated is:',
        opts: ['G1 phase', 'G2 phase', 'M phase', 'S phase'], ans: 3,
        exp: 'DNA synthesis occurs in the S (synthesis) phase of interphase. The cell duplicates its chromosomes before entering mitosis.', tags: ['cell cycle', 'S phase', 'DNA replication']
    },
    {
        id: 'q091', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t2', diff: 'easy',
        stem: 'In which phase of mitosis do chromosomes align at the centre (equator) of the cell?',
        opts: ['Prophase', 'Anaphase', 'Telophase', 'Metaphase'], ans: 3,
        exp: 'During metaphase, spindle fibres attach to the centromeres of chromosomes and align them at the metaphase plate (cell equator). This ensures accurate chromosome distribution.', tags: ['mitosis', 'metaphase']
    },
    {
        id: 'q092', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t2', diff: 'medium',
        stem: 'In anaphase, what is pulled apart to opposite poles of the cell?',
        opts: ['Entire chromosomes randomly', 'Homologous chromosomes', 'Sister chromatids', 'Nucleosomes'], ans: 2,
        exp: 'In anaphase of mitosis, spindle fibres shorten and pull the sister chromatids apart, moving them to opposite poles of the cell.', tags: ['mitosis', 'anaphase', 'sister chromatids']
    },
    {
        id: 'q093', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t3', diff: 'medium',
        stem: 'In animal cells, cytokinesis occurs by:',
        opts: ['Formation of a cell plate from Golgi vesicles', 'Cell wall synthesis', 'DNA fragmentation', 'Inward pinching by a cleavage furrow'], ans: 3,
        exp: 'In animal cells, a cleavage furrow forms at the cell equator as an actin-myosin ring contracts, eventually pinching the cell into two daughter cells.', tags: ['cytokinesis', 'animal cell', 'cleavage furrow']
    },
    {
        id: 'q094', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t4', diff: 'medium',
        stem: 'Cancer can result from mutations in genes that regulate the cell cycle. The tumour suppressor gene p53 normally:',
        opts: ['Stimulates cell division', 'Activates CDKs at the G1 checkpoint', 'Inhibits cell division and triggers apoptosis when DNA is damaged', 'Produces growth factors'], ans: 2,
        exp: 'p53 detects DNA damage and can halt the cell cycle (allowing repair) or trigger apoptosis (programmed cell death). Mutation of p53 is found in >50% of human cancers.', tags: ['p53', 'tumour suppressor', 'cancer', 'cell cycle']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 3 – GENETICS
    // ══════════════════════════════════════════════════════════

    // ── Chapter 9: Fundamentals of Genetics ──
    {
        id: 'q100', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'easy',
        stem: 'Mendel\'s Law of Segregation states that:',
        opts: ['Traits become blended in offspring', 'Two alleles for each trait separate during gamete formation', 'Alleles from different genes always move together', 'All traits are dominant'], ans: 1,
        exp: 'The Law of Segregation states that the two alleles for a trait separate (segregate) during gamete formation, so each gamete receives only one allele for each gene.', tags: ['Mendel', 'segregation', 'law']
    },
    {
        id: 'q101', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'easy',
        stem: 'In a monohybrid cross between two heterozygous parents (Aa × Aa), what is the expected phenotype ratio in the offspring?',
        opts: ['1:1', '1:2:1', '2:1', '3:1'], ans: 3,
        exp: 'The Punnett square gives genotypes 1 AA : 2 Aa : 1 aa. Since A is dominant, the AA and Aa individuals have the dominant phenotype: ratio is 3 dominant : 1 recessive.', tags: ['Mendel', 'monohybrid', 'phenotype ratio']
    },
    {
        id: 'q102', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'medium',
        stem: 'An individual with genotype Bb is said to be:',
        opts: ['Homozygous dominant', 'Homozygous recessive', 'Heterozygous', 'Dihybrid'], ans: 2,
        exp: 'A heterozygous individual has two different alleles for a gene (Bb). Homozygous means both alleles are the same (BB or bb).', tags: ['heterozygous', 'genotype']
    },
    {
        id: 'q103', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'medium',
        stem: 'In a dihybrid cross (AaBb × AaBb), what is the expected phenotype ratio?',
        opts: ['1:2:1', '3:1', '9:3:3:1', '1:1:1:1'], ans: 2,
        exp: 'The dihybrid cross produces a 9:3:3:1 phenotype ratio for two independently assorting genes with complete dominance.', tags: ['dihybrid', 'genetics', 'ratio']
    },
    {
        id: 'q104', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t3', diff: 'easy',
        stem: 'A Punnett square is used to:',
        opts: ['Determine amino acid sequences', 'Map chromosomes', 'Predict the probability of offspring genotypes and phenotypes', 'Sequence DNA'], ans: 2,
        exp: 'A Punnett square is a diagram used to predict the likelihood of various genotypes and phenotypes in the offspring of a genetic cross.', tags: ['Punnett square', 'genetics', 'probability']
    },

    // ── Chapter 10: Patterns of Heredity ──
    {
        id: 'q110', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t1', diff: 'easy',
        stem: 'A cross between a red flower (RR) and a white flower (rr) produces only pink flowers (Rr). This is an example of:',
        opts: ['Codominance', 'Complete dominance', 'Incomplete dominance', 'Epistasis'], ans: 2,
        exp: 'Incomplete dominance occurs when neither allele is fully dominant, producing an intermediate (blended) phenotype. Red × White → Pink in 4 o\'clock plants is the classic example.', tags: ['incomplete dominance', 'heredity']
    },
    {
        id: 'q111', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t1', diff: 'medium',
        stem: 'Which blood type results from codominance of the iᴬ and iᴮ alleles?',
        opts: ['Type A', 'Type B', 'Type O', 'Type AB'], ans: 3,
        exp: 'In the ABO blood system, iᴬ and iᴮ are codominant. A person with genotype iᴬiᴮ has both A and B antigens on their red blood cells — blood type AB.', tags: ['codominance', 'ABO', 'blood type']
    },
    {
        id: 'q112', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t2', diff: 'easy',
        stem: 'In humans, sex is determined by:',
        opts: ['The age of the father', 'The chromosome content of the sperm', 'The temperature during development', 'Whether the egg is fertilised or not'], ans: 1,
        exp: 'Sex in humans is determined by the sex chromosomes in the sperm: sperm carrying an X chromosome produce females (XX), while Y-bearing sperm produce males (XY).', tags: ['sex determination', 'X chromosome', 'Y chromosome']
    },
    {
        id: 'q113', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t2', diff: 'medium',
        stem: 'Colour blindness is an X-linked recessive trait. A carrier mother (Xᴴx) and a normal father (XY) have children. What percentage of their sons will be colour blind?',
        opts: ['0%', '25%', '75%', '50%'], ans: 3,
        exp: 'Sons receive the Y chromosome from the father and one X from the mother. Half the mother\'s X chromosomes carry the colour blindness allele, so 50% of sons will be colour blind.', tags: ['X-linked', 'colour blindness', 'inheritance']
    },
    {
        id: 'q114', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t3', diff: 'medium',
        stem: 'Which type of trait is controlled by many genes and shows a continuous range of variation in a population?',
        opts: ['X-linked trait', 'Polygenic trait', 'Autosomal dominant trait', 'Codominant trait'], ans: 1,
        exp: 'Polygenic traits (e.g., height, skin colour, body mass) are controlled by multiple genes and show a bell-curve distribution of phenotypes in a population.', tags: ['polygenic', 'continuous variation']
    },

    // ── Chapter 11: DNA and Genes ──
    {
        id: 'q120', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t1', diff: 'easy',
        stem: 'The structure of DNA was described as a double helix in 1953 by:',
        opts: ['Mendel and Morgan', 'Griffith and Avery', 'Watson and Crick', 'Chargaff and Franklin'], ans: 2,
        exp: 'James Watson and Francis Crick, using X-ray data from Rosalind Franklin and Maurice Wilkins, described the double helix structure of DNA in 1953 in the journal Nature.', tags: ['DNA structure', 'Watson Crick', 'double helix']
    },
    {
        id: 'q121', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t2', diff: 'medium',
        stem: 'DNA replication is described as "semiconservative" because:',
        opts: ['Only half of the DNA is replicated', 'Half of the nucleotides are recycled', 'Each new DNA double helix consists of one original strand and one new strand', 'The process conserves energy'], ans: 2,
        exp: 'Semiconservative replication (demonstrated by Meselson and Stahl in 1958) means each daughter DNA molecule gets one parental (original) strand and one newly synthesised strand.', tags: ['semiconservative', 'DNA replication']
    },
    {
        id: 'q122', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t2', diff: 'medium',
        stem: 'Which enzyme is responsible for unwinding the DNA double helix during replication?',
        opts: ['DNA ligase', 'DNA polymerase', 'Primase', 'Helicase'], ans: 3,
        exp: 'Helicase breaks the hydrogen bonds between base pairs, unwinding and separating the two DNA strands at the replication fork so that each strand can serve as a template.', tags: ['helicase', 'replication', 'enzyme']
    },
    {
        id: 'q123', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t3', diff: 'easy',
        stem: 'Transcription is the process of:',
        opts: ['DNA from RNA', 'Protein from mRNA', 'RNA from DNA', 'Amino acids from tRNA'], ans: 2,
        exp: 'Transcription is the synthesis of RNA (specifically pre-mRNA) using a DNA template, catalysed by RNA polymerase.', tags: ['transcription', 'RNA', 'DNA']
    },
    {
        id: 'q124', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t4', diff: 'easy',
        stem: 'A codon is:',
        opts: ['A three-base sequence on tRNA', 'An amino acid sequence', 'A three-base sequence on mRNA that codes for an amino acid', 'A gene regulatory sequence'], ans: 2,
        exp: 'A codon is a sequence of three nucleotides (triplet) on mRNA that specifies either a particular amino acid or a stop signal during translation.', tags: ['codon', 'translation', 'genetic code']
    },
    {
        id: 'q125', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t4', diff: 'medium',
        stem: 'The universal start codon, AUG, codes for which amino acid?',
        opts: ['Lysine', 'Leucine', 'Tryptophan', 'Methionine'], ans: 3,
        exp: 'AUG is the start codon in all three domains of life and codes for methionine (Met). In prokaryotes, the initiator amino acid is formylmethionine (fMet).', tags: ['start codon', 'AUG', 'methionine']
    },
    {
        id: 'q126', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t4', diff: 'medium',
        stem: 'Which organelle is the site where mRNA is translated into protein?',
        opts: ['Nucleus', 'Ribosome', 'Golgi apparatus', 'Smooth ER'], ans: 1,
        exp: 'Translation occurs at ribosomes. Free ribosomes synthesise cytoplasmic proteins; ribosomes attached to the rough ER synthesise secretory and membrane proteins.', tags: ['ribosome', 'translation', 'protein synthesis']
    },
    {
        id: 'q127', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t5', diff: 'hard',
        stem: 'In the lac operon of E. coli, which molecule acts as the inducer, switching the operon ON?',
        opts: ['Glucose', 'Lactose (allolactose)', 'RNA polymerase', 'The repressor protein'], ans: 1,
        exp: 'Allolactose (derived from lactose) binds to the repressor protein, altering its shape so it can no longer bind the operator — allowing transcription of the lactose metabolism genes.', tags: ['lac operon', 'gene regulation', 'E. coli']
    },

    // ── Chapter 12: Gene Technology ──
    {
        id: 'q130', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t1', diff: 'medium',
        stem: 'Restriction enzymes are used in genetic engineering to:',
        opts: ['Replicate DNA', 'Cut DNA at specific recognition sequences', 'Join DNA fragments', 'Remove introns from mRNA'], ans: 1,
        exp: 'Restriction endonucleases recognise specific short DNA sequences (restriction sites) and cut the DNA there. They are essential tools for creating recombinant DNA.', tags: ['restriction enzyme', 'genetic engineering']
    },
    {
        id: 'q131', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t2', diff: 'medium',
        stem: 'DNA fingerprinting works primarily by analysing:',
        opts: ['Single genes for disease', 'RNA expression levels', 'Short tandem repeats (STRs)', 'Protein sequences'], ans: 2,
        exp: 'DNA fingerprinting uses PCR and gel electrophoresis to identify the pattern of short tandem repeats (STRs) at specific loci in the genome — these vary between individuals.', tags: ['DNA fingerprinting', 'STR', 'forensics']
    },
    {
        id: 'q132', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t3', diff: 'medium',
        stem: 'The Human Genome Project was completed in:',
        opts: ['1990', '1997', '2003', '2010'], ans: 2,
        exp: 'The Human Genome Project officially completed in April 2003, sequencing the ~3 billion base pairs of the human genome. It began in 1990 as an international collaboration.', tags: ['human genome project', 'genomics']
    },

    // ── Chapter 13: Chromosomal Genetics ──
    {
        id: 'q140', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t2', diff: 'easy',
        stem: 'Down syndrome is caused by:',
        opts: ['A deletion on chromosome 21', 'Having only one chromosome 21', 'Trisomy 21 (three copies of chromosome 21)', 'A translocation of the X chromosome'], ans: 2,
        exp: 'Down syndrome (Trisomy 21) results from non-disjunction during meiosis, resulting in gametes with an extra chromosome 21. The individual has 47 instead of 46 chromosomes.', tags: ['Down syndrome', 'trisomy 21', 'non-disjunction']
    },
    {
        id: 'q141', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t2', diff: 'medium',
        stem: 'What is the chromosomal composition of a person with Turner syndrome?',
        opts: ['XXY', 'XYY', 'XXX', '45,X (monosomy X)'], ans: 3,
        exp: 'Turner syndrome (45,X) results from monosomy of the sex chromosomes — affected individuals have only one X chromosome. It occurs in ~1/2500 live female births.', tags: ['Turner syndrome', 'monosomy X']
    },
    {
        id: 'q142', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t3', diff: 'medium',
        stem: 'Sickle cell anaemia is caused by a mutation that results in:',
        opts: ['An extra copy of chromosome 11', 'Abnormal haemoglobin that distorts red blood cells into a sickle shape', 'A sex-linked recessive trait affecting only males', 'Deletion of the β-globin gene'], ans: 1,
        exp: 'Sickle cell anaemia results from a single nucleotide mutation in the β-globin gene (Glu→Val at position 6), producing HbS that polymerises when deoxygenated, distorting RBCs into a sickle shape.', tags: ['sickle cell', 'haemoglobin', 'mutation']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 4 – EVOLUTION
    // ══════════════════════════════════════════════════════════
    {
        id: 'q150', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t1', diff: 'easy',
        stem: 'Charles Darwin published "On the Origin of Species" in:',
        opts: ['1831', '1842', '1859', '1900'], ans: 2,
        exp: 'Darwin published his landmark work "On the Origin of Species by Means of Natural Selection" on 24 November 1859 — 50 years after his birth.', tags: ['Darwin', 'evolution', 'natural selection']
    },
    {
        id: 'q151', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t1', diff: 'easy',
        stem: 'According to Darwin\'s theory of natural selection, which individuals are most likely to survive and reproduce?',
        opts: ['The largest individuals in a population', 'Individuals with the most mutations', 'Individuals best adapted to their environment', 'The youngest individuals'], ans: 2,
        exp: 'Natural selection favours individuals with heritable traits that improve their ability to survive and reproduce in their current environment — these individuals pass on more genes to the next generation.', tags: ['natural selection', 'adaptation', 'fitness']
    },
    {
        id: 'q152', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t2', diff: 'medium',
        stem: 'Structures that have a common evolutionary origin but different functions (such as a human arm and a whale flipper) are called:',
        opts: ['Analogous structures', 'Vestigial structures', 'Convergent structures', 'Homologous structures'], ans: 3,
        exp: 'Homologous structures share a common evolutionary ancestor (common origin) even if they now serve different functions. This is evidence of shared ancestry (common descent).', tags: ['homologous', 'evolution', 'evidence']
    },
    {
        id: 'q153', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t3', diff: 'medium',
        stem: 'Random change in allele frequencies in a small population is called:',
        opts: ['Natural selection', 'Gene flow', 'Genetic drift', 'Mutation'], ans: 2,
        exp: 'Genetic drift is the random change in allele frequencies caused by chance events — its effect is more pronounced in small populations and can lead to loss of alleles.', tags: ['genetic drift', 'allele frequency', 'evolution']
    },
    {
        id: 'q154', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t4', diff: 'hard',
        stem: 'The Hardy-Weinberg equation is p² + 2pq + q² = 1. If the frequency of the recessive homozygote (q²) is 0.16, what is q?',
        opts: ['0.16', '0.36', '0.64', '0.4'], ans: 3,
        exp: 'q² = 0.16, so q = √0.16 = 0.4. Then p = 1 − 0.4 = 0.6. The genotype frequencies are: p² = 0.36 (AA), 2pq = 0.48 (Aa), q² = 0.16 (aa).', tags: ['Hardy-Weinberg', 'population genetics', 'calculation']
    },
    {
        id: 'q155', unit: 'u4', chapter: 'u4c14', topic: 'u4c14t2', diff: 'medium',
        stem: 'Which type of dating technique using radioactive isotopes is best for dating fossils up to 50,000 years old?',
        opts: ['Potassium-40 dating', 'Uranium-238 dating', 'Carbon-14 dating', 'Rubidium-87 dating'], ans: 2,
        exp: 'Carbon-14 (¹⁴C) has a half-life of ~5,730 years, making it useful for dating organic material up to ~50,000 years old. Longer-lived isotopes (K-40, U-238) are used for older rocks.', tags: ['carbon dating', 'fossil record', 'radiometric']
    },
    {
        id: 'q156', unit: 'u4', chapter: 'u4c16', topic: 'u4c16t2', diff: 'medium',
        stem: 'What type of speciation occurs when populations are separated by a geographic barrier?',
        opts: ['Sympatric speciation', 'Parapatric speciation', 'Allopatric speciation', 'Polyploid speciation'], ans: 2,
        exp: 'Allopatric speciation occurs when a geographic barrier (mountain, river, ocean) separates a population, preventing gene flow. Over time, the isolated populations diverge genetically and become new species.', tags: ['speciation', 'allopatric', 'geography']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 5 – MICROORGANISMS
    // ══════════════════════════════════════════════════════════
    {
        id: 'q160', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'easy',
        stem: 'The cell wall of bacteria is composed of:',
        opts: ['Cellulose', 'Chitin', 'Peptidoglycan', 'Lignin'], ans: 2,
        exp: 'Bacterial cell walls are made of peptidoglycan — a polymer of sugars cross-linked with short peptide chains. Antibiotics like penicillin target peptidoglycan synthesis.', tags: ['bacteria', 'cell wall', 'peptidoglycan']
    },
    {
        id: 'q161', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'medium',
        stem: 'In the Gram stain technique, Gram-positive bacteria appear:',
        opts: ['Pink/red', 'Green', 'Yellow', 'Purple/violet'], ans: 3,
        exp: 'Gram-positive bacteria have a thick peptidoglycan cell wall that retains the crystal violet stain, appearing purple/violet. Gram-negative bacteria have a thin wall and outer membrane, and appear pink after counterstaining.', tags: ['Gram stain', 'bacteria']
    },
    {
        id: 'q162', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t2', diff: 'easy',
        stem: 'A virus consists of:',
        opts: ['A cell membrane and DNA only', 'An organelle-containing cell', 'Genetic material (DNA or RNA) enclosed in a protein coat (capsid)', 'A prokaryotic cell that lacks mitochondria'], ans: 2,
        exp: 'Viruses are non-cellular infectious particles consisting of genetic material (DNA or RNA) surrounded by a protein coat called the capsid. Some viruses also have a lipid envelope.', tags: ['virus', 'capsid', 'genetic material']
    },
    {
        id: 'q163', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t2', diff: 'medium',
        stem: 'In the lytic cycle of a bacteriophage, what happens to the host bacterial cell?',
        opts: ['It survives and acquires viral genes permanently', 'The viral DNA integrates into the host chromosome', 'It is destroyed (lysed) as new phages are released', 'It becomes resistant to future infections'], ans: 2,
        exp: 'In the lytic cycle, the bacteriophage hijacks the host cell\'s machinery to replicate, then the cell bursts (lyses) releasing hundreds of new phage particles.', tags: ['lytic cycle', 'bacteriophage', 'virus']
    },
    {
        id: 'q164', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t1', diff: 'easy',
        stem: 'The cell walls of fungi are made of:',
        opts: ['Cellulose', 'Peptidoglycan', 'Lignin', 'Chitin'], ans: 3,
        exp: 'Fungal cell walls contain chitin (N-acetylglucosamine polymer) — the same material found in insect exoskeletons. This distinguishes fungi from plants (cellulose) and bacteria (peptidoglycan).', tags: ['fungi', 'chitin', 'cell wall']
    },
    {
        id: 'q165', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t1', diff: 'medium',
        stem: 'Fungi obtain nutrients by:',
        opts: ['Photosynthesis', 'Phagocytosis', 'Absorptive heterotrophy — secreting digestive enzymes and absorbing the products', 'Chemosynthesis'], ans: 2,
        exp: 'Fungi are absorptive heterotrophs: they secrete extracellular digestive enzymes into organic matter, break it down, and absorb the small molecules. This makes them the primary decomposers in ecosystems.', tags: ['fungi', 'nutrition', 'decomposers']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 6 – PLANTS
    // ══════════════════════════════════════════════════════════
    {
        id: 'q170', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t1', diff: 'easy',
        stem: 'Which tissue transports water and dissolved minerals from roots to all parts of a plant?',
        opts: ['Phloem', 'Epidermis', 'Cortex', 'Xylem'], ans: 3,
        exp: 'Xylem transports water and dissolved minerals (inorganic ions) upward from the roots to leaves and other parts. Xylem vessels are made of dead cells and form continuous tubes.', tags: ['xylem', 'transport', 'plant']
    },
    {
        id: 'q171', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t1', diff: 'easy',
        stem: 'Which tissue transports dissolved sugars (produced by photosynthesis) through a plant?',
        opts: ['Xylem', 'Epidermis', 'Endodermis', 'Phloem'], ans: 3,
        exp: 'Phloem transports carbohydrates (mainly as sucrose) produced in leaves to growing tissues, roots, and storage organs — in both directions. Phloem vessels consist of sieve tube elements and companion cells.', tags: ['phloem', 'translocation', 'plant']
    },
    {
        id: 'q172', unit: 'u6', chapter: 'u6c25', topic: 'u6c25t1', diff: 'medium',
        stem: 'Transpiration in plants refers to:',
        opts: ['The absorption of water by roots', 'The transport of minerals through phloem', 'The production of glucose in leaves', 'The loss of water vapour from leaves mainly through stomata'], ans: 3,
        exp: 'Transpiration is the evaporation of water from the aerial parts of a plant, primarily through stomata in leaves. It creates negative pressure (tension) that pulls water up through the xylem.', tags: ['transpiration', 'stomata', 'water']
    },
    {
        id: 'q173', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t1', diff: 'medium',
        stem: 'Guard cells are found in leaves and are responsible for:',
        opts: ['Absorbing CO₂ permanently', 'Synthesising chlorophyll', 'Regulating stomata opening and closing', 'Transporting water in the xylem'], ans: 2,
        exp: 'Guard cells are paired sausage-shaped cells surrounding each stoma. When they become turgid (gain water), the stoma opens for gas exchange; when flaccid, the stoma closes, conserving water.', tags: ['guard cells', 'stomata', 'transpiration']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 7 – INVERTEBRATES
    // ══════════════════════════════════════════════════════════
    {
        id: 'q180', unit: 'u7', chapter: 'u7c27', topic: 'u7c27t1', diff: 'easy',
        stem: 'All animals are:',
        opts: ['Autotrophs', 'Prokaryotes', 'Multicellular eukaryotic heterotrophs', 'Unicellular organisms'], ans: 2,
        exp: 'Animals are multicellular, eukaryotic, and heterotrophic — they cannot make their own food and must consume organic matter from other organisms.', tags: ['animals', 'characteristics']
    },
    {
        id: 'q181', unit: 'u7', chapter: 'u7c31', topic: 'u7c31t1', diff: 'easy',
        stem: 'The hard outer covering of arthropods is called the:',
        opts: ['Endoskeleton', 'Coelom', 'Exoskeleton', 'Cuticle'], ans: 2,
        exp: 'Arthropods have an exoskeleton made of chitin. It provides protection and points of muscle attachment, but must be periodically shed (ecdysis) to allow growth.', tags: ['arthropod', 'exoskeleton', 'chitin']
    },
    {
        id: 'q182', unit: 'u7', chapter: 'u7c31', topic: 'u7c31t1', diff: 'medium',
        stem: 'Insects are distinguished from other arthropods by having:',
        opts: ['8 legs and 2 body sections', '10 or more legs', '3 body sections, 3 pairs of legs, and usually 2 pairs of wings', '4 pairs of legs and 2 body sections'], ans: 2,
        exp: 'Insects have three body sections (head, thorax, abdomen), three pairs of legs (6 legs), and usually one or two pairs of wings. Spiders have 4 pairs of legs and 2 body sections.', tags: ['insects', 'arthropod', 'characteristics']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 8 – VERTEBRATES
    // ══════════════════════════════════════════════════════════
    {
        id: 'q190', unit: 'u8', chapter: 'u8c36', topic: 'u8c36t1', diff: 'easy',
        stem: 'Which feature is unique to mammals?',
        opts: ['Four-chambered heart', 'Warm-bloodedness', 'Scales', 'Mammary glands (milk production)'], ans: 3,
        exp: 'Mammary glands that produce milk to nurse offspring are unique to mammals. Both birds and mammals have four-chambered hearts and are endothermic.', tags: ['mammals', 'mammary glands', 'characteristics']
    },
    {
        id: 'q191', unit: 'u8', chapter: 'u8c36', topic: 'u8c36t1', diff: 'medium',
        stem: 'Which group of mammals lays eggs?',
        opts: ['Marsupials', 'Placentals', 'Monotremes', 'Cetaceans'], ans: 2,
        exp: 'Monotremes (platypus and echidnas) are the only egg-laying mammals. Marsupials give birth to highly undeveloped young kept in a pouch; placentals develop internally via a placenta.', tags: ['monotremes', 'mammals', 'egg-laying']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 9 – HUMAN BIOLOGY
    // ══════════════════════════════════════════════════════════
    {
        id: 'q200', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t1', diff: 'easy',
        stem: 'Blood is pumped from the right ventricle to the lungs by the:',
        opts: ['Coronary artery', 'Pulmonary artery', 'Aorta', 'Pulmonary vein'], ans: 1,
        exp: 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs for oxygenation. The pulmonary vein then returns oxygenated blood to the left atrium.', tags: ['heart', 'pulmonary artery', 'circulation']
    },
    {
        id: 'q201', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t1', diff: 'easy',
        stem: 'Which component of blood is responsible for transporting oxygen?',
        opts: ['White blood cells', 'Platelets', 'Plasma', 'Red blood cells (haemoglobin)'], ans: 3,
        exp: 'Red blood cells contain haemoglobin, an iron-containing protein that binds O₂ in the lungs and releases it to tissues. Each RBC contains ~270 million haemoglobin molecules.', tags: ['haemoglobin', 'RBC', 'oxygen transport']
    },
    {
        id: 'q202', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t2', diff: 'easy',
        stem: 'Gas exchange in the lungs occurs in tiny air sacs called:',
        opts: ['Bronchi', 'Trachea', 'Bronchioles', 'Alveoli'], ans: 3,
        exp: 'Alveoli are the tiny, walled air sacs at the end of the bronchiolar tree. Their thin walls (~0.2 µm) and massive surface area (~70 m²) allow efficient O₂/CO₂ diffusion into/out of blood capillaries.', tags: ['alveoli', 'gas exchange', 'lungs']
    },
    {
        id: 'q203', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t1', diff: 'medium',
        stem: 'The resting membrane potential of a neuron is approximately:',
        opts: ['+70 mV', '0 mV', '-70 mV', '+40 mV'], ans: 2,
        exp: 'The resting membrane potential of a typical neuron is about -70 mV (inside negative relative to outside), maintained by the Na⁺/K⁺ pump and selective ion channels.', tags: ['neuron', 'resting potential', 'membrane']
    },
    {
        id: 'q204', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t1', diff: 'medium',
        stem: 'What is the chemical messenger released by one neuron into a synapse to communicate with the next neuron?',
        opts: ['Hormone', 'Neurotransmitter', 'Enzyme', 'Ion pump'], ans: 1,
        exp: 'Neurotransmitters (e.g., acetylcholine, dopamine, serotonin) are chemical messengers released from a presynaptic neuron\'s vesicles into the synapse, binding receptors on the postsynaptic cell.', tags: ['neurotransmitter', 'synapse', 'nervous system']
    },
    {
        id: 'q205', unit: 'u9', chapter: 'u9c43', topic: 'u9c43t1', diff: 'easy',
        stem: 'Which type of blood cell produces antibodies?',
        opts: ['T lymphocytes', 'Red blood cells', 'Monocytes', 'B lymphocytes'], ans: 3,
        exp: 'B lymphocytes (B cells) differentiate into plasma cells that produce antibodies — Y-shaped proteins that bind specifically to pathogens (antigens) and mark them for destruction.', tags: ['B cells', 'antibodies', 'immune system']
    },
    {
        id: 'q206', unit: 'u9', chapter: 'u9c43', topic: 'u9c43t1', diff: 'medium',
        stem: 'Which cells are targeted and destroyed by HIV, leading to AIDS?',
        opts: ['B lymphocytes', 'Macrophages', 'Red blood cells', 'CD4⁺ helper T cells'], ans: 3,
        exp: 'HIV specifically infects CD4⁺ helper T cells (T-helper lymphocytes). As HIV replicates, it kills these cells. When CD4⁺ count falls below 200/µL, the immune system collapses, resulting in AIDS.', tags: ['HIV', 'AIDS', 'T cells', 'immune system']
    },
    {
        id: 'q207', unit: 'u9', chapter: 'u9c43', topic: 'u9c43t1', diff: 'medium',
        stem: 'Vaccination confers immunity by:',
        opts: ['Directly killing all pathogens in the body', 'Stimulating the formation of memory B and T cells without causing full disease', 'Producing antibodies immediately on injection', 'Increasing the white blood cell count permanently'], ans: 1,
        exp: 'Vaccines contain antigens (or weakened/killed pathogens) that stimulate the immune system to produce memory cells. On future exposure to the real pathogen, these memory cells enable a rapid secondary immune response.', tags: ['vaccination', 'immunity', 'memory cells']
    },

    // ══════════════════════════════════════════════════════════
    // UNIT 10 – ECOLOGY
    // ══════════════════════════════════════════════════════════
    {
        id: 'q210', unit: 'u10', chapter: 'u10c44', topic: 'u10c44t1', diff: 'easy',
        stem: 'The part of Earth that contains all living organisms is called the:',
        opts: ['Lithosphere', 'Hydrosphere', 'Biosphere', 'Atmosphere'], ans: 2,
        exp: 'The biosphere is the zone of Earth that supports life — encompassing parts of the atmosphere, hydrosphere (water), and lithosphere (soil/rock). It extends from ~10 km above sea level to ~10 km in the ocean.', tags: ['biosphere', 'ecology']
    },
    {
        id: 'q211', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t1', diff: 'easy',
        stem: 'A sequence showing how energy and nutrients pass from one organism to another is called a:',
        opts: ['Food web', 'Ecological pyramid', 'Food chain', 'Trophic cascade'], ans: 2,
        exp: 'A food chain is a linear sequence showing who eats whom in an ecosystem, from producers through several levels of consumers. A food web shows the complex interconnections of multiple food chains.', tags: ['food chain', 'ecology', 'energy flow']
    },
    {
        id: 'q212', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t1', diff: 'medium',
        stem: 'Approximately what percentage of energy is transferred from one trophic level to the next?',
        opts: ['50%', '1%', '100%', '10%'], ans: 3,
        exp: 'The 10% rule: only about 10% of energy at one trophic level is transferred to the next (e.g., herbivore to carnivore). The rest is lost as heat (respiration) or feces.', tags: ['10% rule', 'energy transfer', 'trophic level']
    },
    {
        id: 'q213', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t2', diff: 'medium',
        stem: 'The conversion of atmospheric nitrogen gas (N₂) into ammonia (NH₃) by bacteria is called:',
        opts: ['Nitrification', 'Denitrification', 'Mineralisation', 'Nitrogen fixation'], ans: 3,
        exp: 'Nitrogen fixation is carried out by nitrogen-fixing bacteria (e.g., Rhizobium in legume root nodules and free-living Azotobacter). They convert N₂ to NH₃, making nitrogen available to plants.', tags: ['nitrogen fixation', 'nitrogen cycle', 'Rhizobium']
    },
    {
        id: 'q214', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t1', diff: 'easy',
        stem: 'The maximum population size that an environment can sustainably support is called:',
        opts: ['Population density', 'Biotic potential', 'Carrying capacity', 'Growth rate'], ans: 2,
        exp: 'Carrying capacity (K) is the maximum population size an environment can support given available food, space, water, and other resources. Population growth slows as it approaches K.', tags: ['carrying capacity', 'population', 'ecology']
    },
    {
        id: 'q215', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t2', diff: 'medium',
        stem: 'A relationship in which one organism benefits while the other is harmed is called:',
        opts: ['Mutualism', 'Commensalism', 'Competition', 'Parasitism'], ans: 3,
        exp: 'Parasitism is a symbiotic relationship in which one organism (the parasite) benefits at the expense of the other (the host). Examples: Plasmodium causing malaria in humans; tapeworms in the gut.', tags: ['parasitism', 'symbiosis', 'ecology']
    },
    {
        id: 'q216', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t1', diff: 'medium',
        stem: 'Eutrophication in water bodies is caused by:',
        opts: ['Oil spills', 'Temperature increase alone', 'Excessive nutrient (nitrogen/phosphorus) runoff causing algal blooms', 'Acid rain reducing pH'], ans: 2,
        exp: 'Eutrophication occurs when excessive nutrients (mainly N and P from agricultural run-off and sewage) stimulate algal blooms. When algae die, bacterial decomposition depletes O₂, causing hypoxia and death of aquatic life.', tags: ['eutrophication', 'pollution', 'ecology']
    },
    {
        id: 'q217', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t1', diff: 'easy',
        stem: 'Which gas released from burning fossil fuels is most responsible for the enhanced greenhouse effect?',
        opts: ['Nitrogen (N₂)', 'Oxygen (O₂)', 'Carbon dioxide (CO₂)', 'Argon (Ar)'], ans: 2,
        exp: 'Carbon dioxide (CO₂) is the primary greenhouse gas driving anthropogenic climate change. Its atmospheric concentration has risen from ~280 ppm (pre-industrial) to over 420 ppm today.', tags: ['CO2', 'greenhouse effect', 'climate change']
    },
];
