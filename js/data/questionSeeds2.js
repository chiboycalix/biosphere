// questionSeeds2.js — Batch 2 (~600 seeds, IDs q300–q899)
// Deep coverage of all 10 units with more topic variety

export const seeds2 = [

    // ══════════════════════════════════════════════════════
    // UNIT 1 – PRINCIPLES (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q300', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t1', diff: 'easy',
        stem: 'Which level of biological organisation is ABOVE a tissue?',
        opts: ['Cell', 'Organelle', 'Organ', 'Population'], ans: 2,
        exp: 'The hierarchy from small to large: atom → molecule → organelle → cell → tissue → organ → organ system → organism → population → community → ecosystem → biosphere.', tags: ['organisation', 'hierarchy']
    },
    {
        id: 'q301', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t2', diff: 'easy',
        stem: 'Which of the following is NOT a characteristic of living things?',
        opts: ['Growth and development', 'Response to stimuli', 'Composed of metal', 'Cellular organisation'], ans: 2,
        exp: 'Living things are characterised by: cellular organisation, metabolism, growth, response to stimuli, reproduction, homeostasis, and heredity. Composed of metal is not a characteristic.', tags: ['characteristics', 'life']
    },
    {
        id: 'q302', unit: 'u1', chapter: 'u1c1', topic: 'u1c1t3', diff: 'medium',
        stem: 'Which scientist disproved spontaneous generation using a swan-neck flask experiment?',
        opts: ['Robert Hooke', 'Francisco Redi', 'Louis Pasteur', 'Charles Darwin'], ans: 2,
        exp: 'Louis Pasteur (1859) used swan-neck flasks to show that microbes in broth only appear when airborne organisms can reach the broth, decisively disproving spontaneous generation.', tags: ['spontaneous generation', 'Pasteur', 'history']
    },
    {
        id: 'q303', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t1', diff: 'medium',
        stem: 'An isotope of an element differs from the standard atom by having a different number of:',
        opts: ['Protons', 'Electrons', 'Neutrons', 'Electron shells'], ans: 2,
        exp: 'Isotopes are atoms of the same element (same proton number) but with different numbers of neutrons, giving different mass numbers. E.g., ¹²C and ¹⁴C.', tags: ['isotope', 'atom', 'neutrons']
    },
    {
        id: 'q304', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t1', diff: 'easy',
        stem: 'What is the charge of a proton?',
        opts: ['Negative (−1)', 'Neutral (0)', 'Positive (+1)', 'Variable'], ans: 2,
        exp: 'Protons carry a positive charge (+1) and are found in the nucleus. Electrons carry a negative charge (−1), and neutrons are neutral.', tags: ['atom', 'proton', 'charge']
    },
    {
        id: 'q305', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t3', diff: 'medium',
        stem: 'Which property of water allows it to "climb" up a glass tube (capillary action)?',
        opts: ['High specific heat', 'Cohesion and adhesion', 'High boiling point', 'Neutrality (pH 7)'], ans: 1,
        exp: 'Capillary action results from cohesion (water-water hydrogen bonds) and adhesion (water-glass attraction). These properties also drive water movement up xylem vessels in plants.', tags: ['water', 'capillary action', 'adhesion']
    },
    {
        id: 'q306', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t2', diff: 'medium',
        stem: 'Which molecule is the primary reducing agent in anabolic reactions?',
        opts: ['ATP', 'NADPH', 'AMP', 'ADP'], ans: 1,
        exp: 'NADPH is the primary electron/hydrogen donor in anabolic (biosynthetic) reactions such as the Calvin cycle. ATP provides energy but NADPH provides reducing power.', tags: ['NADPH', 'anabolism', 'metabolism']
    },
    {
        id: 'q307', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t2', diff: 'easy',
        stem: 'Cellulose is a structural polysaccharide found in:',
        opts: ['Animal muscle', 'Fungal cell walls', 'Plant cell walls', 'Bacterial capsules'], ans: 2,
        exp: 'Cellulose is a β-glucose polymer that forms rigid microfibrils in plant cell walls, providing structural support. Animals cannot digest it (no cellulase enzyme).', tags: ['cellulose', 'plant cell wall', 'polysaccharide']
    },
    {
        id: 'q308', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t2', diff: 'medium',
        stem: 'Which lipid is the main energy storage molecule in animals?',
        opts: ['Phospholipid', 'Wax', 'Triglyceride (fat)', 'Steroid'], ans: 2,
        exp: 'Triglycerides (neutral fats) are the primary long-term energy storage form in animals, stored in adipose tissue. They yield more than twice the energy per gram of carbohydrates.', tags: ['triglyceride', 'fat', 'lipid', 'energy storage']
    },
    {
        id: 'q309', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t3', diff: 'hard',
        stem: 'The quaternary structure of a protein refers to:',
        opts: ['The linear sequence of amino acids', 'Local coiling into alpha helices/beta sheets', 'The overall 3D folded shape of a single polypeptide', 'The assembly of two or more polypeptide subunits'], ans: 3,
        exp: 'Quaternary structure refers to the arrangement of two or more polypeptide chains (subunits). Haemoglobin (4 subunits) is a classic example. Not all proteins have quaternary structure.', tags: ['quaternary structure', 'protein', 'polypeptide']
    },
    {
        id: 'q310', unit: 'u1', chapter: 'u1c3', topic: 'u1c3t3', diff: 'medium',
        stem: 'Which level of protein structure is primarily maintained by hydrogen bonds between backbone -C=O and -N-H groups?',
        opts: ['Primary', 'Tertiary', 'Quaternary', 'Secondary'], ans: 3,
        exp: 'Secondary structure (α-helix and β-pleated sheet) is stabilised by hydrogen bonds between the carbonyl (C=O) and amino (N-H) groups of the polypeptide backbone.', tags: ['secondary structure', 'protein', 'alpha helix']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 2 – CELL BIOLOGY (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q320', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'easy',
        stem: 'The smooth endoplasmic reticulum (SER) is associated with:',
        opts: ['Protein synthesis', 'DNA replication', 'Lipid synthesis and detoxification', 'Protein modification'], ans: 2,
        exp: 'The smooth ER lacks ribosomes and is the site of lipid (phospholipid, steroid) synthesis. It also detoxifies drugs and metabolic waste. Liver cells are rich in smooth ER.', tags: ['smooth ER', 'lipid synthesis', 'organelle']
    },
    {
        id: 'q321', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t4', diff: 'medium',
        stem: 'Which organelle maintains the shape of a plant cell and prevents it from bursting in hypotonic solutions?',
        opts: ['Chloroplast', 'Large central vacuole and cell wall', 'Mitochondrion', 'Nucleus'], ans: 1,
        exp: 'The large central vacuole pushes outward (turgor pressure) and the rigid cell wall resists this pressure, preventing bursting. Together they maintain the plant\'s turgidity and structural support.', tags: ['vacuole', 'cell wall', 'turgor', 'plant cell']
    },
    {
        id: 'q322', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t5', diff: 'medium',
        stem: 'The fluid mosaic model of the cell membrane describes:',
        opts: ['A rigid, static arrangement of phospholipids', 'Protein channels embedded in a fluid phospholipid bilayer that can move laterally', 'A solid lipid core with protein anchors', 'A single-layer lipid membrane with no proteins'], ans: 1,
        exp: 'The fluid mosaic model (Singer and Nicolson, 1972) describes the plasma membrane as a fluid phospholipid bilayer in which proteins are embedded and can move laterally.', tags: ['fluid mosaic model', 'cell membrane', 'phospholipid']
    },
    {
        id: 'q323', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t5', diff: 'medium',
        stem: 'Which membrane component is responsible for cell-to-cell recognition?',
        opts: ['Phospholipids', 'Channel proteins', 'Glycoproteins and glycolipids', 'Cholesterol'], ans: 2,
        exp: 'Glycoproteins and glycolipids on the outer leaflet of the membrane act as cell-identification markers (cell-surface antigens), crucial for immune recognition and tissue formation.', tags: ['glycoprotein', 'cell recognition', 'membrane']
    },
    {
        id: 'q324', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t1', diff: 'hard',
        stem: 'What is the water potential of a fully plasmolysed plant cell?',
        opts: ['Equal to its solute potential', 'Greater than zero', 'Equal to zero', 'Equal to that of the external solution'], ans: 3,
        exp: 'When a plant cell is fully plasmolysed, the cell membrane has pulled away from the cell wall. Pressure potential drops to zero, so water potential (ψ) = solute potential (ψ_s), which equals the water potential of the external solution at equilibrium.', tags: ['plasmolysis', 'water potential', 'osmosis']
    },
    {
        id: 'q325', unit: 'u2', chapter: 'u2c5', topic: 'u2c5t2', diff: 'medium',
        stem: 'The sodium-potassium pump moves ions across the membrane. Which direction is correct?',
        opts: ['3 K⁺ out, 2 Na⁺ in', '2 K⁺ out, 3 Na⁺ in', '3 Na⁺ out, 2 K⁺ in', '2 Na⁺ out, 3 K⁺ in'], ans: 2,
        exp: 'The Na⁺/K⁺ ATPase pump transports 3 Na⁺ out of the cell and 2 K⁺ into the cell per ATP molecule hydrolysed. This maintains the resting membrane potential.', tags: ['sodium potassium pump', 'active transport', 'membrane']
    },
    {
        id: 'q326', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t2', diff: 'hard',
        stem: 'In the light reactions, what molecule donates the electrons that replace those lost by chlorophyll?',
        opts: ['NADPH', 'Carbon dioxide', 'Glucose', 'Water'], ans: 3,
        exp: 'Water (H₂O) is split (photolysis) at Photosystem II, releasing O₂, H⁺, and electrons. These electrons replace those excited and transferred away by chlorophyll P680.', tags: ['photolysis', 'water splitting', 'photosystem II', 'photosynthesis']
    },
    {
        id: 'q327', unit: 'u2', chapter: 'u2c6', topic: 'u2c6t3', diff: 'medium',
        stem: 'How many turns of the Calvin cycle are needed to produce one molecule of glucose?',
        opts: ['1', '3', '6', '12'], ans: 2,
        exp: 'Each turn of the Calvin cycle fixes one CO₂. To produce one glucose (C₆H₁₂O₆), 6 CO₂ must be fixed, requiring 6 turns. This also uses 18 ATP and 12 NADPH.', tags: ['Calvin cycle', 'glucose', 'CO2 fixation']
    },
    {
        id: 'q328', unit: 'u2', chapter: 'u2c7', topic: 'u2c7t3', diff: 'hard',
        stem: 'How many ATP molecules are produced per turn of the Krebs cycle?',
        opts: ['1', '2', '36', '38'], ans: 0,
        exp: 'Each turn of the Krebs cycle (per acetyl-CoA) produces: 1 ATP (or GTP), 3 NADH, 1 FADH₂, and releases 2 CO₂. The bulk of ATP comes from oxidative phosphorylation (ETC).', tags: ['Krebs cycle', 'ATP', 'NADH']
    },
    {
        id: 'q329', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t1', diff: 'medium',
        stem: 'The G2 phase of the cell cycle is:',
        opts: ['The phase when chromosomes separate', 'The phase after S phase, when the cell prepares for division', 'The period when DNA is synthesised', 'The first gap phase'], ans: 1,
        exp: 'G2 (second gap) follows DNA synthesis (S phase). During G2, the cell continues to grow, synthesises proteins, and checks for DNA replication errors before entering mitosis.', tags: ['G2 phase', 'cell cycle']
    },
    {
        id: 'q330', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t5', diff: 'medium',
        stem: 'Meiosis differs from mitosis in that meiosis:',
        opts: ['Occurs in all dividing cells', 'Produces diploid daughter cells', 'Involves two rounds of division producing 4 haploid cells', 'Does not include a S phase before division'], ans: 2,
        exp: 'Meiosis involves two rounds of division (meiosis I and II) producing 4 haploid (n) cells, and includes crossing over for genetic variation. Mitosis produces 2 diploid (2n) genetically identical cells.', tags: ['meiosis', 'haploid', 'gametes']
    },
    {
        id: 'q331', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t5', diff: 'medium',
        stem: 'Crossing over (recombination) during meiosis occurs in:',
        opts: ['Metaphase I', 'Telophase II', 'Prophase I', 'Anaphase II'], ans: 2,
        exp: 'Crossing over occurs during prophase I of meiosis, when homologous chromosomes pair up (form bivalents/tetrads) and non-sister chromatids exchange segments at chiasmata.', tags: ['crossing over', 'recombination', 'meiosis', 'prophase I']
    },
    {
        id: 'q332', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t4', diff: 'medium',
        stem: 'Apoptosis is best defined as:',
        opts: ['Uncontrolled cell division', 'Random cell death by injury', 'Programmed (controlled) cell death', 'The G0 resting phase'], ans: 2,
        exp: 'Apoptosis is programmed cell death — a normal, controlled process essential for development, immune function, and removal of damaged cells. Uncontrolled apoptosis (too much or too little) is involved in many diseases.', tags: ['apoptosis', 'programmed cell death']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 3 – GENETICS (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q340', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'medium',
        stem: 'Mendel\'s Law of Independent Assortment applies to genes that are:',
        opts: ['Located on the same chromosome', 'Alleles of the same gene', 'Located on different (non-homologous) chromosomes or far apart on the same chromosome', 'Always co-inherited'], ans: 2,
        exp: 'The Law of Independent Assortment states that alleles of different genes segregate independently during gamete formation — this is only true for genes on different chromosomes (or far apart due to recombination).', tags: ['independent assortment', 'Mendel', 'law']
    },
    {
        id: 'q341', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'hard',
        stem: 'In a cross between two heterozygotes (Tt × Tt), what fraction of offspring with the dominant phenotype will be HOMOZYGOUS dominant?',
        opts: ['1/4', '2/4', '3/4', '1/3'], ans: 3,
        exp: 'Tt × Tt gives 1/4 TT, 2/4 Tt, 1/4 tt. Of the 3/4 with dominant phenotype: 1 is TT and 2 are Tt. So TT is 1/3 of all dominant-phenotype individuals.', tags: ['Mendel', 'genotype ratio', 'probability']
    },
    {
        id: 'q342', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t1', diff: 'medium',
        stem: 'In ABO blood groups, which two alleles show codominance?',
        opts: ['iᴬ and i°', 'iᴮ and i°', 'iᴬ and iᴮ', 'i° and i°'], ans: 2,
        exp: 'iᴬ and iᴮ are codominant alleles — both are fully expressed when present together, producing blood type AB. The i° allele is recessive to both iᴬ and iᴮ.', tags: ['codominance', 'ABO blood', 'alleles']
    },
    {
        id: 'q343', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t1', diff: 'easy',
        stem: 'Which blood type can donate to ALL other blood types (universal donor)?',
        opts: ['Type A', 'Type B', 'Type AB', 'Type O'], ans: 3,
        exp: 'Type O blood has neither A nor B antigens, so it can be given to patients with any ABO blood type without triggering an immune response. Type AB is the universal recipient.', tags: ['ABO blood', 'universal donor', 'Type O']
    },
    {
        id: 'q344', unit: 'u3', chapter: 'u3c10', topic: 'u3c10t2', diff: 'medium',
        stem: 'Which karyotype characterises Klinefelter syndrome?',
        opts: ['45,X', '47,XXY', '47,XXX', '46,XY'], ans: 1,
        exp: 'Klinefelter syndrome (47,XXY) results from non-disjunction. Males have an extra X chromosome. Features include tall stature, small testes, and often infertility.', tags: ['Klinefelter', 'XXY', 'non-disjunction']
    },
    {
        id: 'q345', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t1', diff: 'medium',
        stem: 'The Hershey-Chase experiment (1952) used bacteriophages labelled with ³⁵S and ³²P to show that:',
        opts: ['Protein is the genetic material', 'RNA is the genetic material', 'DNA is the genetic material', 'Both DNA and protein are equally the genetic material'], ans: 2,
        exp: 'Hershey and Chase labelled phage DNA with ³²P and protein with ³⁵S. After infection, ³²P was found inside bacterial cells (in the next generation of phages), demonstrating that DNA — not protein — is the genetic material.', tags: ['Hershey Chase', 'DNA', 'genetic material']
    },
    {
        id: 'q346', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t2', diff: 'hard',
        stem: 'DNA polymerase can only synthesise DNA in the __ direction.',
        opts: ["3' to 5'", "Both 5' to 3' and 3' to 5'", "5' to 3'", "Either direction depending on template"], ans: 2,
        exp: "DNA polymerase adds nucleotides only to the 3'-OH end, synthesising new DNA in the 5' to 3' direction. This means the two strands must be synthesised differently: one continuously (leading strand) and one in fragments (lagging strand, Okazaki fragments).", tags: ["DNA polymerase", "5' to 3'", "replication", "Okazaki fragments"]
    },
    {
        id: 'q347', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t3', diff: 'medium',
        stem: 'Which enzyme transcribes DNA into mRNA?',
        opts: ['DNA helicase', 'DNA polymerase', 'RNA polymerase', 'RNA ligase'], ans: 2,
        exp: 'RNA polymerase binds to the promoter region of a gene, unwinds the DNA, and synthesises a complementary RNA strand (pre-mRNA in eukaryotes).', tags: ['RNA polymerase', 'transcription']
    },
    {
        id: 'q348', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t3', diff: 'medium',
        stem: 'What is removed from pre-mRNA during RNA processing in eukaryotes?',
        opts: ['Exons', '5\' cap', 'Poly-A tail', 'Introns'], ans: 3,
        exp: 'During RNA processing, non-coding introns are removed by the spliceosome. The remaining exons are joined together. A 5\' cap and poly-A tail are added to enhance stability and translation.', tags: ['introns', 'RNA processing', 'splicing']
    },
    {
        id: 'q349', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t4', diff: 'hard',
        stem: 'Which type of RNA brings specific amino acids to the ribosome during translation?',
        opts: ['mRNA', 'rRNA', 'hnRNA', 'tRNA'], ans: 3,
        exp: 'Transfer RNA (tRNA) has an anticodon loop that base-pairs with the mRNA codon, and an amino acid attachment site at its 3\' end. Each tRNA carries a specific amino acid to the ribosome.', tags: ['tRNA', 'translation', 'anticodon']
    },
    {
        id: 'q350', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t5', diff: 'hard',
        stem: 'Which of the following is an example of gene regulation at the POST-TRANSCRIPTIONAL level?',
        opts: ['Histone modification', 'Methylation of DNA promoters', 'microRNA (miRNA) silencing mRNA', 'Transcription factor binding to enhancers'], ans: 2,
        exp: 'microRNA (miRNA) molecules bind to complementary mRNA sequences and block translation or cause mRNA degradation — this is post-transcriptional regulation. The others are transcriptional-level controls.', tags: ['miRNA', 'post-transcriptional', 'gene regulation']
    },
    {
        id: 'q351', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t1', diff: 'medium',
        stem: 'A plasmid used in recombinant DNA technology is a:',
        opts: ['Short segment of E. coli chromosome', 'Linear DNA fragment', 'Small circular DNA molecule separate from the main chromosome', 'RNA molecule that codes for restriction enzymes'], ans: 2,
        exp: 'Plasmids are small circular DNA molecules found naturally in many bacteria, separate from the main chromosome. In recombinant DNA technology, they serve as vectors to introduce foreign genes into host cells.', tags: ['plasmid', 'vector', 'recombinant DNA']
    },
    {
        id: 'q352', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t1', diff: 'hard',
        stem: 'Sticky ends are produced when a restriction enzyme makes a:',
        opts: ['Blunt cut across both DNA strands at the same position', 'Staggered cut that leaves short single-stranded overhangs', 'Cut only in one strand of DNA', 'Cut at random positions'], ans: 1,
        exp: 'Many restriction enzymes cut asymmetrically, leaving single-stranded overhangs called "sticky ends" (cohesive ends). These can base-pair with complementary sticky ends, making ligation (joining) of different DNA fragments easier.', tags: ['sticky ends', 'restriction enzyme', 'recombinant DNA']
    },
    {
        id: 'q353', unit: 'u3', chapter: 'u3c12', topic: 'u3c12t2', diff: 'easy',
        stem: 'PCR (Polymerase Chain Reaction) is used to:',
        opts: ['Sequence proteins', 'Separate DNA fragments by size', 'Amplify (copy) specific DNA sequences millions of times', 'Introduce foreign genes into organisms'], ans: 2,
        exp: 'PCR uses repeated cycles of denaturation, primer annealing, and extension by heat-stable DNA polymerase (Taq) to exponentially amplify a target DNA sequence.', tags: ['PCR', 'amplification', 'DNA']
    },
    {
        id: 'q354', unit: 'u3', chapter: 'u3c13', topic: 'u3c13t1', diff: 'easy',
        stem: 'A karyotype is a:',
        opts: ['Map of a gene\'s exons', 'Sequence of amino acids in a protein', 'List of all proteins expressed in a cell', 'Ordered display of the chromosomes in a cell'], ans: 3,
        exp: 'A karyotype arranges photographs of an individual\'s chromosomes in homologous pairs, ordered by size. It is used to identify chromosomal abnormalities.', tags: ['karyotype', 'chromosomes']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 4 – EVOLUTION (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q360', unit: 'u4', chapter: 'u4c14', topic: 'u4c14t1', diff: 'easy',
        stem: 'The fossil record provides evidence for evolution primarily by:',
        opts: ['Showing fully formed modern species', 'Showing a sequence of transitional forms over time', 'Disproving natural selection', 'Showing that species never change'], ans: 1,
        exp: 'The fossil record documents a progression of life forms over geological time, including transitional fossils (e.g., Archaeopteryx — a transitional bird/reptile). This pattern is consistent with evolution by common descent.', tags: ['fossil record', 'evidence', 'evolution']
    },
    {
        id: 'q361', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t3', diff: 'easy',
        stem: 'Lamarck\'s theory of inheritance of acquired characteristics claimed that:',
        opts: ['Mutations occur randomly', 'Traits acquired during an organism\'s lifetime are passed to offspring', 'Only the fittest survive', 'Selection acts on pre-existing variation'], ans: 1,
        exp: 'Lamarck proposed that traits acquired through use/disuse during an organism\'s lifetime were heritable. Modern genetics has disproved this — only DNA changes (mutations) can be inherited.', tags: ['Lamarck', 'acquired characteristics']
    },
    {
        id: 'q362', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t2', diff: 'medium',
        stem: 'Analogous structures are similar in function but differ in:',
        opts: ['Position in the body', 'Evolutionary origin (structural anatomy)', 'The organism that possesses them', 'The genes that control their development'], ans: 1,
        exp: 'Analogous structures evolved independently in unrelated lineages to serve similar functions (e.g., wings of insects vs wings of birds). They share function but not common ancestry — opposite to homologous structures.', tags: ['analogous', 'convergent evolution', 'evolution']
    },
    {
        id: 'q363', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t4', diff: 'medium',
        stem: 'Which of the following is a condition required for a population to be in Hardy-Weinberg equilibrium?',
        opts: ['Mutations are occurring frequently', 'Natural selection is operating', 'Gene flow is present', 'Random mating is occurring'], ans: 3,
        exp: 'Hardy-Weinberg equilibrium requires: no mutations, no gene flow, random mating, large population size, and no natural selection. Meeting all five conditions means allele frequencies are not changing (no evolution).', tags: ['Hardy-Weinberg', 'equilibrium', 'conditions']
    },
    {
        id: 'q364', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t4', diff: 'medium',
        stem: 'The bottleneck effect is a type of genetic drift that occurs when:',
        opts: ['A large population reproduces rapidly', 'A small group from a population colonises a new area', 'A population is suddenly reduced in size by a disaster', 'Two populations merge'], ans: 2,
        exp: 'The bottleneck effect occurs when a sudden event (e.g., earthquake, epidemic) dramatically reduces population size. The survivors may not represent the original gene pool, leading to reduced genetic diversity.', tags: ['bottleneck effect', 'genetic drift', 'population']
    },
    {
        id: 'q365', unit: 'u4', chapter: 'u4c16', topic: 'u4c16t1', diff: 'easy',
        stem: 'The concept that evolution occurs gradually through slow accumulation of small changes is called:',
        opts: ['Punctuated equilibrium', 'Catastrophism', 'Gradualism', 'Adaptive radiation'], ans: 2,
        exp: 'Gradualism (proposed by Darwin) suggests evolution proceeds by small, continuous changes. Punctuated equilibrium (Gould and Eldredge) proposes that species remain stable for long periods then change rapidly during speciation.', tags: ['gradualism', 'evolution', 'Darwin']
    },
    {
        id: 'q366', unit: 'u4', chapter: 'u4c16', topic: 'u4c16t2', diff: 'medium',
        stem: 'The rapid diversification of a single ancestral species into many species occupying different niches is called:',
        opts: ['Allopatric speciation', 'Genetic drift', 'Adaptive radiation', 'Convergent evolution'], ans: 2,
        exp: 'Adaptive radiation is the rapid evolution from one ancestor into many diverse species to fill available ecological niches. Examples: Darwin\'s finches in the Galápagos; mammalian radiation after the K-Pg extinction.', tags: ['adaptive radiation', 'speciation', 'diversity']
    },
    {
        id: 'q367', unit: 'u4', chapter: 'u4c17', topic: 'u4c17t1', diff: 'easy',
        stem: 'The most widely accepted classification system today recognises how many domains of life?',
        opts: ['2', '3', '5', '6'], ans: 1,
        exp: 'Carl Woese\'s three-domain system (Bacteria, Archaea, Eukarya) is the most widely accepted today. It superseded the five-kingdom system, recognising that Archaea are fundamentally different from Bacteria.', tags: ['three domains', 'classification', 'Woese']
    },
    {
        id: 'q368', unit: 'u4', chapter: 'u4c17', topic: 'u4c17t1', diff: 'medium',
        stem: 'Which domain contains organisms with peptidoglycan in their cell walls?',
        opts: ['Eukarya', 'Archaea', 'All three domains', 'Bacteria'], ans: 3,
        exp: 'Only Bacteria have peptidoglycan (murein) in their cell walls. Archaea have pseudopeptidoglycan or other polymers. Eukaryotes have no cell wall (or cellulose/chitin in plants/fungi).', tags: ['bacteria', 'peptidoglycan', 'domain']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 5 – MICROORGANISMS (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q380', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'easy',
        stem: 'Which of the following reproduces by binary fission?',
        opts: ['Viruses', 'Amoeba', 'Bacteria', 'Yeast'], ans: 2,
        exp: 'Bacteria reproduce asexually by binary fission — the cell enlarges, duplicates its DNA, and splits into two identical daughter cells. Viruses need host cells; amoeba and yeast divide differently.', tags: ['binary fission', 'bacteria', 'reproduction']
    },
    {
        id: 'q381', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'medium',
        stem: 'Which structure allows bacteria to attach to surfaces and contribute to antibiotic resistance?',
        opts: ['Flagellum', 'Pilus', 'Biofilm', 'Capsule'], ans: 2,
        exp: 'Biofilms are communities of bacteria enclosed in a self-produced matrix of polysaccharides adherent to surfaces. Biofilm bacteria are significantly more resistant to antibiotics and immune defences.', tags: ['biofilm', 'bacteria', 'antibiotic resistance']
    },
    {
        id: 'q382', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t2', diff: 'hard',
        stem: 'Retroviruses like HIV have a unique replication mechanism that involves:',
        opts: ['Using bacterial ribosomes', 'Converting RNA genome to DNA via reverse transcriptase', 'Replicating only in the nucleus without host enzymes', 'Using host DNA polymerase directly on the RNA template'], ans: 1,
        exp: 'HIV has an RNA genome and uses reverse transcriptase to make a DNA copy (cDNA). This DNA integrates into the host chromosome as a provirus. This reverse information flow (RNA→DNA) is unique to retroviruses.', tags: ['HIV', 'retrovirus', 'reverse transcriptase']
    },
    {
        id: 'q383', unit: 'u5', chapter: 'u5c19', topic: 'u5c19t1', diff: 'easy',
        stem: 'Protists are characterised by being:',
        opts: ['Prokaryotic, often unicellular', 'Eukaryotic — primarily unicellular, but some colonial or multicellular', 'Only autotrophic organisms', 'Exclusively parasitic'], ans: 1,
        exp: 'Protists are eukaryotes that don\'t fit into plant, animal, or fungi categories. They include unicellular (amoeba, Paramecium) and colonial forms, as well as algae.', tags: ['protists', 'eukaryote', 'unicellular']
    },
    {
        id: 'q384', unit: 'u5', chapter: 'u5c19', topic: 'u5c19t2', diff: 'medium',
        stem: 'Malaria is caused by which organism?',
        opts: ['Bacterium Vibrio cholerae', 'Fungus Candida', 'Protozoan Plasmodium', 'Nematode Wuchereria'], ans: 2,
        exp: 'Malaria is caused by Plasmodium (a protozoan parasite) transmitted by female Anopheles mosquitoes. There are five species that infect humans; P. falciparum is the most deadly.', tags: ['malaria', 'Plasmodium', 'protozoan']
    },
    {
        id: 'q385', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t2', diff: 'medium',
        stem: 'Which of the following is an example of a mutualistic relationship between fungi and plant roots?',
        opts: ['Lichen', 'Mycorrhiza', 'Rhizobium', 'Biofilm'], ans: 1,
        exp: 'Mycorrhizae are mutualistic associations between fungi and plant roots: the fungus receives sugars from the plant, and the plant gets enhanced mineral absorption (especially phosphorus) via the fungal network.', tags: ['mycorrhiza', 'mutualism', 'fungi']
    },
    {
        id: 'q386', unit: 'u5', chapter: 'u5c20', topic: 'u5c20t2', diff: 'easy',
        stem: 'Penicillin, the first antibiotic, was discovered by:',
        opts: ['Louis Pasteur', 'Robert Koch', 'Joseph Lister', 'Alexander Fleming'], ans: 3,
        exp: 'Alexander Fleming discovered penicillin in 1928 when he observed that Penicillium mould inhibited bacterial growth on his Staphylococcus culture plates. This led to the development of antibiotic therapy.', tags: ['penicillin', 'antibiotic', 'Fleming']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 6 – PLANTS (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q400', unit: 'u6', chapter: 'u6c21', topic: 'u6c21t2', diff: 'medium',
        stem: 'Which ion is most important for opening stomata in bright light?',
        opts: ['Na⁺', 'Cl⁻', 'Ca²⁺', 'K⁺'], ans: 3,
        exp: 'When light triggers stomata to open, guard cells accumulate K⁺ ions (and associated anions), lowering water potential. Water enters by osmosis, making guard cells turgid and opening the stoma.', tags: ['stomata', 'K+ ions', 'guard cells']
    },
    {
        id: 'q401', unit: 'u6', chapter: 'u6c22', topic: 'u6c22t1', diff: 'easy',
        stem: 'In a dicot root, the vascular tissue (xylem and phloem) is arranged:',
        opts: ['In a ring of vascular bundles', 'In scattered bundles throughout the cortex', 'As a central solid xylem star with phloem in the angles', 'As parallel strands throughout the pith'], ans: 2,
        exp: 'In a dicot root, xylem forms a solid central star-shaped core, with phloem bundles alternating between the xylem arms — this is the stele (vascular cylinder).', tags: ['dicot root', 'xylem', 'vascular tissue']
    },
    {
        id: 'q402', unit: 'u6', chapter: 'u6c23', topic: 'u6c23t1', diff: 'medium',
        stem: 'Double fertilisation is a unique feature of:',
        opts: ['Mosses', 'Ferns', 'Gymnosperms', 'Flowering plants (angiosperms)'], ans: 3,
        exp: 'In angiosperms, double fertilisation involves two sperm cells: one fuses with the egg (→ zygote, 2n) and one fuses with the two polar nuclei (→ endosperm, 3n), providing nutrients for the developing embryo.', tags: ['double fertilisation', 'angiosperm', 'endosperm']
    },
    {
        id: 'q403', unit: 'u6', chapter: 'u6c23', topic: 'u6c23t1', diff: 'easy',
        stem: 'The process by which pollen is transferred to the stigma of a flower is called:',
        opts: ['Fertilisation', 'Pollination', 'Germination', 'Dispersal'], ans: 1,
        exp: 'Pollination is the transfer of pollen grains from an anther to the stigma of a flower. It can be achieved by wind, insects, birds, water, or other agents. Fertilisation occurs later, when pollen tubes grow to the ovule.', tags: ['pollination', 'flower', 'reproduction']
    },
    {
        id: 'q404', unit: 'u6', chapter: 'u6c24', topic: 'u6c24t1', diff: 'medium',
        stem: 'Gibberellins are plant hormones that primarily promote:',
        opts: ['Root growth and leaf senescence', 'Stem elongation and seed germination', 'Fruit ripening', 'Stomatal closure'], ans: 1,
        exp: 'Gibberellins (GAs) promote internode elongation, seed germination, and fruit development. They are used commercially to produce seedless grapes and to promote uniform cereal germination.', tags: ['gibberellin', 'plant hormone', 'stem elongation']
    },
    {
        id: 'q405', unit: 'u6', chapter: 'u6c24', topic: 'u6c24t1', diff: 'easy',
        stem: 'The plant hormone responsible for ripening fruits and promoting leaf senescence is:',
        opts: ['Auxin', 'Cytokinin', 'Abscisic acid', 'Ethylene'], ans: 3,
        exp: 'Ethylene (C₂H₄) is a gaseous plant hormone that promotes fruit ripening, leaf and fruit abscission, and senescence. It mediates the "one rotten apple spoils the barrel" effect.', tags: ['ethylene', 'plant hormone', 'ripening']
    },
    {
        id: 'q406', unit: 'u6', chapter: 'u6c25', topic: 'u6c25t2', diff: 'medium',
        stem: 'In xylem, which mechanism is primarily responsible for pulling water up tall trees?',
        opts: ['Root pressure alone', 'Osmosis into the root only', 'Transpiration-cohesion-tension mechanism', 'Active pumping by xylem cells'], ans: 2,
        exp: 'The transpiration-cohesion-tension mechanism: water evaporates from leaves (transpiration) creating tension; water molecules stick together (cohesion) so the column of water is pulled upward, even in the tallest trees.', tags: ['transpiration-cohesion-tension', 'xylem', 'water transport']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 7 – INVERTEBRATES (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q420', unit: 'u7', chapter: 'u7c27', topic: 'u7c27t2', diff: 'easy',
        stem: 'The simplest animals with tissues are:',
        opts: ['Porifera (sponges)', 'Cnidaria (jellyfish, hydra)', 'Platyhelminthes (flatworms)', 'Annelida (earthworms)'], ans: 1,
        exp: 'Cnidarians (jellyfish, coral, hydra) are the simplest animals with organised tissues (but no true organs). Sponges lack true tissues; flatworms and up have true organs.', tags: ['Cnidaria', 'tissues', 'invertebrate']
    },
    {
        id: 'q421', unit: 'u7', chapter: 'u7c27', topic: 'u7c27t2', diff: 'medium',
        stem: 'Sponges (Phylum Porifera) are unique among animals because they:',
        opts: ['Are acoelomate', 'Are the only hermaphrodites', 'Lack true tissues and organs', 'Reproduce only asexually'], ans: 2,
        exp: 'Sponges are the only animals that lack true tissues — their cells are relatively unspecialised. They feed by filtering water through pores (ostia) using flagellated cells called choanocytes.', tags: ['Porifera', 'sponges', 'no tissues']
    },
    {
        id: 'q422', unit: 'u7', chapter: 'u7c28', topic: 'u7c28t1', diff: 'easy',
        stem: 'Earthworms belong to which phylum?',
        opts: ['Nematoda', 'Mollusca', 'Platyhelminthes', 'Annelida'], ans: 3,
        exp: 'Earthworms are annelids (Phylum Annelida) — segmented worms. Other annelids include leeches and polychaete worms.', tags: ['annelida', 'earthworm', 'phylum']
    },
    {
        id: 'q423', unit: 'u7', chapter: 'u7c29', topic: 'u7c29t1', diff: 'easy',
        stem: 'Which class of molluscs includes animals with two shells joined by a hinge?',
        opts: ['Cephalopoda', 'Gastropoda', 'Bivalvia', 'Polyplacophora'], ans: 2,
        exp: 'Bivalves (clams, oysters, mussels, scallops) have two shells hinged together. Gastropods (snails) have a single coiled shell, and cephalopods (squid, octopus) have a reduced or absent shell.', tags: ['bivalves', 'mollusca', 'shells']
    },
    {
        id: 'q424', unit: 'u7', chapter: 'u7c30', topic: 'u7c30t1', diff: 'medium',
        stem: 'The water-vascular system, used in locomotion and feeding, is a unique feature of:',
        opts: ['Arthropoda', 'Annelida', 'Echinodermata', 'Cnidaria'], ans: 2,
        exp: 'Echinoderms (starfish, sea urchins) have a water-vascular system — a network of water-filled canals connected to tube feet, used for movement, feeding, and gas exchange.', tags: ['echinodermata', 'water vascular system', 'tube feet']
    },
    {
        id: 'q425', unit: 'u7', chapter: 'u7c31', topic: 'u7c31t1', diff: 'medium',
        stem: 'Metamorphosis in insects involves:',
        opts: ['Only growth without structural change', 'Only two stages: larva and adult', 'Complete metamorphosis (egg → larva → pupa → adult) or incomplete metamorphosis (egg → nymph → adult)', 'Random transformation depending on diet'], ans: 2,
        exp: 'Complete metamorphosis (holometabolism): egg → larva → pupa → adult (e.g., butterfly, beetle, fly, bee). Incomplete metamorphosis (hemimetabolism): egg → nymph → adult (e.g., grasshopper, cockroach).', tags: ['metamorphosis', 'insect', 'lifecycle']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 8 – VERTEBRATES (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q440', unit: 'u8', chapter: 'u8c33', topic: 'u8c33t1', diff: 'easy',
        stem: 'Fish breathe by extracting oxygen from water using:',
        opts: ['Lungs', 'Spiracles', 'Gills', 'Skin only'], ans: 2,
        exp: 'Fish use gills to extract dissolved oxygen from water. Water flows over gill lamellae (rich in capillaries), where O₂ diffuses into and CO₂ diffuses out of the bloodstream by countercurrent exchange.', tags: ['fish', 'gills', 'gas exchange']
    },
    {
        id: 'q441', unit: 'u8', chapter: 'u8c33', topic: 'u8c33t1', diff: 'medium',
        stem: 'Which group of vertebrates was first to evolve a fully terrestrial (amniotic) egg?',
        opts: ['Amphibians', 'Bony fish', 'Reptiles', 'Mammals'], ans: 2,
        exp: 'Reptiles were the first to evolve the amniotic egg (with a protective amnion, chorion, and allantois), freeing them from dependence on water for reproduction. This was a key adaptation for fully terrestrial life.', tags: ['reptile', 'amniotic egg', 'terrestrial']
    },
    {
        id: 'q442', unit: 'u8', chapter: 'u8c34', topic: 'u8c34t1', diff: 'easy',
        stem: 'All birds (Class Aves) share which characteristic?',
        opts: ['Flight', 'Lack of teeth', 'Endothermy (warm-bloodedness)', 'Laying eggs'], ans: 2,
        exp: 'All birds are endothermic — they generate and maintain body heat internally. Some birds (ostriches, penguins) cannot fly, some ancestral birds had teeth, but all birds are warm-blooded.', tags: ['birds', 'endothermy', 'characteristics']
    },
    {
        id: 'q443', unit: 'u8', chapter: 'u8c35', topic: 'u8c35t1', diff: 'medium',
        stem: 'Which class of vertebrates uses cutaneous respiration (gas exchange through the skin) most significantly?',
        opts: ['Reptilia', 'Mammalia', 'Pisces', 'Amphibia'], ans: 3,
        exp: 'Amphibians have thin, moist, permeable skin that allows significant gas exchange. Many salamanders are lungless and rely entirely on cutaneous respiration.', tags: ['amphibia', 'cutaneous respiration', 'skin']
    },
    {
        id: 'q444', unit: 'u8', chapter: 'u8c36', topic: 'u8c36t1', diff: 'hard',
        stem: 'Which mammals give birth to highly undeveloped young that complete development in an external pouch?',
        opts: ['Monotremes', 'Placentals', 'Marsupials', 'Chiroptera'], ans: 2,
        exp: 'Marsupials (kangaroos, koalas, wombats, opossums) give birth after a very short gestation to undeveloped joeys, which crawl to the mother\'s pouch (marsupium) to complete their development.', tags: ['marsupials', 'pouch', 'joey']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 9 – HUMAN BIOLOGY (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q460', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t1', diff: 'medium',
        stem: 'The sinoatrial (SA) node initiates the heartbeat and is located in the:',
        opts: ['Left ventricle', 'Left atrium', 'Atrioventricular septum', 'Right atrium'], ans: 3,
        exp: 'The SA node (pacemaker) is located in the wall of the right atrium. It generates electrical impulses that spread through the atria, pass through the AV node, and travel down the Bundle of His and Purkinje fibres to trigger ventricular contraction.', tags: ['SA node', 'pacemaker', 'heart', 'cardiac cycle']
    },
    {
        id: 'q461', unit: 'u9', chapter: 'u9c38', topic: 'u9c38t2', diff: 'easy',
        stem: 'Which type of blood vessel carries blood AWAY from the heart?',
        opts: ['Vein', 'Capillary', 'Arteriole only', 'Artery'], ans: 3,
        exp: 'Arteries carry blood away from the heart (high pressure, oxygenated — except pulmonary artery). Veins carry blood toward the heart (low pressure). Capillaries are the gas exchange vessels.', tags: ['artery', 'blood vessel', 'circulation']
    },
    {
        id: 'q462', unit: 'u9', chapter: 'u9c39', topic: 'u9c39t1', diff: 'easy',
        stem: 'Mechanical digestion of food begins in the:',
        opts: ['Oesophagus', 'Stomach', 'Small intestine', 'Mouth'], ans: 3,
        exp: 'Mechanical digestion begins in the mouth, where teeth chew (mastication) and the tongue manipulates food. Chemical digestion also begins in the mouth with salivary amylase breaking down starch.', tags: ['digestion', 'mouth', 'mechanical digestion']
    },
    {
        id: 'q463', unit: 'u9', chapter: 'u9c39', topic: 'u9c39t1', diff: 'medium',
        stem: 'The main site of absorption of digested nutrients in the alimentary canal is the:',
        opts: ['Stomach', 'Large intestine', 'Liver', 'Small intestine'], ans: 3,
        exp: 'The small intestine (duodenum, jejunum, ileum) is the primary site of nutrient absorption. Its surface area is vastly increased by circular folds, villi, and microvilli, and it receives bile (from the liver) and pancreatic digestive enzymes.', tags: ['small intestine', 'absorption', 'digestion']
    },
    {
        id: 'q464', unit: 'u9', chapter: 'u9c39', topic: 'u9c39t2', diff: 'medium',
        stem: 'Bile is produced by the LIVER but stored in the:',
        opts: ['Pancreas', 'Duodenum', 'Stomach', 'Gall bladder'], ans: 3,
        exp: 'Bile is produced continually by hepatocytes (liver cells) and stored and concentrated in the gall bladder. Bile is released into the duodenum when a fatty meal enters, emulsifying fats for digestion.', tags: ['bile', 'liver', 'gall bladder', 'digestion']
    },
    {
        id: 'q465', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t2', diff: 'medium',
        stem: 'The cerebellum is responsible for:',
        opts: ['Higher cognitive thinking', 'Vision processing', 'Regulating breathing rate', 'Coordination of movement and balance'], ans: 3,
        exp: 'The cerebellum coordinates voluntary movements, balance, and fine motor control. It receives sensory input and adjusts motor commands from the cerebral cortex.', tags: ['cerebellum', 'brain', 'coordination']
    },
    {
        id: 'q466', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t2', diff: 'easy',
        stem: 'The peripheral nervous system (PNS) consists of:',
        opts: ['Brain and spinal cord', 'Only the autonomic nervous system', 'All nerves outside the brain and spinal cord', 'Only 12 cranial nerves'], ans: 2,
        exp: 'The PNS consists of all nerves outside the central nervous system (CNS = brain + spinal cord), including 12 cranial nerves and 31 spinal nerves, plus the autonomic nervous system.', tags: ['PNS', 'nervous system', 'peripheral']
    },
    {
        id: 'q467', unit: 'u9', chapter: 'u9c41', topic: 'u9c41t1', diff: 'medium',
        stem: 'Insulin is produced by which cells of the pancreas?',
        opts: ['Alpha cells', 'Delta cells', 'Beta cells', 'Acinar cells'], ans: 2,
        exp: 'Beta cells of the islets of Langerhans in the pancreas produce insulin (released when blood glucose is high). Alpha cells produce glucagon (released when blood glucose is low).', tags: ['insulin', 'beta cells', 'pancreas', 'blood glucose']
    },
    {
        id: 'q468', unit: 'u9', chapter: 'u9c41', topic: 'u9c41t1', diff: 'easy',
        stem: 'Type 1 diabetes mellitus is characterised by:',
        opts: ['Insulin resistance in body cells', 'Overproduction of insulin', 'Autoimmune destruction of pancreatic beta cells', 'Diet-induced glucose intolerance'], ans: 2,
        exp: 'In Type 1 diabetes, the immune system attacks and destroys the beta cells of the pancreas, so little or no insulin is produced. Patients require daily insulin injections.', tags: ['Type 1 diabetes', 'beta cells', 'autoimmune']
    },
    {
        id: 'q469', unit: 'u9', chapter: 'u9c42', topic: 'u9c42t1', diff: 'medium',
        stem: 'Where does fertilisation of the human egg normally take place?',
        opts: ['Uterus', 'Ovary', 'Vagina', 'Fallopian tube (oviduct)'], ans: 3,
        exp: 'Fertilisation normally occurs in the fallopian tube (oviduct), usually in the ampullary region. The fertilised egg (zygote) then travels to the uterus and implants in the endometrium.', tags: ['fertilisation', 'fallopian tube', 'reproduction']
    },
    {
        id: 'q470', unit: 'u9', chapter: 'u9c43', topic: 'u9c43t2', diff: 'medium',
        stem: 'Phagocytes destroy pathogens primarily by:',
        opts: ['Releasing antibodies', 'Triggering the complement cascade only', 'Engulfing and digesting them', 'Secreting interferon'], ans: 2,
        exp: 'Phagocytes (neutrophils, macrophages, dendritic cells) engulf pathogens by phagocytosis, trapping them in a phagosome that fuses with a lysosome for enzymatic digestion. This is part of the non-specific (innate) immune response.', tags: ['phagocytes', 'innate immunity', 'phagocytosis']
    },

    // ══════════════════════════════════════════════════════
    // UNIT 10 – ECOLOGY (extended)
    // ══════════════════════════════════════════════════════
    {
        id: 'q480', unit: 'u10', chapter: 'u10c44', topic: 'u10c44t1', diff: 'easy',
        stem: 'All organisms of the same species living in the same area at the same time form a:',
        opts: ['Community', 'Ecosystem', 'Biome', 'Population'], ans: 3,
        exp: 'A population is a group of individuals of the same species inhabiting a given area at the same time. Communities are all species in an area; ecosystems include abiotic factors.', tags: ['population', 'ecology', 'definition']
    },
    {
        id: 'q481', unit: 'u10', chapter: 'u10c44', topic: 'u10c44t2', diff: 'easy',
        stem: 'A biotic factor in an ecosystem is:',
        opts: ['Temperature', 'Rainfall', 'Soil type', 'Competition between species'], ans: 3,
        exp: 'Biotic factors are living components of the environment (predators, prey, parasites, competitors, mutualists). Abiotic factors are non-living (temperature, rainfall, light, soil chemistry).', tags: ['biotic abiotic', 'ecology']
    },
    {
        id: 'q482', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t1', diff: 'medium',
        stem: 'Producers in a food chain are organisms that:',
        opts: ['Eat primary consumers', 'Break down dead organic matter', 'Eat both plants and animals', 'Convert solar energy to chemical energy via photosynthesis'], ans: 3,
        exp: 'Producers (autotrophs) form the base of food chains. They convert light energy (or chemical energy in chemosynthesisers) into organic molecules, making energy available to all other trophic levels.', tags: ['producers', 'autotrophs', 'food chain']
    },
    {
        id: 'q483', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t2', diff: 'medium',
        stem: 'Which organisms are responsible for returning nutrients from dead organisms back to the soil?',
        opts: ['Primary consumers', 'Producers', 'Tertiary consumers', 'Decomposers (bacteria and fungi)'], ans: 3,
        exp: 'Decomposers (mainly bacteria and fungi) break down complex organic compounds in dead organisms into simpler inorganic nutrients (mineralisation), returning them to the soil and water for use by producers.', tags: ['decomposers', 'nutrient cycling', 'ecology']
    },
    {
        id: 'q484', unit: 'u10', chapter: 'u10c45', topic: 'u10c45t2', diff: 'hard',
        stem: 'In the carbon cycle, which process releases CO₂ into the atmosphere from organic molecules?',
        opts: ['Photosynthesis', 'Nitrogen fixation', 'Respiration (by all living things) and decomposition', 'Condensation'], ans: 2,
        exp: 'Respiration releases CO₂ as organic molecules are oxidised for energy. Decomposition by microbes also releases CO₂. Combustion of fossil fuels is a major additional source in the modern carbon cycle.', tags: ['carbon cycle', 'respiration', 'CO2']
    },
    {
        id: 'q485', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t1', diff: 'medium',
        stem: 'Which type of population growth curve shows exponential growth followed by levelling off at carrying capacity?',
        opts: ['J-shaped curve', 'Straight line', 'Bell curve', 'S-shaped (sigmoidal/logistic) curve'], ans: 3,
        exp: 'Logistic (S-shaped/sigmoidal) growth: a population grows rapidly at first (J-shaped), but growth slows as it approaches carrying capacity (K) due to limiting factors, giving an S-curve.', tags: ['logistic growth', 'S curve', 'carrying capacity']
    },
    {
        id: 'q486', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t2', diff: 'easy',
        stem: 'Both lions and leopards compete for the same prey in a savanna. This is an example of:',
        opts: ['Mutualism', 'Parasitism', 'Interspecific competition', 'Intraspecific competition'], ans: 2,
        exp: 'Interspecific competition occurs between individuals of DIFFERENT species competing for the same resource. Intraspecific competition occurs between individuals of the SAME species.', tags: ['interspecific competition', 'ecology', 'Lions']
    },
    {
        id: 'q487', unit: 'u10', chapter: 'u10c46', topic: 'u10c46t2', diff: 'medium',
        stem: 'Which type of symbiosis describes lichens, where a fungus and photosynthetic alga benefit each other?',
        opts: ['Commensalism', 'Amensalism', 'Parasitism', 'Mutualism'], ans: 3,
        exp: 'Lichens are a mutualistic symbiosis: the fungus provides structure, moisture, and minerals; the alga (or cyanobacterium) photosynthesises and provides carbohydrates. Both benefit.', tags: ['lichens', 'mutualism', 'symbiosis']
    },
    {
        id: 'q488', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t2', diff: 'medium',
        stem: 'Deforestation most directly increases which environmental problem?',
        opts: ['Ozone depletion', 'Ocean acidification', 'Loss of biodiversity and increased atmospheric CO₂', 'Increased UV radiation'], ans: 2,
        exp: 'Deforestation destroys habitats (reducing biodiversity) and releases stored carbon (as CO₂ when trees are burned or decompose), contributing to climate change. It also increases soil erosion and disrupts water cycles.', tags: ['deforestation', 'biodiversity', 'CO2', 'climate change']
    },
    {
        id: 'q489', unit: 'u10', chapter: 'u10c47', topic: 'u10c47t2', diff: 'easy',
        stem: 'The ozone layer protects Earth\'s surface from:',
        opts: ['Infrared radiation', 'Ultraviolet (UV) radiation', 'X-rays', 'Cosmic rays only'], ans: 1,
        exp: 'The stratospheric ozone layer (15-35 km altitude) absorbs most of the Sun\'s ultraviolet (UV) radiation, particularly UV-B and UV-C, protecting living organisms from DNA damage and skin cancer.', tags: ['ozone layer', 'UV radiation', 'atmosphere']
    },

    // ══════════════════════════════════════════════════════
    // MORE MIXED TOPICS — ALL UNITS
    // ══════════════════════════════════════════════════════
    {
        id: 'q500', unit: 'u2', chapter: 'u2c4', topic: 'u2c4t6', diff: 'medium',
        stem: 'Which two organelles are bounded by a DOUBLE membrane?',
        opts: ['Ribosome and vacuole', 'Lysosome and Golgi', 'Nucleus and mitochondrion', 'Smooth ER and centrosome'], ans: 2,
        exp: 'The nucleus and mitochondria both have double membranes (the mitochondrion also has inner membrane folds = cristae, and the nucleus has nuclear pores in the outer membrane connecting to the ER).', tags: ['double membrane', 'nucleus', 'mitochondrion', 'organelle']
    },
    {
        id: 'q501', unit: 'u2', chapter: 'u2c8', topic: 'u2c8t5', diff: 'hard',
        stem: 'After meiosis II, how many chromosomes does each of the four resulting cells contain if the original cell had 46 chromosomes?',
        opts: ['46', '92', '12', '23'], ans: 3,
        exp: 'Meiosis reduces chromosome number from diploid (2n=46) to haploid (n=23). After meiosis I, cells have 23 chromosomes (each still consisting of 2 chromatids). After meiosis II (sister chromatids separate), each of the 4 cells has 23 single-stranded chromosomes.', tags: ['meiosis', 'chromosome number', 'haploid']
    },
    {
        id: 'q502', unit: 'u3', chapter: 'u3c9', topic: 'u3c9t2', diff: 'medium',
        stem: 'In genetics, a "test cross" is used to determine:',
        opts: ['The sex of offspring', 'Linkage between genes', 'The genotype of an organism with the dominant phenotype', 'The mutation rate'], ans: 2,
        exp: 'A test cross crosses an organism with the dominant phenotype with a homozygous recessive (aa) organism. If all offspring show the dominant phenotype, the tested organism is homozygous dominant; if half show recessive, it is heterozygous.', tags: ['test cross', 'genotype', 'genetics']
    },
    {
        id: 'q503', unit: 'u3', chapter: 'u3c11', topic: 'u3c11t2', diff: 'hard',
        stem: 'Okazaki fragments are short DNA fragments produced during:',
        opts: ['Transcription on the template strand', 'Lagging strand synthesis during DNA replication', 'RNA splicing in the nucleus', 'Protein synthesis at ribosomes'], ans: 1,
        exp: 'Because DNA polymerase can only synthesise in the 5\'→3\' direction, the lagging strand must be synthesised discontinuously as short Okazaki fragments. DNA ligase later joins these fragments.', tags: ['Okazaki fragments', 'lagging strand', 'DNA replication']
    },
    {
        id: 'q504', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t4', diff: 'medium',
        stem: 'Competitive inhibitors of an enzyme work by:',
        opts: ['Permanently binding to the allosteric site and changing the enzyme\'s shape', 'Binding to the active site, blocking substrate access, but can be outcompeted by increasing substrate concentration', 'Heating the enzyme above its optimum temperature', 'Reducing the pH of the solution'], ans: 1,
        exp: 'Competitive inhibitors have a similar shape to the substrate and compete for the same active site. Their effect can be reversed by increasing substrate concentration — this is how many drugs work (e.g., statins inhibiting HMG-CoA reductase).', tags: ['competitive inhibition', 'enzyme', 'substrate']
    },
    {
        id: 'q505', unit: 'u1', chapter: 'u1c2', topic: 'u1c2t4', diff: 'hard',
        stem: 'Which term describes the decrease in enzyme activity when a non-competitive inhibitor binds to the allosteric site?',
        opts: ['Feedback inhibition', 'End-product inhibition', 'Non-competitive inhibition', 'Both B and C are correct'], ans: 3,
        exp: 'Non-competitive inhibitors bind to the allosteric site (not the active site), changing the enzyme\'s shape so it is less effective. This cannot be overcome by adding more substrate. End-product feedback inhibition is a specific example seen in metabolic pathways.', tags: ['non-competitive inhibition', 'allosteric', 'enzyme regulation']
    },
    {
        id: 'q506', unit: 'u4', chapter: 'u4c15', topic: 'u4c15t1', diff: 'hard',
        stem: 'Vestigial structures support the theory of evolution because they:',
        opts: ['Are fully functional adaptations', 'Demonstrate convergent evolution', 'Are non-functional remnants of structures useful in ancestors, suggesting common descent', 'Arise spontaneously in all species'], ans: 2,
        exp: 'Vestigial structures (e.g., human tailbone/coccyx, appendix, whale hip bones) are reduced or non-functional structures inherited from ancestors in which they were useful, providing evidence for common descent.', tags: ['vestigial', 'evidence', 'evolution']
    },
    {
        id: 'q507', unit: 'u9', chapter: 'u9c40', topic: 'u9c40t3', diff: 'medium',
        stem: 'The knee-jerk reflex is controlled without involving the brain. It is mediated by a:',
        opts: ['Neuromuscular junction', 'Spinal reflex arc', 'Voluntary nerve pathway', 'Ganglion in the sympathetic chain'], ans: 1,
        exp: 'The knee-jerk (patellar) reflex is a monosynaptic spinal reflex arc: stretch receptor in tendon → sensory neuron → spinal cord → motor neuron → muscle contraction. It doesn\'t involve the brain.', tags: ['reflex arc', 'spinal cord', 'nervous system']
    },
    {
        id: 'q508', unit: 'u9', chapter: 'u9c41', topic: 'u9c41t2', diff: 'medium',
        stem: 'How does a steroid hormone differ from a peptide hormone in how it affects a target cell?',
        opts: ['Steroid hormones bind to cell surface receptors only', 'Peptide hormones freely enter the nucleus; steroids cannot', 'Steroid hormones are lipid-soluble and can cross the cell membrane to act directly on DNA', 'Steroid hormones only affect muscle cells'], ans: 2,
        exp: 'Steroid hormones are lipid-soluble, so they diffuse through the plasma membrane and bind to intracellular receptors that act as transcription factors to directly alter gene expression. Peptide hormones are water-soluble and act via second messengers at surface receptors.', tags: ['steroid hormone', 'peptide hormone', 'mechanism of action']
    },
    {
        id: 'q509', unit: 'u5', chapter: 'u5c18', topic: 'u5c18t1', diff: 'hard',
        stem: 'Horizontal gene transfer in bacteria can occur by all of the following EXCEPT:',
        opts: ['Conjugation (direct cell-to-cell plasmid transfer)', 'Transduction (via bacteriophage)', 'Transformation (uptake of free DNA from the environment)', 'Mitosis'], ans: 3,
        exp: 'Bacteria do not undergo mitosis (a eukaryotic process). Horizontal gene transfer occurs by: conjugation, transduction, and transformation — all of which allow non-vertical acquisition of genetic material.', tags: ['horizontal gene transfer', 'bacteria', 'conjugation', 'transduction']
    },
    {
        id: 'q510', unit: 'u6', chapter: 'u6c25', topic: 'u6c25t2', diff: 'hard',
        stem: 'The Casparian strip in plant roots is important because:',
        opts: ['It provides mechanical support to the cortex', 'It is the site of lateral root formation', 'It forces water and minerals to pass through cells (symplastic pathway) before entering xylem, allowing selectivity', 'It prevents insects from entering the root'], ans: 2,
        exp: 'The Casparian strip is a band of suberin (waterproof wax) in the cell walls of the endodermis. It blocks the apoplastic pathway, forcing all water and minerals to cross through the living cells of the endodermis, which can select what enters the vascular bundle.', tags: ['Casparian strip', 'endodermis', 'apoplast', 'symplast']
    },
];
