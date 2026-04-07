(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const ds=[{id:1,symbol:"Nu",name:"Nucleus",category:"control",found:"both",size:"5–10 µm diameter",analogy:{emoji:"🏛️",title:"City Hall",body:"The nucleus is the command center of the cell — like a city hall that holds all the blueprints (DNA) and issues all major orders for running the city (cell)."},description:"The nucleus is the largest organelle in most eukaryotic cells and serves as the control center. It houses the cell's genetic material (DNA) and coordinates activities like growth, metabolism, protein synthesis, and cell division.",functions:["Stores and protects the cell's DNA","Controls gene expression and protein production","Replicates DNA before cell division","Contains the nucleolus, which manufactures ribosomal RNA","Regulates the cell cycle and apoptosis"],facts:["The nucleus was the first organelle to be discovered — Robert Brown identified it in plant cells in 1831.","The human genome contains ~3.2 billion base pairs packed into a nucleus just 6 micrometers wide.","DNA in a single human cell, if stretched out, would be about 2 meters long.","The nucleus communicates with the cytoplasm through ~3,000–4,000 nuclear pore complexes."],discoveredBy:"Robert Brown",discoveredYear:1831,keywords:["DNA","gene expression","cell division","chromatin"]},{id:2,symbol:"Nl",name:"Nucleolus",category:"control",found:"both",size:"1–3 µm diameter",analogy:{emoji:"🏭",title:"Ribosome Factory",body:"The nucleolus is a factory within the city hall — it's the specialized department that manufactures the machinery (ribosomes) used throughout the city (cell)."},description:"A dense, membrane-less structure within the nucleus, the nucleolus is the site of ribosomal RNA (rRNA) synthesis and ribosome assembly. Cells with high protein production demands often have large, prominent nucleoli.",functions:["Transcribes ribosomal RNA (rRNA) genes","Assembles ribosomal subunits (small 40S and large 60S)","Exports pre-ribosomal particles to the cytoplasm","Responds to cellular stress signals","Participates in cell cycle regulation"],facts:["The nucleolus disappears during cell division and reforms after chromosomes segregate.","A cell can have one or several nucleoli depending on its metabolic activity.","Cancer cells often have enlarged nucleoli because they produce proteins rapidly.","The nucleolus has no surrounding membrane — it's a phase-separated condensate held together by RNA–protein interactions."],discoveredBy:"Felice Fontana",discoveredYear:1774,keywords:["rRNA","ribosome assembly","transcription"]},{id:3,symbol:"NE",name:"Nuclear Envelope",category:"control",found:"both",size:"~40 nm thick double membrane",analogy:{emoji:"🛡️",title:"City Walls & Gates",body:"The nuclear envelope is the fortified walls around the city hall. The nuclear pores are the guarded gates that strictly control what gets in (proteins, enzymes) and what goes out (mRNA, ribosome subunits)."},description:"The nuclear envelope is a double lipid bilayer that surrounds and protects the nucleus. It is perforated by nuclear pore complexes that selectively regulate transport between the nucleus and cytoplasm.",functions:["Physically separates nuclear contents from the cytoplasm","Regulates transport of molecules via nuclear pore complexes","Provides attachment points for chromatin organization","Connected to the rough endoplasmic reticulum on its outer layer","Disassembles and reforms during cell division"],facts:["Each nuclear pore complex is made of ~120 proteins and weighs ~120 megadaltons — one of the largest protein structures in the cell.","A nucleus can have 2,000–5,000 nuclear pores.","Up to 1,000 molecules can transit a single nuclear pore per second.","The inner nuclear membrane is lined by the nuclear lamina — a meshwork of intermediate filaments that gives the nucleus its shape."],discoveredBy:"Hartmann & Stier",discoveredYear:1914,keywords:["nuclear pore","transport","double membrane","lamina"]},{id:4,symbol:"Cr",name:"Chromatin",category:"control",found:"both",size:"~2 nm fiber, compacts to ~700 nm",analogy:{emoji:"📚",title:"Filing System",body:"Chromatin is like the filing system inside city hall — DNA (documents) wrapped around histone proteins (file folders), organized as either open files (euchromatin, active genes) or tightly packed archives (heterochromatin, silenced genes)."},description:"Chromatin is the complex of DNA and histone proteins found within the nucleus. It controls gene accessibility and expression by switching between condensed (heterochromatin) and relaxed (euchromatin) states.",functions:["Packages ~2 m of DNA into a nucleus just 6 µm wide","Regulates gene expression through chromatin remodeling","Condenses into visible chromosomes before cell division","Protects DNA from damage and entanglement","Histones carry epigenetic marks (acetylation, methylation) that tune gene activity"],facts:["Chromatin packaging involves 146 base pairs of DNA wrapped ~1.65 times around an octamer of 8 histone proteins, forming a nucleosome.","If you unraveled all the DNA from all cells in a human body and laid it end to end, it would reach the Sun and back ~300 times.","Epigenetic marks on histones can be inherited by daughter cells and even across generations.","Chromatin accessibility is a key target in cancer therapy — many drugs work by altering histone modifications."],discoveredBy:"Walther Flemming",discoveredYear:1882,keywords:["DNA","histone","epigenetics","chromosome","nucleosome"]},{id:5,symbol:"Rb",name:"Ribosome",category:"processing",found:"both",size:"~25 nm diameter",analogy:{emoji:"🔩",title:"Protein Assembly Robot",body:"Ribosomes are the assembly robots on the factory floor — they read the instruction tape (mRNA) and snap amino acid pieces together into complete protein machines."},description:"Ribosomes are molecular machines that translate messenger RNA (mRNA) into protein. They consist of two subunits (large and small) made of RNA and protein. Cells can contain millions of ribosomes — the more protein a cell produces, the more ribosomes it needs.",functions:["Reads mRNA codons in the 5' → 3' direction","Catalyzes peptide bond formation between amino acids (peptidyl transferase activity)","Works with tRNA molecules that carry amino acids","Free ribosomes make cytosolic proteins; ER-bound ribosomes make secreted/membrane proteins","A single ribosome can add ~20 amino acids per second"],facts:["Liver cells each contain about 13 million ribosomes.","The ribosome's catalytic activity is carried out by RNA (rRNA), not protein — making it a ribozyme.","Prokaryotic ribosomes (70S) differ slightly from eukaryotic ones (80S), which is why antibiotics can selectively kill bacteria.","The 2009 Nobel Prize in Chemistry was awarded for determining the atomic structure of the ribosome."],discoveredBy:"George Palade",discoveredYear:1955,keywords:["translation","mRNA","protein synthesis","tRNA","codon"]},{id:6,symbol:"rER",name:"Rough ER",category:"processing",found:"both",size:"Extends through cell cytoplasm",analogy:{emoji:"🏗️",title:"Protein Processing Plant",body:"Rough ER is a processing plant where newly made proteins are immediately quality-checked, folded, and modified before they are sent for packaging and shipping."},description:"The rough endoplasmic reticulum (rER) is a network of membranes studded with ribosomes. Proteins destined for secretion, the plasma membrane, or the endomembrane system are synthesized here and undergo initial folding and glycosylation.",functions:["Site of synthesis for secreted and membrane-bound proteins","Folds and quality-checks newly synthesized proteins","Adds initial N-linked oligosaccharides (glycosylation)","Ships proteins to the Golgi apparatus in transport vesicles","Produces membrane lipids"],facts:["Cells specialized in secretion — like pancreatic acinar cells (which make digestive enzymes) — are packed with rER.","Misfolded proteins in the rER trigger the Unfolded Protein Response (UPR), which can cause cell death if unresolved.","The rER membrane is continuous with the outer nuclear envelope.",'"Rough" refers to the ribosomes attached to its cytoplasmic face — it has a bumpy texture under electron microscopy.'],discoveredBy:"Keith Porter",discoveredYear:1945,keywords:["protein folding","glycosylation","secretory pathway","endoplasmic reticulum"]},{id:7,symbol:"sER",name:"Smooth ER",category:"processing",found:"both",size:"Variable, often near ER networks",analogy:{emoji:"⚗️",title:"Chemical Lab & Detox Center",body:"Smooth ER is the cell's chemical lab and detox center — it synthesizes lipids and steroid hormones, and processes toxins and drugs so they can be safely eliminated."},description:"The smooth endoplasmic reticulum lacks ribosomes and specializes in lipid synthesis, steroid hormone production, carbohydrate metabolism, and detoxification. In muscle cells, it stores calcium ions as the sarcoplasmic reticulum.",functions:["Synthesizes phospholipids, cholesterol, and steroids","Detoxifies drugs, alcohol, and metabolic byproducts (liver cells)","Stores and releases calcium ions for muscle contraction","Metabolizes glycogen to glucose","Transports products to the Golgi via vesicles"],facts:["Liver cells are filled with smooth ER — drinking alcohol causes liver cells to rapidly multiply their smooth ER membrane to handle detox.","Steroid-secreting cells (adrenal cortex, gonads) are dominated by smooth ER.","The sarcoplasmic reticulum — a specialized form of smooth ER in muscle cells — releases Ca²⁺ to trigger every muscle contraction.","Unlike rough ER, smooth ER appears tubular rather than sheet-like under electron microscopy."],discoveredBy:"Keith Porter",discoveredYear:1945,keywords:["lipid synthesis","detoxification","calcium storage","steroids"]},{id:8,symbol:"GA",name:"Golgi Apparatus",category:"processing",found:"both",size:"1–3 µm stacked cisternae",analogy:{emoji:"📦",title:"Post Office & Packaging Center",body:"The Golgi apparatus is the cell's post office — it receives protein packages from the rough ER, applies finishing modifications (stamps and labels), then routes them to the correct destinations inside or outside the cell."},description:"The Golgi apparatus is a stacked system of membrane-bound cisternae that processes, modifies, and sorts proteins and lipids received from the ER. It is the central hub of the secretory pathway, adding sugars, cleaving signal sequences, and directing cargo to the correct cellular address.",functions:["Receives vesicles from the rER at its cis face","Modifies N-linked glycans and adds O-linked sugars","Sorts proteins to lysosomes, plasma membrane, or secretory vesicles","Synthesizes complex polysaccharides (e.g., in plant cell walls)","Packages hormones and enzymes for secretion"],facts:["Named after Camillo Golgi, who first described it in 1898 using a silver-staining technique that won him the 1906 Nobel Prize.","The Golgi has a distinct polarity: cis face receives cargo from ER, trans face dispatches it to destinations.","Plant cells have many smaller Golgi stacks (dictyosomes) scattered throughout the cytoplasm.","Vesicles departing the Golgi wear protein coats (COPI, COPII, clathrin) that act like zip codes to route them correctly."],discoveredBy:"Camillo Golgi",discoveredYear:1897,keywords:["glycosylation","sorting","secretory pathway","cisternae","vesicles"]},{id:9,symbol:"Mi",name:"Mitochondria",category:"energy",found:"both",size:"0.5–10 µm",analogy:{emoji:"⚡",title:"Power Plant",body:"Mitochondria are the cell's power plants — they burn fuel (glucose, fatty acids) through cellular respiration to generate ATP, the universal energy currency that powers almost every cellular process."},description:"Often called the 'powerhouse of the cell,' mitochondria perform cellular respiration — converting glucose and oxygen into ATP, CO₂, and water. They have a unique double membrane, their own circular DNA, and reproduce by binary fission, evidence of their ancient bacterial origin (endosymbiosis).",functions:["Generates ATP via oxidative phosphorylation (up to 36–38 ATP per glucose)","Runs the citric acid (Krebs) cycle in the matrix","Executes programmed cell death (apoptosis)","Regulates cellular calcium levels","Produces heat (thermogenesis) in brown fat tissue"],facts:["A single heart muscle cell can contain over 5,000 mitochondria, taking up 40% of cell volume.","Mitochondria have their own DNA (mtDNA) encoding 37 genes — inherited exclusively from the mother.","The inner membrane is highly folded into cristae, dramatically increasing surface area for ATP synthesis.","Mitochondria evolved from alpha-proteobacteria engulfed by a host cell ~1.5–2 billion years ago.","When a mitochondrion fuses its inner membranes, a single ATP synthase molecule rotates at ~100 Hz."],discoveredBy:"Richard Altmann",discoveredYear:1890,keywords:["ATP","cellular respiration","Krebs cycle","endosymbiosis","mtDNA","cristae"]},{id:10,symbol:"Cp",name:"Chloroplast",category:"energy",found:"plant",size:"3–10 µm length",analogy:{emoji:"☀️",title:"Solar Power Station",body:"Chloroplasts are solar power stations — they capture light energy from the sun and convert it into chemical energy (glucose) using carbon dioxide and water. Every food calorie you eat ultimately traces back to a chloroplast."},description:"Chloroplasts are double-membraned organelles in plant and algal cells that perform photosynthesis. They contain a third internal membrane system — the thylakoids — stacked into grana, where the light reactions occur. Like mitochondria, they have their own DNA and likely evolved from cyanobacteria.",functions:["Captures photons with chlorophyll and carotenoids","Runs the light reactions in thylakoid membranes (splits water, produces O₂)","Performs the Calvin cycle in the stroma (fixes CO₂ into G3P)","Synthesizes fatty acids and some amino acids","Produces chlorophyll, starch, and some lipids for the whole plant"],facts:["A single leaf cell can contain 50–100 chloroplasts.","Chloroplasts descended from cyanobacteria engulfed ~1.5 billion years ago — they still have circular DNA that encodes ~80 genes.","The process that chloroplasts use to fix CO₂ (by enzyme RuBisCO) is the most abundant protein on Earth.","Chloroplasts can move around in a cell to maximize or minimize light exposure.","Without chloroplasts, atmospheric oxygen on Earth would disappear within a few thousand years."],discoveredBy:"Hugo von Mohl",discoveredYear:1837,keywords:["photosynthesis","chlorophyll","Calvin cycle","thylakoid","grana","stroma","endosymbiosis"]},{id:11,symbol:"Px",name:"Peroxisome",category:"energy",found:"both",size:"0.1–1 µm diameter",analogy:{emoji:"🏭",title:"Waste Treatment Facility",body:"Peroxisomes are industrial waste treatment units — they specialize in breaking down dangerous molecules like hydrogen peroxide and very long fatty acid chains that can't be handled by mitochondria."},description:"Peroxisomes are small, single-membrane organelles that contain oxidative enzymes. They detoxify harmful substances (especially H₂O₂, which they immediately break down with catalase) and perform beta-oxidation of very long-chain fatty acids.",functions:["Breaks down very long-chain fatty acids (>22 carbons)","Detoxifies hydrogen peroxide with catalase enzyme","Synthesizes bile acids and plasmalogens","Metabolizes uric acid and amino acids","Participates in purine catabolism"],facts:["Defects in peroxisome biogenesis cause Zellweger syndrome, a severe developmental disorder.","Peroxisomes generate their own H₂O₂ as a byproduct of oxidation but immediately destroy it — avoiding cellular damage.","Unlike mitochondria and chloroplasts, peroxisomes can form by budding off the ER or by self-replication.","Liver and kidney cells are especially rich in peroxisomes due to their detox roles."],discoveredBy:"Christian de Duve",discoveredYear:1967,keywords:["fatty acid oxidation","catalase","detoxification","hydrogen peroxide"]},{id:12,symbol:"Ly",name:"Lysosome",category:"transport",found:"both",size:"0.1–1.2 µm diameter",analogy:{emoji:"🗑️",title:"Recycling Plant",body:"Lysosomes are the cell's recycling and waste disposal system — they break down old organelles, foreign particles, and cellular debris into reusable molecular components."},description:"Lysosomes are membrane-bound organelles filled with ~60 hydrolytic enzymes kept at pH 4.5–5.0 (acidic). They digest cellular waste, foreign materials, and old organelles through autophagy, protecting the cell from its own digestive enzymes.",functions:["Degrades engulfed bacteria, viruses, and debris (phagocytosis pathway)","Performs autophagy — digests damaged organelles","Recycles macromolecules: proteins → amino acids, lipids → fatty acids","Maintains cellular quality control","Releases recycled building blocks back to cytoplasm"],facts:["Lysosomal enzymes only work at acidic pH — if lysosomes rupture, the neutral cytoplasm inactivates them, preventing self-digestion.","Lysosomes were discovered by Christian de Duve, who also discovered peroxisomes — he called them 'suicide bags'.","Tay-Sachs disease occurs because a lysosomal enzyme (hexosaminidase A) is missing, causing GM2 ganglioside to accumulate fatally in neurons.","There are ~50 different lysosomal storage disorders caused by single enzyme defects."],discoveredBy:"Christian de Duve",discoveredYear:1955,keywords:["autophagy","hydrolytic enzymes","phagocytosis","ph 4.5","recycling"]},{id:13,symbol:"Va",name:"Vacuole",category:"transport",found:"both",size:"Up to 90% of plant cell volume",analogy:{emoji:"🛢️",title:"Storage Tank",body:"The vacuole is a large storage tank — in plant cells it stores water to maintain turgor pressure (keeping plants rigid), along with nutrients, pigments, and waste compounds."},description:"Vacuoles are membrane-bound storage organelles. In plant cells, the central vacuole can occupy up to 90% of cell volume, providing turgor pressure, storing nutrients and pigments, and compartmentalizing toxic waste. Animal cells have smaller vacuoles used for temporary storage and digestion.",functions:["Maintains turgor pressure in plant cells (prevents wilting)","Stores water, ions, sugars, and organic acids","Contains anthocyanins (pigments giving flowers their color)","Stores waste products and toxins away from cytoplasm","Controls cell size during growth by expanding with water uptake"],facts:["When a plant wilts, it's because vacuoles lose water — turgor pressure drops and cells collapse.","The red/blue/purple colors of many fruits and flowers come from anthocyanin pigments stored in vacuoles.","Vacuoles in some plants store calcium oxalate crystals as a defense against herbivores.","Yeast vacuoles are equivalent to animal lysosomes — they're the main site of vacuolar degradation."],discoveredBy:"Félix Dujardin",discoveredYear:1835,keywords:["turgor pressure","tonoplast","central vacuole","water storage","anthocyanin"]},{id:14,symbol:"Vs",name:"Vesicle",category:"transport",found:"both",size:"30 nm – 1 µm diameter",analogy:{emoji:"📬",title:"Mail Delivery Van",body:"Vesicles are tiny delivery vans that shuttle cargo between organelles — carrying proteins from the ER to the Golgi, hormones from the Golgi to the cell surface, and waste to lysosomes."},description:"Vesicles are small, membrane-bound spheres that transport cargo throughout the cell. They bud off from donor membranes, travel along cytoskeletal tracks, and fuse with target membranes. Their protein coats (COPII, COPI, clathrin) encode their destination.",functions:["Transports proteins from rER to Golgi (COPII vesicles)","Returns Golgi-to-ER escaped proteins (COPI vesicles)","Delivers proteins to lysosome or plasma membrane (clathrin-coated vesicles)","Secretes hormones, neurotransmitters, and enzymes (secretory vesicles)","Mediates endocytosis — bringing external material into the cell"],facts:["A single neuron can fire thousands of vesicle-fusion events per second to release neurotransmitters.","SNARE proteins act like 'locks and keys' — ensuring vesicles only fuse with the correct recipient membrane.","Botulinum toxin (Botox) works by cleaving SNARE proteins that release acetylcholine vesicles at nerve–muscle junctions.","Exosomes are a type of extracellular vesicle released by cells — they carry signals and microRNA used in cell communication."],discoveredBy:"George Palade",discoveredYear:1952,keywords:["SNARE","COPII","clathrin","exocytosis","endocytosis","trafficking"]},{id:15,symbol:"En",name:"Endosome",category:"transport",found:"both",size:"0.1–1 µm diameter",analogy:{emoji:"📥",title:"Incoming Mail Sorting Room",body:"Endosomes are the sorting room for everything the cell takes in — they receive endocytosed cargo and route it either for recycling back to the membrane or destruction in lysosomes."},description:"Endosomes are intracellular sorting compartments that receive cargo from the plasma membrane via endocytosis. Early endosomes sort incoming material; late endosomes (which mature into multivesicular bodies) route unneeded cargo to lysosomes for degradation.",functions:["Receives cargo from the plasma membrane after endocytosis","Sorts ligands and receptors: recycles receptors or sends them for degradation","Matures from early → late endosome → multivesicular body (MVB)","Fuses with lysosomes for cargo degradation","Acts as a signaling platform for hormone and growth-factor receptors"],facts:["Early endosomes maintain a pH of ~6.0–6.5; late endosomes further acidify to ~5.0–5.5, helping release receptor-bound ligands.","Viruses like SARS-CoV-2 hijack the endosomal system to gain entry into host cells.","LDL (bad cholesterol) particles are taken up by receptor-mediated endocytosis and processed in endosomes.","Multivesicular bodies fuse with the plasma membrane to release their internal vesicles as exosomes."],discoveredBy:"Ira Mellman",discoveredYear:1983,keywords:["endocytosis","sorting","receptor recycling","MVB","pH gradient"]},{id:16,symbol:"CM",name:"Cell Membrane",category:"structural",found:"both",size:"~7–10 nm thick",analogy:{emoji:"🚧",title:"City Border with Customs",body:"The cell membrane is the city's outer border with a sophisticated customs authority — it strictly controls the import and export of everything, using protein gates, pumps, and channels to let in what's needed and keep out what's dangerous."},description:"The cell membrane (plasma membrane) is a fluid phospholipid bilayer embedded with proteins. It acts as a selectively permeable barrier, regulating what enters and exits the cell. The fluid mosaic model describes it as a dynamic, ever-changing structure with diffusing lipids and proteins.",functions:["Acts as a selective barrier (semipermeable)","Contains channel and carrier proteins for transport","Hosts receptors for hormones, growth factors, and neurotransmitters","Maintains cell shape and connects to the extracellular matrix","Creates the electrochemical gradient used by neurons and muscles"],facts:["The entire surface of a human cheek cell membrane contains ~100 million phospholipid molecules.","Phospholipids flip-flop across the bilayer at a rate — one molecule crosses from inner to outer leaflet about once per billion nanoseconds.","Cholesterol increases membrane fluidity at low temperatures and decreases it at high temperatures — acting as a biological thermostat.","The fluid mosaic model was proposed by S.J. Singer and G.L. Nicolson in 1972."],discoveredBy:"Carl Nageli & C. Cramer",discoveredYear:1855,keywords:["phospholipid bilayer","fluid mosaic","selective permeability","receptor","transport protein"]},{id:17,symbol:"Ck",name:"Cytoskeleton",category:"structural",found:"both",size:"Spans entire cytoplasm",analogy:{emoji:"🏗️",title:"Steel Framework",body:"The cytoskeleton is the cell's steel framework and highway system — it provides structural support, enables movement (cell locomotion, chromosome segregation), and acts as tracks for vesicle and organelle transport."},description:"The cytoskeleton is a dynamic network of three protein polymers: microfilaments (actin, 7 nm), intermediate filaments (10 nm), and microtubules (25 nm). Together they maintain cell shape, enable movement, anchor organelles, and form the mitotic spindle during cell division.",functions:["Maintains and changes cell shape","Enables cell migration (actin-based lamellipodia and filopodia)","Forms the mitotic spindle to segregate chromosomes","Serves as tracks for motor proteins (kinesin, dynein, myosin)","Anchors organelles and the nucleus in position"],facts:["Actin filaments can grow and shrink within seconds, allowing rapid cell shape changes.","Kinesin motor proteins 'walk' along microtubules carrying cargo — each step moves the protein ~8 nm and consumes one ATP.","Intermediate filaments are the most mechanically strong component — they're made of proteins like keratin, vimentin, and neurofilaments.","Taxol, a cancer drug, works by stabilizing microtubules and preventing them from depolymerizing — blocking cancer cell division."],discoveredBy:"Keith Porter",discoveredYear:1953,keywords:["actin","microtubule","intermediate filament","kinesin","dynein","mitotic spindle"]},{id:18,symbol:"Ce",name:"Centriole",category:"structural",found:"animal",size:"~0.5 µm long, 0.2 µm wide",analogy:{emoji:"⚙️",title:"Mitosis Coordinator",body:"Centrioles are the specialized gear that organizes cell division — they form the centrosome, which nucleates the mitotic spindle and ensures each daughter cell receives exactly the right number of chromosomes."},description:"Centrioles are cylindrical structures made of 9 triplet microtubules arranged in a ring. Pairs of centrioles form the centrosome, which organizes the mitotic spindle during cell division. Centrioles also form the basal bodies of cilia and flagella.",functions:["Forms the centrosome, the main microtubule-organizing center (MTOC)","Organizes the bipolar mitotic spindle during cell division","Acts as basal body that templates cilia and flagella formation","Maintains spindle positioning and ensures proper chromosome segregation","Helps establish cell polarity"],facts:["Centrioles are made of exactly 9 sets of triplet microtubules arranged in a 9+0 pattern.","Plant cells lack centrioles but can still organize a functional mitotic spindle using acentrosomal pathways.","Centrioles duplicate exactly once per cell cycle, just before DNA replication, so each daughter cell gets one centrosome.","Defects in centriole number cause structural problems: extra centrioles are found in most cancer cells and may contribute to chromosome instability."],discoveredBy:"Theodor Boveri",discoveredYear:1888,keywords:["centrosome","mitotic spindle","basal body","cilia","flagella","microtubule"]},{id:19,symbol:"CW",name:"Cell Wall",category:"structural",found:"plant",size:"Primary: 100–200 nm; Secondary: up to µm",analogy:{emoji:"🧱",title:"Brick Outer Wall",body:"The cell wall is like an outer brick wall around the plant cell — it provides rigid mechanical support and protection, while gaps (plasmodesmata) allow communication between neighboring cells."},description:"Plant cell walls are rigid structures outside the plasma membrane, composed primarily of cellulose microfibrils embedded in a matrix of hemicellulose, pectin, and structural proteins. They provide structural support, resist osmotic pressure, and protect against pathogens.",functions:["Provides mechanical strength and rigidity","Prevents cell lysis under high osmotic pressure (works with vacuolar turgor)","Defines cell shape and limits cell expansion direction","Filters large molecules entering/exiting the cell","Act as a first line of defense against pathogens"],facts:["Cellulose is the most abundant organic polymer on Earth — all wood, cotton, and paper are primarily cellulose.","The primary cell wall is flexible (allows growth); secondary cell walls are thickened with lignin for strength (wood).","The middle lamella (pectin layer) glues neighboring cell walls together — it's what allows fruit to soften as pectin is degraded on ripening.","Fungi have cell walls made of chitin (not cellulose) — making antifungal drugs that target chitin synthesis selectively toxic to fungi."],discoveredBy:"Robert Hooke",discoveredYear:1665,keywords:["cellulose","lignin","pectin","turgor","plasmodesmata","hemicellulose"]},{id:20,symbol:"Pd",name:"Plasmodesmata",category:"structural",found:"plant",size:"~40–50 nm diameter channels",analogy:{emoji:"🚇",title:"Underground Tunnel Network",body:"Plasmodesmata are like underground subway tunnels connecting neighboring plant cells — they allow direct transport of molecules, signals, viruses, and even RNA between cells without leaving the plant's interior."},description:"Plasmodesmata are nanoscale membrane-lined channels that perforate plant cell walls, directly linking the cytoplasms of adjacent cells. This creates the symplast — a connected cytoplasmic network through which small molecules, signaling proteins, and even viral genomes can travel.",functions:["Enables direct cytoplasmic continuity between adjacent cells (symplast)","Transports nutrients, sugars (sucrose), and ions from cell to cell","Relays developmental and stress signaling molecules","Propagates viral infections (viruses like TMV use them to spread)","Regulates its own permeability via callose deposition"],facts:["A single leaf cell may have 1,000–10,000 plasmodesmata connecting it to neighboring cells.","Tobacco mosaic virus (TMV) encodes a movement protein that widens plasmodesmata to spread throughout the plant.","Florigen, the flowering signal, travels through plasmodesmata from leaves to the shoot apex to trigger flowering.","Plasmodesmata have no structural equivalent in animal cells — but gap junctions serve a similar function."],discoveredBy:"Eduard Tangl",discoveredYear:1879,keywords:["symplast","cell communication","tobacco mosaic virus","callose","plant-specific"]},{id:21,symbol:"Cy",name:"Cytoplasm",category:"fluid",found:"both",size:"Entire cell interior (~1–100 µm)",analogy:{emoji:"🌊",title:"City Infrastructure & Medium",body:"The cytoplasm is the entire water-based medium filling the city — it dissolves chemicals, allows diffusion of signals, supports organelles, and provides the medium in which all cellular chemistry happens."},description:"The cytoplasm refers to all cell contents excluding the nucleus — it includes the cytosol (aqueous solution), organelles, and the cytoskeleton. It is the stage on which cellular life plays out, providing a reaction medium for thousands of simultaneous metabolic processes.",functions:["Provides the aqueous medium for cellular reactions","Houses organelles and maintains their position","Contains dissolved enzymes for glycolysis and other metabolic pathways","Enables cytoplasmic streaming in plant cells to distribute nutrients","Acts as a buffer, maintaining appropriate ionic concentrations"],facts:["The cytoplasm is about 70% water by weight.","Glycolysis — the first stage of cellular respiration — occurs entirely in the cytoplasm.","The cytoplasm is not uniform — it has distinct phase-separated droplets (membraneless organelles like P-bodies and stress granules).","Cytoplasmic streaming in Chara algae cells can move the cytoplasm at speeds of 80–100 µm/second."],discoveredBy:"Rudolf von Kölliker",discoveredYear:1850,keywords:["cytosol","glycolysis","aqueous medium","cytoplasmic streaming","metabolic reactions"]},{id:22,symbol:"Np",name:"Nucleoplasm",category:"fluid",found:"both",size:"Fills the nuclear interior",analogy:{emoji:"💧",title:"Headquarters Interior",body:"The nucleoplasm is the interior workspace of the nucleus — a viscous fluid that bathes the chromosomes, allows transcription factor mobility, and transmits signals from nuclear pores to chromatin."},description:"The nucleoplasm is the gel-like, aqueous interior of the nucleus. It suspends chromosomes, transcription machinery, and RNA-processing complexes. Its viscosity and composition influence gene expression kinetics.",functions:["Suspends and supports chromosomes and nuclear bodies","Provides medium for transcription and RNA processing","Allows diffusion of transcription factors to gene promoters","Contains ionic concentrations and pH regulated separately from cytoplasm","Houses Cajal bodies, nuclear speckles, and PML bodies"],facts:["The nucleoplasm has a specialized composition — it's more viscous than cytoplasm, partly due to dissolved chromatin.","Nuclear speckles within the nucleoplasm are storage sites for splicing factors.","Transcription occurs in discrete 'transcription factories' — clusters of active RNA polymerase II in the nucleoplasm.","The nucleoplasm is physically separated from the cytoplasm by the nuclear envelope — maintaining a different ion balance."],discoveredBy:"Various (characterized progressively)",discoveredYear:1870,keywords:["nuclear bodies","transcription","RNA processing","Cajal bodies","nuclear speckles"]}],ua={control:{label:"Genetic Control",color:"var(--cat-control)",description:"Houses and regulates the genome"},processing:{label:"Protein Processing",color:"var(--cat-processing)",description:"Synthesizes, folds, and ships proteins"},energy:{label:"Energy & Metabolism",color:"var(--cat-energy)",description:"Powers the cell's work"},transport:{label:"Transport & Storage",color:"var(--cat-transport)",description:"Moves, sorts, and stores cargo"},structural:{label:"Structural",color:"var(--cat-structural)",description:"Provides shape, support, and boundaries"},fluid:{label:"Fluid Environments",color:"var(--cat-fluid)",description:"Aqueous compartments for cellular chemistry"}},Bn=()=>document.getElementById("bio-modal-overlay"),lo=()=>document.getElementById("bio-modal");function Pd(){Bn().addEventListener("click",i=>{i.target===Bn()&&xa()}),document.getElementById("modal-close-btn").addEventListener("click",xa),document.addEventListener("keydown",i=>{i.key==="Escape"&&Bn().classList.contains("open")&&xa()}),document.querySelectorAll("[data-modal-tab]").forEach(i=>{i.addEventListener("click",()=>{const e=i.getAttribute("data-modal-tab");document.querySelectorAll("[data-modal-tab]").forEach(t=>t.classList.remove("active")),document.querySelectorAll("[data-modal-content]").forEach(t=>t.classList.remove("active")),i.classList.add("active"),document.querySelector(`[data-modal-content="${e}"]`).classList.add("active")})})}function sa(i){const e=ua[i.category],t=e.color;document.querySelectorAll("[data-modal-tab]").forEach(n=>n.classList.remove("active")),document.querySelectorAll("[data-modal-content]").forEach(n=>n.classList.remove("active")),document.querySelector('[data-modal-tab="overview"]').classList.add("active"),document.querySelector('[data-modal-content="overview"]').classList.add("active"),lo().style.setProperty("--modal-cat-color",t),Bn().style.setProperty("--modal-cat-color",t),document.getElementById("modal-symbol").textContent=i.symbol,document.getElementById("modal-name").textContent=i.name,document.getElementById("modal-cat-tag").textContent=e.label,document.getElementById("modal-found-tag").textContent=i.found==="both"?"Animal & Plant Cells":i.found==="plant"?"🌿 Plant Cells Only":"🐾 Animal Cells Only",document.getElementById("modal-size-tag").textContent=i.size,i.analogy?(document.getElementById("modal-analogy-emoji").textContent=i.analogy.emoji,document.getElementById("modal-analogy-label").textContent=i.analogy.title,document.getElementById("modal-analogy-text").textContent=i.analogy.body,document.getElementById("modal-analogy").hidden=!1):document.getElementById("modal-analogy").hidden=!0,document.getElementById("modal-description").textContent=i.description,document.getElementById("modal-info-grid").innerHTML=`
    <div class="info-stat">
      <div class="info-stat-label">Category</div>
      <div class="info-stat-value" style="color:${t}">${e.label}</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Size</div>
      <div class="info-stat-value">${i.size}</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Found In</div>
      <div class="info-stat-value">${i.found==="both"?"Animal & Plant":i.found==="plant"?"Plant Cells Only":"Animal Cells Only"}</div>
    </div>
    <div class="info-stat">
      <div class="info-stat-label">Organelle #</div>
      <div class="info-stat-value" style="font-family:var(--font-mono)">${String(i.id).padStart(2,"0")}</div>
    </div>
  `,document.getElementById("modal-functions-list").innerHTML=i.functions.map(n=>`<li>${n}</li>`).join(""),document.getElementById("modal-facts").innerHTML=i.facts.map(n=>`<div class="fact-card">${n}</div>`).join(""),document.getElementById("modal-disc-year").textContent=i.discoveredYear,document.getElementById("modal-disc-who").textContent=i.discoveredBy,document.getElementById("modal-disc-context").innerHTML=`Identified in <strong style="color:var(--text-primary)">${i.discoveredYear}</strong>`,document.getElementById("modal-keywords").innerHTML=(i.keywords||[]).map(n=>`<span style="background:rgba(255,255,255,0.06);color:var(--text-secondary);border:1px solid var(--border-subtle);border-radius:20px;padding:3px 10px;font-size:11px;">${n}</span>`).join(""),Bn().classList.add("open"),Bn().setAttribute("aria-hidden","false"),lo().classList.add("open"),document.getElementById("modal-close-btn").focus()}function xa(){Bn().classList.remove("open"),Bn().setAttribute("aria-hidden","true"),lo().classList.remove("open")}const Nd=["control","processing","energy","transport","structural","fluid"];let co="all",Qi=null;function Dd(){Id(),Ud()}function Id(){const i=document.getElementById("cell-grid-container");i.innerHTML="",Nd.forEach(e=>{const t=ua[e],n=ds.filter(o=>o.category===e);if(!n.length)return;const s=document.createElement("div");s.className="cell-section-label",s.innerHTML=`<span style="color:${t.color}">${t.label}</span>
      <span style="font-size:10px;font-weight:400;text-transform:none;letter-spacing:0;color:var(--text-muted)">${t.description}</span>`,i.appendChild(s);const a=document.createElement("div");a.className="organelle-grid",a.setAttribute("role","list"),n.forEach(o=>{const r=Ld(o);a.appendChild(r)}),i.appendChild(a)})}function Ld(i){const e=document.createElement("div");return e.className="org-card",e.setAttribute("data-cat",i.category),e.setAttribute("data-id",i.id),e.setAttribute("data-found",i.found),e.setAttribute("role","listitem"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label",`${i.name} — ${ua[i.category].label}`),i.found==="plant"&&e.classList.add("plant-only"),i.found==="animal"&&e.classList.add("animal-only"),e.innerHTML=`
    <div class="org-card-number">${String(i.id).padStart(2,"0")}</div>
    <div class="org-card-symbol">${i.symbol}</div>
    <div class="org-card-name">${i.name}</div>
    <div class="org-card-size">${i.size}</div>
  `,e.addEventListener("click",()=>sa(i)),e.addEventListener("keydown",t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),sa(i))}),e}function Ud(){const i=document.getElementById("cell-type-toggle");i.querySelectorAll("button").forEach(e=>{e.addEventListener("click",()=>{i.querySelectorAll("button").forEach(t=>t.classList.remove("active")),e.classList.add("active"),co=e.getAttribute("data-filter"),qr()})}),document.getElementById("cat-legend").querySelectorAll(".cat-legend-item").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-cat");Qi===t?(Qi=null,e.style.background=""):(document.querySelectorAll(".cat-legend-item").forEach(n=>n.style.background=""),Qi=t,e.style.background="rgba(255,255,255,0.07)"),qr()})}),document.getElementById("grid-mode-btn").addEventListener("click",()=>{document.getElementById("cell-grid-container").hidden=!1,document.getElementById("cell-map-container").hidden=!0,document.getElementById("grid-mode-btn").classList.add("active"),document.getElementById("map-mode-btn").classList.remove("active")}),document.getElementById("map-mode-btn").addEventListener("click",()=>{document.getElementById("cell-grid-container").hidden=!0,document.getElementById("cell-map-container").hidden=!1,document.getElementById("grid-mode-btn").classList.remove("active"),document.getElementById("map-mode-btn").classList.add("active")})}function qr(){document.querySelectorAll(".org-card").forEach(i=>{const e=i.getAttribute("data-found"),t=i.getAttribute("data-cat"),n=co==="all"||e==="both"||e===co,s=!Qi||t===Qi;i.classList.toggle("dimmed",!n||!s)})}const cr=[{id:"tongue-rolling",name:"Tongue Rolling",emoji:"👅",description:"The ability to roll the tongue into a U-shape is a classic genetics example. Rolling (R) is dominant over non-rolling (r), though environment also plays a role.",dominant:{allele:"R",phenotype:"Can roll tongue",description:"A person with at least one R allele can roll their tongue into a tube shape."},recessive:{allele:"r",phenotype:"Cannot roll tongue",description:"A person with rr genotype cannot form a tongue tube."},realWorldNote:"About 65–81% of people are rollers. Identical twins don't always share the trait, suggesting environment also matters.",inheritanceType:"autosomal"},{id:"earlobe",name:"Earlobe Attachment",emoji:"👂",description:"Earlobes may hang freely (unattached) or be attached directly to the side of the head. Free earlobes (F) are generally considered dominant.",dominant:{allele:"F",phenotype:"Free (detached) earlobes",description:"Earlobes hang freely from the face — the classic 'pendulous' earlobe."},recessive:{allele:"f",phenotype:"Attached earlobes",description:"Earlobes are attached directly to the side of the head — no hanging lobe."},realWorldNote:"This trait is actually polygenic in reality, but serves as an excellent teaching example for simple Mendelian genetics.",inheritanceType:"autosomal"},{id:"widows-peak",name:"Widow's Peak",emoji:"💇",description:"A widow's peak is a V-shaped hairline point at the center of the forehead. Its presence (W) is dominant over a straight hairline (w).",dominant:{allele:"W",phenotype:"Widow's peak present",description:"The hairline has a distinctive downward V-point at the center of the forehead."},recessive:{allele:"w",phenotype:"Straight hairline",description:"The hairline runs in a roughly even line across the forehead."},realWorldNote:"Famous widow's peaks: Count Dracula (fictional), Eddie Munster, and many real celebrities including Keanu Reeves and Kourtney Kardashian.",inheritanceType:"autosomal"},{id:"pea-color",name:"Pea Seed Color (Mendel's Classic)",emoji:"🫘",description:"Gregor Mendel's foundational experiment. Yellow seed color (Y) is dominant over green (y). This established the laws of segregation.",dominant:{allele:"Y",phenotype:"Yellow seeds",description:"Seeds appear yellow — the dominant phenotype Mendel observed in 75% of offspring in F2 crosses."},recessive:{allele:"y",phenotype:"Green seeds",description:"Seeds appear green — only expressed when the plant is homozygous recessive (yy)."},realWorldNote:"Mendel tracked 7 traits in pea plants. He published his laws in 1866 — but they went unnoticed until 1900 when three scientists independently rediscovered them.",inheritanceType:"autosomal"},{id:"hitchhiker-thumb",name:"Hitchhiker's Thumb",emoji:"👍",description:"The ability to bend the thumb back to a 45° or greater angle (hyperextension). Straight thumb (H) is dominant; hitchhiker's/flexible thumb (h) is recessive.",dominant:{allele:"H",phenotype:"Straight thumb (non-flexible)",description:"Thumb bends back only slightly — the joint is relatively stiff."},recessive:{allele:"h",phenotype:"Hitchhiker's thumb (hyper-flexible)",description:"Thumb bends strongly backward (≥45°) — ligament hyperlaxity."},realWorldNote:"About 24–30% of people have hitchhiker's thumbs. The trait may vary by population and is influenced by multiple genes.",inheritanceType:"autosomal"},{id:"freckles",name:"Freckles",emoji:"🌞",description:"Freckling (F) is dominant over non-freckling (f). Freckles are clusters of melanin-dense keratinocytes that appear most in sun-exposed areas.",dominant:{allele:"F",phenotype:"Freckles present",description:"Small, flat, tan or light-brown spots appear on sun-exposed skin — most common in fair-skinned individuals."},recessive:{allele:"f",phenotype:"No freckles",description:"Melanin is distributed evenly across the skin without freckling."},realWorldNote:"Freckles are associated with the MC1R gene and are more common in people with red or blonde hair. They become more visible in summer sunlight.",inheritanceType:"autosomal"},{id:"blood-type-abo",name:"ABO Blood Type",emoji:"🩸",description:"Blood type involves codominance (A and B are both dominant and express together) and recessiveness (O). This is a classic example of multiple alleles and codominance.",dominant:{allele:"I^A / I^B",phenotype:"Type A or B (codominant)",description:"I^A and I^B alleles are codominant — a person with I^A I^B has both A and B antigens → Blood type AB."},recessive:{allele:"i",phenotype:"Type O",description:"The i allele produces no ABO antigens. A person with ii genotype has neither A nor B antigens → Blood type O."},realWorldNote:"Type O blood is the universal donor (no antigens), while AB is the universal plasma donor. Blood type varies dramatically by population — type O is most common worldwide at ~44%.",inheritanceType:"codominant",isSpecial:!0,genotypeOptions:[{label:"I^A I^A (Type A)",value:"IAIA"},{label:"I^A i (Type A carrier)",value:"IAi"},{label:"I^B I^B (Type B)",value:"IBIB"},{label:"I^B i (Type B carrier)",value:"IBi"},{label:"I^A I^B (Type AB)",value:"IAIB"},{label:"ii (Type O)",value:"ii"}]}],Od={UUU:"Phe",UUC:"Phe",UUA:"Leu",UUG:"Leu",CUU:"Leu",CUC:"Leu",CUA:"Leu",CUG:"Leu",AUU:"Ile",AUC:"Ile",AUA:"Ile",AUG:"Met (Start)",GUU:"Val",GUC:"Val",GUA:"Val",GUG:"Val",UCU:"Ser",UCC:"Ser",UCA:"Ser",UCG:"Ser",CCU:"Pro",CCC:"Pro",CCA:"Pro",CCG:"Pro",ACU:"Thr",ACC:"Thr",ACA:"Thr",ACG:"Thr",GCU:"Ala",GCC:"Ala",GCA:"Ala",GCG:"Ala",UAU:"Tyr",UAC:"Tyr",UAA:"Stop",UAG:"Stop",CAU:"His",CAC:"His",CAA:"Gln",CAG:"Gln",AAU:"Asn",AAC:"Asn",AAA:"Lys",AAG:"Lys",GAU:"Asp",GAC:"Asp",GAA:"Glu",GAG:"Glu",UGU:"Cys",UGC:"Cys",UGA:"Stop",UGG:"Trp",CGU:"Arg",CGC:"Arg",CGA:"Arg",CGG:"Arg",AGU:"Ser",AGC:"Ser",AGA:"Arg",AGG:"Arg",GGU:"Gly",GGC:"Gly",GGA:"Gly",GGG:"Gly"},pc={A:"T",T:"A",G:"C",C:"G"},Fd={A:"U",T:"A",G:"C",C:"G"};function kd(){Bd(),zd()}function Bd(){const i=document.getElementById("dna-canvas");if(!i)return;const e=i.getContext("2d");let t=0;const n=i.width,s=i.height,a={A:"#ef4444",T:"#60a5fa",G:"#34d399",C:"#fbbf24",U:"#a78bfa"},o=["A","T","G","C"],r=12;function c(){e.clearRect(0,0,n,s);const l=e.createRadialGradient(n/2,s/2,0,n/2,s/2,n/2);l.addColorStop(0,"rgba(34,211,238,0.04)"),l.addColorStop(1,"rgba(6,13,23,0)"),e.fillStyle=l,e.fillRect(0,0,n,s);const u=n/2,f=90,d=2*Math.PI/r;for(let h=0;h<=r;h++){const b=20+h/r*(s-40),m=t+h*d,p=u-f*Math.cos(m),_=u+f*Math.cos(m),M=Math.sin(m);if(h<r){const A=20+(h+1)/r*(s-40),E=t+(h+1)*d,T=u-f*Math.cos(E);e.beginPath(),e.moveTo(p,b),e.lineTo(T,A),e.strokeStyle=`rgba(34,211,238,${.4+.3*(.5+M*.5)})`,e.lineWidth=2,e.stroke();const P=u+f*Math.cos(E);e.beginPath(),e.moveTo(_,b),e.lineTo(P,A),e.strokeStyle=`rgba(74,222,128,${.4+.3*(.5-M*.5)})`,e.lineWidth=2,e.stroke()}if(Math.abs(M)>.15){const A=o[h%4],E=pc[A],T=.5+.5*Math.abs(M);e.beginPath(),e.moveTo(p,b),e.lineTo(_,b),e.strokeStyle=`rgba(255,255,255,${T*.15})`,e.lineWidth=1,e.stroke();const P=5+2*Math.abs(M);e.beginPath(),e.arc(p,b,P,0,2*Math.PI);const v=a[A]||"#fff";e.fillStyle=`${v}${Math.round(T*220).toString(16).padStart(2,"0")}`,e.shadowColor=v,e.shadowBlur=6*Math.abs(M),e.fill(),e.shadowBlur=0,e.beginPath(),e.arc(_,b,P,0,2*Math.PI);const w=a[E]||"#fff";e.fillStyle=`${w}${Math.round(T*220).toString(16).padStart(2,"0")}`,e.shadowColor=w,e.shadowBlur=6*Math.abs(M),e.fill(),e.shadowBlur=0}}t+=.025,requestAnimationFrame(c)}c()}function zd(){document.getElementById("dna-analyze-btn").addEventListener("click",_a),document.getElementById("dna-input").addEventListener("keydown",i=>{i.key==="Enter"&&_a()}),document.querySelectorAll("[data-dna-preset]").forEach(i=>{i.addEventListener("click",()=>{document.getElementById("dna-input").value=i.getAttribute("data-dna-preset"),_a()})})}function _a(){const i=document.getElementById("dna-input").value.toUpperCase().replace(/\s/g,""),e=document.getElementById("dna-error");if(!i){Wr("Please enter a DNA sequence.");return}const t=[...i].filter(o=>!["A","T","G","C"].includes(o));if(t.length){Wr(`Invalid base(s): ${[...new Set(t)].join(", ")}. Only A, T, G, C are valid.`);return}e.style.display="none";const n=i,s=[...n].map(o=>pc[o]).join(""),a=[...n].map(o=>Fd[o]).join("");Xr(document.getElementById("dna-strand-display"),[{label:"5'→3'",bases:n,type:"dna"},{label:"|||",bases:n.split("").map(()=>"|"),type:"bonds"},{label:"3'→5'",bases:s,type:"dna"}]),Xr(document.getElementById("mrna-strand-display"),[{label:"DNA",bases:n,type:"dna"},{label:"↓",bases:null,type:"arrow"},{label:"mRNA",bases:a,type:"rna"}]),Hd(a),document.getElementById("dna-empty-state").style.display="none",document.getElementById("dna-output").style.display="block"}function Wr(i){const e=document.getElementById("dna-error");e.textContent=i,e.style.display="block",document.getElementById("dna-empty-state").style.display="flex",document.getElementById("dna-output").style.display="none"}function Xr(i,e){i.innerHTML="",e.forEach(t=>{if(t.type==="arrow"){const a=document.createElement("div");a.className="strand-row",a.innerHTML=`<span class="strand-label" style="color:var(--text-muted)">${t.label}</span>`,i.appendChild(a);return}if(t.type==="bonds"){const a=document.createElement("div");a.className="strand-row",a.innerHTML='<span class="strand-label" style="color:var(--text-muted);font-size:11px">Bonds</span>';const o=document.createElement("div");o.className="strand-bases",t.bases.forEach(()=>{const r=document.createElement("span");r.className="base-bond",r.textContent="—",o.appendChild(r)}),a.appendChild(o),i.appendChild(a);return}const n=document.createElement("div");n.className="strand-row",n.innerHTML=`<span class="strand-label">${t.label}</span>`;const s=document.createElement("div");s.className="strand-bases",t.bases.split("").forEach(a=>{const o=document.createElement("span");o.className=`base-pill base-${a}`,o.textContent=a,s.appendChild(o)}),n.appendChild(s),i.appendChild(n)})}function Hd(i){const e=document.getElementById("codon-result");e.innerHTML="";for(let t=0;t+2<i.length;t+=3){const n=i.slice(t,t+3),s=Od[n]||"?",a=document.createElement("div");a.className="codon-chip";const o=s.startsWith("Stop"),r=s.includes("Start");a.innerHTML=`
      <span class="codon-seq" style="${o?"color:var(--accent-rose)":r?"color:var(--accent-green)":""}">${n}</span>
      <span class="codon-aa">${s}</span>
    `,e.appendChild(a)}e.children.length||(e.innerHTML='<p style="color:var(--text-muted);font-size:13px">Sequence too short to form a codon (need at least 3 bases).</p>')}const dr=[{id:"circulatory",name:"Circulatory System",emoji:"❤️",color:"#ef4444",description:"The cardiovascular system is a closed-loop transport network that delivers oxygen, nutrients, and hormones to every cell while removing carbon dioxide and metabolic waste. The heart beats ~100,000 times/day, pumping ~5 liters of blood per minute at rest.",stats:[{value:"100,000",label:"Heartbeats/Day"},{value:"60,000 mi",label:"Vessel Length"},{value:"5 L/min",label:"Cardiac Output"}],organs:[{name:"Heart",role:"Pumps blood through the body; beats 60–100 times per minute",svgId:"heart"},{name:"Arteries",role:"Carry oxygenated blood away from the heart under high pressure",svgId:"arteries"},{name:"Veins",role:"Return deoxygenated blood to the heart; contain valves to prevent backflow",svgId:"veins"},{name:"Capillaries",role:"Microscopic vessels where oxygen and nutrient exchange with tissues occurs",svgId:null},{name:"Blood",role:"Contains red blood cells (O₂ transport), white blood cells (immunity), and platelets",svgId:null},{name:"Spleen",role:"Filters old red blood cells and stores immune cells",svgId:"spleen"}],funFact:"Your blood vessels, laid end to end, would circle Earth 2.5 times."},{id:"respiratory",name:"Respiratory System",emoji:"🫁",color:"#3b82f6",description:"The respiratory system exchanges gases between the body and the environment — inhaling O₂ for cellular respiration and exhaling CO₂ waste. The lungs have ~500 million alveoli, providing ~70 m² of gas exchange surface — roughly the size of a tennis court.",stats:[{value:"500M",label:"Alveoli"},{value:"70 m²",label:"Surface Area"},{value:"20,000",label:"Breaths/Day"}],organs:[{name:"Lungs",role:"Site of gas exchange between air and blood; left lung has 2 lobes, right has 3",svgId:"lungs"},{name:"Trachea",role:"Windpipe; cartilage rings keep it open; cilia move mucus upward",svgId:"trachea"},{name:"Bronchi & Bronchioles",role:"Branching airways that distribute air throughout the lung tissue",svgId:null},{name:"Alveoli",role:"Microscopic air sacs with very thin walls for rapid O₂/CO₂ diffusion",svgId:null},{name:"Diaphragm",role:"Dome-shaped muscle that drives breathing by contracting and relaxing",svgId:"diaphragm"},{name:"Nasal Passages",role:"Filter, warm, and humidify incoming air; lined with mucus and cilia",svgId:null}],funFact:"A single breath cycle (inhale + exhale) takes about 4 seconds at rest."},{id:"digestive",name:"Digestive System",emoji:"🍽️",color:"#f59e0b",description:"The digestive system breaks down food into absorbable nutrients through mechanical and chemical digestion, then absorbs them into the bloodstream. The small intestine alone is ~6 meters long and lined with microvilli that create ~200 m² of absorptive surface.",stats:[{value:"9 m",label:"GI Length"},{value:"200 m²",label:"Absorptive Area"},{value:"1.5 L",label:"Saliva/Day"}],organs:[{name:"Mouth",role:"Mechanical digestion (chewing) and amylase begins starch breakdown in saliva",svgId:null},{name:"Esophagus",role:"Muscular tube that propels food to stomach via peristalsis",svgId:"esophagus"},{name:"Stomach",role:"Churns food with HCl (pH 2) and pepsin to create chyme; kills most bacteria",svgId:"stomach"},{name:"Small Intestine",role:"~6 m of nutrient absorption; villi and microvilli maximize surface area",svgId:"small-intestine"},{name:"Large Intestine",role:"Absorbs remaining water; houses 100 trillion gut microbiome bacteria",svgId:"large-intestine"},{name:"Liver",role:"Produces bile for fat digestion; detoxifies blood; stores glycogen",svgId:"liver"},{name:"Pancreas",role:"Produces digestive enzymes and bicarbonate; also makes insulin and glucagon",svgId:"pancreas"}],funFact:"Your gut microbiome — ~100 trillion bacteria — collectively weighs about 1.5 kg."},{id:"nervous",name:"Nervous System",emoji:"🧠",color:"#8b5cf6",description:"The nervous system is the body's electrical signaling network, coordinating all voluntary and involuntary responses. The brain contains ~86 billion neurons forming ~100 trillion synapses. Nerve signals travel at speeds up to 120 m/s along myelinated axons.",stats:[{value:"86B",label:"Neurons"},{value:"100 trillion",label:"Synapses"},{value:"120 m/s",label:"Signal Speed"}],organs:[{name:"Brain",role:"Central processing unit; ~1.4 kg; consumes 20% of body's energy despite being 2% of body weight",svgId:"brain"},{name:"Spinal Cord",role:"Highway between brain and body; also controls reflex arcs independently",svgId:"spinal-cord"},{name:"Neurons",role:"Specialized cells that transmit electrical signals; axons can be up to 1 m long (sciatic nerve)",svgId:null},{name:"Peripheral Nerves",role:"Bundles of axons connecting CNS to muscles and sensory organs throughout the body",svgId:null},{name:"Cerebellum",role:"Coordinates movement and balance; contains ~80% of the brain's neurons",svgId:null},{name:"Hypothalamus",role:"Regulates temperature, hunger, thirst, sleep, and hormonal release",svgId:null}],funFact:"The human brain generates about 12–25 watts of electrical power — enough to power an LED light bulb."},{id:"skeletal",name:"Skeletal System",emoji:"🦴",color:"#e2f0eb",description:"The skeletal system provides mechanical support, protects organs, enables movement, produces blood cells, and stores minerals. Adults have 206 bones, but newborns have ~270 because many fuse during development. Bone is stronger than concrete by weight.",stats:[{value:"206",label:"Bones (Adult)"},{value:"2M/s",label:"RBCs Produced"},{value:"30%",label:"Body's Calcium"}],organs:[{name:"Bones",role:"Provide structural support; cortical bone outside, trabecular (spongy) bone inside",svgId:"skeleton"},{name:"Bone Marrow",role:"Red marrow produces 2 million red blood cells every second",svgId:null},{name:"Cartilage",role:"Covers joint surfaces to reduce friction; forms ears, nose, and intervertebral discs",svgId:null},{name:"Tendons",role:"Connect muscle to bone; made of dense collagen fibers",svgId:null},{name:"Ligaments",role:"Connect bone to bone; stabilize joints",svgId:null},{name:"Joints",role:"Points where bones meet; synovial fluid lubricates movable joints",svgId:null}],funFact:"Bone is a composite material — collagen provides flexibility, hydroxyapatite (calcium phosphate mineral) provides hardness. The combination makes it tougher than either component alone."},{id:"immune",name:"Immune System",emoji:"🛡️",color:"#10b981",description:"The immune system is the body's multi-layered defense against pathogens, abnormal cells, and foreign substances. It distinguishes 'self' from 'non-self' using molecular recognition, and remembers past infections to mount faster responses upon re-exposure (immunological memory).",stats:[{value:"2B+",label:"Antibody Types"},{value:"2 trillion",label:"Lymphocytes"},{value:"15%",label:"Blood is WBCs"}],organs:[{name:"White Blood Cells",role:"Diverse cell types that patrol, attack, and coordinate the immune response",svgId:null},{name:"Lymph Nodes",role:"Filter lymph fluid; sites where B and T cells activate against pathogens",svgId:"lymph"},{name:"Thymus",role:"Where T-cells mature and learn to distinguish self from non-self",svgId:"thymus"},{name:"Spleen",role:"Filters blood; removes old RBCs; houses immune cells for rapid response",svgId:"spleen"},{name:"Bone Marrow",role:"Produces all blood cells including B cells which migrate to lymphoid tissue",svgId:null},{name:"Antibodies",role:"Y-shaped proteins made by B cells that neutralize specific pathogens",svgId:null}],funFact:"Your immune system can theoretically generate over 10 billion unique antibody sequences — far more than the number of species of pathogens that exist."},{id:"endocrine",name:"Endocrine System",emoji:"🔬",color:"#f472b6",description:"The endocrine system uses chemical messengers (hormones) secreted into the bloodstream to regulate metabolism, growth, reproduction, sleep, mood, and nearly every long-term body process. Hormones work at extraordinarily low concentrations — a few picograms per milliliter of blood.",stats:[{value:"50+",label:"Hormones"},{value:"pg/mL",label:"Working Conc."},{value:"8 glands",label:"Major Glands"}],organs:[{name:"Pituitary Gland",role:'"Master gland" — controls all other endocrine glands; size of a pea',svgId:"pituitary"},{name:"Hypothalamus",role:"Links nervous and endocrine systems; controls pituitary via releasing hormones",svgId:null},{name:"Thyroid Gland",role:"Regulates metabolism with T3 and T4 hormones; shaped like a butterfly",svgId:"thyroid"},{name:"Adrenal Glands",role:"Produce cortisol (stress), aldosterone (blood pressure), and adrenaline (fight-or-flight)",svgId:"adrenal"},{name:"Pancreas",role:"Produces insulin (lowers glucose) and glucagon (raises glucose) from islets of Langerhans",svgId:"pancreas"},{name:"Gonads (Ovaries/Testes)",role:"Produce sex hormones: estrogen, progesterone (ovaries); testosterone (testes)",svgId:null}],funFact:"Adrenaline (epinephrine) can begin altering heart rate and blood flow within 1–2 seconds of release — one of the fastest hormonal responses in the body."},{id:"muscular",name:"Muscular System",emoji:"💪",color:"#fb923c",description:"The muscular system enables all body movement — from voluntary locomotion to involuntary heartbeat and digestion. The body has ~600 named muscles in three types: skeletal (voluntary), cardiac (involuntary, heart), and smooth (involuntary, gut walls and blood vessels).",stats:[{value:"600+",label:"Muscles"},{value:"40%",label:"Body Weight"},{value:"3 types",label:"Muscle Types"}],organs:[{name:"Skeletal Muscles",role:"Voluntary muscles that attach to bones via tendons; enable all deliberate movement",svgId:"muscles"},{name:"Cardiac Muscle",role:"Involuntary; forms the heart wall (myocardium); never fatigues; synchronized by gap junctions",svgId:null},{name:"Smooth Muscle",role:"Lines organs and blood vessels; controls digestion, blood pressure, breathing airways",svgId:null},{name:"Sarcomeres",role:"Structural units of muscle contraction — actin and myosin filaments that slide past each other",svgId:null},{name:"Myosin",role:"Motor protein that pulls actin filaments, generating the force of contraction",svgId:null},{name:"Neuromuscular Junction",role:"Where a motor neuron meets a muscle fiber; acetylcholine triggers muscle action potential",svgId:null}],funFact:"The hardest-working muscle in your body is the heart — it never takes a break, beating ~3 billion times over an average lifespan."}];function Gd(){Vd(),fc(dr[0].id)}function Vd(){const i=document.getElementById("system-btn-list");i.innerHTML="",dr.forEach(e=>{const t=document.createElement("button");t.className="system-btn",t.setAttribute("data-sys",e.id),t.setAttribute("role","listitem"),t.innerHTML=`
      <span class="system-btn-dot" style="background:${e.color}"></span>
      <span>${e.emoji} ${e.name}</span>
    `,t.addEventListener("click",()=>fc(e.id)),i.appendChild(t)})}function fc(i){const e=dr.find(t=>t.id===i);e&&(document.querySelectorAll(".system-btn").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-sys")===i)}),qd(e))}function qd(i){const e=document.getElementById("body-system-detail");e.innerHTML=`
    <div class="system-overview" style="border-color:${i.color}22">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <span style="font-size:36px;line-height:1">${i.emoji}</span>
        <div>
          <div class="system-name-big">${i.name}</div>
          <div style="display:flex;gap:6px;margin-top:4px">
            <span style="font-size:11px;padding:2px 8px;border-radius:12px;background:${i.color}22;color:${i.color};border:1px solid ${i.color}44;font-weight:600">
              ${i.organs.length} Organs / Structures
            </span>
          </div>
        </div>
      </div>
      <p class="system-description">${i.description}</p>
      <div class="sys-stat-row">
        ${i.stats.map(t=>`
          <div class="sys-stat-box">
            <div class="sys-stat-val" style="color:${i.color}">${t.value}</div>
            <div class="sys-stat-lbl">${t.label}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div style="margin-bottom:24px">
      <p class="info-section-title">Organs & Structures</p>
      <div class="body-system-organs" id="body-organs-list">
        ${i.organs.map((t,n)=>`
          <div class="organ-chip" style="animation:fadeUp 0.2s ease ${n*.05}s both">
            <div class="organ-chip-name">${t.name}</div>
            <div class="organ-chip-role">${t.role}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div style="background:${i.color}11;border-radius:12px;padding:16px;border:1px solid ${i.color}22">
      <p style="font-size:11px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:${i.color};margin-bottom:6px">⚡ Did You Know?</p>
      <p style="font-size:13px;line-height:1.7;color:var(--text-secondary)">${i.funFact}</p>
    </div>
  `}let Ti=null;function Wd(){Xd(),mc(),$d();const i=cr[0];gc(i)}function Xd(){const i=document.getElementById("trait-select");cr.forEach(e=>{const t=document.createElement("option");t.value=e.id,t.textContent=`${e.emoji} ${e.name}`,i.appendChild(t)})}function mc(i=null){const e=document.getElementById("parent1-select"),t=document.getElementById("parent2-select");if([e,t].forEach(o=>o.innerHTML=""),!i||i.isSpecial){i&&i.genotypeOptions&&(i.genotypeOptions.forEach(o=>{[e,t].forEach(r=>{const c=document.createElement("option");c.value=o.value,c.textContent=o.label,r.appendChild(c)})}),t.value=i.genotypeOptions[Math.min(2,i.genotypeOptions.length-1)].value);return}const n=i.dominant.allele,s=i.recessive.allele;[{value:`${n}${n}`,label:`${n}${n} — Homozygous Dominant (${i.dominant.phenotype})`},{value:`${n}${s}`,label:`${n}${s} — Heterozygous (${i.dominant.phenotype})`},{value:`${s}${s}`,label:`${s}${s} — Homozygous Recessive (${i.recessive.phenotype})`}].forEach(o=>{[e,t].forEach(r=>{const c=document.createElement("option");c.value=o.value,c.textContent=o.label,r.appendChild(c)})}),e.value=`${n}${s}`,t.value=`${n}${s}`}function $d(){document.getElementById("trait-select").addEventListener("change",i=>{const e=cr.find(t=>t.id===i.target.value);gc(e)}),document.getElementById("cross-btn").addEventListener("click",yc)}function gc(i){Ti=i,mc(i),jd(i),yc()}function jd(i){const e=document.getElementById("trait-info-sidebar");e.innerHTML=`
    <div class="trait-info-card">
      <div class="trait-name">${i.emoji} ${i.name}</div>
      <div class="trait-desc">${i.description}</div>
      <div class="allele-legend">
        <span class="allele-tag dom">${i.dominant.allele} = ${i.dominant.phenotype}</span>
        <span class="allele-tag rec">${i.recessive.allele} = ${i.recessive.phenotype}</span>
      </div>
    </div>
  `}function yc(){if(!Ti)return;const i=document.getElementById("parent1-select").value,e=document.getElementById("parent2-select").value;if(!i||!e)return;let t;Ti.isSpecial&&Ti.id==="blood-type-abo"?t=Kd(i,e):t=Yd(i,e,Ti),Zd(t,Ti)}function Yd(i,e,t){const n=t.dominant.allele;t.recessive.allele;const s=[i[0],i[1]],a=[e[0],e[1]],o=[];for(const l of s)for(const u of a){const f=[l,u].sort((d,h)=>d===n?-1:1);o.push(f.join(""))}const r={};o.forEach(l=>{const u=l.includes(n)?t.dominant.phenotype:t.recessive.phenotype;r[u]=(r[u]||0)+1});const c={};return o.forEach(l=>{c[l]=(c[l]||0)+1}),{boxes:o,phenoCounts:r,genoCounts:c,p1Alleles:s,p2Alleles:a,trait:t}}function Kd(i,e){const t={IAIA:["IA","IA"],IAi:["IA","i"],IBIB:["IB","IB"],IBi:["IB","i"],IAIB:["IA","IB"],ii:["i","i"]},n=t[i]||["i","i"],s=t[e]||["i","i"],a=[];for(const c of n)for(const l of s)a.push([c,l]);const o={},r={};return a.forEach(c=>{const l=c.sort((d,h)=>{const g=["IA","IB","i"];return g.indexOf(d)-g.indexOf(h)}),u=l.join("");let f;l.includes("IA")&&l.includes("IB")?f="Type AB":l.includes("IA")?f="Type A":l.includes("IB")?f="Type B":f="Type O",o[f]=(o[f]||0)+1,r[u]=(r[u]||0)+1}),{boxes:a.map(c=>c.join("")),phenoCounts:o,genoCounts:r,p1Alleles:n,p2Alleles:s,isABO:!0}}function Zd(i,e,t,n){const s=document.getElementById("genetics-output"),a=document.getElementById("genetics-empty-state");a.style.display="none",s.style.display="block";const o=e.dominant.allele,r=e.recessive.allele,c=i.p1Alleles,l=i.p2Alleles;let u=`
    <div class="punnett-wrapper">
      <p class="info-section-title">Punnett Square — ${e.name}</p>
      <div style="display:inline-flex;flex-direction:column;align-items:center;gap:4px">
        <!-- Column headers -->
        <div style="display:flex;gap:4px;padding-left:52px">
          ${l.map(g=>`<div class="punnett-header" style="font-size:20px;color:var(--accent-cyan)">${$r(g)}</div>`).join("")}
        </div>
        <!-- Rows -->
        ${c.map((g,b)=>`
          <div style="display:flex;gap:4px;align-items:center">
            <div class="punnett-header" style="width:48px;font-size:20px;color:var(--accent-green)">${$r(g)}</div>
            ${l.map(m=>{const p=i.isABO?Qd([g,m]):Jd([g,m],o);let _="";if(i.isABO){const M=[g,m].sort((A,E)=>["IA","IB","i"].indexOf(A)-["IA","IB","i"].indexOf(E));M.includes("IA")&&M.includes("IB")?_="AB":M.includes("IA")?_="A":M.includes("IB")?_="B":_="O"}else _=(Array.isArray(p)?p.join(""):p).includes(o)?"Dom":"Rec";return`<div class="punnett-cell">
                <div class="punnett-allele">${eu(p,o,r,i.isABO)}</div>
                <div class="punnett-phenotype-tag" style="color:${_==="Rec"?"var(--text-muted)":"var(--accent-green)"}">${_}</div>
              </div>`}).join("")}
          </div>
        `).join("")}
      </div>
    </div>
  `;const f=Object.values(i.phenoCounts).reduce((g,b)=>g+b,0),d=Object.entries(i.phenoCounts).map(([g,b])=>{const m=Math.round(b/f*100);return`
      <div class="prob-bar-item">
        <div class="prob-bar-meta">
          <span class="prob-bar-label">${g}</span>
          <span class="prob-bar-pct">${b}/${f} (${m}%)</span>
        </div>
        <div class="prob-bar-track">
          <div class="prob-bar-fill" style="width:${m}%"></div>
        </div>
      </div>
    `}).join(""),h=Object.entries(i.genoCounts).map(([g,b])=>{const m=Math.round(b/f*100);return`
      <div class="prob-bar-item">
        <div class="prob-bar-meta">
          <span class="prob-bar-label" style="font-family:var(--font-mono);font-size:13px">${g}</span>
          <span class="prob-bar-pct">${m}%</span>
        </div>
        <div class="prob-bar-track">
          <div class="prob-bar-fill" style="width:${m}%;background:linear-gradient(90deg,var(--accent-purple),var(--accent-blue))"></div>
        </div>
      </div>
    `}).join("");s.innerHTML=`
    ${u}

    <div style="margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <div>
        <p class="info-section-title">Phenotype Ratios</p>
        <div class="prob-bar-list">${d}</div>
      </div>
      <div>
        <p class="info-section-title">Genotype Ratios</p>
        <div class="prob-bar-list">${h}</div>
      </div>
    </div>

    ${e.realWorldNote?`
      <div style="margin-top:20px;background:rgba(74,222,128,0.07);border-radius:12px;padding:14px;border:1px solid rgba(74,222,128,0.15)">
        <p style="font-size:11px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;color:var(--accent-green);margin-bottom:5px">🌍 Real-World Note</p>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.7">${e.realWorldNote}</p>
      </div>
    `:""}
  `}function Jd(i,e,t){return[...i].sort((n,s)=>n===e?-1:1).join("")}function Qd(i){const e=["IA","IB","i"];return[...i].sort((t,n)=>e.indexOf(t)-e.indexOf(n))}function $r(i){return i.replace("IA","I<sup>A</sup>").replace("IB","I<sup>B</sup>")}function eu(i,e,t,n){return n?(Array.isArray(i)?i:[i]).map(o=>`<span style="color:${o==="i"?"var(--text-secondary)":"var(--accent-green)"}">${o}</span>`).join(""):(Array.isArray(i)?i.join(""):String(i)).split("").map(a=>`<span class="${a===e?"dominant":"recessive"}">${a}</span>`).join("")}const vc=[{id:"animalia",name:"Animalia",emoji:"🦁",desc:"Multicellular, heterotrophic eukaryotes with specialized tissues"},{id:"plantae",name:"Plantae",emoji:"🌿",desc:"Multicellular, photosynthetic eukaryotes with cell walls"},{id:"fungi",name:"Fungi",emoji:"🍄",desc:"Heterotrophic eukaryotes that digest externally and absorb nutrients"},{id:"protista",name:"Protista",emoji:"🦠",desc:"Diverse eukaryotes, mostly unicellular or simple multicellular"},{id:"bacteria",name:"Bacteria",emoji:"⚙️",desc:"Prokaryotes — the most abundant life form on Earth"},{id:"archaea",name:"Archaea",emoji:"🌋",desc:"Prokaryotes often living in extreme environments"}],uo=[{id:"human",commonName:"Human",emoji:"👤",kingdom:"animalia",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"All organisms with membrane-bound nuclei and complex organelles."},{rank:"Kingdom",name:"Animalia",commonName:"Animals",fact:"~8.7 million animal species; multicellular, motile, heterotrophic."},{rank:"Phylum",name:"Chordata",commonName:"Chordates",fact:"Have a notochord at some life stage; includes all vertebrates and some invertebrates."},{rank:"Class",name:"Mammalia",commonName:"Mammals",fact:"Warm-blooded; nurse young with milk; ~5,500 species; characterized by hair and a neocortex."},{rank:"Order",name:"Primates",commonName:"Primates",fact:"77 species; characterized by forward-facing eyes, grasping hands, and large brains relative to body size."},{rank:"Family",name:"Hominidae",commonName:"Great Apes",fact:"Includes chimpanzees, gorillas, orangutans, bonobos, and humans — the great apes."},{rank:"Genus",name:"Homo",commonName:"Homo",fact:"Modern humans (H. sapiens) are the only surviving species of Homo; H. neanderthalensis went extinct ~40,000 years ago."},{rank:"Species",name:"Homo sapiens",commonName:"Modern Human",fact:"First appeared in Africa ~300,000 years ago. Share 98.7% of DNA with chimpanzees and 60% with fruit flies."}]},{id:"lion",commonName:"African Lion",emoji:"🦁",kingdom:"animalia",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"All organisms with membrane-bound nuclei."},{rank:"Kingdom",name:"Animalia",commonName:"Animals",fact:"Multicellular, heterotrophic organisms."},{rank:"Phylum",name:"Chordata",commonName:"Chordates",fact:"Possess a notochord at some stage of development."},{rank:"Class",name:"Mammalia",commonName:"Mammals",fact:"Warm-blooded vertebrates that nurse their young."},{rank:"Order",name:"Carnivora",commonName:"Carnivores",fact:"Includes cats, dogs, bears, seals — defined by their carnassial teeth."},{rank:"Family",name:"Felidae",commonName:"Cats",fact:"37 species of cats; all are obligate carnivores with retractile claws (except the cheetah)."},{rank:"Genus",name:"Panthera",commonName:"Big Cats",fact:"The 5 'roaring cats': lion, tiger, leopard, jaguar, and snow leopard — distinguished by a modified hyoid bone."},{rank:"Species",name:"Panthera leo",commonName:"African Lion",fact:"Only truly social cat species; lion prides can have up to 40 members. Males' manes signal genetic fitness."}]},{id:"whale",commonName:"Blue Whale",emoji:"🐋",kingdom:"animalia",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"Cells with membrane-bound nuclei."},{rank:"Kingdom",name:"Animalia",commonName:"Animals",fact:"Multicellular, heterotrophic."},{rank:"Phylum",name:"Chordata",commonName:"Chordates",fact:"Notochord present at some stage."},{rank:"Class",name:"Mammalia",commonName:"Mammals",fact:"Warm-blooded; breathe air; nurse young despite living in the ocean."},{rank:"Order",name:"Artiodactyla",commonName:"Even-toed Ungulates",fact:"Whales are most closely related to hippopotamuses — they share a common ancestor ~54 million years ago."},{rank:"Family",name:"Balaenopteridae",commonName:"Rorqual Whales",fact:"Includes blue, fin, humpback, and minke whales — all have pleated throats for lunge feeding."},{rank:"Genus",name:"Balaenoptera",commonName:"Rorquals",fact:"8 species; characterized by pointed rostrums and long, streamlined bodies."},{rank:"Species",name:"Balaenoptera musculus",commonName:"Blue Whale",fact:"Largest animal to ever exist (~30 m, ~180 tonnes). Its heart weighs ~400 lb. Its call reaches 188 dB — louder than a jet engine."}]},{id:"rose",commonName:"Rose",emoji:"🌹",kingdom:"plantae",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"Nucleus-bearing cells with complex organelles."},{rank:"Kingdom",name:"Plantae",commonName:"Plants",fact:"~350,000 species; all photosynthesize; have cell walls of cellulose."},{rank:"Phylum",name:"Tracheophyta",commonName:"Vascular Plants",fact:"Plants with xylem and phloem for conducting water and nutrients; ~90% of all plant species."},{rank:"Class",name:"Magnoliopsida",commonName:"Dicotyledons",fact:"Two seed leaves (cotyledons); includes most familiar flowering plants and trees."},{rank:"Order",name:"Rosales",commonName:"Roses & Relatives",fact:"Diverse order including roses, strawberries, apples, figs, mulberries, and cannabis."},{rank:"Family",name:"Rosaceae",commonName:"Rose Family",fact:"~3,000 species including roses, apples, pears, cherries, almonds, strawberries — one of the most economically important plant families."},{rank:"Genus",name:"Rosa",commonName:"Roses",fact:"~150 species; native to Asia, Europe, and North America; thorns are actually modified stem tissue (prickles)."},{rank:"Species",name:"Rosa damascena",commonName:"Damask Rose",fact:"Source of rose otto (attar of roses) used in perfumery; 3–5 tonnes of petals are needed to produce 1 kg of rose oil."}]},{id:"sequoia",commonName:"Giant Sequoia",emoji:"🌲",kingdom:"plantae",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"Membrane-bound nuclei; complex internal structure."},{rank:"Kingdom",name:"Plantae",commonName:"Plants",fact:"Photosynthetic, sessile, with cell walls."},{rank:"Phylum",name:"Coniferophyta",commonName:"Conifers",fact:"Seed plants that produce cones; ~630 species including pines, spruces, and redwoods."},{rank:"Class",name:"Pinopsida",commonName:"Conifers (Class)",fact:"The dominant forests of boreal and montane zones worldwide."},{rank:"Order",name:"Cupressales",commonName:"Cypress Order",fact:"Includes cypresses, junipers, redwoods, and the swamp cypress."},{rank:"Family",name:"Cupressaceae",commonName:"Cypress Family",fact:"Includes the world's largest (sequoia) and tallest (coast redwood) trees."},{rank:"Genus",name:"Sequoiadendron",commonName:"Giant Sequoia",fact:"Only 1 living species exists; once more widespread before ice ages; can live 3,000+ years."},{rank:"Species",name:"Sequoiadendron giganteum",commonName:"Giant Sequoia",fact:"The largest tree by volume on Earth. General Sherman Tree weighs ~1,385 tonnes. Bark is up to 90 cm thick and highly fire-resistant."}]},{id:"mushroom",commonName:"Portobello Mushroom",emoji:"🍄",kingdom:"fungi",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"Complex cells with internal membranes."},{rank:"Kingdom",name:"Fungi",commonName:"Fungi",fact:"~3.8 million estimated species; digest food externally then absorb it; cell walls made of chitin."},{rank:"Phylum",name:"Basidiomycota",commonName:"Club Fungi",fact:"~30,000 species; includes mushrooms, toadstools, puffballs, rusts, and smuts."},{rank:"Class",name:"Agaricomycetes",commonName:"Agaricomycetes",fact:"The largest class of fungi; most familiar mushroom-forming species belong here."},{rank:"Order",name:"Agaricales",commonName:"Gilled Mushrooms",fact:"~33 families including button mushrooms, death cap, fly agaric, and oyster mushrooms."},{rank:"Family",name:"Agaricaceae",commonName:"Mushroom Family",fact:"Includes the common button mushroom and many edible and inedible species."},{rank:"Genus",name:"Agaricus",commonName:"Field Mushrooms",fact:"~200 species; saprophytic — they decompose organic matter, recycling nutrients."},{rank:"Species",name:"Agaricus bisporus",commonName:"Portobello / Button Mushroom",fact:"The world's most cultivated mushroom; white button, cremini, and portobello are all the same species at different ages. Consumes dead organic matter — nature's recycler."}]},{id:"ecoli",commonName:"E. coli",emoji:"🦠",kingdom:"bacteria",taxonomy:[{rank:"Domain",name:"Bacteria",commonName:"Bacteria",fact:"Prokaryotes — no nucleus; most abundant life form on Earth; an estimated 10³⁰ prokaryotic cells exist."},{rank:"Phylum",name:"Pseudomonadota",commonName:"Proteobacteria",fact:"Most diverse bacterial phylum; includes nitrogen-fixers, pathogens, and gut commensals."},{rank:"Class",name:"Gammaproteobacteria",commonName:"Gamma Proteobacteria",fact:"Includes many medically important bacteria: Salmonella, Pseudomonas, Vibrio (cholera)."},{rank:"Order",name:"Enterobacterales",commonName:"Enteric Bacteria",fact:"Typically inhabit animal intestines; includes E. coli, Salmonella, Klebsiella, and Yersinia (plague)."},{rank:"Family",name:"Enterobacteriaceae",commonName:"Enterobacteria",fact:"Gram-negative rod-shaped bacteria; facultative anaerobes; common gut residents."},{rank:"Genus",name:"Escherichia",commonName:"Escherichia",fact:"Named after Theodor Escherich, who discovered it in infant feces in 1885."},{rank:"Species",name:"Escherichia coli",commonName:"E. coli",fact:"Essential gut commensal that synthesizes vitamin K; doubles its population every 20 minutes; most popular model organism in molecular biology. Only some strains are pathogenic."}]},{id:"paramecium",commonName:"Paramecium",emoji:"🔬",kingdom:"protista",taxonomy:[{rank:"Domain",name:"Eukaryota",commonName:"Eukaryotes",fact:"Cells with membrane-bound nuclei — even in single-celled organisms."},{rank:"Kingdom",name:"Protista",commonName:"Protists",fact:"A polyphyletic group of mostly unicellular eukaryotes — algae, amoebae, ciliates, and more."},{rank:"Phylum",name:"Ciliophora",commonName:"Ciliates",fact:"~8,000 species; covered in cilia used for locomotion and feeding; some of the most complex single cells known."},{rank:"Class",name:"Oligohymenophorea",commonName:"Oligohymenophorea",fact:"Ciliates with a small number of membranelles (fused cilia) in the oral groove."},{rank:"Order",name:"Peniculida",commonName:"Peniculids",fact:"Free-living ciliates with a strong oral groove and peniculi (ciliary organelles)."},{rank:"Family",name:"Parameciidae",commonName:"Paramecia Family",fact:"Beloved model organism in early cell biology studies — 'the hay infusion animalcule' of Leeuwenhoek's microscopy."},{rank:"Genus",name:"Paramecium",commonName:"Paramecium",fact:"Has two nuclei: macronucleus (controls metabolism) and micronucleus (for sexual conjugation). Can reverse direction of cilia beating to escape obstacles."},{rank:"Species",name:"Paramecium caudatum",commonName:"Slipper Animalcule",fact:"One of the best-studied protozoa. Feeds on bacteria via a cytostome. Exchanges genetic material during conjugation without reproducing — a form of sex without offspring."}]}];function tu(){nu(),bc(null)}function nu(){const i=document.getElementById("kingdom-cards");i.innerHTML="",vc.forEach(e=>{const t=document.createElement("div");t.className="kingdom-card",t.setAttribute("data-kingdom",e.id),t.innerHTML=`
      <div class="kingdom-emoji">${e.emoji}</div>
      <div class="kingdom-name">${e.name}</div>
      <div class="kingdom-desc">${e.desc}</div>
    `,t.addEventListener("click",()=>iu(e.id)),i.appendChild(t)})}function iu(i){var e;document.querySelectorAll(".kingdom-card").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-kingdom")===i)}),bc(i),document.getElementById("taxonomy-tree-container").innerHTML=`
    <div id="taxonomy-empty-state" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;min-height:300px;gap:16px;color:var(--text-muted)">
      <div style="font-size:48px;line-height:1">${((e=vc.find(t=>t.id===i))==null?void 0:e.emoji)||"🌳"}</div>
      <p style="font-size:14px;text-align:center;max-width:280px;line-height:1.6">
        Now select an organism from the list to see its full classification tree.
      </p>
    </div>
  `}function bc(i){const e=document.getElementById("organism-grid");e.innerHTML="";const t=i?uo.filter(n=>n.kingdom===i):uo;if(!t.length){e.innerHTML='<p style="font-size:12px;color:var(--text-muted);grid-column:span 2">No organisms available for this kingdom yet.</p>';return}t.forEach(n=>{const s=document.createElement("button");s.className="org-select-btn",s.setAttribute("data-org",n.id),s.innerHTML=`<span class="org-emoji">${n.emoji}</span> ${n.commonName}`,s.addEventListener("click",()=>su(n.id)),e.appendChild(s)})}function su(i){const e=uo.find(t=>t.id===i);e&&(document.querySelectorAll(".org-select-btn").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-org")===i)}),au(e))}function au(i){const e=document.getElementById("taxonomy-tree-container");e.innerHTML="";const t=document.createElement("div");t.style.cssText="display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border-subtle)",t.innerHTML=`
    <span style="font-size:48px;line-height:1">${i.emoji}</span>
    <div>
      <div style="font-size:22px;font-weight:700;color:var(--text-primary)">${i.commonName}</div>
      <div style="font-size:13px;color:var(--text-secondary);margin-top:2px;font-style:italic">
        ${i.taxonomy[i.taxonomy.length-1].name}
      </div>
      <div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px">
        ${i.taxonomy.map(s=>`
          <span style="font-size:10px;padding:1px 6px;border-radius:8px;background:rgba(74,222,128,0.08);color:var(--text-muted);border:1px solid var(--border-subtle)">${s.rank}</span>
        `).join("")}
      </div>
    </div>
  `,e.appendChild(t);const n=document.createElement("div");n.className="taxonomy-tree",i.taxonomy.forEach((s,a)=>{const o=document.createElement("div");o.className="taxon-level",o.style.animationDelay=`${a*.06}s`;const r=document.createElement("div");if(r.className="taxon-connector",a>0){const f=document.createElement("div");f.className="taxon-connector-line",r.appendChild(f)}const c=document.createElement("div");c.className="taxon-connector-dot",c.style.background=wa(s.rank),c.style.boxShadow=`0 0 8px ${wa(s.rank)}80`,r.appendChild(c);const l=document.createElement("div");l.className="taxon-card";const u=a===i.taxonomy.length-1;l.innerHTML=`
      <div class="taxon-rank" style="color:${wa(s.rank)}">${s.rank}</div>
      <div class="taxon-name ${ou(s.rank)?"":"not-italic"}" 
           style="${u?"color:var(--accent-green);font-size:17px":""}">
        ${s.name}
      </div>
      ${s.commonName&&s.commonName!==s.name?`<div class="taxon-common">${s.commonName}</div>`:""}
      ${s.fact?`<div class="taxon-fact">${s.fact}</div>`:""}
    `,u&&(l.style.borderColor="rgba(74,222,128,0.3)",l.style.background="rgba(74,222,128,0.06)"),o.appendChild(r),o.appendChild(l),n.appendChild(o)}),e.appendChild(n)}function wa(i){return{Domain:"#22d3ee",Kingdom:"#a78bfa",Phylum:"#60a5fa",Class:"#34d399",Order:"#fbbf24",Family:"#fb923c",Genus:"#f472b6",Species:"#4ade80"}[i]||"#7aada0"}function ou(i){return i==="Genus"||i==="Species"}function ru(){const i=document.getElementById("bio-bg-canvas");if(!i)return;const e=i.getContext("2d");let t,n;const s=[],a=55;function o(){t=i.width=window.innerWidth,n=i.height=window.innerHeight}o(),window.addEventListener("resize",o,{passive:!0});const r=["rgba(74,222,128,","rgba(34,211,238,","rgba(167,139,250,","rgba(251,191,36,"];for(let l=0;l<a;l++)jr(s,t,n,r,!0);function c(){e.clearRect(0,0,t,n),s.forEach((l,u)=>{if(l.life-=l.decay,l.life<=0){s[u]=jr(null,t,n,r,!1);return}l.x+=l.vx,l.y+=l.vy,l.vy-=.002;const f=l.life<.2?l.life/.2:(l.life>.8,1),d=Math.min(f*l.maxAlpha,1),h=e.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);h.addColorStop(0,`${l.color}${d.toFixed(2)})`),h.addColorStop(1,`${l.color}0)`),e.beginPath(),e.arc(l.x,l.y,l.r,0,Math.PI*2),e.fillStyle=h,e.fill()}),requestAnimationFrame(c)}c()}function jr(i,e,t,n,s){const a=Math.floor(Math.random()*n.length),o={x:Math.random()*e,y:s?Math.random()*t:t+10,r:2+Math.random()*60,vx:(Math.random()-.5)*.3,vy:-(.05+Math.random()*.25),color:n[a],maxAlpha:.03+Math.random()*.06,life:s?Math.random():1,decay:8e-4+Math.random()*.0012};return i&&i.push(o),o}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ur="183",Ri={ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lu=0,Yr=1,cu=2,Ys=1,du=2,Zi=3,zn=0,Ot=1,on=2,An=0,Pi=1,Kr=2,Zr=3,Jr=4,uu=5,Kn=100,hu=101,pu=102,fu=103,mu=104,gu=200,yu=201,vu=202,bu=203,ho=204,po=205,xu=206,_u=207,wu=208,Au=209,Mu=210,Su=211,Tu=212,Eu=213,Cu=214,fo=0,mo=1,go=2,Di=3,yo=4,vo=5,bo=6,xo=7,xc=0,Ru=1,Pu=2,cn=0,_c=1,wc=2,Ac=3,Mc=4,Sc=5,Tc=6,Ec=7,Cc=300,ii=301,Ii=302,Aa=303,Ma=304,ha=306,_o=1e3,wn=1001,wo=1002,St=1003,Nu=1004,gs=1005,Rt=1006,Sa=1007,Jn=1008,Vt=1009,Rc=1010,Pc=1011,ss=1012,hr=1013,un=1014,Jt=1015,Sn=1016,pr=1017,fr=1018,as=1020,Nc=35902,Dc=35899,Ic=1021,Lc=1022,Qt=1023,Tn=1026,Qn=1027,mr=1028,gr=1029,Li=1030,yr=1031,vr=1033,Ks=33776,Zs=33777,Js=33778,Qs=33779,Ao=35840,Mo=35841,So=35842,To=35843,Eo=36196,Co=37492,Ro=37496,Po=37488,No=37489,Do=37490,Io=37491,Lo=37808,Uo=37809,Oo=37810,Fo=37811,ko=37812,Bo=37813,zo=37814,Ho=37815,Go=37816,Vo=37817,qo=37818,Wo=37819,Xo=37820,$o=37821,jo=36492,Yo=36494,Ko=36495,Zo=36283,Jo=36284,Qo=36285,er=36286,Du=3200,Uc=0,Iu=1,Fn="",Wt="srgb",Ui="srgb-linear",aa="linear",Je="srgb",ui=7680,Qr=519,Lu=512,Uu=513,Ou=514,br=515,Fu=516,ku=517,xr=518,Bu=519,el=35044,tl="300 es",rn=2e3,os=2001;function zu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){const i=oa("canvas");return i.style.display="block",i}const nl={};function il(...i){const e="THREE."+i.shift();console.log(e,...i)}function Oc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ra(...i){const e=i.join(" ");e in nl||(nl[e]=!0,Ne(...i))}function Gu(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Vu={[fo]:mo,[go]:bo,[yo]:xo,[Di]:vo,[mo]:fo,[bo]:go,[xo]:yo,[vo]:Di};class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ea=Math.PI/180,tr=180/Math.PI;function us(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function qu(i,e){return(i%e+e)%e}function Ta(i,e,t){return(1-t)*i+t*e}function zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wu={DEG2RAD:ea};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,r){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=a[o+0],h=a[o+1],g=a[o+2],b=a[o+3];if(f!==b||c!==d||l!==h||u!==g){let m=c*d+l*h+u*g+f*b;m<0&&(d=-d,h=-h,g=-g,b=-b,m=-m);let p=1-r;if(m<.9995){const _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,r=Math.sin(r*_)/M,c=c*p+d*r,l=l*p+h*r,u=u*p+g*r,f=f*p+b*r}else{c=c*p+d*r,l=l*p+h*r,u=u*p+g*r,f=f*p+b*r;const _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,a,o){const r=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=a[o],d=a[o+1],h=a[o+2],g=a[o+3];return e[t]=r*g+u*f+c*h-l*d,e[t+1]=c*g+u*d+l*f-r*h,e[t+2]=l*g+u*h+r*d-c*f,e[t+3]=u*g-r*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,c=Math.sin,l=r(n/2),u=r(s/2),f=r(a/2),d=c(n/2),h=c(s/2),g=c(a/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],r=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+r+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(a-l)*h,this._z=(o-s)*h}else if(n>r&&n>f){const h=2*Math.sqrt(1+n-r-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(a+l)/h}else if(r>f){const h=2*Math.sqrt(1+r-n-f);this._w=(a-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-n-r);this._w=(o-s)/h,this._x=(a+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,r=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*r+s*l-a*c,this._y=s*u+o*c+a*r-n*l,this._z=a*u+o*l+n*c-s*r,this._w=o*u-n*r-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,o=e._w,r=this.dot(e);r<0&&(n=-n,s=-s,a=-a,o=-o,r=-r);let c=1-t;if(r<.9995){const l=Math.acos(r),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,r=e.z,c=e.w,l=2*(o*s-r*n),u=2*(r*t-a*s),f=2*(a*n-o*t);return this.x=t+c*l+o*f-r*u,this.y=n+c*u+r*l-a*f,this.z=s+c*f+a*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,r=t.y,c=t.z;return this.x=s*c-a*r,this.y=a*o-n*c,this.z=n*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ea=new R,sl=new Hn;class ke{constructor(e,t,n,s,a,o,r,c,l){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l)}set(e,t,n,s,a,o,r,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=a,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],g=n[8],b=s[0],m=s[3],p=s[6],_=s[1],M=s[4],A=s[7],E=s[2],T=s[5],P=s[8];return a[0]=o*b+r*_+c*E,a[3]=o*m+r*M+c*T,a[6]=o*p+r*A+c*P,a[1]=l*b+u*_+f*E,a[4]=l*m+u*M+f*T,a[7]=l*p+u*A+f*P,a[2]=d*b+h*_+g*E,a[5]=d*m+h*M+g*T,a[8]=d*p+h*A+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*r*l-n*a*u+n*r*c+s*a*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],u=e[8],f=u*o-r*l,d=r*c-u*a,h=l*a-o*c,g=t*f+n*d+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*l-u*n)*b,e[2]=(r*n-s*o)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*a-r*t)*b,e[6]=h*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,r){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*o+l*r)+o+e,-s*l,s*c,-s*(-l*o+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new ke,al=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){const i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Je&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ra("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ra("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const We=Xu();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hi;class $u{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=oa("canvas")),hi.width=e.width,hi.height=e.height;const s=hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Mn(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mn(t[n]/255)*255):t[n]=Mn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ju=0;class _r{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Ra(s[o].image)):a.push(Ra(s[o]))}else a=Ra(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$u.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Yu=0;const Pa=new R;class Nt extends ai{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=wn,s=wn,a=Rt,o=Jn,r=Qt,c=Vt,l=Nt.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=us(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Cc;Nt.DEFAULT_ANISOTROPY=1;class ht{constructor(e=0,t=0,n=0,s=1){ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,A=(h+1)/2,E=(p+1)/2,T=(u+d)/4,P=(f+b)/4,v=(g+m)/4;return M>A&&M>E?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=T/n,a=P/n):A>E?A<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),n=T/s,a=v/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=P/a,s=v/a),this.set(n,s,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-b)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ku extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},a=new Nt(s),o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Ku{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fc extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zu extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qe{constructor(e,t,n,s,a,o,r,c,l,u,f,d,h,g,b,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,r,c,l,u,f,d,h,g,b,m)}set(e,t,n,s,a,o,r,c,l,u,f,d,h,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/pi.setFromMatrixColumn(e,0).length(),a=1/pi.setFromMatrixColumn(e,1).length(),o=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const d=o*u,h=o*f,g=r*u,b=r*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=d-b*l,t[9]=-r*c,t[2]=b-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,h=c*f,g=l*u,b=l*f;t[0]=d+b*r,t[4]=g*r-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-r,t[2]=h*r-g,t[6]=b+d*r,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,h=c*f,g=l*u,b=l*f;t[0]=d-b*r,t[4]=-o*f,t[8]=g+h*r,t[1]=h+g*r,t[5]=o*u,t[9]=b-d*r,t[2]=-o*l,t[6]=r,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,h=o*f,g=r*u,b=r*f;t[0]=c*u,t[4]=g*l-h,t[8]=d*l+b,t[1]=c*f,t[5]=b*l+d,t[9]=h*l-g,t[2]=-l,t[6]=r*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,h=o*l,g=r*c,b=r*l;t[0]=c*u,t[4]=b-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-r*u,t[2]=-l*u,t[6]=h*f+g,t[10]=d-b*f}else if(e.order==="XZY"){const d=o*c,h=o*l,g=r*c,b=r*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+b,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=r*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ju,e,Qu)}lookAt(e,t,n){const s=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Pn.crossVectors(n,kt),Pn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Pn.crossVectors(n,kt)),Pn.normalize(),ys.crossVectors(kt,Pn),s[0]=Pn.x,s[4]=ys.x,s[8]=kt.x,s[1]=Pn.y,s[5]=ys.y,s[9]=kt.y,s[2]=Pn.z,s[6]=ys.z,s[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],r=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],g=n[2],b=n[6],m=n[10],p=n[14],_=n[3],M=n[7],A=n[11],E=n[15],T=s[0],P=s[4],v=s[8],w=s[12],G=s[1],C=s[5],U=s[9],F=s[13],q=s[2],B=s[6],H=s[10],O=s[14],Q=s[3],K=s[7],he=s[11],fe=s[15];return a[0]=o*T+r*G+c*q+l*Q,a[4]=o*P+r*C+c*B+l*K,a[8]=o*v+r*U+c*H+l*he,a[12]=o*w+r*F+c*O+l*fe,a[1]=u*T+f*G+d*q+h*Q,a[5]=u*P+f*C+d*B+h*K,a[9]=u*v+f*U+d*H+h*he,a[13]=u*w+f*F+d*O+h*fe,a[2]=g*T+b*G+m*q+p*Q,a[6]=g*P+b*C+m*B+p*K,a[10]=g*v+b*U+m*H+p*he,a[14]=g*w+b*F+m*O+p*fe,a[3]=_*T+M*G+A*q+E*Q,a[7]=_*P+M*C+A*B+E*K,a[11]=_*v+M*U+A*H+E*he,a[15]=_*w+M*F+A*O+E*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],r=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],b=e[7],m=e[11],p=e[15],_=c*h-l*d,M=r*h-l*f,A=r*d-c*f,E=o*h-l*u,T=o*d-c*u,P=o*f-r*u;return t*(b*_-m*M+p*A)-n*(g*_-m*E+p*T)+s*(g*M-b*E+p*P)-a*(g*A-b*T+m*P)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],r=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],b=e[13],m=e[14],p=e[15],_=t*r-n*o,M=t*c-s*o,A=t*l-a*o,E=n*c-s*r,T=n*l-a*r,P=s*l-a*c,v=u*b-f*g,w=u*m-d*g,G=u*p-h*g,C=f*m-d*b,U=f*p-h*b,F=d*p-h*m,q=_*F-M*U+A*C+E*G-T*w+P*v;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/q;return e[0]=(r*F-c*U+l*C)*B,e[1]=(s*U-n*F-a*C)*B,e[2]=(b*P-m*T+p*E)*B,e[3]=(d*T-f*P-h*E)*B,e[4]=(c*G-o*F-l*w)*B,e[5]=(t*F-s*G+a*w)*B,e[6]=(m*A-g*P-p*M)*B,e[7]=(u*P-d*A+h*M)*B,e[8]=(o*U-r*G+l*v)*B,e[9]=(n*G-t*U-a*v)*B,e[10]=(g*T-b*A+p*_)*B,e[11]=(f*A-u*T-h*_)*B,e[12]=(r*w-o*C-c*v)*B,e[13]=(t*C-n*w+s*v)*B,e[14]=(b*M-g*E-m*_)*B,e[15]=(u*E-f*M+d*_)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,r=e.y,c=e.z,l=a*o,u=a*r;return this.set(l*o+n,l*r-s*c,l*c+s*r,0,l*r+s*c,u*r+n,u*c-s*o,0,l*c-s*r,u*c+s*o,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,r=t._z,c=t._w,l=a+a,u=o+o,f=r+r,d=a*l,h=a*u,g=a*f,b=o*u,m=o*f,p=r*f,_=c*l,M=c*u,A=c*f,E=n.x,T=n.y,P=n.z;return s[0]=(1-(b+p))*E,s[1]=(h+A)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(h-A)*T,s[5]=(1-(d+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*P,s[9]=(m-_)*P,s[10]=(1-(d+b))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinant();if(a===0)return n.set(1,1,1),t.identity(),this;let o=pi.set(s[0],s[1],s[2]).length();const r=pi.set(s[4],s[5],s[6]).length(),c=pi.set(s[8],s[9],s[10]).length();a<0&&(o=-o),$t.copy(this);const l=1/o,u=1/r,f=1/c;return $t.elements[0]*=l,$t.elements[1]*=l,$t.elements[2]*=l,$t.elements[4]*=u,$t.elements[5]*=u,$t.elements[6]*=u,$t.elements[8]*=f,$t.elements[9]*=f,$t.elements[10]*=f,t.setFromRotationMatrix($t),n.x=o,n.y=r,n.z=c,this}makePerspective(e,t,n,s,a,o,r=rn,c=!1){const l=this.elements,u=2*a/(t-e),f=2*a/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let g,b;if(c)g=a/(o-a),b=o*a/(o-a);else if(r===rn)g=-(o+a)/(o-a),b=-2*o*a/(o-a);else if(r===os)g=-o/(o-a),b=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,o,r=rn,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let g,b;if(c)g=1/(o-a),b=o/(o-a);else if(r===rn)g=-2/(o-a),b=-(o+a)/(o-a);else if(r===os)g=-1/(o-a),b=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pi=new R,$t=new Qe,Ju=new R(0,0,0),Qu=new R(1,1,1),Pn=new R,ys=new R,kt=new R,rl=new Qe,ll=new Hn;class hn{constructor(e=0,t=0,n=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(r,h));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class wr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eh=0;const cl=new R,fi=new Hn,gn=new Qe,vs=new R,Hi=new R,th=new R,nh=new Hn,dl=new R(1,0,0),ul=new R(0,1,0),hl=new R(0,0,1),pl={type:"added"},ih={type:"removed"},mi={type:"childadded",child:null},Na={type:"childremoved",child:null};class yt extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new R,t=new hn,n=new Hn,s=new R(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ke}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(ul,e)}rotateZ(e){return this.rotateOnAxis(hl,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(ul,e)}translateZ(e){return this.translateOnAxis(hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vs.copy(e):vs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Hi,vs,this.up):gn.lookAt(vs,Hi,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(gn),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),mi.child=e,this.dispatchEvent(mi),mi.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ih),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,e,th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,nh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(a(e.materials,this.material[c]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(a(e.animations,c))}}if(t){const r=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(r){const c=[];for(const l in r){const u=r[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}yt.DEFAULT_UP=new R(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ci extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sh={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(sh)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=qu(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=Ia(o,a,e+1/3),this.g=Ia(o,a,e),this.b=Ia(o,a,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return We.workingToColorSpace(Ct.copy(this),e),Math.round(ze(Ct.r*255,0,255))*65536+Math.round(ze(Ct.g*255,0,255))*256+Math.round(ze(Ct.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Ct.copy(this),t);const n=Ct.r,s=Ct.g,a=Ct.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let c,l;const u=(r+o)/2;if(r===o)c=0,l=0;else{const f=o-r;switch(l=u<=.5?f/(o+r):f/(2-o-r),o){case n:c=(s-a)/f+(s<a?6:0);break;case s:c=(a-n)/f+2;break;case a:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Wt){We.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,s=Ct.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(bs);const n=Ta(Nn.h,bs.h,t),s=Ta(Nn.s,bs.s,t),a=Ta(Nn.l,bs.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new Ve;Ve.NAMES=kc;class Ar{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new Ar(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ah extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jt=new R,yn=new R,La=new R,vn=new R,gi=new R,yi=new R,fl=new R,Ua=new R,Oa=new R,Fa=new R,ka=new ht,Ba=new ht,za=new ht;class Zt{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jt.subVectors(e,t),s.cross(jt);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){jt.subVectors(s,t),yn.subVectors(n,t),La.subVectors(e,t);const o=jt.dot(jt),r=jt.dot(yn),c=jt.dot(La),l=yn.dot(yn),u=yn.dot(La),f=o*l-r*r;if(f===0)return a.set(0,0,0),null;const d=1/f,h=(l*c-r*u)*d,g=(o*u-r*c)*d;return a.set(1-h-g,g,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,s,a,o,r,c){return this.getBarycoord(e,t,n,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,vn.x),c.addScaledVector(o,vn.y),c.addScaledVector(r,vn.z),c)}static getInterpolatedAttribute(e,t,n,s,a,o){return ka.setScalar(0),Ba.setScalar(0),za.setScalar(0),ka.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,n),za.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,a.x),o.addScaledVector(Ba,a.y),o.addScaledVector(za,a.z),o}static isFrontFacing(e,t,n,s){return jt.subVectors(n,t),yn.subVectors(e,t),jt.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),jt.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,r;gi.subVectors(s,n),yi.subVectors(a,n),Ua.subVectors(e,n);const c=gi.dot(Ua),l=yi.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Oa.subVectors(e,s);const u=gi.dot(Oa),f=yi.dot(Oa);if(u>=0&&f<=u)return t.copy(s);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(gi,o);Fa.subVectors(e,a);const h=gi.dot(Fa),g=yi.dot(Fa);if(g>=0&&h<=g)return t.copy(a);const b=h*l-c*g;if(b<=0&&l>=0&&g<=0)return r=l/(l-g),t.copy(n).addScaledVector(yi,r);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return fl.subVectors(a,s),r=(f-u)/(f-u+(h-g)),t.copy(s).addScaledVector(fl,r);const p=1/(m+b+d);return o=b*p,r=d*p,t.copy(n).addScaledVector(gi,o).addScaledVector(yi,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,Yt):Yt.fromBufferAttribute(a,o),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),_s.subVectors(this.max,Gi),vi.subVectors(e.a,Gi),bi.subVectors(e.b,Gi),xi.subVectors(e.c,Gi),Dn.subVectors(bi,vi),In.subVectors(xi,bi),qn.subVectors(vi,xi);let t=[0,-Dn.z,Dn.y,0,-In.z,In.y,0,-qn.z,qn.y,Dn.z,0,-Dn.x,In.z,0,-In.x,qn.z,0,-qn.x,-Dn.y,Dn.x,0,-In.y,In.x,0,-qn.y,qn.x,0];return!Ha(t,vi,bi,xi,_s)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,vi,bi,xi,_s))?!1:(ws.crossVectors(Dn,In),t=[ws.x,ws.y,ws.z],Ha(t,vi,bi,xi,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bn=[new R,new R,new R,new R,new R,new R,new R,new R],Yt=new R,xs=new oi,vi=new R,bi=new R,xi=new R,Dn=new R,In=new R,qn=new R,Gi=new R,_s=new R,ws=new R,Wn=new R;function Ha(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Wn.fromArray(i,a);const r=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),c=e.dot(Wn),l=t.dot(Wn),u=n.dot(Wn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>r)return!1}return!0}const mt=new R,As=new be;let oh=0;class en{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),a=Dt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}}class Bc extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zc extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}}const rh=new oi,Vi=new R,Ga=new R;class ri{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):rh.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);const t=Vi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(Ga)),this.expandByPoint(Vi.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lh=0;const qt=new Qe,Va=new yt,_i=new R,Bt=new oi,qi=new oi,_t=new R;class wt extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?zc:Bc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Bt.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(_t.addVectors(Bt.min,qi.min),Bt.expandByPoint(_t),_t.addVectors(Bt.max,qi.max),Bt.expandByPoint(_t)):(Bt.expandByPoint(qi.min),Bt.expandByPoint(qi.max))}Bt.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)_t.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(_t));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],c=this.morphTargetsRelative;for(let l=0,u=r.count;l<u;l++)_t.fromBufferAttribute(r,l),c&&(_i.fromBufferAttribute(e,l),_t.add(_i)),s=Math.max(s,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let v=0;v<n.count;v++)r[v]=new R,c[v]=new R;const l=new R,u=new R,f=new R,d=new be,h=new be,g=new be,b=new R,m=new R;function p(v,w,G){l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,G),d.fromBufferAttribute(a,v),h.fromBufferAttribute(a,w),g.fromBufferAttribute(a,G),u.sub(l),f.sub(l),h.sub(d),g.sub(d);const C=1/(h.x*g.y-g.x*h.y);isFinite(C)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(C),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(C),r[v].add(b),r[w].add(b),r[G].add(b),c[v].add(m),c[w].add(m),c[G].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let v=0,w=_.length;v<w;++v){const G=_[v],C=G.start,U=G.count;for(let F=C,q=C+U;F<q;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new R,A=new R,E=new R,T=new R;function P(v){E.fromBufferAttribute(s,v),T.copy(E);const w=r[v];M.copy(w),M.sub(E.multiplyScalar(E.dot(w))).normalize(),A.crossVectors(T,w);const C=A.dot(c[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,C)}for(let v=0,w=_.length;v<w;++v){const G=_[v],C=G.start,U=G.count;for(let F=C,q=C+U;F<q;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new R,a=new R,o=new R,r=new R,c=new R,l=new R,u=new R,f=new R;if(e)for(let d=0,h=e.count;d<h;d+=3){const g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,a),f.subVectors(s,a),u.cross(f),r.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),r.add(u),c.add(u),l.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,a),f.subVectors(s,a),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(r,c){const l=r.array,u=r.itemSize,f=r.normalized,d=new l.constructor(c.length*u);let h=0,g=0;for(let b=0,m=c.length;b<m;b++){r.isInterleavedBufferAttribute?h=c[b]*r.data.stride+r.offset:h=c[b]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new en(d,u,f)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=e(c,n);t.setAttribute(r,l)}const a=this.morphAttributes;for(const r in a){const c=[],l=a[r];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const a=e.morphAttributes;for(const l in a){const u=[],f=a[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let ch=0;class li extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Pi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=po,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const c=a[r];delete c.metadata,o.push(c)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xn=new R,qa=new R,Ms=new R,Ln=new R,Wa=new R,Ss=new R,Xa=new R;class hs{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),Ms.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(qa);const a=e.distanceTo(t)*.5,o=-this.direction.dot(Ms),r=Ln.dot(this.direction),c=-Ln.dot(Ms),l=Ln.lengthSq(),u=Math.abs(1-o*o);let f,d,h,g;if(u>0)if(f=o*c-r,d=o*r-c,g=a*u,f>=0)if(d>=-g)if(d<=g){const b=1/u;f*=b,d*=b,h=f*(f+o*d+2*r)+d*(o*f+d+2*c)+l}else d=a,f=Math.max(0,-(o*d+r)),h=-f*f+d*(d+2*c)+l;else d=-a,f=Math.max(0,-(o*d+r)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*a+r)),d=f>0?-a:Math.min(Math.max(-a,-c),a),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-a,-c),a),h=d*(d+2*c)+l):(f=Math.max(0,-(o*a+r)),d=f>0?a:Math.min(Math.max(-a,-c),a),h=-f*f+d*(d+2*c)+l);else d=o>0?-a:a,f=Math.max(0,-(o*d+r)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qa).addScaledVector(Ms,d),h}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const n=xn.dot(this.direction),s=xn.dot(xn)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,c=n+o;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,r,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(r=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(r=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,a){Wa.subVectors(t,e),Ss.subVectors(n,e),Xa.crossVectors(Wa,Ss);let o=this.direction.dot(Xa),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ln.subVectors(this.origin,e);const c=r*this.direction.dot(Ss.crossVectors(Ln,Ss));if(c<0)return null;const l=r*this.direction.dot(Wa.cross(Ln));if(l<0||c+l>o)return null;const u=-r*Ln.dot(Xa);return u<0?null:this.at(u/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class es extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ml=new Qe,Xn=new hs,Ts=new ri,gl=new R,Es=new R,Cs=new R,Rs=new R,$a=new R,Ps=new R,yl=new R,Ns=new R;class st extends yt{constructor(e=new wt,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){Ps.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const u=r[c],f=a[c];u!==0&&($a.fromBufferAttribute(f,e),o?Ps.addScaledVector($a,u):Ps.addScaledVector($a.sub(t),u))}t.add(Ps)}return t}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(a),Xn.copy(e.ray).recast(e.near),!(Ts.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Ts,gl)===null||Xn.origin.distanceToSquared(gl)>(e.far-e.near)**2))&&(ml.copy(a).invert(),Xn.copy(e.ray).applyMatrix4(ml),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,r=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,h=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(r.count,Math.min(m.start+m.count,h.start+h.count));for(let A=_,E=M;A<E;A+=3){const T=r.getX(A),P=r.getX(A+1),v=r.getX(A+2);s=Ds(this,p,e,n,l,u,f,T,P,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(r.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const _=r.getX(m),M=r.getX(m+1),A=r.getX(m+2);s=Ds(this,o,e,n,l,u,f,_,M,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let A=_,E=M;A<E;A+=3){const T=A,P=A+1,v=A+2;s=Ds(this,p,e,n,l,u,f,T,P,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,h.start),b=Math.min(c.count,h.start+h.count);for(let m=g,p=b;m<p;m+=3){const _=m,M=m+1,A=m+2;s=Ds(this,o,e,n,l,u,f,_,M,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function dh(i,e,t,n,s,a,o,r){let c;if(e.side===Ot?c=n.intersectTriangle(o,a,s,!0,r):c=n.intersectTriangle(s,a,o,e.side===zn,r),c===null)return null;Ns.copy(r),Ns.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:i}}function Ds(i,e,t,n,s,a,o,r,c,l){i.getVertexPosition(r,Es),i.getVertexPosition(c,Cs),i.getVertexPosition(l,Rs);const u=dh(i,e,t,n,Es,Cs,Rs,yl);if(u){const f=new R;Zt.getBarycoord(yl,Es,Cs,Rs,f),s&&(u.uv=Zt.getInterpolatedAttribute(s,r,c,l,f,new be)),a&&(u.uv1=Zt.getInterpolatedAttribute(a,r,c,l,f,new be)),o&&(u.normal=Zt.getInterpolatedAttribute(o,r,c,l,f,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:r,b:c,c:l,normal:new R,materialIndex:0};Zt.getNormal(Es,Cs,Rs,d.normal),u.face=d,u.barycoord=f}return u}class Hc extends Nt{constructor(e=null,t=1,n=1,s,a,o,r,c,l=St,u=St,f,d){super(null,o,r,c,l,u,s,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wi=new Qe,bl=new Qe,Is=[],xl=new oi,uh=new Qe,Wi=new st,Xi=new ri;class hh extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),xl.copy(e.boundingBox).applyMatrix4(wi),this.boundingBox.union(xl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wi),Xi.copy(e.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(Xi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=e*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Wi.geometry=this.geometry,Wi.material=this.material,Wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xi.copy(this.boundingSphere),Xi.applyMatrix4(n),e.ray.intersectsSphere(Xi)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,wi),bl.multiplyMatrices(n,wi),Wi.matrixWorld=bl,Wi.raycast(e,Is);for(let o=0,r=Is.length;o<r;o++){const c=Is[o];c.instanceId=a,c.object=this,t.push(c)}Is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(s*this.count),s,this.count,mr,Jt));const a=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const r=this.geometry.morphTargetsRelative?1:1-o,c=s*e;a[c]=r,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new R,ph=new R,fh=new ke;class On{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ja.subVectors(n,t).cross(ph.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fh.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new ri,mh=new be(.5,.5),Ls=new R;class Mr{constructor(e=new On,t=new On,n=new On,s=new On,a=new On,o=new On){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){const s=this.planes,a=e.elements,o=a[0],r=a[1],c=a[2],l=a[3],u=a[4],f=a[5],d=a[6],h=a[7],g=a[8],b=a[9],m=a[10],p=a[11],_=a[12],M=a[13],A=a[14],E=a[15];if(s[0].setComponents(l-o,h-u,p-g,E-_).normalize(),s[1].setComponents(l+o,h+u,p+g,E+_).normalize(),s[2].setComponents(l+r,h+f,p+b,E+M).normalize(),s[3].setComponents(l-r,h-f,p-b,E-M).normalize(),n)s[4].setComponents(c,d,m,A).normalize(),s[5].setComponents(l-c,h-d,p-m,E-A).normalize();else if(s[4].setComponents(l-c,h-d,p-m,E-A).normalize(),t===rn)s[5].setComponents(l+c,h+d,p+m,E+A).normalize();else if(t===os)s[5].setComponents(c,d,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);const t=mh.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ls.x=s.normal.x>0?e.max.x:e.min.x,Ls.y=s.normal.y>0?e.max.y:e.min.y,Ls.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gc extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new R,ca=new R,_l=new Qe,$i=new hs,Us=new ri,Ya=new R,wl=new R;class gh extends yt{constructor(e=new wt,t=new Gc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new at(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),Us.radius+=a,e.ray.intersectsSphere(Us)===!1)return;_l.copy(s).invert(),$i.copy(e.ray).applyMatrix4(_l);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=h,m=g-1;b<m;b+=l){const p=u.getX(b),_=u.getX(b+1),M=Os(this,e,$i,c,p,_,b);M&&t.push(M)}if(this.isLineLoop){const b=u.getX(g-1),m=u.getX(h),p=Os(this,e,$i,c,b,m,g-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let b=h,m=g-1;b<m;b+=l){const p=Os(this,e,$i,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Os(this,e,$i,c,g-1,h,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Os(i,e,t,n,s,a,o){const r=i.geometry.attributes.position;if(la.fromBufferAttribute(r,s),ca.fromBufferAttribute(r,a),t.distanceSqToSegment(la,ca,Ya,wl)>n)return;Ya.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:wl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Al=new R,Ml=new R;class yh extends gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)Al.fromBufferAttribute(t,s),Ml.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Al.distanceTo(Ml);e.setAttribute("lineDistance",new at(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vc extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sl=new Qe,nr=new hs,Fs=new ri,ks=new R;class vh extends yt{constructor(e=new wt,t=new Vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Fs.radius+=a,e.ray.intersectsSphere(Fs)===!1)return;Sl.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Sl);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=d,b=h;g<b;g++){const m=l.getX(g);ks.fromBufferAttribute(f,m),Tl(ks,m,c,s,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,b=h;g<b;g++)ks.fromBufferAttribute(f,g),Tl(ks,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Tl(i,e,t,n,s,a,o){const r=nr.distanceSqToPoint(i);if(r<t){const c=new R;nr.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qc extends Nt{constructor(e=[],t=ii,n,s,a,o,r,c,l,u){super(e,t,n,s,a,o,r,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rs extends Nt{constructor(e,t,n=un,s,a,o,r=St,c=St,l,u=Tn,f=1){if(u!==Tn&&u!==Qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,a,o,r,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class bh extends rs{constructor(e,t=un,n=ii,s,a,o=St,r=St,c,l=Tn){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,a,o,r,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wc extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ps extends wt{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const c=[],l=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,n,t,e,o,a,0),g("z","y","x",1,-1,n,t,-e,o,a,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function g(b,m,p,_,M,A,E,T,P,v,w){const G=A/P,C=E/v,U=A/2,F=E/2,q=T/2,B=P+1,H=v+1;let O=0,Q=0;const K=new R;for(let he=0;he<H;he++){const fe=he*C-F;for(let me=0;me<B;me++){const Le=me*G-U;K[b]=Le*_,K[m]=fe*M,K[p]=q,l.push(K.x,K.y,K.z),K[b]=0,K[m]=0,K[p]=T>0?1:-1,u.push(K.x,K.y,K.z),f.push(me/P),f.push(1-he/v),O+=1}}for(let he=0;he<v;he++)for(let fe=0;fe<P;fe++){const me=d+fe+B*he,Le=d+fe+B*(he+1),ot=d+(fe+1)+B*(he+1),rt=d+(fe+1)+B*he;c.push(me,Le,rt),c.push(Le,ot,rt),Q+=6}r.addGroup(h,Q,w),h+=Q,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sr extends wt{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const o=[],r=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=n*2+a,b=s+1,m=new R,p=new R;for(let _=0;_<=g;_++){let M=0,A=0,E=0,T=0;if(_<=n){const w=_/n,G=w*Math.PI/2;A=-u-e*Math.cos(G),E=e*Math.sin(G),T=-e*Math.cos(G),M=w*f}else if(_<=n+a){const w=(_-n)/a;A=-u+w*t,E=e,T=0,M=f+w*d}else{const w=(_-n-a)/n,G=w*Math.PI/2;A=u+e*Math.sin(G),E=e*Math.cos(G),T=e*Math.sin(G),M=f+d+w*f}const P=Math.max(0,Math.min(1,M/h));let v=0;_===0?v=.5/s:_===g&&(v=-.5/s);for(let w=0;w<=s;w++){const G=w/s,C=G*Math.PI*2,U=Math.sin(C),F=Math.cos(C);p.x=-E*F,p.y=A,p.z=E*U,r.push(p.x,p.y,p.z),m.set(-E*F,T,E*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(G+v,P)}if(_>0){const w=(_-1)*b;for(let G=0;G<s;G++){const C=w+G,U=w+G+1,F=_*b+G,q=_*b+G+1;o.push(C,U,F),o.push(U,q,F)}}}this.setIndex(o),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Tr extends wt{constructor(e=1,t=1,n=1,s=32,a=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const u=[],f=[],d=[],h=[];let g=0;const b=[],m=n/2;let p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function _(){const A=new R,E=new R;let T=0;const P=(t-e)/n;for(let v=0;v<=a;v++){const w=[],G=v/a,C=G*(t-e)+e;for(let U=0;U<=s;U++){const F=U/s,q=F*c+r,B=Math.sin(q),H=Math.cos(q);E.x=C*B,E.y=-G*n+m,E.z=C*H,f.push(E.x,E.y,E.z),A.set(B,P,H).normalize(),d.push(A.x,A.y,A.z),h.push(F,1-G),w.push(g++)}b.push(w)}for(let v=0;v<s;v++)for(let w=0;w<a;w++){const G=b[w][v],C=b[w+1][v],U=b[w+1][v+1],F=b[w][v+1];(e>0||w!==0)&&(u.push(G,C,F),T+=3),(t>0||w!==a-1)&&(u.push(C,U,F),T+=3)}l.addGroup(p,T,0),p+=T}function M(A){const E=g,T=new be,P=new R;let v=0;const w=A===!0?e:t,G=A===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*G,0),d.push(0,G,0),h.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const q=U/s*c+r,B=Math.cos(q),H=Math.sin(q);P.x=w*H,P.y=m*G,P.z=w*B,f.push(P.x,P.y,P.z),d.push(0,G,0),T.x=B*.5+.5,T.y=H*.5*G+.5,h.push(T.x,T.y),g++}for(let U=0;U<s;U++){const F=E+U,q=C+U;A===!0?u.push(q,q+1,F):u.push(q+1,q,F),v+=3}l.addGroup(p,v,A===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),a=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const a=n.length;let o;t?o=t:o=e*n[a-1];let r=0,c=a-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=n[s]-o,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(a-1);const u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),c=t||(o.isVector2?new be:new R);return c.copy(r).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new R,s=[],a=[],o=[],r=new R,c=new Qe;for(let h=0;h<=e;h++){const g=h/e;s[h]=this.getTangentAt(g,new R)}a[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),o[h]=o[h-1].clone(),r.crossVectors(s[h-1],s[h]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(ze(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(c.makeRotationAxis(r,g))}o[h].crossVectors(s[h],a[h])}if(t===!0){let h=Math.acos(ze(a[0].dot(a[e]),-1,1));h/=e,s[0].dot(r.crossVectors(a[0],a[e]))>0&&(h=-h);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),o[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xc extends En{constructor(e=0,t=0,n=1,s=1,a=0,o=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=c}getPoint(e,t=new be){const n=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+e*a;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xh extends Xc{constructor(e,t,n,s,a,o){super(e,t,n,n,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Er(){let i=0,e=0,t=0,n=0;function s(a,o,r,c){i=a,e=r,t=-3*a+3*o-2*r-c,n=2*a-2*o+r+c}return{initCatmullRom:function(a,o,r,c,l){s(o,r,l*(r-a),l*(c-o))},initNonuniformCatmullRom:function(a,o,r,c,l,u,f){let d=(o-a)/l-(r-a)/(l+u)+(r-o)/u,h=(r-o)/u-(c-o)/(u+f)+(c-r)/f;d*=u,h*=u,s(o,r,d,h)},calc:function(a){const o=a*a,r=o*a;return i+e*a+t*o+n*r}}}const Bs=new R,Ka=new Er,Za=new Er,Ja=new Er;class ir extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){const n=t,s=this.points,a=s.length,o=(a-(this.closed?0:1))*e;let r=Math.floor(o),c=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:c===0&&r===a-1&&(r=a-2,c=1);let l,u;this.closed||r>0?l=s[(r-1)%a]:(Bs.subVectors(s[0],s[1]).add(s[0]),l=Bs);const f=s[r%a],d=s[(r+1)%a];if(this.closed||r+2<a?u=s[(r+2)%a]:(Bs.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Bs),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),h),b=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Ka.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,b,m),Za.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,b,m),Ja.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,b,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Za.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Ja.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Ka.calc(c),Za.calc(c),Ja.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function El(i,e,t,n,s){const a=(n-e)*.5,o=(s-t)*.5,r=i*i,c=i*r;return(2*t-2*n+a+o)*c+(-3*t+3*n-2*a-o)*r+a*i+t}function _h(i,e){const t=1-i;return t*t*e}function wh(i,e){return 2*(1-i)*i*e}function Ah(i,e){return i*i*e}function ts(i,e,t,n){return _h(i,e)+wh(i,t)+Ah(i,n)}function Mh(i,e){const t=1-i;return t*t*t*e}function Sh(i,e){const t=1-i;return 3*t*t*i*e}function Th(i,e){return 3*(1-i)*i*i*e}function Eh(i,e){return i*i*i*e}function ns(i,e,t,n,s){return Mh(i,e)+Sh(i,t)+Th(i,n)+Eh(i,s)}class Ch extends En{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){const n=t,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ns(e,s.x,a.x,o.x,r.x),ns(e,s.y,a.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rh extends En{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){const n=t,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ns(e,s.x,a.x,o.x,r.x),ns(e,s.y,a.y,o.y,r.y),ns(e,s.z,a.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ph extends En{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends En{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends En{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,s=this.v0,a=this.v1,o=this.v2;return n.set(ts(e,s.x,a.x,o.x),ts(e,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends En{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){const n=t,s=this.v0,a=this.v1,o=this.v2;return n.set(ts(e,s.x,a.x,o.x),ts(e,s.y,a.y,o.y),ts(e,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,s=this.points,a=(s.length-1)*e,o=Math.floor(a),r=a-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(El(r,c.x,l.x,u.x,f.x),El(r,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var Lh=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:ir,CubicBezierCurve:Ch,CubicBezierCurve3:Rh,EllipseCurve:Xc,LineCurve:Ph,LineCurve3:Nh,QuadraticBezierCurve:Dh,QuadraticBezierCurve3:$c,SplineCurve:Ih});class pa extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(n),c=Math.floor(s),l=r+1,u=c+1,f=e/r,d=t/c,h=[],g=[],b=[],m=[];for(let p=0;p<u;p++){const _=p*d-o;for(let M=0;M<l;M++){const A=M*f-a;g.push(A,-_,0),b.push(0,0,1),m.push(M/r),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<r;_++){const M=_+l*p,A=_+l*(p+1),E=_+1+l*(p+1),T=_+1+l*p;h.push(M,A,T),h.push(A,E,T)}this.setIndex(h),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lt extends wt{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+r,Math.PI);let l=0;const u=[],f=new R,d=new R,h=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let A=0;p===0&&o===0?A=.5/t:p===n&&c===Math.PI&&(A=-.5/t);for(let E=0;E<=t;E++){const T=E/t;f.x=-e*Math.cos(s+T*a)*Math.sin(o+M*r),f.y=e*Math.cos(o+M*r),f.z=e*Math.sin(s+T*a)*Math.sin(o+M*r),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(T+A,1-M),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const M=u[p][_+1],A=u[p][_],E=u[p+1][_],T=u[p+1][_+1];(p!==0||o>0)&&h.push(M,A,T),(p!==n-1||c<Math.PI)&&h.push(A,E,T)}this.setIndex(h),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(b,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cr extends wt{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,o=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:o,thetaLength:r},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],u=[],f=[],d=new R,h=new R,g=new R;for(let b=0;b<=n;b++){const m=o+b/n*r;for(let p=0;p<=s;p++){const _=p/s*a;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(h,d).normalize(),u.push(g.x,g.y,g.z),f.push(p/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){const p=(s+1)*b+m-1,_=(s+1)*(b-1)+m-1,M=(s+1)*(b-1)+m,A=(s+1)*b+m;c.push(p,_,A),c.push(_,M,A)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class da extends wt{constructor(e=new $c(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};const o=e.computeFrenetFrames(t,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new R,c=new R,l=new be;let u=new R;const f=[],d=[],h=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function b(){for(let M=0;M<t;M++)m(M);m(a===!1?t:0),_(),p()}function m(M){u=e.getPointAt(M/t,u);const A=o.normals[M],E=o.binormals[M];for(let T=0;T<=s;T++){const P=T/s*Math.PI*2,v=Math.sin(P),w=-Math.cos(P);c.x=w*A.x+v*E.x,c.y=w*A.y+v*E.y,c.z=w*A.z+v*E.z,c.normalize(),d.push(c.x,c.y,c.z),r.x=u.x+n*c.x,r.y=u.y+n*c.y,r.z=u.z+n*c.z,f.push(r.x,r.y,r.z)}}function p(){for(let M=1;M<=t;M++)for(let A=1;A<=s;A++){const E=(s+1)*(M-1)+(A-1),T=(s+1)*M+(A-1),P=(s+1)*M+A,v=(s+1)*(M-1)+A;g.push(E,T,v),g.push(T,P,v)}}function _(){for(let M=0;M<=t;M++)for(let A=0;A<=s;A++)l.x=M/t,l.y=A/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new da(new Lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Oi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pt(i){const e={};for(let t=0;t<i.length;t++){const n=Oi(i[t]);for(const s in n)e[s]=n[s]}return e}function Uh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const Oh={clone:Oi,merge:Pt};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=Uh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bh extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yc extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zt extends Yc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class zh extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hh extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Rr extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Qa=new Qe,Cl=new R,Rl=new R;class Kc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Vt,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Rl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rl),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===os||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zs=new R,Hs=new Hn,nn=new R;class Zc extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zs,Hs,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zs,Hs,nn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(zs,Hs,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zs,Hs,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Un=new R,Pl=new be,Nl=new be;class Gt extends Zc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Nl),t.subVectors(Nl,Pl)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;a+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Gh extends Kc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}}class Gs extends Rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Pr extends Zc{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,r=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,r-=u*this.view.offsetY,c=r-u*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vh extends Kc{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qh extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wh extends Rr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ai=-90,Mi=1;class Xh extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gt(Ai,Mi,e,t);s.layers=this.layers,this.add(s);const a=new Gt(Ai,Mi,e,t);a.layers=this.layers,this.add(a);const o=new Gt(Ai,Mi,e,t);o.layers=this.layers,this.add(o);const r=new Gt(Ai,Mi,e,t);r.layers=this.layers,this.add(r);const c=new Gt(Ai,Mi,e,t);c.layers=this.layers,this.add(c);const l=new Gt(Ai,Mi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,r,c]=t;for(const l of t)this.remove(l);if(e===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $h extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Dl=new Qe;class jh{constructor(e,t,n=0,s=1/0){this.ray=new hs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dl),this}intersectObject(e,t=!0,n=[]){return sr(e,this,n,t),n.sort(Il),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)sr(e[s],this,n,t);return n.sort(Il),n}}function Il(i,e){return i.distance-e.distance}function sr(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)sr(a[o],e,t,!0)}}class Yh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Ll{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kh extends ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ne("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ul(i,e,t,n){const s=Zh(n);switch(t){case Ic:return i*e;case mr:return i*e/s.components*s.byteLength;case gr:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case yr:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case Qt:return i*e*4/s.components*s.byteLength;case vr:return i*e*4/s.components*s.byteLength;case Ks:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case To:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case So:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case Co:case Po:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Do:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Yo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case er:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zh(i){switch(i){case Vt:case Rc:return{byteLength:1,components:1};case ss:case Pc:case Sn:return{byteLength:2,components:1};case pr:case fr:return{byteLength:2,components:4};case un:case hr:case Jt:return{byteLength:4,components:1};case Nc:case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ur}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ur);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jc(){let i=null,e=!1,t=null,n=null;function s(a,o){t(a,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Jh(i){const e=new WeakMap;function t(r,c){const l=r.array,u=r.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),r.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,r),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],b=f[h];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const b=f[h];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(i.deleteBuffer(c.buffer),e.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:a,update:o}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_m=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Be={alphahash_fragment:Qh,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:ap,aomap_pars_fragment:op,batching_pars_vertex:rp,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:dp,bsdfs:up,iridescence_fragment:hp,bumpmap_pars_fragment:pp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:yp,color_fragment:vp,color_pars_fragment:bp,color_pars_vertex:xp,color_vertex:_p,common:wp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:Tp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Cp,colorspace_fragment:Rp,colorspace_pars_fragment:Pp,envmap_fragment:Np,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Op,fog_pars_vertex:Fp,fog_fragment:kp,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Vp,lights_pars_begin:qp,lights_toon_fragment:Xp,lights_toon_pars_fragment:$p,lights_phong_fragment:jp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:Qp,lights_fragment_end:ef,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:af,map_fragment:of,map_pars_fragment:rf,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:df,metalnessmap_pars_fragment:uf,morphinstance_vertex:hf,morphcolor_vertex:pf,morphnormal_vertex:ff,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:yf,normal_fragment_maps:vf,normal_pars_fragment:bf,normal_pars_vertex:xf,normal_vertex:_f,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:Tf,opaque_fragment:Ef,packing:Cf,premultiplied_alpha_fragment:Rf,project_vertex:Pf,dithering_fragment:Nf,dithering_pars_fragment:Df,roughnessmap_fragment:If,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Of,shadowmap_vertex:Ff,shadowmask_pars_fragment:kf,skinbase_vertex:Bf,skinning_pars_vertex:zf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:qf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Xf,transmission_fragment:$f,transmission_pars_fragment:jf,uv_pars_fragment:Yf,uv_pars_vertex:Kf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Qf,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:am,depth_frag:om,distance_vert:rm,distance_frag:lm,equirect_vert:cm,equirect_frag:dm,linedashed_vert:um,linedashed_frag:hm,meshbasic_vert:pm,meshbasic_frag:fm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:ym,meshmatcap_frag:vm,meshnormal_vert:bm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:wm,meshphysical_vert:Am,meshphysical_frag:Mm,meshtoon_vert:Sm,meshtoon_frag:Tm,points_vert:Em,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Nm,sprite_frag:Dm},ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},an={basic:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Pt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Pt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Pt([ce.points,ce.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Pt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Pt([ce.common,ce.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Pt([ce.sprite,ce.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Pt([ce.common,ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Pt([ce.lights,ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};an.physical={uniforms:Pt([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Vs={r:0,b:0,g:0},jn=new hn,Im=new Qe;function Lm(i,e,t,n,s,a){const o=new Ve(0);let r=s===!0?0:1,c,l,u=null,f=0,d=null;function h(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const A=_.backgroundBlurriness>0;M=e.get(M,A)}return M}function g(_){let M=!1;const A=h(_);A===null?m(o,r):A&&A.isColor&&(m(A,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,M){const A=h(M);A&&(A.isCubeTexture||A.mapping===ha)?(l===void 0&&(l=new st(new ps(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Oi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),jn.copy(M.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),l.material.uniforms.envMap.value=A,l.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(jn)),l.material.toneMapped=We.getTransfer(A.colorSpace)!==Je,(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new st(new pa(2,2),new pn({name:"BackgroundMaterial",uniforms:Oi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=We.getTransfer(A.colorSpace)!==Je,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB(Vs,jc(i)),t.buffers.color.setClear(Vs.r,Vs.g,Vs.b,M,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),r=M,m(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(_){r=_,m(o,r)},render:g,addToRenderList:b,dispose:p}}function Um(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,o=!1;function r(C,U,F,q,B){let H=!1;const O=f(C,q,F,U);a!==O&&(a=O,l(a.object)),H=h(C,q,F,B),H&&g(C,q,F,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,A(C,U,F,q),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,U,F,q){const B=q.wireframe===!0;let H=n[U.id];H===void 0&&(H={},n[U.id]=H);const O=C.isInstancedMesh===!0?C.id:0;let Q=H[O];Q===void 0&&(Q={},H[O]=Q);let K=Q[F.id];K===void 0&&(K={},Q[F.id]=K);let he=K[B];return he===void 0&&(he=d(c()),K[B]=he),he}function d(C){const U=[],F=[],q=[];for(let B=0;B<t;B++)U[B]=0,F[B]=0,q[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:q,object:C,attributes:{},index:null}}function h(C,U,F,q){const B=a.attributes,H=U.attributes;let O=0;const Q=F.getAttributes();for(const K in Q)if(Q[K].location>=0){const fe=B[K];let me=H[K];if(me===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(me=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(me=C.instanceColor)),fe===void 0||fe.attribute!==me||me&&fe.data!==me.data)return!0;O++}return a.attributesNum!==O||a.index!==q}function g(C,U,F,q){const B={},H=U.attributes;let O=0;const Q=F.getAttributes();for(const K in Q)if(Q[K].location>=0){let fe=H[K];fe===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor));const me={};me.attribute=fe,fe&&fe.data&&(me.data=fe.data),B[K]=me,O++}a.attributes=B,a.attributesNum=O,a.index=q}function b(){const C=a.newAttributes;for(let U=0,F=C.length;U<F;U++)C[U]=0}function m(C){p(C,0)}function p(C,U){const F=a.newAttributes,q=a.enabledAttributes,B=a.attributeDivisors;F[C]=1,q[C]===0&&(i.enableVertexAttribArray(C),q[C]=1),B[C]!==U&&(i.vertexAttribDivisor(C,U),B[C]=U)}function _(){const C=a.newAttributes,U=a.enabledAttributes;for(let F=0,q=U.length;F<q;F++)U[F]!==C[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function M(C,U,F,q,B,H,O){O===!0?i.vertexAttribIPointer(C,U,F,B,H):i.vertexAttribPointer(C,U,F,q,B,H)}function A(C,U,F,q){b();const B=q.attributes,H=F.getAttributes(),O=U.defaultAttributeValues;for(const Q in H){const K=H[Q];if(K.location>=0){let he=B[Q];if(he===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),he!==void 0){const fe=he.normalized,me=he.itemSize,Le=e.get(he);if(Le===void 0)continue;const ot=Le.buffer,rt=Le.type,j=Le.bytesPerElement,ee=rt===i.INT||rt===i.UNSIGNED_INT||he.gpuType===hr;if(he.isInterleavedBufferAttribute){const ie=he.data,re=ie.stride,oe=he.offset;if(ie.isInstancedInterleavedBuffer){for(let pe=0;pe<K.locationSize;pe++)p(K.location+pe,ie.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let pe=0;pe<K.locationSize;pe++)m(K.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let pe=0;pe<K.locationSize;pe++)M(K.location+pe,me/K.locationSize,rt,fe,re*j,(oe+me/K.locationSize*pe)*j,ee)}else{if(he.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)p(K.location+ie,he.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ie=0;ie<K.locationSize;ie++)m(K.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ie=0;ie<K.locationSize;ie++)M(K.location+ie,me/K.locationSize,rt,fe,me*j,me/K.locationSize*ie*j,ee)}}else if(O!==void 0){const fe=O[Q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(K.location,fe);break;case 3:i.vertexAttrib3fv(K.location,fe);break;case 4:i.vertexAttrib4fv(K.location,fe);break;default:i.vertexAttrib1fv(K.location,fe)}}}}_()}function E(){w();for(const C in n){const U=n[C];for(const F in U){const q=U[F];for(const B in q){const H=q[B];for(const O in H)u(H[O].object),delete H[O];delete q[B]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;const U=n[C.id];for(const F in U){const q=U[F];for(const B in q){const H=q[B];for(const O in H)u(H[O].object),delete H[O];delete q[B]}}delete n[C.id]}function P(C){for(const U in n){const F=n[U];for(const q in F){const B=F[q];if(B[C.id]===void 0)continue;const H=B[C.id];for(const O in H)u(H[O].object),delete H[O];delete B[C.id]}}}function v(C){for(const U in n){const F=n[U],q=C.isInstancedMesh===!0?C.id:0,B=F[q];if(B!==void 0){for(const H in B){const O=B[H];for(const Q in O)u(O[Q].object),delete O[Q];delete B[H]}delete F[q],Object.keys(F).length===0&&delete n[U]}}}function w(){G(),o=!0,a!==s&&(a=s,l(a.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:w,resetDefaultState:G,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Om(i,e,t){let n;function s(l){n=l}function a(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function r(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}function c(l,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=u[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Fm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Qt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(P){const v=P===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Vt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Jt&&!v)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ne("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:A,maxSamples:E,samples:T}}function km(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new On,r=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||a&&!m)a?u(null):l();else{const _=a?0:n,M=_*4;let A=p.clippingState||null;c.value=A,A=u(g,d,M,h);for(let E=0;E!==M;++E)A[E]=t[E];p.clippingState=A,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,g){const b=f!==null?f.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=h+b*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,A=h;M!==b;++M,A+=4)o.copy(f[M]).applyMatrix4(_,r),o.normal.toArray(m,A),m[A+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}const kn=4,Ol=[.125,.215,.35,.446,.526,.582],Zn=20,Bm=256,ji=new Pr,Fl=new Ve;let eo=null,to=0,no=0,io=!1;const zm=new R;class kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:o=256,position:r=zm}=a;eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,r),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(eo,to,no),this._renderer.xr.enabled=io,e.scissorTest=!1,Si(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ii||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Sn,format:Qt,colorSpace:Ui,depthBuffer:!1},s=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Hm(a)),this._blurMaterial=Vm(a,e,t),this._ggxMaterial=Gm(a,e,t)}return s}_compileMaterial(e){const t=new st(new wt,e);this._renderer.compile(t,ji)}_sceneToCubeUV(e,t,n,s,a){const c=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Fl),f.toneMapping=cn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new st(new ps,new es({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,m=b.material;let p=!1;const _=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(Fl),p=!0);for(let M=0;M<6;M++){const A=M%3;A===0?(c.up.set(0,l[M],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[M],a.y,a.z)):A===1?(c.up.set(0,0,l[M]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[M],a.z)):(c.up.set(0,l[M],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[M]));const E=this._cubeSize;Si(s,A*E,M>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(b,c),f.render(e,c)}f.toneMapping=h,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ii||e.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const r=a.uniforms;r.envMap.value=e;const c=this._cubeSize;Si(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ji)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,r=this._lodMeshes[n];r.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),d=0+l*1.25,h=f*d,{_lodMax:g}=this,b=this._sizeLods[n],m=3*b*(n>g-kn?n-g+kn:0),p=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=h,c.mipInt.value=g-t,Si(a,m,p,3*b,2*b),s.setRenderTarget(a),s.render(r,ji),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=g-n,Si(e,m,p,3*b,2*b),s.setRenderTarget(e),s.render(r,ji)}_blur(e,t,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",a),this._halfBlur(o,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&qe("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[s];f.material=l;const d=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*Zn-1),b=a/g,m=isFinite(a)?1+Math.floor(u*b):Zn;m>Zn&&Ne(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zn}`);const p=[];let _=0;for(let P=0;P<Zn;++P){const v=P/b,w=Math.exp(-v*v/2);p.push(w),P===0?_+=w:P<m&&(_+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const A=this._sizeLods[s],E=3*A*(s>M-kn?s-M+kn:0),T=4*(this._cubeSize-A);Si(t,E,T,3*A,2*A),c.setRenderTarget(t),c.render(f,ji)}}function Hm(i){const e=[],t=[],n=[];let s=i;const a=i-kn+1+Ol.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let c=1/r;o>i-kn?c=Ol[o-i+kn-1]:o===0&&(c=0),t.push(c);const l=1/(r-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,b=3,m=2,p=1,_=new Float32Array(b*g*h),M=new Float32Array(m*g*h),A=new Float32Array(p*g*h);for(let T=0;T<h;T++){const P=T%3*2/3-1,v=T>2?0:-1,w=[P,v,0,P+2/3,v,0,P+2/3,v+1,0,P,v,0,P+2/3,v+1,0,P,v+1,0];_.set(w,b*g*T),M.set(d,m*g*T);const G=[T,T,T,T,T,T];A.set(G,p*g*T)}const E=new wt;E.setAttribute("position",new en(_,b)),E.setAttribute("uv",new en(M,m)),E.setAttribute("faceIndex",new en(A,p)),n.push(new st(E,null)),s>kn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bl(i,e,t){const n=new dn(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Si(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Gm(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:fa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Vm(i,e,t){const n=new Float32Array(Zn),s=new R(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function zl(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Hl(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function fa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Qc extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ps(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:An});a.uniforms.tEquirect.value=t;const o=new st(s,a),r=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Rt),new Xh(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}function qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):a(d)}function a(d){if(d&&d.isTexture){const h=d.mapping;if(h===Aa||h===Ma)if(e.has(d)){const g=e.get(d).texture;return r(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const b=new Qc(g.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),r(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const h=d.mapping,g=h===Aa||h===Ma,b=h===ii||h===Ii;if(g||b){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new kl(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return g&&_&&_.height>0||b&&_&&c(_)?(n===null&&(n=new kl(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function r(d,h){return h===Aa?d.mapping=ii:h===Ma&&(d.mapping=Ii),d}function c(d){let h=0;const g=6;for(let b=0;b<g;b++)d[b]!==void 0&&h++;return h===g}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ra("WebGLRenderer: "+n+" extension not supported."),s}}}function Xm(i,e,t,n){const s={},a=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const h=a.get(d);h&&(e.remove(h),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(f){const d=[],h=f.index,g=f.attributes.position;let b=0;if(g===void 0)return;if(h!==null){const _=h.array;b=h.version;for(let M=0,A=_.length;M<A;M+=3){const E=_[M+0],T=_[M+1],P=_[M+2];d.push(E,T,T,P,P,E)}}else{const _=g.array;b=g.version;for(let M=0,A=_.length/3-1;M<A;M+=3){const E=M+0,T=M+1,P=M+2;d.push(E,T,T,P,P,E)}}const m=new(g.count>=65535?zc:Bc)(d,1);m.version=b;const p=a.get(f);p&&e.remove(p),a.set(f,m)}function u(f){const d=a.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return a.get(f)}return{get:r,update:c,getWireframeAttribute:u}}function $m(i,e,t){let n;function s(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,a,d*o),t.update(h,n,1)}function l(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,a,d*o,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,n,1)}function f(d,h,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,a,d,0,b,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*b[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function jm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(a/3);break;case i.LINES:t.lines+=r*(a/2);break;case i.LINE_STRIP:t.lines+=r*(a-1);break;case i.LINE_LOOP:t.lines+=r*a;break;case i.POINTS:t.points+=r*a;break;default:qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,e,t){const n=new WeakMap,s=new ht;function a(o,r,c){const l=o.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(r);if(d===void 0||d.count!==f){let G=function(){v.dispose(),n.delete(r),r.removeEventListener("dispose",G)};var h=G;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,b=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],_=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let A=0;g===!0&&(A=1),b===!0&&(A=2),m===!0&&(A=3);let E=r.attributes.position.count*A,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const P=new Float32Array(E*T*4*f),v=new Fc(P,E,T,f);v.type=Jt,v.needsUpdate=!0;const w=A*4;for(let C=0;C<f;C++){const U=p[C],F=_[C],q=M[C],B=E*T*4*C;for(let H=0;H<U.count;H++){const O=H*w;g===!0&&(s.fromBufferAttribute(U,H),P[B+O+0]=s.x,P[B+O+1]=s.y,P[B+O+2]=s.z,P[B+O+3]=0),b===!0&&(s.fromBufferAttribute(F,H),P[B+O+4]=s.x,P[B+O+5]=s.y,P[B+O+6]=s.z,P[B+O+7]=0),m===!0&&(s.fromBufferAttribute(q,H),P[B+O+8]=s.x,P[B+O+9]=s.y,P[B+O+10]=s.z,P[B+O+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new be(E,T)},n.set(r,d),r.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const b=r.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Km(i,e,t,n,s){let a=new WeakMap;function o(l){const u=s.render.frame,f=l.geometry,d=e.get(l,f);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return d}function r(){a=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:r}}const Zm={[_c]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Jm(i,e,t,n,s){const a=new dn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new dn(e,t,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),r=new wt;r.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute("uv",new at([0,2,0,0,2,0],2));const c=new Bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new st(r,c),u=new Pr(-1,1,1,-1,0,1);let f=null,d=null,h=!1,g,b=null,m=[],p=!1;this.setSize=function(_,M){a.setSize(_,M),o.setSize(_,M);for(let A=0;A<m.length;A++){const E=m[A];E.setSize&&E.setSize(_,M)}},this.setEffects=function(_){m=_,p=m.length>0&&m[0].isRenderPass===!0;const M=a.width,A=a.height;for(let E=0;E<m.length;E++){const T=m[E];T.setSize&&T.setSize(M,A)}},this.begin=function(_,M){if(h||_.toneMapping===cn&&m.length===0)return!1;if(b=M,M!==null){const A=M.width,E=M.height;(a.width!==A||a.height!==E)&&this.setSize(A,E)}return p===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=cn,!0},this.hasRenderPass=function(){return p},this.end=function(_,M){_.toneMapping=g,h=!0;let A=a,E=o;for(let T=0;T<m.length;T++){const P=m[T];if(P.enabled!==!1&&(P.render(_,E,A,M),P.needsSwap!==!1)){const v=A;A=E,E=v}}if(f!==_.outputColorSpace||d!==_.toneMapping){f=_.outputColorSpace,d=_.toneMapping,c.defines={},We.getTransfer(f)===Je&&(c.defines.SRGB_TRANSFER="");const T=Zm[d];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(b),_.render(l,u),b=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o.dispose(),r.dispose(),c.dispose()}}const ed=new Nt,ar=new rs(1,1),td=new Fc,nd=new Zu,id=new qc,Gl=[],Vl=[],ql=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function ki(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Gl[s];if(a===void 0&&(a=new Float32Array(s),Gl[s]=a),e!==0){n.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(a,r)}return a}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ma(i,e){let t=Vl[e];t===void 0&&(t=new Int32Array(e),Vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function ig(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),bt(t,n)}}function sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),bt(t,n)}}function ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(vt(t,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),bt(t,n)}}function og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function dg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(ar.compareFunction=t.isReversedDepthBuffer()?xr:br,a=ar):a=ed,t.setTexture2D(e||a,s)}function mg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nd,s)}function gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||id,s)}function yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||td,s)}function vg(i){switch(i){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return rg;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return dg;case 36294:return ug;case 36295:return hg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(i,e){i.uniform1fv(this.addr,e)}function xg(i,e){const t=ki(e,this.size,2);i.uniform2fv(this.addr,t)}function _g(i,e){const t=ki(e,this.size,3);i.uniform3fv(this.addr,t)}function wg(i,e){const t=ki(e,this.size,4);i.uniform4fv(this.addr,t)}function Ag(i,e){const t=ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mg(i,e){const t=ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sg(i,e){const t=ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tg(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Cg(i,e){i.uniform3iv(this.addr,e)}function Rg(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Ng(i,e){i.uniform2uiv(this.addr,e)}function Dg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){const n=this.cache,s=e.length,a=ma(t,s);vt(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=ar:o=ed;for(let r=0;r!==s;++r)t.setTexture2D(e[r]||o,a[r])}function Ug(i,e,t){const n=this.cache,s=e.length,a=ma(t,s);vt(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nd,a[o])}function Og(i,e,t){const n=this.cache,s=e.length,a=ma(t,s);vt(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||id,a[o])}function Fg(i,e,t){const n=this.cache,s=e.length,a=ma(t,s);vt(n,a)||(i.uniform1iv(this.addr,a),bt(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||td,a[o])}function kg(i){switch(i){case 5126:return bg;case 35664:return xg;case 35665:return _g;case 35666:return wg;case 35674:return Ag;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ng;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Fg}}class Bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vg(t.type)}}class zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}}class Hg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function $l(i,e){i.seq.push(e),i.map[e.id]=e}function Gg(i,e,t){const n=i.name,s=n.length;for(so.lastIndex=0;;){const a=so.exec(n),o=so.lastIndex;let r=a[1];const c=a[2]==="]",l=a[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===s){$l(t,l===void 0?new Bg(r,i,e):new zg(r,i,e));break}else{let f=t.map[r];f===void 0&&(f=new Hg(r),$l(t,f)),t=f}}}class ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=e.getActiveUniform(t,o),c=e.getUniformLocation(t,r.name);Gg(r,c,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],c=n[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Vg=37297;let qg=0;function Wg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const Yl=new ke;function Xg(i){We._getMatrix(Yl,We.workingColorSpace,i);const e=`mat3( ${Yl.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Wg(i.getShaderSource(e),r)}else return a}function $g(i,e){const t=Xg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const jg={[_c]:"Linear",[wc]:"Reinhard",[Ac]:"Cineon",[Mc]:"ACESFilmic",[Tc]:"AgX",[Ec]:"Neutral",[Sc]:"Custom"};function Yg(i,e){const t=jg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qs=new R;function Kg(){We.getLuminanceCoefficients(qs);const i=qs.x.toFixed(4),e=qs.y.toFixed(4),t=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function Jg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function Ji(i){return i!==""}function Zl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function or(i){return i.replace(ey,ny)}const ty=new Map;function ny(i,e){let t=Be[e];if(t===void 0){const n=ty.get(e);if(n!==void 0)t=Be[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return or(t)}const iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(i){return i.replace(iy,sy)}function sy(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ec(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ay={[Ys]:"SHADOWMAP_TYPE_PCF",[Zi]:"SHADOWMAP_TYPE_VSM"};function oy(i){return ay[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ry={[ii]:"ENVMAP_TYPE_CUBE",[Ii]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};function ly(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ry[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const cy={[Ii]:"ENVMAP_MODE_REFRACTION"};function dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uy={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function hy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uy[i.combine]||"ENVMAP_BLENDING_NONE"}function py(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fy(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const c=oy(t),l=ly(t),u=dy(t),f=hy(t),d=py(t),h=Zg(t),g=Jg(a),b=s.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ji).join(`
`),p.length>0&&(p+=`
`)):(m=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),p=[ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?Be.tonemapping_pars_fragment:"",t.toneMapping!==cn?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),Kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),o=or(o),o=Zl(o,t),o=Jl(o,t),r=or(r),r=Zl(r,t),r=Jl(r,t),o=Ql(o),r=Ql(r),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+o,A=_+p+r,E=jl(s,s.VERTEX_SHADER,M),T=jl(s,s.FRAGMENT_SHADER,A);s.attachShader(b,E),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function P(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(b)||"",F=s.getShaderInfoLog(E)||"",q=s.getShaderInfoLog(T)||"",B=U.trim(),H=F.trim(),O=q.trim();let Q=!0,K=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,E,T);else{const he=Kl(s,E,"vertex"),fe=Kl(s,T,"fragment");qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+he+`
`+fe)}else B!==""?Ne("WebGLProgram: Program Info Log:",B):(H===""||O==="")&&(K=!1);K&&(C.diagnostics={runnable:Q,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(E),s.deleteShader(T),v=new ta(s,b),w=Qg(s,b)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(b,Vg)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=E,this.fragmentShader=T,this}let my=0;class gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yy(e),t.set(e,n)),n}}class yy{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}}function vy(i,e,t,n,s,a){const o=new wr,r=new gy,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer;let d=n.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function b(v,w,G,C,U){const F=C.fog,q=U.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||B,H),Q=O&&O.mapping===ha?O.image.height:null,K=h[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=he!==void 0?he.length:0;let me=0;q.morphAttributes.position!==void 0&&(me=1),q.morphAttributes.normal!==void 0&&(me=2),q.morphAttributes.color!==void 0&&(me=3);let Le,ot,rt,j;if(K){const Ke=an[K];Le=Ke.vertexShader,ot=Ke.fragmentShader}else Le=v.vertexShader,ot=v.fragmentShader,r.update(v),rt=r.getVertexShaderID(v),j=r.getFragmentShaderID(v);const ee=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),re=U.isInstancedMesh===!0,oe=U.isBatchedMesh===!0,pe=!!v.map,Ue=!!v.matcap,xe=!!O,$e=!!v.aoMap,Ye=!!v.lightMap,Fe=!!v.bumpMap,dt=!!v.normalMap,N=!!v.displacementMap,ft=!!v.emissiveMap,je=!!v.metalnessMap,lt=!!v.roughnessMap,Te=v.anisotropy>0,S=v.clearcoat>0,y=v.dispersion>0,I=v.iridescence>0,$=v.sheen>0,Y=v.transmission>0,X=Te&&!!v.anisotropyMap,_e=S&&!!v.clearcoatMap,se=S&&!!v.clearcoatNormalMap,Pe=S&&!!v.clearcoatRoughnessMap,De=I&&!!v.iridescenceMap,Z=I&&!!v.iridescenceThicknessMap,te=$&&!!v.sheenColorMap,we=$&&!!v.sheenRoughnessMap,Me=!!v.specularMap,ge=!!v.specularColorMap,He=!!v.specularIntensityMap,D=Y&&!!v.transmissionMap,ae=Y&&!!v.thicknessMap,ne=!!v.gradientMap,ve=!!v.alphaMap,J=v.alphaTest>0,W=!!v.alphaHash,Ae=!!v.extensions;let Ie=cn;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const ct={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:ot,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:oe,batchingColor:oe&&U._colorsTexture!==null,instancing:re,instancingColor:re&&U.instanceColor!==null,instancingMorph:re&&U.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ui,alphaToCoverage:!!v.alphaToCoverage,map:pe,matcap:Ue,envMap:xe,envMapMode:xe&&O.mapping,envMapCubeUVHeight:Q,aoMap:$e,lightMap:Ye,bumpMap:Fe,normalMap:dt,displacementMap:N,emissiveMap:ft,normalMapObjectSpace:dt&&v.normalMapType===Iu,normalMapTangentSpace:dt&&v.normalMapType===Uc,metalnessMap:je,roughnessMap:lt,anisotropy:Te,anisotropyMap:X,clearcoat:S,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:Pe,dispersion:y,iridescence:I,iridescenceMap:De,iridescenceThicknessMap:Z,sheen:$,sheenColorMap:te,sheenRoughnessMap:we,specularMap:Me,specularColorMap:ge,specularIntensityMap:He,transmission:Y,transmissionMap:D,thicknessMap:ae,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Pi&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:J,alphaHash:W,combine:v.combine,mapUv:pe&&g(v.map.channel),aoMapUv:$e&&g(v.aoMap.channel),lightMapUv:Ye&&g(v.lightMap.channel),bumpMapUv:Fe&&g(v.bumpMap.channel),normalMapUv:dt&&g(v.normalMap.channel),displacementMapUv:N&&g(v.displacementMap.channel),emissiveMapUv:ft&&g(v.emissiveMap.channel),metalnessMapUv:je&&g(v.metalnessMap.channel),roughnessMapUv:lt&&g(v.roughnessMap.channel),anisotropyMapUv:X&&g(v.anisotropyMap.channel),clearcoatMapUv:_e&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(v.sheenRoughnessMap.channel),specularMapUv:Me&&g(v.specularMap.channel),specularColorMapUv:ge&&g(v.specularColorMap.channel),specularIntensityMapUv:He&&g(v.specularIntensityMap.channel),transmissionMapUv:D&&g(v.transmissionMap.channel),thicknessMapUv:ae&&g(v.thicknessMap.channel),alphaMapUv:ve&&g(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(dt||Te),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(pe||ve),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:pe&&v.map.isVideoTexture===!0&&We.getTransfer(v.map.colorSpace)===Je,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&We.getTransfer(v.emissiveMap.colorSpace)===Je,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===Ot,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function m(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const G in v.defines)w.push(G),w.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(p(w,v),_(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function p(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function _(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const w=h[v.type];let G;if(w){const C=an[w];G=Oh.clone(C.uniforms)}else G=v.uniforms;return G}function A(v,w){let G=u.get(w);return G!==void 0?++G.usedTimes:(G=new fy(i,w,v,s),l.push(G),u.set(w,G)),G}function E(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){r.remove(v)}function P(){r.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:P}}function by(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,c){i.get(o)[r]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function r(d,h,g,b,m,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:g,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=g,_.materialVariant=o(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function c(d,h,g,b,m,p){const _=r(d,h,g,b,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(d,h,g,b,m,p){const _=r(d,h,g,b,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,h){t.length>1&&t.sort(d||xy),n.length>1&&n.sort(h||tc),s.length>1&&s.sort(h||tc)}function f(){for(let d=e,h=i.length;d<h;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:l,finish:f,sort:u}}function _y(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new nc,i.set(n,[o])):s>=a.length?(o=new nc,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function wy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ve};break;case"SpotLight":t={position:new R,direction:new R,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Ay(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let My=0;function Sy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ty(i){const e=new wy,t=Ay(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,a=new Qe,o=new Qe;function r(l){let u=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,g=0,b=0,m=0,p=0,_=0,M=0,A=0,E=0,T=0,P=0;l.sort(Sy);for(let w=0,G=l.length;w<G;w++){const C=l[w],U=C.color,F=C.intensity,q=C.distance;let B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Li?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*F,f+=U.g*F,d+=U.b*F;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],F);P++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,Q=t.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,n.directionalShadow[h]=Q,n.directionalShadowMap[h]=B,n.directionalShadowMatrix[h]=C.shadow.matrix,_++}n.directional[h]=H,h++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(U).multiplyScalar(F),H.distance=q,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[b]=H;const O=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,O.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[b]=O.matrix,C.castShadow){const Q=t.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=B,A++}b++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(U).multiplyScalar(F),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const O=C.shadow,Q=t.get(C);Q.shadowIntensity=O.intensity,Q.shadowBias=O.bias,Q.shadowNormalBias=O.normalBias,Q.shadowRadius=O.radius,Q.shadowMapSize=O.mapSize,Q.shadowCameraNear=O.camera.near,Q.shadowCameraFar=O.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(F),H.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const v=n.hash;(v.directionalLength!==h||v.pointLength!==g||v.spotLength!==b||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==_||v.numPointShadows!==M||v.numSpotShadows!==A||v.numSpotMaps!==E||v.numLightProbes!==P)&&(n.directional.length=h,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=A+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,v.directionalLength=h,v.pointLength=g,v.spotLength=b,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=_,v.numPointShadows=M,v.numSpotShadows=A,v.numSpotMaps=E,v.numLightProbes=P,n.version=My++)}function c(l,u){let f=0,d=0,h=0,g=0,b=0;const m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const M=l[p];if(M.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){const A=n.spot[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const A=n.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),a.copy(M.matrixWorld),a.premultiply(m),o.extractRotation(a),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const A=n.hemi[b];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),b++}}}return{setup:r,setupView:c,state:n}}function ic(i){const e=new Ty(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function r(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:a,pushShadow:o}}function Ey(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new ic(i),e.set(s,[r])):a>=o.length?(r=new ic(i),o.push(r)):r=o[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Py=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Ny=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],sc=new Qe,Yi=new R,ao=new R;function Dy(i,e,t){let n=new Mr;const s=new be,a=new be,o=new ht,r=new zh,c=new Hh,l={},u=t.maxTextureSize,f={[zn]:Ot,[Ot]:zn,[on]:on},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new wt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let p=this.type;this.render=function(T,P,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===du&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ys);const w=i.getRenderTarget(),G=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(An),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==this.type;F&&P.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(B=>B.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,B=T.length;q<B;q++){const H=T[q],O=H.shadow;if(O===void 0){Ne("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Q=O.getFrameExtents();s.multiply(Q),a.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/Q.x),s.x=a.x*Q.x,O.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/Q.y),s.y=a.y*Q.y,O.mapSize.y=a.y));const K=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=K,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zi){if(H.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new dn(s.x,s.y,{format:Li,type:Sn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new rs(s.x,s.y,Jt),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Tn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St}else H.isPointLight?(O.map=new Qc(s.x),O.map.depthTexture=new bh(s.x,un)):(O.map=new dn(s.x,s.y),O.map.depthTexture=new rs(s.x,s.y,un)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Tn,this.type===Ys?(O.map.depthTexture.compareFunction=K?xr:br,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St);O.camera.updateProjectionMatrix()}const he=O.map.isWebGLCubeRenderTarget?6:1;for(let fe=0;fe<he;fe++){if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(O.map),i.clear());const me=O.getViewport(fe);o.set(a.x*me.x,a.y*me.y,a.x*me.z,a.y*me.w),U.viewport(o)}if(H.isPointLight){const me=O.camera,Le=O.matrix,ot=H.distance||me.far;ot!==me.far&&(me.far=ot,me.updateProjectionMatrix()),Yi.setFromMatrixPosition(H.matrixWorld),me.position.copy(Yi),ao.copy(me.position),ao.add(Py[fe]),me.up.copy(Ny[fe]),me.lookAt(ao),me.updateMatrixWorld(),Le.makeTranslation(-Yi.x,-Yi.y,-Yi.z),sc.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sc,me.coordinateSystem,me.reversedDepth)}else O.updateMatrices(H);n=O.getFrustum(),A(P,v,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Zi&&_(O,v),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,G,C)};function _(T,P){const v=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(s.x,s.y,{format:Li,type:Sn})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,v,d,b,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,v,h,b,null)}function M(T,P,v,w){let G=null;const C=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)G=C;else if(G=v.isPointLight===!0?c:r,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const U=G.uuid,F=P.uuid;let q=l[U];q===void 0&&(q={},l[U]=q);let B=q[F];B===void 0&&(B=G.clone(),q[F]=B,P.addEventListener("dispose",E)),G=B}if(G.visible=P.visible,G.wireframe=P.wireframe,w===Zi?G.side=P.shadowSide!==null?P.shadowSide:P.side:G.side=P.shadowSide!==null?P.shadowSide:f[P.side],G.alphaMap=P.alphaMap,G.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,G.map=P.map,G.clipShadows=P.clipShadows,G.clippingPlanes=P.clippingPlanes,G.clipIntersection=P.clipIntersection,G.displacementMap=P.displacementMap,G.displacementScale=P.displacementScale,G.displacementBias=P.displacementBias,G.wireframeLinewidth=P.wireframeLinewidth,G.linewidth=P.linewidth,v.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const U=i.properties.get(G);U.light=v}return G}function A(T,P,v,w,G){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===Zi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const F=e.update(T),q=T.material;if(Array.isArray(q)){const B=F.groups;for(let H=0,O=B.length;H<O;H++){const Q=B[H],K=q[Q.materialIndex];if(K&&K.visible){const he=M(T,K,w,G);T.onBeforeShadow(i,T,P,v,F,he,Q),i.renderBufferDirect(v,null,F,he,T,Q),T.onAfterShadow(i,T,P,v,F,he,Q)}}}else if(q.visible){const B=M(T,q,w,G);T.onBeforeShadow(i,T,P,v,F,B,null),i.renderBufferDirect(v,null,F,B,T,null),T.onAfterShadow(i,T,P,v,F,B,null)}}const U=T.children;for(let F=0,q=U.length;F<q;F++)A(U[F],P,v,w,G)}function E(T){T.target.removeEventListener("dispose",E);for(const v in l){const w=l[v],G=T.target.uuid;G in w&&(w[G].dispose(),delete w[G])}}}function Iy(i,e){function t(){let D=!1;const ae=new ht;let ne=null;const ve=new ht(0,0,0,0);return{setMask:function(J){ne!==J&&!D&&(i.colorMask(J,J,J,J),ne=J)},setLocked:function(J){D=J},setClear:function(J,W,Ae,Ie,ct){ct===!0&&(J*=Ie,W*=Ie,Ae*=Ie),ae.set(J,W,Ae,Ie),ve.equals(ae)===!1&&(i.clearColor(J,W,Ae,Ie),ve.copy(ae))},reset:function(){D=!1,ne=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,ae=!1,ne=null,ve=null,J=null;return{setReversed:function(W){if(ae!==W){const Ae=e.get("EXT_clip_control");W?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ae=W;const Ie=J;J=null,this.setClear(Ie)}},getReversed:function(){return ae},setTest:function(W){W?ee(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(W){ne!==W&&!D&&(i.depthMask(W),ne=W)},setFunc:function(W){if(ae&&(W=Vu[W]),ve!==W){switch(W){case fo:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case Di:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=W}},setLocked:function(W){D=W},setClear:function(W){J!==W&&(J=W,ae&&(W=1-W),i.clearDepth(W))},reset:function(){D=!1,ne=null,ve=null,J=null,ae=!1}}}function s(){let D=!1,ae=null,ne=null,ve=null,J=null,W=null,Ae=null,Ie=null,ct=null;return{setTest:function(Ke){D||(Ke?ee(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ke){ae!==Ke&&!D&&(i.stencilMask(Ke),ae=Ke)},setFunc:function(Ke,fn,mn){(ne!==Ke||ve!==fn||J!==mn)&&(i.stencilFunc(Ke,fn,mn),ne=Ke,ve=fn,J=mn)},setOp:function(Ke,fn,mn){(W!==Ke||Ae!==fn||Ie!==mn)&&(i.stencilOp(Ke,fn,mn),W=Ke,Ae=fn,Ie=mn)},setLocked:function(Ke){D=Ke},setClear:function(Ke){ct!==Ke&&(i.clearStencil(Ke),ct=Ke)},reset:function(){D=!1,ae=null,ne=null,ve=null,J=null,W=null,Ae=null,Ie=null,ct=null}}}const a=new t,o=new n,r=new s,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,b=!1,m=null,p=null,_=null,M=null,A=null,E=null,T=null,P=new Ve(0,0,0),v=0,w=!1,G=null,C=null,U=null,F=null,q=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,O=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=O>=1):Q.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=O>=2);let K=null,he={};const fe=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Le=new ht().fromArray(fe),ot=new ht().fromArray(me);function rt(D,ae,ne,ve){const J=new Uint8Array(4),W=i.createTexture();i.bindTexture(D,W),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ne;Ae++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(ae+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return W}const j={};j[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Di),Fe(!1),dt(Yr),ee(i.CULL_FACE),$e(An);function ee(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ie(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function re(D,ae){return f[D]!==ae?(i.bindFramebuffer(D,ae),f[D]=ae,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function oe(D,ae){let ne=h,ve=!1;if(D){ne=d.get(ae),ne===void 0&&(ne=[],d.set(ae,ne));const J=D.textures;if(ne.length!==J.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let W=0,Ae=J.length;W<Ae;W++)ne[W]=i.COLOR_ATTACHMENT0+W;ne.length=J.length,ve=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ne)}function pe(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Ue={[Kn]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};Ue[fu]=i.MIN,Ue[mu]=i.MAX;const xe={[gu]:i.ZERO,[yu]:i.ONE,[vu]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(D,ae,ne,ve,J,W,Ae,Ie,ct,Ke){if(D===An){b===!0&&(ie(i.BLEND),b=!1);return}if(b===!1&&(ee(i.BLEND),b=!0),D!==uu){if(D!==m||Ke!==w){if((p!==Kn||A!==Kn)&&(i.blendEquation(i.FUNC_ADD),p=Kn,A=Kn),Ke)switch(D){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case Zr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jr:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",D);break}else switch(D){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zr:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jr:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",D);break}_=null,M=null,E=null,T=null,P.set(0,0,0),v=0,m=D,w=Ke}return}J=J||ae,W=W||ne,Ae=Ae||ve,(ae!==p||J!==A)&&(i.blendEquationSeparate(Ue[ae],Ue[J]),p=ae,A=J),(ne!==_||ve!==M||W!==E||Ae!==T)&&(i.blendFuncSeparate(xe[ne],xe[ve],xe[W],xe[Ae]),_=ne,M=ve,E=W,T=Ae),(Ie.equals(P)===!1||ct!==v)&&(i.blendColor(Ie.r,Ie.g,Ie.b,ct),P.copy(Ie),v=ct),m=D,w=!1}function Ye(D,ae){D.side===on?ie(i.CULL_FACE):ee(i.CULL_FACE);let ne=D.side===Ot;ae&&(ne=!ne),Fe(ne),D.blending===Pi&&D.transparent===!1?$e(An):$e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),a.setMask(D.colorWrite);const ve=D.stencilWrite;r.setTest(ve),ve&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(D){G!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),G=D)}function dt(D){D!==lu?(ee(i.CULL_FACE),D!==C&&(D===Yr?i.cullFace(i.BACK):D===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),C=D}function N(D){D!==U&&(H&&i.lineWidth(D),U=D)}function ft(D,ae,ne){D?(ee(i.POLYGON_OFFSET_FILL),(F!==ae||q!==ne)&&(F=ae,q=ne,o.getReversed()&&(ae=-ae),i.polygonOffset(ae,ne))):ie(i.POLYGON_OFFSET_FILL)}function je(D){D?ee(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function lt(D){D===void 0&&(D=i.TEXTURE0+B-1),K!==D&&(i.activeTexture(D),K=D)}function Te(D,ae,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+B-1:ne=K);let ve=he[ne];ve===void 0&&(ve={type:void 0,texture:void 0},he[ne]=ve),(ve.type!==D||ve.texture!==ae)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(D,ae||j[D]),ve.type=D,ve.texture=ae)}function S(){const D=he[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function I(){try{i.compressedTexImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function $(){try{i.texSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Y(){try{i.texSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function se(){try{i.texStorage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Pe(){try{i.texStorage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function De(){try{i.texImage2D(...arguments)}catch(D){qe("WebGLState:",D)}}function Z(){try{i.texImage3D(...arguments)}catch(D){qe("WebGLState:",D)}}function te(D){Le.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Le.copy(D))}function we(D){ot.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ot.copy(D))}function Me(D,ae){let ne=l.get(ae);ne===void 0&&(ne=new WeakMap,l.set(ae,ne));let ve=ne.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(ae,D.name),ne.set(D,ve))}function ge(D,ae){const ve=l.get(ae).get(D);c.get(ae)!==ve&&(i.uniformBlockBinding(ae,ve,D.__bindingPointIndex),c.set(ae,ve))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,he={},f={},d=new WeakMap,h=[],g=null,b=!1,m=null,p=null,_=null,M=null,A=null,E=null,T=null,P=new Ve(0,0,0),v=0,w=!1,G=null,C=null,U=null,F=null,q=null,Le.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ee,disable:ie,bindFramebuffer:re,drawBuffers:oe,useProgram:pe,setBlending:$e,setMaterial:Ye,setFlipSided:Fe,setCullFace:dt,setLineWidth:N,setPolygonOffset:ft,setScissorTest:je,activeTexture:lt,bindTexture:Te,unbindTexture:S,compressedTexImage2D:y,compressedTexImage3D:I,texImage2D:De,texImage3D:Z,updateUBOMapping:Me,uniformBlockBinding:ge,texStorage2D:se,texStorage3D:Pe,texSubImage2D:$,texSubImage3D:Y,compressedTexSubImage2D:X,compressedTexSubImage3D:_e,scissor:te,viewport:we,reset:He}}function Ly(i,e,t,n,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,y){return h?new OffscreenCanvas(S,y):oa("canvas")}function b(S,y,I){let $=1;const Y=Te(S);if((Y.width>I||Y.height>I)&&($=I/Math.max(Y.width,Y.height)),$<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor($*Y.width),_e=Math.floor($*Y.height);f===void 0&&(f=g(X,_e));const se=y?g(X,_e):f;return se.width=X,se.height=_e,se.getContext("2d").drawImage(S,0,0,X,_e),Ne("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+X+"x"+_e+")."),se}else return"data"in S&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),S;return S}function m(S){return S.generateMipmaps}function p(S){i.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,y,I,$,Y=!1){if(S!==null){if(i[S]!==void 0)return i[S];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=y;if(y===i.RED&&(I===i.FLOAT&&(X=i.R32F),I===i.HALF_FLOAT&&(X=i.R16F),I===i.UNSIGNED_BYTE&&(X=i.R8)),y===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.R8UI),I===i.UNSIGNED_SHORT&&(X=i.R16UI),I===i.UNSIGNED_INT&&(X=i.R32UI),I===i.BYTE&&(X=i.R8I),I===i.SHORT&&(X=i.R16I),I===i.INT&&(X=i.R32I)),y===i.RG&&(I===i.FLOAT&&(X=i.RG32F),I===i.HALF_FLOAT&&(X=i.RG16F),I===i.UNSIGNED_BYTE&&(X=i.RG8)),y===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RG8UI),I===i.UNSIGNED_SHORT&&(X=i.RG16UI),I===i.UNSIGNED_INT&&(X=i.RG32UI),I===i.BYTE&&(X=i.RG8I),I===i.SHORT&&(X=i.RG16I),I===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RGB8UI),I===i.UNSIGNED_SHORT&&(X=i.RGB16UI),I===i.UNSIGNED_INT&&(X=i.RGB32UI),I===i.BYTE&&(X=i.RGB8I),I===i.SHORT&&(X=i.RGB16I),I===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),I===i.UNSIGNED_INT&&(X=i.RGBA32UI),I===i.BYTE&&(X=i.RGBA8I),I===i.SHORT&&(X=i.RGBA16I),I===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(I===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){const _e=Y?aa:We.getTransfer($);I===i.FLOAT&&(X=i.RGBA32F),I===i.HALF_FLOAT&&(X=i.RGBA16F),I===i.UNSIGNED_BYTE&&(X=_e===Je?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function A(S,y){let I;return S?y===null||y===un||y===as?I=i.DEPTH24_STENCIL8:y===Jt?I=i.DEPTH32F_STENCIL8:y===ss&&(I=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===un||y===as?I=i.DEPTH_COMPONENT24:y===Jt?I=i.DEPTH_COMPONENT32F:y===ss&&(I=i.DEPTH_COMPONENT16),I}function E(S,y){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==St&&S.minFilter!==Rt?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function T(S){const y=S.target;y.removeEventListener("dispose",T),v(y),y.isVideoTexture&&u.delete(y)}function P(S){const y=S.target;y.removeEventListener("dispose",P),G(y)}function v(S){const y=n.get(S);if(y.__webglInit===void 0)return;const I=S.source,$=d.get(I);if($){const Y=$[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&w(S),Object.keys($).length===0&&d.delete(I)}n.remove(S)}function w(S){const y=n.get(S);i.deleteTexture(y.__webglTexture);const I=S.source,$=d.get(I);delete $[y.__cacheKey],o.memory.textures--}function G(S){const y=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Y=0;Y<y.__webglFramebuffer[$].length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[$][Y]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const I=S.textures;for(let $=0,Y=I.length;$<Y;$++){const X=n.get(I[$]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(I[$])}n.remove(S)}let C=0;function U(){C=0}function F(){const S=C;return S>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),C+=1,S}function q(S){const y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function B(S,y){const I=n.get(S);if(S.isVideoTexture&&je(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){const $=S.image;if($===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{j(I,S,y);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+y)}function H(S,y){const I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){j(I,S,y);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+y)}function O(S,y){const I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){j(I,S,y);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+y)}function Q(S,y){const I=n.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&I.__version!==S.version){ee(I,S,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+y)}const K={[_o]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},he={[St]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},fe={[Lu]:i.NEVER,[Bu]:i.ALWAYS,[Uu]:i.LESS,[br]:i.LEQUAL,[Ou]:i.EQUAL,[xr]:i.GEQUAL,[Fu]:i.GREATER,[ku]:i.NOTEQUAL};function me(S,y){if(y.type===Jt&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Rt||y.magFilter===Sa||y.magFilter===gs||y.magFilter===Jn||y.minFilter===Rt||y.minFilter===Sa||y.minFilter===gs||y.minFilter===Jn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,K[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,K[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,K[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,he[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===St||y.minFilter!==gs&&y.minFilter!==Jn||y.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Le(S,y){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",T));const $=y.source;let Y=d.get($);Y===void 0&&(Y={},d.set($,Y));const X=q(y);if(X!==S.__cacheKey){Y[X]===void 0&&(Y[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Y[X].usedTimes++;const _e=Y[S.__cacheKey];_e!==void 0&&(Y[S.__cacheKey].usedTimes--,_e.usedTimes===0&&w(y)),S.__cacheKey=X,S.__webglTexture=Y[X].texture}return I}function ot(S,y,I){return Math.floor(Math.floor(S/I)/y)}function rt(S,y,I,$){const X=S.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,I,$,y.data);else{X.sort((Z,te)=>Z.start-te.start);let _e=0;for(let Z=1;Z<X.length;Z++){const te=X[_e],we=X[Z],Me=te.start+te.count,ge=ot(we.start,y.width,4),He=ot(te.start,y.width,4);we.start<=Me+1&&ge===He&&ot(we.start+we.count-1,y.width,4)===ge?te.count=Math.max(te.count,we.start+we.count-te.start):(++_e,X[_e]=we)}X.length=_e+1;const se=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Z=0,te=X.length;Z<te;Z++){const we=X[Z],Me=Math.floor(we.start/4),ge=Math.ceil(we.count/4),He=Me%y.width,D=Math.floor(Me/y.width),ae=ge,ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,He,D,ae,ne,I,$,y.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function j(S,y,I){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);const Y=Le(S,y),X=y.source;t.bindTexture($,S.__webglTexture,i.TEXTURE0+I);const _e=n.get(X);if(X.version!==_e.__version||Y===!0){t.activeTexture(i.TEXTURE0+I);const se=We.getPrimaries(We.workingColorSpace),Pe=y.colorSpace===Fn?null:We.getPrimaries(y.colorSpace),De=y.colorSpace===Fn||se===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Z=b(y.image,!1,s.maxTextureSize);Z=lt(y,Z);const te=a.convert(y.format,y.colorSpace),we=a.convert(y.type);let Me=M(y.internalFormat,te,we,y.colorSpace,y.isVideoTexture);me($,y);let ge;const He=y.mipmaps,D=y.isVideoTexture!==!0,ae=_e.__version===void 0||Y===!0,ne=X.dataReady,ve=E(y,Z);if(y.isDepthTexture)Me=A(y.format===Qn,y.type),ae&&(D?t.texStorage2D(i.TEXTURE_2D,1,Me,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,Me,Z.width,Z.height,0,te,we,null));else if(y.isDataTexture)if(He.length>0){D&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Me,He[0].width,He[0].height);for(let J=0,W=He.length;J<W;J++)ge=He[J],D?ne&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ge.width,ge.height,te,we,ge.data):t.texImage2D(i.TEXTURE_2D,J,Me,ge.width,ge.height,0,te,we,ge.data);y.generateMipmaps=!1}else D?(ae&&t.texStorage2D(i.TEXTURE_2D,ve,Me,Z.width,Z.height),ne&&rt(y,Z,te,we)):t.texImage2D(i.TEXTURE_2D,0,Me,Z.width,Z.height,0,te,we,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Me,He[0].width,He[0].height,Z.depth);for(let J=0,W=He.length;J<W;J++)if(ge=He[J],y.format!==Qt)if(te!==null)if(D){if(ne)if(y.layerUpdates.size>0){const Ae=Ul(ge.width,ge.height,y.format,y.type);for(const Ie of y.layerUpdates){const ct=ge.data.subarray(Ie*Ae/ge.data.BYTES_PER_ELEMENT,(Ie+1)*Ae/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ie,ge.width,ge.height,1,te,ct)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,Z.depth,te,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Me,ge.width,ge.height,Z.depth,0,ge.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,Z.depth,te,we,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,Me,ge.width,ge.height,Z.depth,0,te,we,ge.data)}else{D&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Me,He[0].width,He[0].height);for(let J=0,W=He.length;J<W;J++)ge=He[J],y.format!==Qt?te!==null?D?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ge.width,ge.height,te,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,J,Me,ge.width,ge.height,0,ge.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ne&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ge.width,ge.height,te,we,ge.data):t.texImage2D(i.TEXTURE_2D,J,Me,ge.width,ge.height,0,te,we,ge.data)}else if(y.isDataArrayTexture)if(D){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Me,Z.width,Z.height,Z.depth),ne)if(y.layerUpdates.size>0){const J=Ul(Z.width,Z.height,y.format,y.type);for(const W of y.layerUpdates){const Ae=Z.data.subarray(W*J/Z.data.BYTES_PER_ELEMENT,(W+1)*J/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,Z.width,Z.height,1,te,we,Ae)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,te,we,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,Z.width,Z.height,Z.depth,0,te,we,Z.data);else if(y.isData3DTexture)D?(ae&&t.texStorage3D(i.TEXTURE_3D,ve,Me,Z.width,Z.height,Z.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,te,we,Z.data)):t.texImage3D(i.TEXTURE_3D,0,Me,Z.width,Z.height,Z.depth,0,te,we,Z.data);else if(y.isFramebufferTexture){if(ae)if(D)t.texStorage2D(i.TEXTURE_2D,ve,Me,Z.width,Z.height);else{let J=Z.width,W=Z.height;for(let Ae=0;Ae<ve;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Me,J,W,0,te,we,null),J>>=1,W>>=1}}else if(He.length>0){if(D&&ae){const J=Te(He[0]);t.texStorage2D(i.TEXTURE_2D,ve,Me,J.width,J.height)}for(let J=0,W=He.length;J<W;J++)ge=He[J],D?ne&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,te,we,ge):t.texImage2D(i.TEXTURE_2D,J,Me,te,we,ge);y.generateMipmaps=!1}else if(D){if(ae){const J=Te(Z);t.texStorage2D(i.TEXTURE_2D,ve,Me,J.width,J.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,we,Z)}else t.texImage2D(i.TEXTURE_2D,0,Me,te,we,Z);m(y)&&p($),_e.__version=X.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function ee(S,y,I){if(y.image.length!==6)return;const $=Le(S,y),Y=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+I);const X=n.get(Y);if(Y.version!==X.__version||$===!0){t.activeTexture(i.TEXTURE0+I);const _e=We.getPrimaries(We.workingColorSpace),se=y.colorSpace===Fn?null:We.getPrimaries(y.colorSpace),Pe=y.colorSpace===Fn||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const De=y.isCompressedTexture||y.image[0].isCompressedTexture,Z=y.image[0]&&y.image[0].isDataTexture,te=[];for(let W=0;W<6;W++)!De&&!Z?te[W]=b(y.image[W],!0,s.maxCubemapSize):te[W]=Z?y.image[W].image:y.image[W],te[W]=lt(y,te[W]);const we=te[0],Me=a.convert(y.format,y.colorSpace),ge=a.convert(y.type),He=M(y.internalFormat,Me,ge,y.colorSpace),D=y.isVideoTexture!==!0,ae=X.__version===void 0||$===!0,ne=Y.dataReady;let ve=E(y,we);me(i.TEXTURE_CUBE_MAP,y);let J;if(De){D&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,He,we.width,we.height);for(let W=0;W<6;W++){J=te[W].mipmaps;for(let Ae=0;Ae<J.length;Ae++){const Ie=J[Ae];y.format!==Qt?Me!==null?D?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,0,0,Ie.width,Ie.height,Me,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,He,Ie.width,Ie.height,0,Ie.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,0,0,Ie.width,Ie.height,Me,ge,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,He,Ie.width,Ie.height,0,Me,ge,Ie.data)}}}else{if(J=y.mipmaps,D&&ae){J.length>0&&ve++;const W=Te(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,He,W.width,W.height)}for(let W=0;W<6;W++)if(Z){D?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,te[W].width,te[W].height,Me,ge,te[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,He,te[W].width,te[W].height,0,Me,ge,te[W].data);for(let Ae=0;Ae<J.length;Ae++){const ct=J[Ae].image[W].image;D?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,0,0,ct.width,ct.height,Me,ge,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,He,ct.width,ct.height,0,Me,ge,ct.data)}}else{D?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Me,ge,te[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,He,Me,ge,te[W]);for(let Ae=0;Ae<J.length;Ae++){const Ie=J[Ae];D?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,0,0,Me,ge,Ie.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,He,Me,ge,Ie.image[W])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),X.__version=Y.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function ie(S,y,I,$,Y,X){const _e=a.convert(I.format,I.colorSpace),se=a.convert(I.type),Pe=M(I.internalFormat,_e,se,I.colorSpace),De=n.get(y),Z=n.get(I);if(Z.__renderTarget=y,!De.__hasExternalTextures){const te=Math.max(1,y.width>>X),we=Math.max(1,y.height>>X);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,X,Pe,te,we,y.depth,0,_e,se,null):t.texImage2D(Y,X,Pe,te,we,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ft(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Y,Z.__webglTexture,0,N(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Y,Z.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(S,y,I){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){const $=y.depthTexture,Y=$&&$.isDepthTexture?$.type:null,X=A(y.stencilBuffer,Y),_e=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(y),X,y.width,y.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(y),X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,S)}else{const $=y.textures;for(let Y=0;Y<$.length;Y++){const X=$[Y],_e=a.convert(X.format,X.colorSpace),se=a.convert(X.type),Pe=M(X.internalFormat,_e,se,X.colorSpace);ft(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(y),Pe,y.width,y.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(y),Pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(S,y,I){const $=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);if(Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,y.depthTexture.addEventListener("dispose",T)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),me(i.TEXTURE_CUBE_MAP,y.depthTexture);const De=a.convert(y.depthTexture.format),Z=a.convert(y.depthTexture.type);let te;y.depthTexture.format===Tn?te=i.DEPTH_COMPONENT24:y.depthTexture.format===Qn&&(te=i.DEPTH24_STENCIL8);for(let we=0;we<6;we++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,te,y.width,y.height,0,De,Z,null)}}else B(y.depthTexture,0);const X=Y.__webglTexture,_e=N(y),se=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,Pe=y.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Tn)ft(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,se,X,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,se,X,0);else if(y.depthTexture.format===Qn)ft(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,se,X,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,se,X,0);else throw new Error("Unknown depthTexture format")}function pe(S){const y=n.get(S),I=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){const $=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Y)};$.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=$}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(I)for(let $=0;$<6;$++)oe(y.__webglFramebuffer[$],S,$);else{const $=S.texture.mipmaps;$&&$.length>0?oe(y.__webglFramebuffer[0],S,0):oe(y.__webglFramebuffer,S,0)}else if(I){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),re(y.__webglDepthbuffer[$],S,!1);else{const Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}else{const $=S.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),re(y.__webglDepthbuffer,S,!1);else{const Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(S,y,I){const $=n.get(S);y!==void 0&&ie($.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&pe(S)}function xe(S){const y=S.texture,I=n.get(S),$=n.get(y);S.addEventListener("dispose",P);const Y=S.textures,X=S.isWebGLCubeRenderTarget===!0,_e=Y.length>1;if(_e||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,o.memory.textures++),X){I.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[se]=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)I.__webglFramebuffer[se][Pe]=i.createFramebuffer()}else I.__webglFramebuffer[se]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)I.__webglFramebuffer[se]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,Pe=Y.length;se<Pe;se++){const De=n.get(Y[se]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ft(S)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let se=0;se<Y.length;se++){const Pe=Y[se];I.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[se]);const De=a.convert(Pe.format,Pe.colorSpace),Z=a.convert(Pe.type),te=M(Pe.internalFormat,De,Z,Pe.colorSpace,S.isXRRenderTarget===!0),we=N(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,te,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,I.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),re(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),me(i.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)ie(I.__webglFramebuffer[se][Pe],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe);else ie(I.__webglFramebuffer[se],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,Pe=Y.length;se<Pe;se++){const De=Y[se],Z=n.get(De);let te=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,Z.__webglTexture),me(te,De),ie(I.__webglFramebuffer,S,De,i.COLOR_ATTACHMENT0+se,te,0),m(De)&&p(te)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),me(se,y),y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)ie(I.__webglFramebuffer[Pe],S,y,i.COLOR_ATTACHMENT0,se,Pe);else ie(I.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,se,0);m(y)&&p(se),t.unbindTexture()}S.depthBuffer&&pe(S)}function $e(S){const y=S.textures;for(let I=0,$=y.length;I<$;I++){const Y=y[I];if(m(Y)){const X=_(S),_e=n.get(Y).__webglTexture;t.bindTexture(X,_e),p(X),t.unbindTexture()}}}const Ye=[],Fe=[];function dt(S){if(S.samples>0){if(ft(S)===!1){const y=S.textures,I=S.width,$=S.height;let Y=i.COLOR_BUFFER_BIT;const X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(S),se=y.length>1;if(se)for(let De=0;De<y.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Pe=S.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let De=0;De<y.length;De++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[De]);const Z=n.get(y[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,I,$,0,0,I,$,Y,i.NEAREST),c===!0&&(Ye.length=0,Fe.length=0,Ye.push(i.COLOR_ATTACHMENT0+De),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ye.push(X),Fe.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let De=0;De<y.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,_e.__webglColorRenderbuffer[De]);const Z=n.get(y[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function N(S){return Math.min(s.maxSamples,S.samples)}function ft(S){const y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function je(S){const y=o.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function lt(S,y){const I=S.colorSpace,$=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==Ui&&I!==Fn&&(We.getTransfer(I)===Je?($!==Qt||Y!==Vt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",I)),y}function Te(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=O,this.setTextureCube=Q,this.rebindTextures=Ue,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Uy(i,e){function t(n,s=Fn){let a;const o=We.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===pr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===hr)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===Jt)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Lc)return i.RGB;if(n===Qt)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===mr)return i.RED;if(n===gr)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===yr)return i.RG_INTEGER;if(n===vr)return i.RGBA_INTEGER;if(n===Ks||n===Zs||n===Js||n===Qs)if(o===Je)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ks)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ks)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Mo||n===So||n===To)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ao)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===Co||n===Ro||n===Po||n===No||n===Do||n===Io)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Eo||n===Co)return o===Je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ro)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Po)return a.COMPRESSED_R11_EAC;if(n===No)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return a.COMPRESSED_RG11_EAC;if(n===Io)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Uo||n===Oo||n===Fo||n===ko||n===Bo||n===zo||n===Ho||n===Go||n===Vo||n===qo||n===Wo||n===Xo||n===$o)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Lo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Yo||n===Ko)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===jo)return o===Je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===Qo||n===er)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===er)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ky{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:Oy,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new pa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class By extends ai{constructor(e,t){super();const n=this;let s=null,a=1,o=null,r="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null;const b=typeof XRWebGLBinding<"u",m=new ky,p={},_=t.getContextAttributes();let M=null,A=null;const E=[],T=[],P=new be;let v=null;const w=new Gt;w.viewport=new ht;const G=new Gt;G.viewport=new ht;const C=[w,G],U=new $h;let F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=E[j];return ee===void 0&&(ee=new Da,E[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=E[j];return ee===void 0&&(ee=new Da,E[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=E[j];return ee===void 0&&(ee=new Da,E[j]=ee),ee.getHandSpace()};function B(j){const ee=T.indexOf(j.inputSource);if(ee===-1)return;const ie=E[ee];ie!==void 0&&(ie.update(j.inputSource,j.frame,l||o),ie.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",O);for(let j=0;j<E.length;j++){const ee=T[j];ee!==null&&(T[j]=null,E[j].disconnect(ee))}F=null,q=null,m.reset();for(const j in p)delete p[j];e.setRenderTarget(M),h=null,d=null,f=null,s=null,A=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,re=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Qn:Tn,re=_.stencil?as:un);const pe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new dn(d.textureWidth,d.textureHeight,{format:Qt,type:Vt,depthTexture:new rs(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new dn(h.framebufferWidth,h.framebufferHeight,{format:Qt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(r),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(j){for(let ee=0;ee<j.removed.length;ee++){const ie=j.removed[ee],re=T.indexOf(ie);re>=0&&(T[re]=null,E[re].disconnect(ie))}for(let ee=0;ee<j.added.length;ee++){const ie=j.added[ee];let re=T.indexOf(ie);if(re===-1){for(let pe=0;pe<E.length;pe++)if(pe>=T.length){T.push(ie),re=pe;break}else if(T[pe]===null){T[pe]=ie,re=pe;break}if(re===-1)break}const oe=E[re];oe&&oe.connect(ie)}}const Q=new R,K=new R;function he(j,ee,ie){Q.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(ie.matrixWorld);const re=Q.distanceTo(K),oe=ee.projectionMatrix.elements,pe=ie.projectionMatrix.elements,Ue=oe[14]/(oe[10]-1),xe=oe[14]/(oe[10]+1),$e=(oe[9]+1)/oe[5],Ye=(oe[9]-1)/oe[5],Fe=(oe[8]-1)/oe[0],dt=(pe[8]+1)/pe[0],N=Ue*Fe,ft=Ue*dt,je=re/(-Fe+dt),lt=je*-Fe;if(ee.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(lt),j.translateZ(je),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),oe[10]===-1)j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Te=Ue+je,S=xe+je,y=N-lt,I=ft+(re-lt),$=$e*xe/S*Te,Y=Ye*xe/S*Te;j.projectionMatrix.makePerspective(y,I,$,Y,Te,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function fe(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ee=j.near,ie=j.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),U.near=G.near=w.near=ee,U.far=G.far=w.far=ie,(F!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,q=U.far),U.layers.mask=j.layers.mask|6,w.layers.mask=U.layers.mask&-5,G.layers.mask=U.layers.mask&-3;const re=j.parent,oe=U.cameras;fe(U,re);for(let pe=0;pe<oe.length;pe++)fe(oe[pe],re);oe.length===2?he(U,w,G):U.projectionMatrix.copy(w.projectionMatrix),me(j,U,re)};function me(j,ee,ie){ie===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=tr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let Le=null;function ot(j,ee){if(u=ee.getViewerPose(l||o),g=ee,u!==null){const ie=u.views;h!==null&&(e.setRenderTargetFramebuffer(A,h.framebuffer),e.setRenderTarget(A));let re=!1;ie.length!==U.cameras.length&&(U.cameras.length=0,re=!0);for(let xe=0;xe<ie.length;xe++){const $e=ie[xe];let Ye=null;if(h!==null)Ye=h.getViewport($e);else{const dt=f.getViewSubImage(d,$e);Ye=dt.viewport,xe===0&&(e.setRenderTargetTextures(A,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(A))}let Fe=C[xe];Fe===void 0&&(Fe=new Gt,Fe.layers.enable(xe),Fe.viewport=new ht,C[xe]=Fe),Fe.matrix.fromArray($e.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray($e.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),xe===0&&(U.matrix.copy(Fe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),re===!0&&U.cameras.push(Fe)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();const xe=f.getDepthInformation(ie[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(oe&&oe.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let xe=0;xe<ie.length;xe++){const $e=ie[xe].camera;if($e){let Ye=p[$e];Ye||(Ye=new Wc,p[$e]=Ye);const Fe=f.getCameraImage($e);Ye.sourceTexture=Fe}}}}for(let ie=0;ie<E.length;ie++){const re=T[ie],oe=E[ie];re!==null&&oe!==void 0&&oe.update(re,ee,l||o)}Le&&Le(j,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const rt=new Jc;rt.setAnimationLoop(ot),this.setAnimationLoop=function(j){Le=j},this.dispose=function(){}}}const Yn=new hn,zy=new Qe;function Hy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,A){p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),f(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,A)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),b(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),M=_.envMap,A=_.envMapRotation;M&&(m.envMap.value=M,Yn.copy(A),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Yn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gy(i,e,t,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const A=M.program;n.uniformBlockBinding(_,A)}function l(_,M){let A=s[_.id];A===void 0&&(g(_),A=u(_),s[_.id]=A,_.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(_,E);const T=e.render.frame;a[_.id]!==T&&(d(_),a[_.id]=T)}function u(_){const M=f();_.__bindingPointIndex=M;const A=i.createBuffer(),E=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,A),A}function f(){for(let _=0;_<r;_++)if(o.indexOf(_)===-1)return o.push(_),_;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=s[_.id],A=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,P=A.length;T<P;T++){const v=Array.isArray(A[T])?A[T]:[A[T]];for(let w=0,G=v.length;w<G;w++){const C=v[w];if(h(C,T,w,E)===!0){const U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let B=0;B<F.length;B++){const H=F[B],O=b(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+q,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,q),q+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,A,E){const T=_.value,P=M+"_"+A;if(E[P]===void 0)return typeof T=="number"||typeof T=="boolean"?E[P]=T:E[P]=T.clone(),!0;{const v=E[P];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return E[P]=T,!0}else if(v.equals(T)===!1)return v.copy(T),!0}return!1}function g(_){const M=_.uniforms;let A=0;const E=16;for(let P=0,v=M.length;P<v;P++){const w=Array.isArray(M[P])?M[P]:[M[P]];for(let G=0,C=w.length;G<C;G++){const U=w[G],F=Array.isArray(U.value)?U.value:[U.value];for(let q=0,B=F.length;q<B;q++){const H=F[q],O=b(H),Q=A%E,K=Q%O.boundary,he=Q+K;A+=K,he!==0&&E-he<O.storage&&(A+=E-he),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=A,A+=O.storage}}}const T=A%E;return T>0&&(A+=E-T),_.__size=A,_.__cache={},this}function b(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const A=o.indexOf(M.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},a={}}return{bind:c,update:l,dispose:p}}const Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let sn=null;function qy(){return sn===null&&(sn=new Hc(Vy,16,16,Li,Sn),sn.name="DFG_LUT",sn.minFilter=Rt,sn.magFilter=Rt,sn.wrapS=wn,sn.wrapT=wn,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}class Wy{constructor(e={}){const{canvas:t=Hu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Vt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const b=h,m=new Set([vr,yr,gr]),p=new Set([Vt,un,ss,as,pr,fr]),_=new Uint32Array(4),M=new Int32Array(4);let A=null,E=null;const T=[],P=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let G=!1;this._outputColorSpace=Wt;let C=0,U=0,F=null,q=-1,B=null;const H=new ht,O=new ht;let Q=null;const K=new Ve(0);let he=0,fe=t.width,me=t.height,Le=1,ot=null,rt=null;const j=new ht(0,0,fe,me),ee=new ht(0,0,fe,me);let ie=!1;const re=new Mr;let oe=!1,pe=!1;const Ue=new Qe,xe=new R,$e=new ht,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function dt(){return F===null?Le:1}let N=n;function ft(x,L){return t.getContext(x,L)}try{const x={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ur}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ct,!1),N===null){const L="webgl2";if(N=ft(L,x),N===null)throw ft(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw qe("WebGLRenderer: "+x.message),x}let je,lt,Te,S,y,I,$,Y,X,_e,se,Pe,De,Z,te,we,Me,ge,He,D,ae,ne,ve;function J(){je=new Wm(N),je.init(),ae=new Uy(N,je),lt=new Fm(N,je,e,ae),Te=new Iy(N,je),lt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),S=new jm(N),y=new by,I=new Ly(N,je,Te,y,lt,ae,S),$=new qm(w),Y=new Jh(N),ne=new Um(N,Y),X=new Xm(N,Y,S,ne),_e=new Km(N,X,Y,ne,S),ge=new Ym(N,lt,I),te=new km(y),se=new vy(w,$,je,lt,ne,te),Pe=new Hy(w,y),De=new _y,Z=new Ey(je),Me=new Lm(w,$,Te,_e,g,c),we=new Dy(w,_e,lt),ve=new Gy(N,S,lt,Te),He=new Om(N,je,S),D=new $m(N,je,S),S.programs=se.programs,w.capabilities=lt,w.extensions=je,w.properties=y,w.renderLists=De,w.shadowMap=we,w.state=Te,w.info=S}J(),b!==Vt&&(v=new Jm(b,t.width,t.height,s,a));const W=new By(w,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=je.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=je.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(x){x!==void 0&&(Le=x,this.setSize(fe,me,!1))},this.getSize=function(x){return x.set(fe,me)},this.setSize=function(x,L,V=!0){if(W.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=x,me=L,t.width=Math.floor(x*Le),t.height=Math.floor(L*Le),V===!0&&(t.style.width=x+"px",t.style.height=L+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(fe*Le,me*Le).floor()},this.setDrawingBufferSize=function(x,L,V){fe=x,me=L,Le=V,t.width=Math.floor(x*V),t.height=Math.floor(L*V),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(b===Vt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(H)},this.getViewport=function(x){return x.copy(j)},this.setViewport=function(x,L,V,z){x.isVector4?j.set(x.x,x.y,x.z,x.w):j.set(x,L,V,z),Te.viewport(H.copy(j).multiplyScalar(Le).round())},this.getScissor=function(x){return x.copy(ee)},this.setScissor=function(x,L,V,z){x.isVector4?ee.set(x.x,x.y,x.z,x.w):ee.set(x,L,V,z),Te.scissor(O.copy(ee).multiplyScalar(Le).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(x){Te.setScissorTest(ie=x)},this.setOpaqueSort=function(x){ot=x},this.setTransparentSort=function(x){rt=x},this.getClearColor=function(x){return x.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,V=!0){let z=0;if(x){let k=!1;if(F!==null){const de=F.texture.format;k=m.has(de)}if(k){const de=F.texture.type,ye=p.has(de),ue=Me.getClearColor(),Se=Me.getClearAlpha(),Ce=ue.r,Oe=ue.g,Ge=ue.b;ye?(_[0]=Ce,_[1]=Oe,_[2]=Ge,_[3]=Se,N.clearBufferuiv(N.COLOR,0,_)):(M[0]=Ce,M[1]=Oe,M[2]=Ge,M[3]=Se,N.clearBufferiv(N.COLOR,0,M))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT),V&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),Me.dispose(),De.dispose(),Z.dispose(),y.dispose(),$.dispose(),_e.dispose(),ne.dispose(),ve.dispose(),se.dispose(),W.dispose(),W.removeEventListener("sessionstart",Or),W.removeEventListener("sessionend",Fr),Gn.stop()};function Ae(x){x.preventDefault(),il("WebGLRenderer: Context Lost."),G=!0}function Ie(){il("WebGLRenderer: Context Restored."),G=!1;const x=S.autoReset,L=we.enabled,V=we.autoUpdate,z=we.needsUpdate,k=we.type;J(),S.autoReset=x,we.enabled=L,we.autoUpdate=V,we.needsUpdate=z,we.type=k}function ct(x){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ke(x){const L=x.target;L.removeEventListener("dispose",Ke),fn(L)}function fn(x){mn(x),y.remove(x)}function mn(x){const L=y.get(x).programs;L!==void 0&&(L.forEach(function(V){se.releaseProgram(V)}),x.isShaderMaterial&&se.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,V,z,k,de){L===null&&(L=Ye);const ye=k.isMesh&&k.matrixWorld.determinant()<0,ue=Md(x,L,V,z,k);Te.setMaterial(z,ye);let Se=V.index,Ce=1;if(z.wireframe===!0){if(Se=X.getWireframeAttribute(V),Se===void 0)return;Ce=2}const Oe=V.drawRange,Ge=V.attributes.position;let Re=Oe.start*Ce,et=(Oe.start+Oe.count)*Ce;de!==null&&(Re=Math.max(Re,de.start*Ce),et=Math.min(et,(de.start+de.count)*Ce)),Se!==null?(Re=Math.max(Re,0),et=Math.min(et,Se.count)):Ge!=null&&(Re=Math.max(Re,0),et=Math.min(et,Ge.count));const pt=et-Re;if(pt<0||pt===1/0)return;ne.setup(k,z,ue,V,Se);let ut,tt=He;if(Se!==null&&(ut=Y.get(Se),tt=D,tt.setIndex(ut)),k.isMesh)z.wireframe===!0?(Te.setLineWidth(z.wireframeLinewidth*dt()),tt.setMode(N.LINES)):tt.setMode(N.TRIANGLES);else if(k.isLine){let Tt=z.linewidth;Tt===void 0&&(Tt=1),Te.setLineWidth(Tt*dt()),k.isLineSegments?tt.setMode(N.LINES):k.isLineLoop?tt.setMode(N.LINE_LOOP):tt.setMode(N.LINE_STRIP)}else k.isPoints?tt.setMode(N.POINTS):k.isSprite&&tt.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ra("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))tt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Tt=k._multiDrawStarts,Ee=k._multiDrawCounts,Ft=k._multiDrawCount,Xe=Se?Y.get(Se).bytesPerElement:1,Xt=y.get(z).currentProgram.getUniforms();for(let tn=0;tn<Ft;tn++)Xt.setValue(N,"_gl_DrawID",tn),tt.render(Tt[tn]/Xe,Ee[tn])}else if(k.isInstancedMesh)tt.renderInstances(Re,pt,k.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Tt);tt.renderInstances(Re,pt,Ee)}else tt.render(Re,pt)};function Ur(x,L,V){x.transparent===!0&&x.side===on&&x.forceSinglePass===!1?(x.side=Ot,x.needsUpdate=!0,ms(x,L,V),x.side=zn,x.needsUpdate=!0,ms(x,L,V),x.side=on):ms(x,L,V)}this.compile=function(x,L,V=null){V===null&&(V=x),E=Z.get(V),E.init(L),P.push(E),V.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),x!==V&&x.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights();const z=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const de=k.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){const ue=de[ye];Ur(ue,V,k),z.add(ue)}else Ur(de,V,k),z.add(de)}),E=P.pop(),z},this.compileAsync=function(x,L,V=null){const z=this.compile(x,L,V);return new Promise(k=>{function de(){if(z.forEach(function(ye){y.get(ye).currentProgram.isReady()&&z.delete(ye)}),z.size===0){k(x);return}setTimeout(de,10)}je.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let va=null;function Ad(x){va&&va(x)}function Or(){Gn.stop()}function Fr(){Gn.start()}const Gn=new Jc;Gn.setAnimationLoop(Ad),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(x){va=x,W.setAnimationLoop(x),x===null?Gn.stop():Gn.start()},W.addEventListener("sessionstart",Or),W.addEventListener("sessionend",Fr),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;const V=W.enabled===!0&&W.isPresenting===!0,z=v!==null&&(F===null||V)&&v.begin(w,F);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,L,F),E=Z.get(x,P.length),E.init(L),P.push(E),Ue.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),re.setFromProjectionMatrix(Ue,rn,L.reversedDepth),pe=this.localClippingEnabled,oe=te.init(this.clippingPlanes,pe),A=De.get(x,T.length),A.init(),T.push(A),W.enabled===!0&&W.isPresenting===!0){const ye=w.xr.getDepthSensingMesh();ye!==null&&ba(ye,L,-1/0,w.sortObjects)}ba(x,L,0,w.sortObjects),A.finish(),w.sortObjects===!0&&A.sort(ot,rt),Fe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Fe&&Me.addToRenderList(A,x),this.info.render.frame++,oe===!0&&te.beginShadows();const k=E.state.shadowsArray;if(we.render(k,x,L),oe===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(z&&v.hasRenderPass())===!1){const ye=A.opaque,ue=A.transmissive;if(E.setupLights(),L.isArrayCamera){const Se=L.cameras;if(ue.length>0)for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const Ge=Se[Ce];Br(ye,ue,x,Ge)}Fe&&Me.render(x);for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const Ge=Se[Ce];kr(A,x,Ge,Ge.viewport)}}else ue.length>0&&Br(ye,ue,x,L),Fe&&Me.render(x),kr(A,x,L)}F!==null&&U===0&&(I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F)),z&&v.end(w),x.isScene===!0&&x.onAfterRender(w,x,L),ne.resetDefaultState(),q=-1,B=null,P.pop(),P.length>0?(E=P[P.length-1],oe===!0&&te.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,T.pop(),T.length>0?A=T[T.length-1]:A=null};function ba(x,L,V,z){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||re.intersectsSprite(x)){z&&$e.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ue);const ye=_e.update(x),ue=x.material;ue.visible&&A.push(x,ye,ue,V,$e.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||re.intersectsObject(x))){const ye=_e.update(x),ue=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),$e.copy(x.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),$e.copy(ye.boundingSphere.center)),$e.applyMatrix4(x.matrixWorld).applyMatrix4(Ue)),Array.isArray(ue)){const Se=ye.groups;for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const Ge=Se[Ce],Re=ue[Ge.materialIndex];Re&&Re.visible&&A.push(x,ye,Re,V,$e.z,Ge)}}else ue.visible&&A.push(x,ye,ue,V,$e.z,null)}}const de=x.children;for(let ye=0,ue=de.length;ye<ue;ye++)ba(de[ye],L,V,z)}function kr(x,L,V,z){const{opaque:k,transmissive:de,transparent:ye}=x;E.setupLightsView(V),oe===!0&&te.setGlobalState(w.clippingPlanes,V),z&&Te.viewport(H.copy(z)),k.length>0&&fs(k,L,V),de.length>0&&fs(de,L,V),ye.length>0&&fs(ye,L,V),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Br(x,L,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){const Re=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new dn(1,1,{generateMipmaps:!0,type:Re?Sn:Vt,minFilter:Jn,samples:Math.max(4,lt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace})}const de=E.state.transmissionRenderTarget[z.id],ye=z.viewport||H;de.setSize(ye.z*w.transmissionResolutionScale,ye.w*w.transmissionResolutionScale);const ue=w.getRenderTarget(),Se=w.getActiveCubeFace(),Ce=w.getActiveMipmapLevel();w.setRenderTarget(de),w.getClearColor(K),he=w.getClearAlpha(),he<1&&w.setClearColor(16777215,.5),w.clear(),Fe&&Me.render(V);const Oe=w.toneMapping;w.toneMapping=cn;const Ge=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),oe===!0&&te.setGlobalState(w.clippingPlanes,z),fs(x,V,z),I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de),je.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let et=0,pt=L.length;et<pt;et++){const ut=L[et],{object:tt,geometry:Tt,material:Ee,group:Ft}=ut;if(Ee.side===on&&tt.layers.test(z.layers)){const Xe=Ee.side;Ee.side=Ot,Ee.needsUpdate=!0,zr(tt,V,z,Tt,Ee,Ft),Ee.side=Xe,Ee.needsUpdate=!0,Re=!0}}Re===!0&&(I.updateMultisampleRenderTarget(de),I.updateRenderTargetMipmap(de))}w.setRenderTarget(ue,Se,Ce),w.setClearColor(K,he),Ge!==void 0&&(z.viewport=Ge),w.toneMapping=Oe}function fs(x,L,V){const z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,de=x.length;k<de;k++){const ye=x[k],{object:ue,geometry:Se,group:Ce}=ye;let Oe=ye.material;Oe.allowOverride===!0&&z!==null&&(Oe=z),ue.layers.test(V.layers)&&zr(ue,L,V,Se,Oe,Ce)}}function zr(x,L,V,z,k,de){x.onBeforeRender(w,L,V,z,k,de),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(w,L,V,z,x,de),k.transparent===!0&&k.side===on&&k.forceSinglePass===!1?(k.side=Ot,k.needsUpdate=!0,w.renderBufferDirect(V,L,z,k,x,de),k.side=zn,k.needsUpdate=!0,w.renderBufferDirect(V,L,z,k,x,de),k.side=on):w.renderBufferDirect(V,L,z,k,x,de),x.onAfterRender(w,L,V,z,k,de)}function ms(x,L,V){L.isScene!==!0&&(L=Ye);const z=y.get(x),k=E.state.lights,de=E.state.shadowsArray,ye=k.state.version,ue=se.getParameters(x,k.state,de,L,V),Se=se.getProgramCacheKey(ue);let Ce=z.programs;z.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;const Oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;z.envMap=$.get(x.envMap||z.environment,Oe),z.envMapRotation=z.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Ce===void 0&&(x.addEventListener("dispose",Ke),Ce=new Map,z.programs=Ce);let Ge=Ce.get(Se);if(Ge!==void 0){if(z.currentProgram===Ge&&z.lightsStateVersion===ye)return Gr(x,ue),Ge}else ue.uniforms=se.getUniforms(x),x.onBeforeCompile(ue,w),Ge=se.acquireProgram(ue,Se),Ce.set(Se,Ge),z.uniforms=ue.uniforms;const Re=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Re.clippingPlanes=te.uniform),Gr(x,ue),z.needsLights=Td(x),z.lightsStateVersion=ye,z.needsLights&&(Re.ambientLightColor.value=k.state.ambient,Re.lightProbe.value=k.state.probe,Re.directionalLights.value=k.state.directional,Re.directionalLightShadows.value=k.state.directionalShadow,Re.spotLights.value=k.state.spot,Re.spotLightShadows.value=k.state.spotShadow,Re.rectAreaLights.value=k.state.rectArea,Re.ltc_1.value=k.state.rectAreaLTC1,Re.ltc_2.value=k.state.rectAreaLTC2,Re.pointLights.value=k.state.point,Re.pointLightShadows.value=k.state.pointShadow,Re.hemisphereLights.value=k.state.hemi,Re.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Re.spotLightMatrix.value=k.state.spotLightMatrix,Re.spotLightMap.value=k.state.spotLightMap,Re.pointShadowMatrix.value=k.state.pointShadowMatrix),z.currentProgram=Ge,z.uniformsList=null,Ge}function Hr(x){if(x.uniformsList===null){const L=x.currentProgram.getUniforms();x.uniformsList=ta.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Gr(x,L){const V=y.get(x);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Md(x,L,V,z,k){L.isScene!==!0&&(L=Ye),I.resetTextureUnits();const de=L.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ue=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ui,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ce=$.get(z.envMap||ye,Se),Oe=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color;let ut=cn;z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ut=w.toneMapping);const tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Tt=tt!==void 0?tt.length:0,Ee=y.get(z),Ft=E.state.lights;if(oe===!0&&(pe===!0||x!==B)){const xt=x===B&&z.id===q;te.setState(z,x,xt)}let Xe=!1;z.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Ft.state.version||Ee.outputColorSpace!==ue||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==Ce||z.fog===!0&&Ee.fog!==de||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==te.numPlanes||Ee.numIntersection!==te.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==Ge||Ee.morphTargets!==Re||Ee.morphNormals!==et||Ee.morphColors!==pt||Ee.toneMapping!==ut||Ee.morphTargetsCount!==Tt)&&(Xe=!0):(Xe=!0,Ee.__version=z.version);let Xt=Ee.currentProgram;Xe===!0&&(Xt=ms(z,L,k));let tn=!1,Vn=!1,ci=!1;const it=Xt.getUniforms(),At=Ee.uniforms;if(Te.useProgram(Xt.program)&&(tn=!0,Vn=!0,ci=!0),z.id!==q&&(q=z.id,Vn=!0),tn||B!==x){Te.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",x.projectionMatrix),it.setValue(N,"viewMatrix",x.matrixWorldInverse);const Rn=it.map.cameraPosition;Rn!==void 0&&Rn.setValue(N,xe.setFromMatrixPosition(x.matrixWorld)),lt.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),B!==x&&(B=x,Vn=!0,ci=!0)}if(Ee.needsLights&&(Ft.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",Ft.state.directionalShadowMap,I),Ft.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",Ft.state.spotShadowMap,I),Ft.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",Ft.state.pointShadowMap,I)),k.isSkinnedMesh){it.setOptional(N,k,"bindMatrix"),it.setOptional(N,k,"bindMatrixInverse");const xt=k.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),it.setValue(N,"boneTexture",xt.boneTexture,I))}k.isBatchedMesh&&(it.setOptional(N,k,"batchingTexture"),it.setValue(N,"batchingTexture",k._matricesTexture,I),it.setOptional(N,k,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",k._indirectTexture,I),it.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",k._colorsTexture,I));const Cn=V.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ge.update(k,V,Xt),(Vn||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,it.setValue(N,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(At.envMapIntensity.value=L.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=qy()),Vn&&(it.setValue(N,"toneMappingExposure",w.toneMappingExposure),Ee.needsLights&&Sd(At,ci),de&&z.fog===!0&&Pe.refreshFogUniforms(At,de),Pe.refreshMaterialUniforms(At,z,Le,me,E.state.transmissionRenderTarget[x.id]),ta.upload(N,Hr(Ee),At,I)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ta.upload(N,Hr(Ee),At,I),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(N,"center",k.center),it.setValue(N,"modelViewMatrix",k.modelViewMatrix),it.setValue(N,"normalMatrix",k.normalMatrix),it.setValue(N,"modelMatrix",k.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const xt=z.uniformsGroups;for(let Rn=0,di=xt.length;Rn<di;Rn++){const Vr=xt[Rn];ve.update(Vr,Xt),ve.bind(Vr,Xt)}}return Xt}function Sd(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Td(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(x,L,V){const z=y.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),y.get(x.texture).__webglTexture=L,y.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){const V=y.get(x);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0};const Ed=N.createFramebuffer();this.setRenderTarget=function(x,L=0,V=0){F=x,C=L,U=V;let z=null,k=!1,de=!1;if(x){const ue=y.get(x);if(ue.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(N.FRAMEBUFFER,ue.__webglFramebuffer),H.copy(x.viewport),O.copy(x.scissor),Q=x.scissorTest,Te.viewport(H),Te.scissor(O),Te.setScissorTest(Q),q=-1;return}else if(ue.__webglFramebuffer===void 0)I.setupRenderTarget(x);else if(ue.__hasExternalTextures)I.rebindTextures(x,y.get(x.texture).__webglTexture,y.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Oe=x.depthTexture;if(ue.__boundDepthTexture!==Oe){if(Oe!==null&&y.has(Oe)&&(x.width!==Oe.image.width||x.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(x)}}const Se=x.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);const Ce=y.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ce[L])?z=Ce[L][V]:z=Ce[L],k=!0):x.samples>0&&I.useMultisampledRTT(x)===!1?z=y.get(x).__webglMultisampledFramebuffer:Array.isArray(Ce)?z=Ce[V]:z=Ce,H.copy(x.viewport),O.copy(x.scissor),Q=x.scissorTest}else H.copy(j).multiplyScalar(Le).floor(),O.copy(ee).multiplyScalar(Le).floor(),Q=ie;if(V!==0&&(z=Ed),Te.bindFramebuffer(N.FRAMEBUFFER,z)&&Te.drawBuffers(x,z),Te.viewport(H),Te.scissor(O),Te.setScissorTest(Q),k){const ue=y.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,V)}else if(de){const ue=L;for(let Se=0;Se<x.textures.length;Se++){const Ce=y.get(x.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,V,ue)}}else if(x!==null&&V!==0){const ue=y.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ue.__webglTexture,V)}q=-1},this.readRenderTargetPixels=function(x,L,V,z,k,de,ye,ue=0){if(!(x&&x.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=y.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){Te.bindFramebuffer(N.FRAMEBUFFER,Se);try{const Ce=x.textures[ue],Oe=Ce.format,Ge=Ce.type;if(x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue),!lt.textureFormatReadable(Oe)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Ge)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-z&&V>=0&&V<=x.height-k&&N.readPixels(L,V,z,k,ae.convert(Oe),ae.convert(Ge),de)}finally{const Ce=F!==null?y.get(F).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(x,L,V,z,k,de,ye,ue=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=y.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se)if(L>=0&&L<=x.width-z&&V>=0&&V<=x.height-k){Te.bindFramebuffer(N.FRAMEBUFFER,Se);const Ce=x.textures[ue],Oe=Ce.format,Ge=Ce.type;if(x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ue),!lt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Re),N.bufferData(N.PIXEL_PACK_BUFFER,de.byteLength,N.STREAM_READ),N.readPixels(L,V,z,k,ae.convert(Oe),ae.convert(Ge),0);const et=F!==null?y.get(F).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,et);const pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gu(N,pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Re),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,de),N.deleteBuffer(Re),N.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,V=0){const z=Math.pow(2,-V),k=Math.floor(x.image.width*z),de=Math.floor(x.image.height*z),ye=L!==null?L.x:0,ue=L!==null?L.y:0;I.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,ye,ue,k,de),Te.unbindTexture()};const Cd=N.createFramebuffer(),Rd=N.createFramebuffer();this.copyTextureToTexture=function(x,L,V=null,z=null,k=0,de=0){let ye,ue,Se,Ce,Oe,Ge,Re,et,pt;const ut=x.isCompressedTexture?x.mipmaps[de]:x.image;if(V!==null)ye=V.max.x-V.min.x,ue=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,Oe=V.min.y,Ge=V.isBox3?V.min.z:0;else{const At=Math.pow(2,-k);ye=Math.floor(ut.width*At),ue=Math.floor(ut.height*At),x.isDataArrayTexture?Se=ut.depth:x.isData3DTexture?Se=Math.floor(ut.depth*At):Se=1,Ce=0,Oe=0,Ge=0}z!==null?(Re=z.x,et=z.y,pt=z.z):(Re=0,et=0,pt=0);const tt=ae.convert(L.format),Tt=ae.convert(L.type);let Ee;L.isData3DTexture?(I.setTexture3D(L,0),Ee=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(I.setTexture2DArray(L,0),Ee=N.TEXTURE_2D_ARRAY):(I.setTexture2D(L,0),Ee=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);const Ft=N.getParameter(N.UNPACK_ROW_LENGTH),Xe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xt=N.getParameter(N.UNPACK_SKIP_PIXELS),tn=N.getParameter(N.UNPACK_SKIP_ROWS),Vn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ce),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);const ci=x.isDataArrayTexture||x.isData3DTexture,it=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){const At=y.get(x),Cn=y.get(L),xt=y.get(At.__renderTarget),Rn=y.get(Cn.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,xt.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let di=0;di<Se;di++)ci&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,y.get(x).__webglTexture,k,Ge+di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,y.get(L).__webglTexture,de,pt+di)),N.blitFramebuffer(Ce,Oe,ye,ue,Re,et,ye,ue,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||y.has(x)){const At=y.get(x),Cn=y.get(L);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Cd),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rd);for(let xt=0;xt<Se;xt++)ci?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,k,Ge+xt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,k),it?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Cn.__webglTexture,de,pt+xt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Cn.__webglTexture,de),k!==0?N.blitFramebuffer(Ce,Oe,ye,ue,Re,et,ye,ue,N.COLOR_BUFFER_BIT,N.NEAREST):it?N.copyTexSubImage3D(Ee,de,Re,et,pt+xt,Ce,Oe,ye,ue):N.copyTexSubImage2D(Ee,de,Re,et,Ce,Oe,ye,ue);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else it?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Ee,de,Re,et,pt,ye,ue,Se,tt,Tt,ut.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,de,Re,et,pt,ye,ue,Se,tt,ut.data):N.texSubImage3D(Ee,de,Re,et,pt,ye,ue,Se,tt,Tt,ut):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,de,Re,et,ye,ue,tt,Tt,ut.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,de,Re,et,ut.width,ut.height,tt,ut.data):N.texSubImage2D(N.TEXTURE_2D,de,Re,et,ye,ue,tt,Tt,ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ft),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vn),de===0&&L.generateMipmaps&&N.generateMipmap(Ee),Te.unbindTexture()},this.initRenderTarget=function(x){y.get(x).__webglFramebuffer===void 0&&I.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?I.setTextureCube(x,0):x.isData3DTexture?I.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?I.setTexture2DArray(x,0):I.setTexture2D(x,0),Te.unbindTexture()},this.resetState=function(){C=0,U=0,F=null,Te.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}const ac={type:"change"},Nr={type:"start"},sd={type:"end"},Ws=new hs,oc=new On,Xy=Math.cos(70*Wu.DEG2RAD),gt=new R,It=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oo=1e-6;class $y extends Kh{constructor(e,t=null){super(e,t),this.state=nt.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Hn,this._lastTargetPosition=new R,this._quat=new Hn().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ll,this._sphericalDelta=new Ll,this._scale=1,this._panOffset=new R,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new R,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yy.bind(this),this._onPointerDown=jy.bind(this),this._onPointerUp=Ky.bind(this),this._onContextMenu=iv.bind(this),this._onMouseWheel=Qy.bind(this),this._onKeyDown=ev.bind(this),this._onTouchStart=tv.bind(this),this._onTouchMove=nv.bind(this),this._onMouseDown=Zy.bind(this),this._onMouseMove=Jy.bind(this),this._interceptControlDown=sv.bind(this),this._interceptControlUp=av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ac),this.update(),this.state=nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;gt.copy(t).sub(this.target),gt.applyQuaternion(this._quat),this._spherical.setFromVector3(gt),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=It:n>Math.PI&&(n-=It),s<-Math.PI?s+=It:s>Math.PI&&(s-=It),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(gt.setFromSpherical(this._spherical),gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=gt.length();o=this._clampDistance(r*this._scale);const c=r-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const r=new R(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ws.origin.copy(this.object.position),Ws.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ws.direction))<Xy?this.object.lookAt(this.target):(oc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ws.intersectPlane(oc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>oo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oo||this._lastTargetPosition.distanceToSquared(this.target)>oo?(this.dispatchEvent(ac),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?It/60*this.autoRotateSpeed*e:It/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gt.setFromMatrixColumn(t,0),gt.multiplyScalar(-e),this._panOffset.add(gt)}_panUp(e,t){this.screenSpacePanning===!0?gt.setFromMatrixColumn(t,1):(gt.setFromMatrixColumn(t,0),gt.crossVectors(this.object.up,gt)),gt.multiplyScalar(e),this._panOffset.add(gt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;gt.copy(s).sub(this.target);let a=gt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,a=t-n.top,o=n.width,r=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(It*this._rotateDelta.x/t.clientHeight),this._rotateUp(It*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(It*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-It*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(It*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-It*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(It*this._rotateDelta.x/t.clientHeight),this._rotateUp(It*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function jy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ky(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sd),this.state=nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Zy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=nt.DOLLY;break;case Ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nt.ROTATE}break;case Ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(Nr)}function Jy(i){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Qy(i){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(i.preventDefault(),this.dispatchEvent(Nr),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sd))}function ev(i){this.enabled!==!1&&this._handleKeyDown(i)}function tv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=nt.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=nt.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(Nr)}function nv(i){switch(this._trackPointer(i),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=nt.NONE}}function iv(i){this.enabled!==!1&&i.preventDefault()}function sv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function av(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Kt,Ze,ti,Mt,is=null,ga=!1,ad;const Dr=[],ls=[];let ei=null,Ir=null,ln;const rc=new jh,na=new be(-9999,-9999);function ov(){const i=document.getElementById("three-canvas-container");!i||Kt||(ga=!0,ad=new Yh,cv(i),dv(),uv(i),hv(),pv(),fv(),gv(i),Lr())}function rv(){ga=!1,is&&(cancelAnimationFrame(is),is=null)}function lv(){Kt&&(ga=!0,is||Lr())}function cv(i){Kt=new Wy({antialias:!0,alpha:!1}),Kt.setPixelRatio(Math.min(window.devicePixelRatio,2)),Kt.setClearColor(396567,1),Kt.setSize(i.clientWidth,i.clientHeight),i.appendChild(Kt.domElement),new ResizeObserver(()=>{Kt&&(Kt.setSize(i.clientWidth,i.clientHeight),ti.aspect=i.clientWidth/i.clientHeight,ti.updateProjectionMatrix())}).observe(i)}function dv(){Ze=new ah,Ze.background=new Ve(396567),Ze.fog=new Ar(396567,.012)}function uv(i){ti=new Gt(55,i.clientWidth/i.clientHeight,.1,120),ti.position.set(0,4,18),Mt=new $y(ti,Kt.domElement),Mt.enableDamping=!0,Mt.dampingFactor=.07,Mt.autoRotate=!0,Mt.autoRotateSpeed=.4,Mt.minDistance=5,Mt.maxDistance=28,Mt.target.set(0,0,0),Mt.update()}function hv(){Ze.add(new Wh(1122884,1.4));const i=new Gs(4906624,2.2,35);i.position.set(6,5,7),Ze.add(i);const e=new Gs(2282478,1.4,28);e.position.set(-6,-3,6),Ze.add(e);const t=new Gs(16498468,.9,20);t.position.set(1,-6,-4),Ze.add(t);const n=new qh(16777215,.25);n.position.set(10,10,10),Ze.add(n),ln=new Gs(16777215,0,10),Ze.add(ln)}function pv(){const i=new Lt(9,96,48),e=new zt({color:1096065,transparent:!0,opacity:.06,side:on,roughness:.3,metalness:0}),t=new st(i,e);Ze.add(t),Ht(t,16,"Cell Membrane",1096065);const n=new Lt(9.05,32,16),s=new es({color:1096065,wireframe:!0,transparent:!0,opacity:.07});Ze.add(new st(n,s));const a=new Lt(2.2,64,32),o=new zt({color:15680580,emissive:6031882,emissiveIntensity:.6,transparent:!0,opacity:.75,roughness:.35}),r=new st(a,o);r.position.set(0,0,0),Ze.add(r),Ht(r,1,"Nucleus",15680580),Xs(r,{pulse:!0,speed:.5});const c=new Lt(2.35,32,16),l=new es({color:15680580,wireframe:!0,transparent:!0,opacity:.15});Ze.add(new st(c,l));for(let re=0;re<14;re++){const oe=Math.acos(-1+2*re/14),pe=Math.sqrt(14*Math.PI)*oe,Ue=2.38*Math.cos(pe)*Math.sin(oe),xe=2.38*Math.sin(pe)*Math.sin(oe),$e=2.38*Math.cos(oe),Ye=new Lt(.1,6,6),Fe=new es({color:16557477}),dt=new st(Ye,Fe);dt.position.set(Ue,xe,$e),Ze.add(dt),dt.userData.organelleId=3}const u=new Lt(.68,24,16),f=new zt({color:12131356,emissive:4524554,emissiveIntensity:.8,roughness:.3}),d=new st(u,f);d.position.set(.35,.2,.3),Ze.add(d),Ht(d,2,"Nucleolus",12131356),[{pos:[3.2,1.8,2.2],rot:[.3,.5,.1]},{pos:[-3.8,-1,1.5],rot:[-.2,.8,.3]},{pos:[2,-2.8,-2.4],rot:[.7,.2,-.4]}].forEach((re,oe)=>{const pe=new Sr(.38,1.3,6,16),Ue=new zt({color:16096779,emissive:7877903,emissiveIntensity:.5,roughness:.4}),xe=new st(pe,Ue);xe.position.set(...re.pos),xe.rotation.set(...re.rot),Ze.add(xe),Ht(xe,9,`Mitochondrion ${oe+1}`,16096779),Xs(xe,{pulse:!0,speed:.7+oe*.15})});const g=new Ci;g.position.set(3.8,-.3,-.8),g.rotation.set(.2,.5,-.2);const b=[6333946,3900150,2450411,1920728,1982639];for(let re=0;re<5;re++){const oe=1.2-re*.07,pe=new Cr(oe,.13,8,64),Ue=new zt({color:b[re],emissive:1981066,emissiveIntensity:.4,roughness:.3}),xe=new st(pe,Ue);xe.position.y=re*.32,g.add(xe),Ht(xe,8,"Golgi Apparatus",b[re])}Ze.add(g),Xs(g,{rotate:!0,axis:"y",speed:.2});const m=new ir([new R(2.4,.4,.4),new R(3.8,.8,1),new R(5,.2,.5),new R(5.5,-.6,-.2),new R(4.8,-1.2,-.8),new R(3.5,-.9,.3)]),p=new da(m,24,.13,7,!1),_=new zt({color:6333946,emissive:1981066,emissiveIntensity:.3,roughness:.4}),M=new st(p,_);Ze.add(M),Ht(M,6,"Rough ER",6333946);const A=new ir([new R(-2.2,.5,.6),new R(-3,1.2,1.5),new R(-4,.6,.8),new R(-4.5,-.4,.2),new R(-3.8,-1,-.5)]),E=new da(A,20,.11,7,!1),T=new zt({color:9684477,emissive:1981066,emissiveIntensity:.2,roughness:.5,transparent:!0,opacity:.85}),P=new st(E,T);Ze.add(P),Ht(P,7,"Smooth ER",9684477);const v=new Lt(.09,4,4),w=new Yc({color:3900150,emissive:1981066,emissiveIntensity:.6}),G=280,C=new hh(v,w,G);C.userData.organelleId=5,C.userData.name="Ribosome";const U=new yt;for(let re=0;re<G;re++){const oe=2.5+Math.random()*5.5,pe=Math.acos(-1+Math.random()*2),Ue=Math.random()*2*Math.PI;U.position.set(oe*Math.sin(pe)*Math.cos(Ue),oe*Math.sin(pe)*Math.sin(Ue)*.85,oe*Math.cos(pe)),U.updateMatrix(),C.setMatrixAt(re,U.matrix)}Ze.add(C),Dr.push(C),ls.push({mesh:C,id:5,name:"Ribosome",color:3900150}),[[1.2,3.2,2],[-2.2,2.8,2.8],[.5,2.2,-3]].forEach((re,oe)=>{const pe=new Lt(.38,14,10),Ue=new zt({color:9133302,emissive:4988309,emissiveIntensity:.6,roughness:.3}),xe=new st(pe,Ue);xe.position.set(...re),Ze.add(xe),Ht(xe,12,`Lysosome ${oe+1}`,9133302),Xs(xe,{pulse:!0,speed:.6+oe*.2,offset:oe})});const q=new Lt(.75,20,14),B=new zt({color:8141549,emissive:4988309,emissiveIntensity:.3,transparent:!0,opacity:.6,roughness:.5}),H=new st(q,B);H.position.set(-2.2,-3.2,1.8),Ze.add(H),Ht(H,13,"Vacuole",8141549),[[2.8,3.4,-1.2],[-3.2,-2.3,-2.8]].forEach((re,oe)=>{const pe=new Lt(.32,12,8),Ue=new zt({color:16498468,emissive:7877903,emissiveIntensity:.5}),xe=new st(pe,Ue);xe.position.set(...re),Ze.add(xe),Ht(xe,11,`Peroxisome ${oe+1}`,16498468)}),[[4.5,1,-2.2],[3.2,-2,2.5],[-1.5,3.8,-1.5],[5,-1.5,1]].forEach((re,oe)=>{const pe=new Lt(.22+oe*.04,10,8),Ue=new zt({color:10980346,emissive:4988309,emissiveIntensity:.4,transparent:!0,opacity:.75,wireframe:!1}),xe=new st(pe,Ue);xe.position.set(...re),Ze.add(xe),Ht(xe,14,`Vesicle ${oe+1}`,10980346)});const K=new Ci;K.position.set(-2.2,2.2,1.2);for(let re=0;re<2;re++){const oe=new Tr(.12,.12,.55,9),pe=new zt({color:3462041,emissive:413243,emissiveIntensity:.6}),Ue=new st(oe,pe);Ue.rotation.z=re===0?0:Math.PI/2,Ue.position.x=re*.25,K.add(Ue)}Ze.add(K),Ht(K,18,"Centrioles",3462041);const he=[],fe=()=>(Math.random()-.5)*16;for(let re=0;re<18;re++)he.push(new R(fe(),fe()*.8,fe())),he.push(new R(fe(),fe()*.8,fe()));const me=new wt().setFromPoints(he),Le=new Gc({color:1096065,transparent:!0,opacity:.12}),ot=new yh(me,Le);Ze.add(ot),[[-1.8,-.8,3.8],[3.5,2.8,-3]].forEach((re,oe)=>{const pe=new Lt(.28,10,8),Ue=new zt({color:440020,emissive:1461859,emissiveIntensity:.5}),xe=new st(pe,Ue);xe.position.set(...re),Ze.add(xe),Ht(xe,15,`Endosome ${oe+1}`,440020)});const j=new wt,ee=[];for(let re=0;re<800;re++){const oe=3+Math.random()*5.5,pe=Math.acos(-1+Math.random()*2),Ue=Math.random()*2*Math.PI;ee.push(oe*Math.sin(pe)*Math.cos(Ue),oe*Math.sin(pe)*Math.sin(Ue),oe*Math.cos(pe))}j.setAttribute("position",new at(ee,3));const ie=new Vc({color:2282478,size:.06,transparent:!0,opacity:.25});Ze.add(new vh(j,ie))}const od=[];function Xs(i,e={}){od.push({mesh:i,...e,t:Math.random()*6.28})}function Ht(i,e,t,n){i.userData.organelleId=e,i.userData.name=t,i.userData.color=n,Dr.push(i),ls.find(s=>s.id===e)||ls.push({mesh:i,id:e,name:t,color:n})}function fv(){const i=document.getElementById("three-organelle-list");if(!i)return;const e=ls.filter((t,n,s)=>s.findIndex(a=>a.id===t.id)===n);e.sort((t,n)=>t.id-n.id),e.forEach(t=>{const n=ds.find(o=>o.id===t.id),s=n?`var(--cat-${n.category})`:"#4ade80",a=document.createElement("button");a.className="three-org-btn",a.setAttribute("data-org-id",t.id),a.innerHTML=`
      <span class="three-org-dot" style="background:${s}"></span>
      <span class="three-org-symbol">${n?n.symbol:"?"}</span>
      <span>${n?n.name:t.name}</span>
    `,a.addEventListener("click",()=>rd(t.id)),i.appendChild(a)})}function rd(i){const e=ls.find(s=>s.id===i);if(!e)return;Ir=e,document.querySelectorAll(".three-org-btn").forEach(s=>{s.classList.toggle("active",parseInt(s.getAttribute("data-org-id"))===i)});const t=new R;e.mesh.isInstancedMesh||e.mesh.isGroup,e.mesh.getWorldPosition(t),ln.position.copy(t),ln.color.set(e.color),ln.intensity=3,ln.distance=8;const n=t.clone();ld(n),mv(i)}function ld(i){const e=Mt.target.clone(),t=Date.now(),n=800;function s(){const a=Math.min((Date.now()-t)/n,1),o=1-Math.pow(1-a,3);Mt.target.lerpVectors(e,i,o),Mt.update(),a<1&&requestAnimationFrame(s)}s()}function mv(i){const e=document.getElementById("three-info-bar");if(!e)return;const t=ds.find(s=>s.id===i);if(!t)return;const n=ua[t.category];e.innerHTML=`
    <div class="three-info-name">${t.name}</div>
    <div class="three-info-cat" style="color:${n.color}">${n.label}</div>
    <div class="three-info-desc">${t.description.slice(0,120)}…</div>
    <button class="three-info-open-btn" id="three-open-modal-btn">Open Full Details →</button>
  `,document.getElementById("three-open-modal-btn").addEventListener("click",()=>{sa(t)})}function gv(i){const e=document.getElementById("three-label");i.addEventListener("mousemove",s=>{const a=i.getBoundingClientRect();na.x=(s.clientX-a.left)/a.width*2-1,na.y=-((s.clientY-a.top)/a.height)*2+1,e&&(e.style.left=s.clientX-a.left+"px",e.style.top=s.clientY-a.top+"px")}),i.addEventListener("mouseleave",()=>{na.set(-9999,-9999),ei=null,e&&(e.style.display="none")}),i.addEventListener("click",()=>{if(!ei)return;const s=ei.userData.organelleId;if(s){rd(s);const a=ds.find(o=>o.id===s);a&&sa(a)}});const t=document.getElementById("three-autorotate-btn");t&&(t.classList.add("on"),t.addEventListener("click",()=>{Mt.autoRotate=!Mt.autoRotate,t.classList.toggle("on",Mt.autoRotate),t.innerHTML=Mt.autoRotate?"⟳ Auto-Rotate ON":"⟳ Auto-Rotate OFF"}));const n=document.getElementById("three-reset-btn");n&&n.addEventListener("click",()=>{ld(new R(0,0,0)),ln.intensity=0,Ir=null,document.querySelectorAll(".three-org-btn").forEach(a=>a.classList.remove("active"));const s=document.getElementById("three-info-bar");s&&(s.innerHTML='<p style="font-size:12px;color:var(--text-muted);text-align:center;padding-top:6px">Click an organelle to inspect it</p>')})}function yv(){var t;rc.setFromCamera(na,ti);const i=rc.intersectObjects(Dr,!1),e=document.getElementById("three-label");if(i.length){const n=i[0].object;if(n!==ei){ei=n;const s=(t=n.userData)==null?void 0:t.organelleId,a=s?ds.find(o=>o.id===s):null;a&&e&&(e.textContent=a.name,e.style.display="block"),document.getElementById("three-canvas-container").style.cursor="pointer"}}else ei&&(ei=null,e&&(e.style.display="none"),document.getElementById("three-canvas-container").style.cursor="grab")}function Lr(){if(!ga)return;is=requestAnimationFrame(Lr);const i=ad.getElapsedTime();od.forEach(e=>{if(e.pulse){const t=1+.04*Math.sin(i*e.speed+(e.offset||0));e.mesh.scale.setScalar(t)}e.rotate&&(e.mesh.rotation[e.axis||"y"]+=.003*(e.speed||1))}),!Ir&&ln.intensity>0&&(ln.intensity=Math.max(0,ln.intensity-.05)),yv(),Mt.update(),Kt.render(Ze,ti)}const vv=[{id:"q001",unit:"u1",chapter:"u1c1",topic:"u1c1t1",diff:"easy",stem:"Which of the following is NOT one of the seven themes of biology?",opts:["Cell theory","Evolution","Homeostasis","Spontaneous generation"],ans:3,exp:"Spontaneous generation is a disproved idea (life arising from non-life). The themes of biology include cell theory, evolution, homeostasis, energy, heredity, structure/function, and science as a process.",tags:["themes","intro"]},{id:"q002",unit:"u1",chapter:"u1c1",topic:"u1c1t1",diff:"easy",stem:"The maintenance of a stable internal environment in a living organism is called:",opts:["Evolution","Metabolism","Homeostasis","Adaptation"],ans:2,exp:"Homeostasis is the ability of organisms to regulate internal conditions despite changes in the external environment.",tags:["homeostasis","themes"]},{id:"q003",unit:"u1",chapter:"u1c1",topic:"u1c1t2",diff:"easy",stem:"Which of the following is a characteristic shared by ALL living things?",opts:["Photosynthesis","Reproduction","Endothermy","Cell wall"],ans:1,exp:"All living organisms are capable of reproduction — producing offspring of the same kind. Not all organisms photosynthesise, are endothermic, or have cell walls.",tags:["characteristics","life"]},{id:"q004",unit:"u1",chapter:"u1c1",topic:"u1c1t2",diff:"medium",stem:"Viruses are considered non-living primarily because they:",opts:["Contain no genetic material","Are composed of proteins only","Cannot reproduce independently","Are too small to be seen"],ans:2,exp:"Viruses require a host cell's machinery to replicate. They cannot carry out metabolism or reproduce on their own — key criteria for life.",tags:["virus","life"]},{id:"q005",unit:"u1",chapter:"u1c1",topic:"u1c1t3",diff:"easy",stem:"In a controlled experiment, what is the name of the factor that is deliberately changed?",opts:["Control variable","Responding variable","Independent variable","Dependent variable"],ans:2,exp:"The independent (manipulated) variable is the one deliberately changed by the scientist. The dependent variable is the one measured in response.",tags:["scientific method","experiment"]},{id:"q006",unit:"u1",chapter:"u1c1",topic:"u1c1t3",diff:"medium",stem:'Who first used the word "cell" after observing cork under a microscope?',opts:["Antoni van Leeuwenhoek","Rudolf Virchow","Robert Hooke","Matthias Schleiden"],ans:2,exp:'Robert Hooke observed thin slices of cork in 1665 and named the box-like structures "cells", from the Latin cellula meaning small room.',tags:["history","microscope","cell"]},{id:"q007",unit:"u1",chapter:"u1c1",topic:"u1c1t3",diff:"hard",stem:"Which scientist was first to observe living microorganisms using a high-powered lens?",opts:["Robert Hooke","Rudolf Virchow","Louis Pasteur","Antoni van Leeuwenhoek"],ans:3,exp:"Antoni van Leeuwenhoek (1670s) ground his own lenses and was the first to observe living microorganisms including bacteria and protists.",tags:["history","microscope"]},{id:"q010",unit:"u1",chapter:"u1c2",topic:"u1c2t1",diff:"easy",stem:"The smallest unit of an element is called a(n):",opts:["Molecule","Ion","Atom","Compound"],ans:2,exp:"An atom is the smallest unit of an element that retains the chemical properties of that element.",tags:["chemistry","atom"]},{id:"q011",unit:"u1",chapter:"u1c2",topic:"u1c2t1",diff:"easy",stem:"Which four elements make up approximately 96% of the mass of living organisms?",opts:["Carbon, hydrogen, oxygen, nitrogen","Carbon, calcium, oxygen, sodium","Hydrogen, phosphorus, sulfur, iron","Carbon, nitrogen, calcium, potassium"],ans:0,exp:"Carbon (C), Hydrogen (H), Oxygen (O), and Nitrogen (N) collectively make up ~96% of living matter. CHON is a useful mnemonic.",tags:["elements","CHON"]},{id:"q012",unit:"u1",chapter:"u1c2",topic:"u1c2t1",diff:"medium",stem:"A chemical bond formed by the SHARING of electrons between two atoms is called a:",opts:["Ionic bond","Hydrogen bond","Covalent bond","Van der Waals force"],ans:2,exp:"Covalent bonds form when two atoms share electrons. Ionic bonds involve electron transfer. Hydrogen bonds and van der Waals forces are weaker interactions.",tags:["chemical bonds","covalent"]},{id:"q013",unit:"u1",chapter:"u1c2",topic:"u1c2t2",diff:"easy",stem:"ATP is a molecule that stores and releases energy in cells. What does ATP stand for?",opts:["Adenine triphosphate","Adenosine triphosphate","Adenosine triprotein","Adenine triprotein"],ans:1,exp:"ATP stands for Adenosine Triphosphate. It is the universal energy currency of cells, releasing energy when the terminal phosphate bond is hydrolysed.",tags:["ATP","energy"]},{id:"q014",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"easy",stem:'Water is described as a "universal solvent" because:',opts:["It dissolves all substances","Its polarity allows it to dissolve many ionic and polar substances","It has a high boiling point","It forms covalent bonds with all molecules"],ans:1,exp:"Water's polarity (partial charges on O and H) allows it to surround and dissolve many ionic and polar substances, making it an excellent solvent for biological reactions.",tags:["water","solvent"]},{id:"q015",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"medium",stem:"A solution with a pH of 3 is described as:",opts:["Neutral","Slightly acidic","Strongly acidic","Strongly basic"],ans:2,exp:"The pH scale ranges from 0 (most acidic) to 14 (most basic). pH 7 is neutral. pH 3 is strongly acidic, with H⁺ concentration 10,000 times greater than pH 7.",tags:["pH","acid","base"]},{id:"q016",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"hard",stem:"Which property of water allows it to resist large temperature changes, protecting organisms from thermal shock?",opts:["High cohesion","Low density as ice","High specific heat capacity","High surface tension"],ans:2,exp:"Water's high specific heat capacity (4.18 J/g°C) means it absorbs a lot of heat before its temperature rises significantly — stabilising temperatures in organisms and aquatic environments.",tags:["water","specific heat"]},{id:"q017",unit:"u1",chapter:"u1c2",topic:"u1c2t4",diff:"easy",stem:"Enzymes are biological catalysts. Which of the following correctly describes their role?",opts:["They are consumed in reactions they catalyse","They increase the activation energy","They speed up reactions without being permanently altered","They raise the temperature of reactions"],ans:2,exp:"Enzymes are not consumed or permanently changed. They lower the activation energy of reactions, speeding them up, and can be reused.",tags:["enzymes","catalyst"]},{id:"q018",unit:"u1",chapter:"u1c2",topic:"u1c2t4",diff:"medium",stem:"The specific region on an enzyme where the substrate binds is called the:",opts:["Allosteric site","Active site","Binding groove","Cofactor site"],ans:1,exp:"The active site is the specific region of an enzyme that fits the substrate molecule (like a lock and key). When the substrate binds, it forms an enzyme-substrate complex.",tags:["enzyme","active site"]},{id:"q019",unit:"u1",chapter:"u1c2",topic:"u1c2t4",diff:"medium",stem:"An enzyme is denatured after being placed at 85°C. Which statement is correct?",opts:["The enzyme will recover when cooled to 37°C","The active site is permanently altered","The substrate concentration has changed","The enzyme becomes a better catalyst"],ans:1,exp:"Denaturation at high temperatures disrupts the hydrogen bonds and other interactions maintaining the enzyme's shape, permanently altering the active site so it can no longer bind the substrate.",tags:["enzyme","denaturation","temperature"]},{id:"q020",unit:"u1",chapter:"u1c3",topic:"u1c3t1",diff:"easy",stem:"Large molecules built from repeating smaller units are called:",opts:["Monomers","Isotopes","Polymers","Ions"],ans:2,exp:"Polymers are large molecules made of many repeating smaller units called monomers. For example, starch is a polymer of glucose monomers.",tags:["polymers","monomers","biochemistry"]},{id:"q021",unit:"u1",chapter:"u1c3",topic:"u1c3t1",diff:"medium",stem:"The chemical reaction that joins two monomers together by removing a water molecule is called:",opts:["Hydrolysis","Phosphorylation","Dehydration synthesis","Polymerisation"],ans:2,exp:"Dehydration synthesis (condensation reaction) joins monomers by removing a water molecule for each bond formed. The reverse, hydrolysis, uses water to break these bonds.",tags:["dehydration synthesis","biochemistry"]},{id:"q022",unit:"u1",chapter:"u1c3",topic:"u1c3t2",diff:"easy",stem:"Which of the following is a monosaccharide?",opts:["Starch","Cellulose","Maltose","Glucose"],ans:3,exp:"Glucose is a monosaccharide (simple sugar, C₆H₁₂O₆). Starch and cellulose are polysaccharides; maltose is a disaccharide.",tags:["carbohydrates","glucose","monosaccharide"]},{id:"q023",unit:"u1",chapter:"u1c3",topic:"u1c3t2",diff:"easy",stem:"The storage form of glucose in ANIMALS is:",opts:["Starch","Sucrose","Glycogen","Lactose"],ans:2,exp:"Animals store glucose as glycogen primarily in liver and muscle cells. Plants store glucose as starch.",tags:["glycogen","storage","carbohydrates"]},{id:"q024",unit:"u1",chapter:"u1c3",topic:"u1c3t2",diff:"medium",stem:"Phospholipids are important in biology primarily because they:",opts:["Store the most energy per gram","Make up the structural component of cell membranes","Carry genetic information","Act as enzymes"],ans:1,exp:"Phospholipids have a hydrophilic (water-loving) head and two hydrophobic (water-fearing) fatty acid tails. In water, they spontaneously form a bilayer — the basis of all cell membranes.",tags:["phospholipid","membrane","lipids"]},{id:"q025",unit:"u1",chapter:"u1c3",topic:"u1c3t3",diff:"easy",stem:"What is the monomer (building block) of proteins?",opts:["Fatty acid","Glucose","Amino acid","Nucleotide"],ans:2,exp:"Proteins are polymers of amino acids. There are 20 standard amino acids, each with a unique R-group that determines its properties.",tags:["protein","amino acid"]},{id:"q026",unit:"u1",chapter:"u1c3",topic:"u1c3t3",diff:"medium",stem:"Two amino acids are joined by which type of bond?",opts:["Phosphodiester bond","Glycosidic bond","Peptide bond","Hydrogen bond"],ans:2,exp:"Amino acids are linked by peptide bonds formed by dehydration synthesis between the amino group of one and the carboxyl group of the next.",tags:["protein","peptide bond"]},{id:"q027",unit:"u1",chapter:"u1c3",topic:"u1c3t4",diff:"easy",stem:"Which base is found in RNA but NOT in DNA?",opts:["Adenine","Guanine","Cytosine","Uracil"],ans:3,exp:"RNA contains uracil (U) instead of thymine (T). Both DNA and RNA contain adenine, guanine, and cytosine.",tags:["RNA","DNA","bases"]},{id:"q028",unit:"u1",chapter:"u1c3",topic:"u1c3t4",diff:"medium",stem:"In the DNA molecule, adenine always pairs with:",opts:["Cytosine","Guanine","Uracil","Thymine"],ans:3,exp:"In DNA, adenine pairs with thymine via 2 hydrogen bonds (A=T), while guanine pairs with cytosine via 3 hydrogen bonds (G≡C). This is known as Chargaff's rule.",tags:["base pairing","DNA","Chargaff"]},{id:"q040",unit:"u2",chapter:"u2c4",topic:"u2c4t1",diff:"easy",stem:'Who stated that "all cells come from pre-existing cells" (Omnis cellula e cellula)?',opts:["Matthias Schleiden","Robert Hooke","Theodor Schwann","Rudolf Virchow"],ans:3,exp:'Rudolf Virchow (1855) stated "Omnis cellula e cellula" — every cell comes from a previous cell. This completed the modern cell theory.',tags:["cell theory","Virchow"]},{id:"q041",unit:"u2",chapter:"u2c4",topic:"u2c4t2",diff:"easy",stem:"Which of the following is NOT part of the cell theory?",opts:["All living organisms are composed of cells","The cell is the basic unit of life","All cells contain a nucleus","All cells come from pre-existing cells"],ans:2,exp:'Prokaryotic cells do not have a membrane-bound nucleus, so "all cells contain a nucleus" is incorrect. The three tenets of cell theory do not include this statement.',tags:["cell theory"]},{id:"q042",unit:"u2",chapter:"u2c4",topic:"u2c4t3",diff:"easy",stem:"Which of the following is a PROKARYOTIC organism?",opts:["Yeast","Paramecium","Bacterium","Amoeba"],ans:2,exp:"Bacteria are prokaryotes — they lack a membrane-bound nucleus. Yeast, Paramecium, and Amoeba are all eukaryotes.",tags:["prokaryote","eukaryote"]},{id:"q043",unit:"u2",chapter:"u2c4",topic:"u2c4t3",diff:"medium",stem:"Which feature is found in PROKARYOTIC cells but NOT in eukaryotic cells?",opts:["Ribosomes","Cell membrane","Nucleoid region","Cytoplasm"],ans:2,exp:"Prokaryotes have a nucleoid region — an area of cytoplasm where their single circular DNA strand is located — without a membrane surrounding it. Eukaryotes have a membrane-bound nucleus.",tags:["prokaryote","nucleoid"]},{id:"q044",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"easy",stem:'Which organelle is called the "powerhouse of the cell"?',opts:["Nucleus","Ribosome","Mitochondrion","Golgi apparatus"],ans:2,exp:`Mitochondria carry out cellular respiration, producing most of the cell's ATP. Their nickname "powerhouse of the cell" reflects their central role in energy production.`,tags:["mitochondria","organelle"]},{id:"q045",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"easy",stem:"Where is protein synthesis carried out in the cell?",opts:["Mitochondria","Nucleus","Golgi apparatus","Ribosome"],ans:3,exp:"Ribosomes are the site of protein synthesis (translation). They can be free in the cytoplasm or attached to the rough ER.",tags:["ribosome","protein synthesis"]},{id:"q046",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"medium",stem:"The Golgi apparatus is responsible for:",opts:["Photosynthesis","DNA replication","Cellular respiration","Modifying, packaging, and shipping proteins"],ans:3,exp:"The Golgi apparatus receives proteins from the rough ER, modifies them (e.g., adds carbohydrate chains), and packages them into vesicles for transport to their destination.",tags:["Golgi","organelle"]},{id:"q047",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"medium",stem:"Which organelle is responsible for photosynthesis in plant cells?",opts:["Mitochondrion","Vacuole","Chloroplast","Ribosome"],ans:2,exp:"Chloroplasts contain chlorophyll and other pigments needed to capture light energy and convert it into chemical energy (glucose) through photosynthesis.",tags:["chloroplast","photosynthesis"]},{id:"q048",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"hard",stem:"Which organelle contains its own DNA and is thought to have evolved from an ancient endosymbiotic bacterium?",opts:["Nucleus","Ribosome","Golgi apparatus","Mitochondrion"],ans:3,exp:"Mitochondria contain circular DNA (like bacteria), divide by binary fission, and have 70S ribosomes. These features support the endosymbiotic theory — that mitochondria evolved from ancient proteobacteria engulfed by ancestral eukaryotes.",tags:["mitochondria","endosymbiosis"]},{id:"q049",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"medium",stem:"Which organelle breaks down worn-out organelles and cellular debris using digestive enzymes?",opts:["Smooth ER","Peroxisome","Lysosome","Vacuole"],ans:2,exp:"Lysosomes contain hydrolytic enzymes (active at pH ~4.5) that break down cellular waste, pathogens, and old organelles in a process called autophagy.",tags:["lysosome","organelle"]},{id:"q060",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"easy",stem:"The movement of water across a selectively permeable membrane from a dilute to a concentrated solution is called:",opts:["Active transport","Diffusion","Osmosis","Plasmolysis"],ans:2,exp:"Osmosis is the passive movement of water molecules through a selectively permeable membrane from a region of high water potential (low solute) to low water potential (high solute).",tags:["osmosis","transport"]},{id:"q061",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"easy",stem:"Movement of molecules from a region of HIGH concentration to LOW concentration WITHOUT using energy is called:",opts:["Active transport","Osmosis","Facilitated diffusion","Passive transport / diffusion"],ans:3,exp:"Passive transport (including diffusion and facilitated diffusion) moves substances down their concentration gradient without using ATP.",tags:["diffusion","passive transport"]},{id:"q062",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"medium",stem:"A red blood cell placed in a hypertonic salt solution will:",opts:["Remain the same","Burst due to water influx","Shrivel (crenate) as water leaves","Absorb salt through active transport"],ans:2,exp:"In a hypertonic solution, the external solute concentration is higher than inside the cell, so water moves out by osmosis, causing the cell to shrivel (crenation).",tags:["osmosis","tonicity","red blood cell"]},{id:"q063",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"medium",stem:"A plant cell placed in a hypotonic solution will:",opts:["Shrink (undergo plasmolysis)","Burst","Become turgid as water enters","Show no change"],ans:2,exp:"In a hypotonic solution, water moves into the cell by osmosis. Plant cells don't burst because the cell wall provides turgor pressure, and the cell becomes firm (turgid).",tags:["osmosis","plant cell","turgor"]},{id:"q064",unit:"u2",chapter:"u2c5",topic:"u2c5t2",diff:"easy",stem:"Active transport differs from passive transport because active transport:",opts:["Moves substances down a concentration gradient","Requires no energy","Uses ATP to move substances against their concentration gradient","Occurs only in animal cells"],ans:2,exp:"Active transport requires ATP (energy) to move substances from low to high concentration — against the concentration gradient.",tags:["active transport","ATP"]},{id:"q065",unit:"u2",chapter:"u2c5",topic:"u2c5t3",diff:"medium",stem:"The process by which white blood cells engulf and destroy bacteria is an example of:",opts:["Pinocytosis","Exocytosis","Phagocytosis","Active transport"],ans:2,exp:'Phagocytosis ("cell eating") is a type of endocytosis in which large particles (such as bacteria) are engulfed by the cell membrane and enclosed in a vesicle.',tags:["phagocytosis","endocytosis"]},{id:"q066",unit:"u2",chapter:"u2c5",topic:"u2c5t3",diff:"medium",stem:"A neuron releases neurotransmitters by fusing vesicles with the plasma membrane. This process is called:",opts:["Endocytosis","Pinocytosis","Phagocytosis","Exocytosis"],ans:3,exp:"Exocytosis is the process by which cells secrete materials by fusing vesicles with the cell membrane, releasing contents to the outside.",tags:["exocytosis","neurotransmitter"]},{id:"q070",unit:"u2",chapter:"u2c6",topic:"u2c6t1",diff:"easy",stem:"What is the overall equation for photosynthesis?",opts:["C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP","6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂","6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ + ATP","C₆H₁₂O₆ → 6CO₂ + 6H₂O + energy"],ans:1,exp:"The correct overall equation for photosynthesis is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. Carbon dioxide and water are inputs; glucose and oxygen are products.",tags:["photosynthesis","equation"]},{id:"q071",unit:"u2",chapter:"u2c6",topic:"u2c6t2",diff:"medium",stem:"Where do the light reactions of photosynthesis take place?",opts:["Stroma of the chloroplast","Matrix of the mitochondrion","Thylakoid membranes","Cytoplasm"],ans:2,exp:"The light reactions occur on the thylakoid membranes inside the chloroplast. They use light energy to produce ATP, NADPH, and O₂ (from splitting water).",tags:["light reactions","thylakoid","photosynthesis"]},{id:"q072",unit:"u2",chapter:"u2c6",topic:"u2c6t3",diff:"medium",stem:"Where does the Calvin cycle take place?",opts:["Thylakoid membrane","Outer membrane of the chloroplast","Inner mitochondrial membrane","Stroma of the chloroplast"],ans:3,exp:"The Calvin cycle (dark reactions / light-independent reactions) takes place in the stroma — the fluid-filled space of the chloroplast outside the thylakoids.",tags:["Calvin cycle","stroma","photosynthesis"]},{id:"q073",unit:"u2",chapter:"u2c6",topic:"u2c6t3",diff:"medium",stem:"In the Calvin cycle, CO₂ is initially fixed by which enzyme?",opts:["Amylase","ATP synthase","Glycogen synthase","RuBisCO"],ans:3,exp:"RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) is the enzyme that catalyses the fixation of CO₂ during the Calvin cycle. It is the most abundant enzyme on Earth.",tags:["Calvin cycle","RuBisCO","CO2 fixation"]},{id:"q074",unit:"u2",chapter:"u2c6",topic:"u2c6t1",diff:"easy",stem:"The primary pigment that absorbs light during photosynthesis is:",opts:["Carotenoid","Xanthophyll","Chlorophyll","Phycobilin"],ans:2,exp:"Chlorophyll is the primary photosynthetic pigment, absorbing red and blue-violet light most strongly. Its green colour comes from reflected green light.",tags:["chlorophyll","pigment","photosynthesis"]},{id:"q075",unit:"u2",chapter:"u2c6",topic:"u2c6t4",diff:"medium",stem:"Which of the following is a limiting factor of photosynthesis?",opts:["Amount of DNA","Temperature of the cell nucleus","Concentration of ribosomes","Carbon dioxide concentration"],ans:3,exp:"The rate of photosynthesis can be limited by CO₂ concentration, light intensity, and temperature. These are the three main limiting factors.",tags:["limiting factors","photosynthesis"]},{id:"q080",unit:"u2",chapter:"u2c7",topic:"u2c7t1",diff:"easy",stem:"The overall equation for aerobic respiration is:",opts:["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂","C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP","C₆H₁₂O₆ → 2 lactic acid + 2ATP","Glucose → 2 pyruvate + 2ATP (only)"],ans:1,exp:"Aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (~36-38 ATP per glucose).",tags:["respiration","equation","aerobic"]},{id:"q081",unit:"u2",chapter:"u2c7",topic:"u2c7t2",diff:"easy",stem:"In which part of the cell does glycolysis take place?",opts:["Mitochondrial matrix","Nucleus","Inner mitochondrial membrane","Cytoplasm"],ans:3,exp:"Glycolysis occurs in the cytoplasm (cytosol) of the cell. It is the first stage of cellular respiration and does not require oxygen.",tags:["glycolysis","cytoplasm"]},{id:"q082",unit:"u2",chapter:"u2c7",topic:"u2c7t2",diff:"medium",stem:"What is the net ATP yield from glycolysis?",opts:["4 ATP","38 ATP","2 ATP","32 ATP"],ans:2,exp:"Glycolysis produces 4 ATP but uses 2 ATP in the initial investment phase, giving a net gain of 2 ATP per glucose molecule.",tags:["glycolysis","ATP"]},{id:"q083",unit:"u2",chapter:"u2c7",topic:"u2c7t3",diff:"medium",stem:"What is the product of pyruvate oxidation that enters the Krebs cycle?",opts:["Citric acid","Acetyl-CoA","NADH","Oxaloacetate"],ans:1,exp:"Pyruvate (3C) is converted to acetyl-CoA (2C) and CO₂ in the mitochondrial matrix before entering the Krebs cycle.",tags:["Krebs cycle","acetyl-CoA","pyruvate"]},{id:"q084",unit:"u2",chapter:"u2c7",topic:"u2c7t4",diff:"medium",stem:"What is the final electron acceptor in the electron transport chain?",opts:["Carbon dioxide","NADH","Water","Oxygen"],ans:3,exp:"Oxygen (O₂) is the final electron acceptor in the electron transport chain. It accepts electrons and combines with H⁺ to form water (H₂O). This is why aerobic respiration requires oxygen.",tags:["ETC","electron transport","oxygen"]},{id:"q085",unit:"u2",chapter:"u2c7",topic:"u2c7t4",diff:"hard",stem:"ATP synthesis in the mitochondria is driven by H⁺ flowing through ATP synthase — what is this process called?",opts:["Active phosphorylation","Substrate-level phosphorylation","Chemiosmosis","Oxidative reduction"],ans:2,exp:"Chemiosmosis is the process by which H⁺ ions flow through ATP synthase down their electrochemical gradient, releasing energy used to synthesise ATP from ADP + Pᵢ.",tags:["chemiosmosis","ATP synthase","ETC"]},{id:"q086",unit:"u2",chapter:"u2c7",topic:"u2c7t5",diff:"easy",stem:"Lactic acid fermentation occurs in:",opts:["Yeast cells","Plant cells in sunlight","Human muscle cells during intense exercise","Bacteria in the mouth only"],ans:2,exp:"Lactic acid fermentation occurs in animal muscle cells when O₂ is insufficient. Pyruvate is reduced to lactate, regenerating NAD⁺ so glycolysis can continue.",tags:["fermentation","lactic acid","anaerobic"]},{id:"q087",unit:"u2",chapter:"u2c7",topic:"u2c7t5",diff:"medium",stem:"Alcoholic fermentation produces which two products?",opts:["Lactate + NADH","Lactate + CO₂","Ethanol + NADH","Ethanol + CO₂"],ans:3,exp:"Alcoholic fermentation (in yeast): pyruvate → acetaldehyde + CO₂, then acetaldehyde + NADH → ethanol + NAD⁺. Products are ethanol and CO₂.",tags:["alcoholic fermentation","yeast","ethanol"]},{id:"q090",unit:"u2",chapter:"u2c8",topic:"u2c8t1",diff:"easy",stem:"The stage of the cell cycle during which DNA is replicated is:",opts:["G1 phase","G2 phase","M phase","S phase"],ans:3,exp:"DNA synthesis occurs in the S (synthesis) phase of interphase. The cell duplicates its chromosomes before entering mitosis.",tags:["cell cycle","S phase","DNA replication"]},{id:"q091",unit:"u2",chapter:"u2c8",topic:"u2c8t2",diff:"easy",stem:"In which phase of mitosis do chromosomes align at the centre (equator) of the cell?",opts:["Prophase","Anaphase","Telophase","Metaphase"],ans:3,exp:"During metaphase, spindle fibres attach to the centromeres of chromosomes and align them at the metaphase plate (cell equator). This ensures accurate chromosome distribution.",tags:["mitosis","metaphase"]},{id:"q092",unit:"u2",chapter:"u2c8",topic:"u2c8t2",diff:"medium",stem:"In anaphase, what is pulled apart to opposite poles of the cell?",opts:["Entire chromosomes randomly","Homologous chromosomes","Sister chromatids","Nucleosomes"],ans:2,exp:"In anaphase of mitosis, spindle fibres shorten and pull the sister chromatids apart, moving them to opposite poles of the cell.",tags:["mitosis","anaphase","sister chromatids"]},{id:"q093",unit:"u2",chapter:"u2c8",topic:"u2c8t3",diff:"medium",stem:"In animal cells, cytokinesis occurs by:",opts:["Formation of a cell plate from Golgi vesicles","Cell wall synthesis","DNA fragmentation","Inward pinching by a cleavage furrow"],ans:3,exp:"In animal cells, a cleavage furrow forms at the cell equator as an actin-myosin ring contracts, eventually pinching the cell into two daughter cells.",tags:["cytokinesis","animal cell","cleavage furrow"]},{id:"q094",unit:"u2",chapter:"u2c8",topic:"u2c8t4",diff:"medium",stem:"Cancer can result from mutations in genes that regulate the cell cycle. The tumour suppressor gene p53 normally:",opts:["Stimulates cell division","Activates CDKs at the G1 checkpoint","Inhibits cell division and triggers apoptosis when DNA is damaged","Produces growth factors"],ans:2,exp:"p53 detects DNA damage and can halt the cell cycle (allowing repair) or trigger apoptosis (programmed cell death). Mutation of p53 is found in >50% of human cancers.",tags:["p53","tumour suppressor","cancer","cell cycle"]},{id:"q100",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"easy",stem:"Mendel's Law of Segregation states that:",opts:["Traits become blended in offspring","Two alleles for each trait separate during gamete formation","Alleles from different genes always move together","All traits are dominant"],ans:1,exp:"The Law of Segregation states that the two alleles for a trait separate (segregate) during gamete formation, so each gamete receives only one allele for each gene.",tags:["Mendel","segregation","law"]},{id:"q101",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"easy",stem:"In a monohybrid cross between two heterozygous parents (Aa × Aa), what is the expected phenotype ratio in the offspring?",opts:["1:1","1:2:1","2:1","3:1"],ans:3,exp:"The Punnett square gives genotypes 1 AA : 2 Aa : 1 aa. Since A is dominant, the AA and Aa individuals have the dominant phenotype: ratio is 3 dominant : 1 recessive.",tags:["Mendel","monohybrid","phenotype ratio"]},{id:"q102",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"medium",stem:"An individual with genotype Bb is said to be:",opts:["Homozygous dominant","Homozygous recessive","Heterozygous","Dihybrid"],ans:2,exp:"A heterozygous individual has two different alleles for a gene (Bb). Homozygous means both alleles are the same (BB or bb).",tags:["heterozygous","genotype"]},{id:"q103",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"medium",stem:"In a dihybrid cross (AaBb × AaBb), what is the expected phenotype ratio?",opts:["1:2:1","3:1","9:3:3:1","1:1:1:1"],ans:2,exp:"The dihybrid cross produces a 9:3:3:1 phenotype ratio for two independently assorting genes with complete dominance.",tags:["dihybrid","genetics","ratio"]},{id:"q104",unit:"u3",chapter:"u3c9",topic:"u3c9t3",diff:"easy",stem:"A Punnett square is used to:",opts:["Determine amino acid sequences","Map chromosomes","Predict the probability of offspring genotypes and phenotypes","Sequence DNA"],ans:2,exp:"A Punnett square is a diagram used to predict the likelihood of various genotypes and phenotypes in the offspring of a genetic cross.",tags:["Punnett square","genetics","probability"]},{id:"q110",unit:"u3",chapter:"u3c10",topic:"u3c10t1",diff:"easy",stem:"A cross between a red flower (RR) and a white flower (rr) produces only pink flowers (Rr). This is an example of:",opts:["Codominance","Complete dominance","Incomplete dominance","Epistasis"],ans:2,exp:"Incomplete dominance occurs when neither allele is fully dominant, producing an intermediate (blended) phenotype. Red × White → Pink in 4 o'clock plants is the classic example.",tags:["incomplete dominance","heredity"]},{id:"q111",unit:"u3",chapter:"u3c10",topic:"u3c10t1",diff:"medium",stem:"Which blood type results from codominance of the iᴬ and iᴮ alleles?",opts:["Type A","Type B","Type O","Type AB"],ans:3,exp:"In the ABO blood system, iᴬ and iᴮ are codominant. A person with genotype iᴬiᴮ has both A and B antigens on their red blood cells — blood type AB.",tags:["codominance","ABO","blood type"]},{id:"q112",unit:"u3",chapter:"u3c10",topic:"u3c10t2",diff:"easy",stem:"In humans, sex is determined by:",opts:["The age of the father","The chromosome content of the sperm","The temperature during development","Whether the egg is fertilised or not"],ans:1,exp:"Sex in humans is determined by the sex chromosomes in the sperm: sperm carrying an X chromosome produce females (XX), while Y-bearing sperm produce males (XY).",tags:["sex determination","X chromosome","Y chromosome"]},{id:"q113",unit:"u3",chapter:"u3c10",topic:"u3c10t2",diff:"medium",stem:"Colour blindness is an X-linked recessive trait. A carrier mother (Xᴴx) and a normal father (XY) have children. What percentage of their sons will be colour blind?",opts:["0%","25%","75%","50%"],ans:3,exp:"Sons receive the Y chromosome from the father and one X from the mother. Half the mother's X chromosomes carry the colour blindness allele, so 50% of sons will be colour blind.",tags:["X-linked","colour blindness","inheritance"]},{id:"q114",unit:"u3",chapter:"u3c10",topic:"u3c10t3",diff:"medium",stem:"Which type of trait is controlled by many genes and shows a continuous range of variation in a population?",opts:["X-linked trait","Polygenic trait","Autosomal dominant trait","Codominant trait"],ans:1,exp:"Polygenic traits (e.g., height, skin colour, body mass) are controlled by multiple genes and show a bell-curve distribution of phenotypes in a population.",tags:["polygenic","continuous variation"]},{id:"q120",unit:"u3",chapter:"u3c11",topic:"u3c11t1",diff:"easy",stem:"The structure of DNA was described as a double helix in 1953 by:",opts:["Mendel and Morgan","Griffith and Avery","Watson and Crick","Chargaff and Franklin"],ans:2,exp:"James Watson and Francis Crick, using X-ray data from Rosalind Franklin and Maurice Wilkins, described the double helix structure of DNA in 1953 in the journal Nature.",tags:["DNA structure","Watson Crick","double helix"]},{id:"q121",unit:"u3",chapter:"u3c11",topic:"u3c11t2",diff:"medium",stem:'DNA replication is described as "semiconservative" because:',opts:["Only half of the DNA is replicated","Half of the nucleotides are recycled","Each new DNA double helix consists of one original strand and one new strand","The process conserves energy"],ans:2,exp:"Semiconservative replication (demonstrated by Meselson and Stahl in 1958) means each daughter DNA molecule gets one parental (original) strand and one newly synthesised strand.",tags:["semiconservative","DNA replication"]},{id:"q122",unit:"u3",chapter:"u3c11",topic:"u3c11t2",diff:"medium",stem:"Which enzyme is responsible for unwinding the DNA double helix during replication?",opts:["DNA ligase","DNA polymerase","Primase","Helicase"],ans:3,exp:"Helicase breaks the hydrogen bonds between base pairs, unwinding and separating the two DNA strands at the replication fork so that each strand can serve as a template.",tags:["helicase","replication","enzyme"]},{id:"q123",unit:"u3",chapter:"u3c11",topic:"u3c11t3",diff:"easy",stem:"Transcription is the process of:",opts:["DNA from RNA","Protein from mRNA","RNA from DNA","Amino acids from tRNA"],ans:2,exp:"Transcription is the synthesis of RNA (specifically pre-mRNA) using a DNA template, catalysed by RNA polymerase.",tags:["transcription","RNA","DNA"]},{id:"q124",unit:"u3",chapter:"u3c11",topic:"u3c11t4",diff:"easy",stem:"A codon is:",opts:["A three-base sequence on tRNA","An amino acid sequence","A three-base sequence on mRNA that codes for an amino acid","A gene regulatory sequence"],ans:2,exp:"A codon is a sequence of three nucleotides (triplet) on mRNA that specifies either a particular amino acid or a stop signal during translation.",tags:["codon","translation","genetic code"]},{id:"q125",unit:"u3",chapter:"u3c11",topic:"u3c11t4",diff:"medium",stem:"The universal start codon, AUG, codes for which amino acid?",opts:["Lysine","Leucine","Tryptophan","Methionine"],ans:3,exp:"AUG is the start codon in all three domains of life and codes for methionine (Met). In prokaryotes, the initiator amino acid is formylmethionine (fMet).",tags:["start codon","AUG","methionine"]},{id:"q126",unit:"u3",chapter:"u3c11",topic:"u3c11t4",diff:"medium",stem:"Which organelle is the site where mRNA is translated into protein?",opts:["Nucleus","Ribosome","Golgi apparatus","Smooth ER"],ans:1,exp:"Translation occurs at ribosomes. Free ribosomes synthesise cytoplasmic proteins; ribosomes attached to the rough ER synthesise secretory and membrane proteins.",tags:["ribosome","translation","protein synthesis"]},{id:"q127",unit:"u3",chapter:"u3c11",topic:"u3c11t5",diff:"hard",stem:"In the lac operon of E. coli, which molecule acts as the inducer, switching the operon ON?",opts:["Glucose","Lactose (allolactose)","RNA polymerase","The repressor protein"],ans:1,exp:"Allolactose (derived from lactose) binds to the repressor protein, altering its shape so it can no longer bind the operator — allowing transcription of the lactose metabolism genes.",tags:["lac operon","gene regulation","E. coli"]},{id:"q130",unit:"u3",chapter:"u3c12",topic:"u3c12t1",diff:"medium",stem:"Restriction enzymes are used in genetic engineering to:",opts:["Replicate DNA","Cut DNA at specific recognition sequences","Join DNA fragments","Remove introns from mRNA"],ans:1,exp:"Restriction endonucleases recognise specific short DNA sequences (restriction sites) and cut the DNA there. They are essential tools for creating recombinant DNA.",tags:["restriction enzyme","genetic engineering"]},{id:"q131",unit:"u3",chapter:"u3c12",topic:"u3c12t2",diff:"medium",stem:"DNA fingerprinting works primarily by analysing:",opts:["Single genes for disease","RNA expression levels","Short tandem repeats (STRs)","Protein sequences"],ans:2,exp:"DNA fingerprinting uses PCR and gel electrophoresis to identify the pattern of short tandem repeats (STRs) at specific loci in the genome — these vary between individuals.",tags:["DNA fingerprinting","STR","forensics"]},{id:"q132",unit:"u3",chapter:"u3c12",topic:"u3c12t3",diff:"medium",stem:"The Human Genome Project was completed in:",opts:["1990","1997","2003","2010"],ans:2,exp:"The Human Genome Project officially completed in April 2003, sequencing the ~3 billion base pairs of the human genome. It began in 1990 as an international collaboration.",tags:["human genome project","genomics"]},{id:"q140",unit:"u3",chapter:"u3c13",topic:"u3c13t2",diff:"easy",stem:"Down syndrome is caused by:",opts:["A deletion on chromosome 21","Having only one chromosome 21","Trisomy 21 (three copies of chromosome 21)","A translocation of the X chromosome"],ans:2,exp:"Down syndrome (Trisomy 21) results from non-disjunction during meiosis, resulting in gametes with an extra chromosome 21. The individual has 47 instead of 46 chromosomes.",tags:["Down syndrome","trisomy 21","non-disjunction"]},{id:"q141",unit:"u3",chapter:"u3c13",topic:"u3c13t2",diff:"medium",stem:"What is the chromosomal composition of a person with Turner syndrome?",opts:["XXY","XYY","XXX","45,X (monosomy X)"],ans:3,exp:"Turner syndrome (45,X) results from monosomy of the sex chromosomes — affected individuals have only one X chromosome. It occurs in ~1/2500 live female births.",tags:["Turner syndrome","monosomy X"]},{id:"q142",unit:"u3",chapter:"u3c13",topic:"u3c13t3",diff:"medium",stem:"Sickle cell anaemia is caused by a mutation that results in:",opts:["An extra copy of chromosome 11","Abnormal haemoglobin that distorts red blood cells into a sickle shape","A sex-linked recessive trait affecting only males","Deletion of the β-globin gene"],ans:1,exp:"Sickle cell anaemia results from a single nucleotide mutation in the β-globin gene (Glu→Val at position 6), producing HbS that polymerises when deoxygenated, distorting RBCs into a sickle shape.",tags:["sickle cell","haemoglobin","mutation"]},{id:"q150",unit:"u4",chapter:"u4c15",topic:"u4c15t1",diff:"easy",stem:'Charles Darwin published "On the Origin of Species" in:',opts:["1831","1842","1859","1900"],ans:2,exp:'Darwin published his landmark work "On the Origin of Species by Means of Natural Selection" on 24 November 1859 — 50 years after his birth.',tags:["Darwin","evolution","natural selection"]},{id:"q151",unit:"u4",chapter:"u4c15",topic:"u4c15t1",diff:"easy",stem:"According to Darwin's theory of natural selection, which individuals are most likely to survive and reproduce?",opts:["The largest individuals in a population","Individuals with the most mutations","Individuals best adapted to their environment","The youngest individuals"],ans:2,exp:"Natural selection favours individuals with heritable traits that improve their ability to survive and reproduce in their current environment — these individuals pass on more genes to the next generation.",tags:["natural selection","adaptation","fitness"]},{id:"q152",unit:"u4",chapter:"u4c15",topic:"u4c15t2",diff:"medium",stem:"Structures that have a common evolutionary origin but different functions (such as a human arm and a whale flipper) are called:",opts:["Analogous structures","Vestigial structures","Convergent structures","Homologous structures"],ans:3,exp:"Homologous structures share a common evolutionary ancestor (common origin) even if they now serve different functions. This is evidence of shared ancestry (common descent).",tags:["homologous","evolution","evidence"]},{id:"q153",unit:"u4",chapter:"u4c15",topic:"u4c15t3",diff:"medium",stem:"Random change in allele frequencies in a small population is called:",opts:["Natural selection","Gene flow","Genetic drift","Mutation"],ans:2,exp:"Genetic drift is the random change in allele frequencies caused by chance events — its effect is more pronounced in small populations and can lead to loss of alleles.",tags:["genetic drift","allele frequency","evolution"]},{id:"q154",unit:"u4",chapter:"u4c15",topic:"u4c15t4",diff:"hard",stem:"The Hardy-Weinberg equation is p² + 2pq + q² = 1. If the frequency of the recessive homozygote (q²) is 0.16, what is q?",opts:["0.16","0.36","0.64","0.4"],ans:3,exp:"q² = 0.16, so q = √0.16 = 0.4. Then p = 1 − 0.4 = 0.6. The genotype frequencies are: p² = 0.36 (AA), 2pq = 0.48 (Aa), q² = 0.16 (aa).",tags:["Hardy-Weinberg","population genetics","calculation"]},{id:"q155",unit:"u4",chapter:"u4c14",topic:"u4c14t2",diff:"medium",stem:"Which type of dating technique using radioactive isotopes is best for dating fossils up to 50,000 years old?",opts:["Potassium-40 dating","Uranium-238 dating","Carbon-14 dating","Rubidium-87 dating"],ans:2,exp:"Carbon-14 (¹⁴C) has a half-life of ~5,730 years, making it useful for dating organic material up to ~50,000 years old. Longer-lived isotopes (K-40, U-238) are used for older rocks.",tags:["carbon dating","fossil record","radiometric"]},{id:"q156",unit:"u4",chapter:"u4c16",topic:"u4c16t2",diff:"medium",stem:"What type of speciation occurs when populations are separated by a geographic barrier?",opts:["Sympatric speciation","Parapatric speciation","Allopatric speciation","Polyploid speciation"],ans:2,exp:"Allopatric speciation occurs when a geographic barrier (mountain, river, ocean) separates a population, preventing gene flow. Over time, the isolated populations diverge genetically and become new species.",tags:["speciation","allopatric","geography"]},{id:"q160",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"easy",stem:"The cell wall of bacteria is composed of:",opts:["Cellulose","Chitin","Peptidoglycan","Lignin"],ans:2,exp:"Bacterial cell walls are made of peptidoglycan — a polymer of sugars cross-linked with short peptide chains. Antibiotics like penicillin target peptidoglycan synthesis.",tags:["bacteria","cell wall","peptidoglycan"]},{id:"q161",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"medium",stem:"In the Gram stain technique, Gram-positive bacteria appear:",opts:["Pink/red","Green","Yellow","Purple/violet"],ans:3,exp:"Gram-positive bacteria have a thick peptidoglycan cell wall that retains the crystal violet stain, appearing purple/violet. Gram-negative bacteria have a thin wall and outer membrane, and appear pink after counterstaining.",tags:["Gram stain","bacteria"]},{id:"q162",unit:"u5",chapter:"u5c18",topic:"u5c18t2",diff:"easy",stem:"A virus consists of:",opts:["A cell membrane and DNA only","An organelle-containing cell","Genetic material (DNA or RNA) enclosed in a protein coat (capsid)","A prokaryotic cell that lacks mitochondria"],ans:2,exp:"Viruses are non-cellular infectious particles consisting of genetic material (DNA or RNA) surrounded by a protein coat called the capsid. Some viruses also have a lipid envelope.",tags:["virus","capsid","genetic material"]},{id:"q163",unit:"u5",chapter:"u5c18",topic:"u5c18t2",diff:"medium",stem:"In the lytic cycle of a bacteriophage, what happens to the host bacterial cell?",opts:["It survives and acquires viral genes permanently","The viral DNA integrates into the host chromosome","It is destroyed (lysed) as new phages are released","It becomes resistant to future infections"],ans:2,exp:"In the lytic cycle, the bacteriophage hijacks the host cell's machinery to replicate, then the cell bursts (lyses) releasing hundreds of new phage particles.",tags:["lytic cycle","bacteriophage","virus"]},{id:"q164",unit:"u5",chapter:"u5c20",topic:"u5c20t1",diff:"easy",stem:"The cell walls of fungi are made of:",opts:["Cellulose","Peptidoglycan","Lignin","Chitin"],ans:3,exp:"Fungal cell walls contain chitin (N-acetylglucosamine polymer) — the same material found in insect exoskeletons. This distinguishes fungi from plants (cellulose) and bacteria (peptidoglycan).",tags:["fungi","chitin","cell wall"]},{id:"q165",unit:"u5",chapter:"u5c20",topic:"u5c20t1",diff:"medium",stem:"Fungi obtain nutrients by:",opts:["Photosynthesis","Phagocytosis","Absorptive heterotrophy — secreting digestive enzymes and absorbing the products","Chemosynthesis"],ans:2,exp:"Fungi are absorptive heterotrophs: they secrete extracellular digestive enzymes into organic matter, break it down, and absorb the small molecules. This makes them the primary decomposers in ecosystems.",tags:["fungi","nutrition","decomposers"]},{id:"q170",unit:"u6",chapter:"u6c21",topic:"u6c21t1",diff:"easy",stem:"Which tissue transports water and dissolved minerals from roots to all parts of a plant?",opts:["Phloem","Epidermis","Cortex","Xylem"],ans:3,exp:"Xylem transports water and dissolved minerals (inorganic ions) upward from the roots to leaves and other parts. Xylem vessels are made of dead cells and form continuous tubes.",tags:["xylem","transport","plant"]},{id:"q171",unit:"u6",chapter:"u6c21",topic:"u6c21t1",diff:"easy",stem:"Which tissue transports dissolved sugars (produced by photosynthesis) through a plant?",opts:["Xylem","Epidermis","Endodermis","Phloem"],ans:3,exp:"Phloem transports carbohydrates (mainly as sucrose) produced in leaves to growing tissues, roots, and storage organs — in both directions. Phloem vessels consist of sieve tube elements and companion cells.",tags:["phloem","translocation","plant"]},{id:"q172",unit:"u6",chapter:"u6c25",topic:"u6c25t1",diff:"medium",stem:"Transpiration in plants refers to:",opts:["The absorption of water by roots","The transport of minerals through phloem","The production of glucose in leaves","The loss of water vapour from leaves mainly through stomata"],ans:3,exp:"Transpiration is the evaporation of water from the aerial parts of a plant, primarily through stomata in leaves. It creates negative pressure (tension) that pulls water up through the xylem.",tags:["transpiration","stomata","water"]},{id:"q173",unit:"u6",chapter:"u6c21",topic:"u6c21t1",diff:"medium",stem:"Guard cells are found in leaves and are responsible for:",opts:["Absorbing CO₂ permanently","Synthesising chlorophyll","Regulating stomata opening and closing","Transporting water in the xylem"],ans:2,exp:"Guard cells are paired sausage-shaped cells surrounding each stoma. When they become turgid (gain water), the stoma opens for gas exchange; when flaccid, the stoma closes, conserving water.",tags:["guard cells","stomata","transpiration"]},{id:"q180",unit:"u7",chapter:"u7c27",topic:"u7c27t1",diff:"easy",stem:"All animals are:",opts:["Autotrophs","Prokaryotes","Multicellular eukaryotic heterotrophs","Unicellular organisms"],ans:2,exp:"Animals are multicellular, eukaryotic, and heterotrophic — they cannot make their own food and must consume organic matter from other organisms.",tags:["animals","characteristics"]},{id:"q181",unit:"u7",chapter:"u7c31",topic:"u7c31t1",diff:"easy",stem:"The hard outer covering of arthropods is called the:",opts:["Endoskeleton","Coelom","Exoskeleton","Cuticle"],ans:2,exp:"Arthropods have an exoskeleton made of chitin. It provides protection and points of muscle attachment, but must be periodically shed (ecdysis) to allow growth.",tags:["arthropod","exoskeleton","chitin"]},{id:"q182",unit:"u7",chapter:"u7c31",topic:"u7c31t1",diff:"medium",stem:"Insects are distinguished from other arthropods by having:",opts:["8 legs and 2 body sections","10 or more legs","3 body sections, 3 pairs of legs, and usually 2 pairs of wings","4 pairs of legs and 2 body sections"],ans:2,exp:"Insects have three body sections (head, thorax, abdomen), three pairs of legs (6 legs), and usually one or two pairs of wings. Spiders have 4 pairs of legs and 2 body sections.",tags:["insects","arthropod","characteristics"]},{id:"q190",unit:"u8",chapter:"u8c36",topic:"u8c36t1",diff:"easy",stem:"Which feature is unique to mammals?",opts:["Four-chambered heart","Warm-bloodedness","Scales","Mammary glands (milk production)"],ans:3,exp:"Mammary glands that produce milk to nurse offspring are unique to mammals. Both birds and mammals have four-chambered hearts and are endothermic.",tags:["mammals","mammary glands","characteristics"]},{id:"q191",unit:"u8",chapter:"u8c36",topic:"u8c36t1",diff:"medium",stem:"Which group of mammals lays eggs?",opts:["Marsupials","Placentals","Monotremes","Cetaceans"],ans:2,exp:"Monotremes (platypus and echidnas) are the only egg-laying mammals. Marsupials give birth to highly undeveloped young kept in a pouch; placentals develop internally via a placenta.",tags:["monotremes","mammals","egg-laying"]},{id:"q200",unit:"u9",chapter:"u9c38",topic:"u9c38t1",diff:"easy",stem:"Blood is pumped from the right ventricle to the lungs by the:",opts:["Coronary artery","Pulmonary artery","Aorta","Pulmonary vein"],ans:1,exp:"The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs for oxygenation. The pulmonary vein then returns oxygenated blood to the left atrium.",tags:["heart","pulmonary artery","circulation"]},{id:"q201",unit:"u9",chapter:"u9c38",topic:"u9c38t1",diff:"easy",stem:"Which component of blood is responsible for transporting oxygen?",opts:["White blood cells","Platelets","Plasma","Red blood cells (haemoglobin)"],ans:3,exp:"Red blood cells contain haemoglobin, an iron-containing protein that binds O₂ in the lungs and releases it to tissues. Each RBC contains ~270 million haemoglobin molecules.",tags:["haemoglobin","RBC","oxygen transport"]},{id:"q202",unit:"u9",chapter:"u9c38",topic:"u9c38t2",diff:"easy",stem:"Gas exchange in the lungs occurs in tiny air sacs called:",opts:["Bronchi","Trachea","Bronchioles","Alveoli"],ans:3,exp:"Alveoli are the tiny, walled air sacs at the end of the bronchiolar tree. Their thin walls (~0.2 µm) and massive surface area (~70 m²) allow efficient O₂/CO₂ diffusion into/out of blood capillaries.",tags:["alveoli","gas exchange","lungs"]},{id:"q203",unit:"u9",chapter:"u9c40",topic:"u9c40t1",diff:"medium",stem:"The resting membrane potential of a neuron is approximately:",opts:["+70 mV","0 mV","-70 mV","+40 mV"],ans:2,exp:"The resting membrane potential of a typical neuron is about -70 mV (inside negative relative to outside), maintained by the Na⁺/K⁺ pump and selective ion channels.",tags:["neuron","resting potential","membrane"]},{id:"q204",unit:"u9",chapter:"u9c40",topic:"u9c40t1",diff:"medium",stem:"What is the chemical messenger released by one neuron into a synapse to communicate with the next neuron?",opts:["Hormone","Neurotransmitter","Enzyme","Ion pump"],ans:1,exp:"Neurotransmitters (e.g., acetylcholine, dopamine, serotonin) are chemical messengers released from a presynaptic neuron's vesicles into the synapse, binding receptors on the postsynaptic cell.",tags:["neurotransmitter","synapse","nervous system"]},{id:"q205",unit:"u9",chapter:"u9c43",topic:"u9c43t1",diff:"easy",stem:"Which type of blood cell produces antibodies?",opts:["T lymphocytes","Red blood cells","Monocytes","B lymphocytes"],ans:3,exp:"B lymphocytes (B cells) differentiate into plasma cells that produce antibodies — Y-shaped proteins that bind specifically to pathogens (antigens) and mark them for destruction.",tags:["B cells","antibodies","immune system"]},{id:"q206",unit:"u9",chapter:"u9c43",topic:"u9c43t1",diff:"medium",stem:"Which cells are targeted and destroyed by HIV, leading to AIDS?",opts:["B lymphocytes","Macrophages","Red blood cells","CD4⁺ helper T cells"],ans:3,exp:"HIV specifically infects CD4⁺ helper T cells (T-helper lymphocytes). As HIV replicates, it kills these cells. When CD4⁺ count falls below 200/µL, the immune system collapses, resulting in AIDS.",tags:["HIV","AIDS","T cells","immune system"]},{id:"q207",unit:"u9",chapter:"u9c43",topic:"u9c43t1",diff:"medium",stem:"Vaccination confers immunity by:",opts:["Directly killing all pathogens in the body","Stimulating the formation of memory B and T cells without causing full disease","Producing antibodies immediately on injection","Increasing the white blood cell count permanently"],ans:1,exp:"Vaccines contain antigens (or weakened/killed pathogens) that stimulate the immune system to produce memory cells. On future exposure to the real pathogen, these memory cells enable a rapid secondary immune response.",tags:["vaccination","immunity","memory cells"]},{id:"q210",unit:"u10",chapter:"u10c44",topic:"u10c44t1",diff:"easy",stem:"The part of Earth that contains all living organisms is called the:",opts:["Lithosphere","Hydrosphere","Biosphere","Atmosphere"],ans:2,exp:"The biosphere is the zone of Earth that supports life — encompassing parts of the atmosphere, hydrosphere (water), and lithosphere (soil/rock). It extends from ~10 km above sea level to ~10 km in the ocean.",tags:["biosphere","ecology"]},{id:"q211",unit:"u10",chapter:"u10c45",topic:"u10c45t1",diff:"easy",stem:"A sequence showing how energy and nutrients pass from one organism to another is called a:",opts:["Food web","Ecological pyramid","Food chain","Trophic cascade"],ans:2,exp:"A food chain is a linear sequence showing who eats whom in an ecosystem, from producers through several levels of consumers. A food web shows the complex interconnections of multiple food chains.",tags:["food chain","ecology","energy flow"]},{id:"q212",unit:"u10",chapter:"u10c45",topic:"u10c45t1",diff:"medium",stem:"Approximately what percentage of energy is transferred from one trophic level to the next?",opts:["50%","1%","100%","10%"],ans:3,exp:"The 10% rule: only about 10% of energy at one trophic level is transferred to the next (e.g., herbivore to carnivore). The rest is lost as heat (respiration) or feces.",tags:["10% rule","energy transfer","trophic level"]},{id:"q213",unit:"u10",chapter:"u10c45",topic:"u10c45t2",diff:"medium",stem:"The conversion of atmospheric nitrogen gas (N₂) into ammonia (NH₃) by bacteria is called:",opts:["Nitrification","Denitrification","Mineralisation","Nitrogen fixation"],ans:3,exp:"Nitrogen fixation is carried out by nitrogen-fixing bacteria (e.g., Rhizobium in legume root nodules and free-living Azotobacter). They convert N₂ to NH₃, making nitrogen available to plants.",tags:["nitrogen fixation","nitrogen cycle","Rhizobium"]},{id:"q214",unit:"u10",chapter:"u10c46",topic:"u10c46t1",diff:"easy",stem:"The maximum population size that an environment can sustainably support is called:",opts:["Population density","Biotic potential","Carrying capacity","Growth rate"],ans:2,exp:"Carrying capacity (K) is the maximum population size an environment can support given available food, space, water, and other resources. Population growth slows as it approaches K.",tags:["carrying capacity","population","ecology"]},{id:"q215",unit:"u10",chapter:"u10c46",topic:"u10c46t2",diff:"medium",stem:"A relationship in which one organism benefits while the other is harmed is called:",opts:["Mutualism","Commensalism","Competition","Parasitism"],ans:3,exp:"Parasitism is a symbiotic relationship in which one organism (the parasite) benefits at the expense of the other (the host). Examples: Plasmodium causing malaria in humans; tapeworms in the gut.",tags:["parasitism","symbiosis","ecology"]},{id:"q216",unit:"u10",chapter:"u10c47",topic:"u10c47t1",diff:"medium",stem:"Eutrophication in water bodies is caused by:",opts:["Oil spills","Temperature increase alone","Excessive nutrient (nitrogen/phosphorus) runoff causing algal blooms","Acid rain reducing pH"],ans:2,exp:"Eutrophication occurs when excessive nutrients (mainly N and P from agricultural run-off and sewage) stimulate algal blooms. When algae die, bacterial decomposition depletes O₂, causing hypoxia and death of aquatic life.",tags:["eutrophication","pollution","ecology"]},{id:"q217",unit:"u10",chapter:"u10c47",topic:"u10c47t1",diff:"easy",stem:"Which gas released from burning fossil fuels is most responsible for the enhanced greenhouse effect?",opts:["Nitrogen (N₂)","Oxygen (O₂)","Carbon dioxide (CO₂)","Argon (Ar)"],ans:2,exp:"Carbon dioxide (CO₂) is the primary greenhouse gas driving anthropogenic climate change. Its atmospheric concentration has risen from ~280 ppm (pre-industrial) to over 420 ppm today.",tags:["CO2","greenhouse effect","climate change"]}],bv=[{id:"q300",unit:"u1",chapter:"u1c1",topic:"u1c1t1",diff:"easy",stem:"Which level of biological organisation is ABOVE a tissue?",opts:["Cell","Organelle","Organ","Population"],ans:2,exp:"The hierarchy from small to large: atom → molecule → organelle → cell → tissue → organ → organ system → organism → population → community → ecosystem → biosphere.",tags:["organisation","hierarchy"]},{id:"q301",unit:"u1",chapter:"u1c1",topic:"u1c1t2",diff:"easy",stem:"Which of the following is NOT a characteristic of living things?",opts:["Growth and development","Response to stimuli","Composed of metal","Cellular organisation"],ans:2,exp:"Living things are characterised by: cellular organisation, metabolism, growth, response to stimuli, reproduction, homeostasis, and heredity. Composed of metal is not a characteristic.",tags:["characteristics","life"]},{id:"q302",unit:"u1",chapter:"u1c1",topic:"u1c1t3",diff:"medium",stem:"Which scientist disproved spontaneous generation using a swan-neck flask experiment?",opts:["Robert Hooke","Francisco Redi","Louis Pasteur","Charles Darwin"],ans:2,exp:"Louis Pasteur (1859) used swan-neck flasks to show that microbes in broth only appear when airborne organisms can reach the broth, decisively disproving spontaneous generation.",tags:["spontaneous generation","Pasteur","history"]},{id:"q303",unit:"u1",chapter:"u1c2",topic:"u1c2t1",diff:"medium",stem:"An isotope of an element differs from the standard atom by having a different number of:",opts:["Protons","Electrons","Neutrons","Electron shells"],ans:2,exp:"Isotopes are atoms of the same element (same proton number) but with different numbers of neutrons, giving different mass numbers. E.g., ¹²C and ¹⁴C.",tags:["isotope","atom","neutrons"]},{id:"q304",unit:"u1",chapter:"u1c2",topic:"u1c2t1",diff:"easy",stem:"What is the charge of a proton?",opts:["Negative (−1)","Neutral (0)","Positive (+1)","Variable"],ans:2,exp:"Protons carry a positive charge (+1) and are found in the nucleus. Electrons carry a negative charge (−1), and neutrons are neutral.",tags:["atom","proton","charge"]},{id:"q305",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"medium",stem:'Which property of water allows it to "climb" up a glass tube (capillary action)?',opts:["High specific heat","Cohesion and adhesion","High boiling point","Neutrality (pH 7)"],ans:1,exp:"Capillary action results from cohesion (water-water hydrogen bonds) and adhesion (water-glass attraction). These properties also drive water movement up xylem vessels in plants.",tags:["water","capillary action","adhesion"]},{id:"q306",unit:"u1",chapter:"u1c2",topic:"u1c2t2",diff:"medium",stem:"Which molecule is the primary reducing agent in anabolic reactions?",opts:["ATP","NADPH","AMP","ADP"],ans:1,exp:"NADPH is the primary electron/hydrogen donor in anabolic (biosynthetic) reactions such as the Calvin cycle. ATP provides energy but NADPH provides reducing power.",tags:["NADPH","anabolism","metabolism"]},{id:"q307",unit:"u1",chapter:"u1c3",topic:"u1c3t2",diff:"easy",stem:"Cellulose is a structural polysaccharide found in:",opts:["Animal muscle","Fungal cell walls","Plant cell walls","Bacterial capsules"],ans:2,exp:"Cellulose is a β-glucose polymer that forms rigid microfibrils in plant cell walls, providing structural support. Animals cannot digest it (no cellulase enzyme).",tags:["cellulose","plant cell wall","polysaccharide"]},{id:"q308",unit:"u1",chapter:"u1c3",topic:"u1c3t2",diff:"medium",stem:"Which lipid is the main energy storage molecule in animals?",opts:["Phospholipid","Wax","Triglyceride (fat)","Steroid"],ans:2,exp:"Triglycerides (neutral fats) are the primary long-term energy storage form in animals, stored in adipose tissue. They yield more than twice the energy per gram of carbohydrates.",tags:["triglyceride","fat","lipid","energy storage"]},{id:"q309",unit:"u1",chapter:"u1c3",topic:"u1c3t3",diff:"hard",stem:"The quaternary structure of a protein refers to:",opts:["The linear sequence of amino acids","Local coiling into alpha helices/beta sheets","The overall 3D folded shape of a single polypeptide","The assembly of two or more polypeptide subunits"],ans:3,exp:"Quaternary structure refers to the arrangement of two or more polypeptide chains (subunits). Haemoglobin (4 subunits) is a classic example. Not all proteins have quaternary structure.",tags:["quaternary structure","protein","polypeptide"]},{id:"q310",unit:"u1",chapter:"u1c3",topic:"u1c3t3",diff:"medium",stem:"Which level of protein structure is primarily maintained by hydrogen bonds between backbone -C=O and -N-H groups?",opts:["Primary","Tertiary","Quaternary","Secondary"],ans:3,exp:"Secondary structure (α-helix and β-pleated sheet) is stabilised by hydrogen bonds between the carbonyl (C=O) and amino (N-H) groups of the polypeptide backbone.",tags:["secondary structure","protein","alpha helix"]},{id:"q320",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"easy",stem:"The smooth endoplasmic reticulum (SER) is associated with:",opts:["Protein synthesis","DNA replication","Lipid synthesis and detoxification","Protein modification"],ans:2,exp:"The smooth ER lacks ribosomes and is the site of lipid (phospholipid, steroid) synthesis. It also detoxifies drugs and metabolic waste. Liver cells are rich in smooth ER.",tags:["smooth ER","lipid synthesis","organelle"]},{id:"q321",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"medium",stem:"Which organelle maintains the shape of a plant cell and prevents it from bursting in hypotonic solutions?",opts:["Chloroplast","Large central vacuole and cell wall","Mitochondrion","Nucleus"],ans:1,exp:"The large central vacuole pushes outward (turgor pressure) and the rigid cell wall resists this pressure, preventing bursting. Together they maintain the plant's turgidity and structural support.",tags:["vacuole","cell wall","turgor","plant cell"]},{id:"q322",unit:"u2",chapter:"u2c4",topic:"u2c4t5",diff:"medium",stem:"The fluid mosaic model of the cell membrane describes:",opts:["A rigid, static arrangement of phospholipids","Protein channels embedded in a fluid phospholipid bilayer that can move laterally","A solid lipid core with protein anchors","A single-layer lipid membrane with no proteins"],ans:1,exp:"The fluid mosaic model (Singer and Nicolson, 1972) describes the plasma membrane as a fluid phospholipid bilayer in which proteins are embedded and can move laterally.",tags:["fluid mosaic model","cell membrane","phospholipid"]},{id:"q323",unit:"u2",chapter:"u2c4",topic:"u2c4t5",diff:"medium",stem:"Which membrane component is responsible for cell-to-cell recognition?",opts:["Phospholipids","Channel proteins","Glycoproteins and glycolipids","Cholesterol"],ans:2,exp:"Glycoproteins and glycolipids on the outer leaflet of the membrane act as cell-identification markers (cell-surface antigens), crucial for immune recognition and tissue formation.",tags:["glycoprotein","cell recognition","membrane"]},{id:"q324",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"hard",stem:"What is the water potential of a fully plasmolysed plant cell?",opts:["Equal to its solute potential","Greater than zero","Equal to zero","Equal to that of the external solution"],ans:3,exp:"When a plant cell is fully plasmolysed, the cell membrane has pulled away from the cell wall. Pressure potential drops to zero, so water potential (ψ) = solute potential (ψ_s), which equals the water potential of the external solution at equilibrium.",tags:["plasmolysis","water potential","osmosis"]},{id:"q325",unit:"u2",chapter:"u2c5",topic:"u2c5t2",diff:"medium",stem:"The sodium-potassium pump moves ions across the membrane. Which direction is correct?",opts:["3 K⁺ out, 2 Na⁺ in","2 K⁺ out, 3 Na⁺ in","3 Na⁺ out, 2 K⁺ in","2 Na⁺ out, 3 K⁺ in"],ans:2,exp:"The Na⁺/K⁺ ATPase pump transports 3 Na⁺ out of the cell and 2 K⁺ into the cell per ATP molecule hydrolysed. This maintains the resting membrane potential.",tags:["sodium potassium pump","active transport","membrane"]},{id:"q326",unit:"u2",chapter:"u2c6",topic:"u2c6t2",diff:"hard",stem:"In the light reactions, what molecule donates the electrons that replace those lost by chlorophyll?",opts:["NADPH","Carbon dioxide","Glucose","Water"],ans:3,exp:"Water (H₂O) is split (photolysis) at Photosystem II, releasing O₂, H⁺, and electrons. These electrons replace those excited and transferred away by chlorophyll P680.",tags:["photolysis","water splitting","photosystem II","photosynthesis"]},{id:"q327",unit:"u2",chapter:"u2c6",topic:"u2c6t3",diff:"medium",stem:"How many turns of the Calvin cycle are needed to produce one molecule of glucose?",opts:["1","3","6","12"],ans:2,exp:"Each turn of the Calvin cycle fixes one CO₂. To produce one glucose (C₆H₁₂O₆), 6 CO₂ must be fixed, requiring 6 turns. This also uses 18 ATP and 12 NADPH.",tags:["Calvin cycle","glucose","CO2 fixation"]},{id:"q328",unit:"u2",chapter:"u2c7",topic:"u2c7t3",diff:"hard",stem:"How many ATP molecules are produced per turn of the Krebs cycle?",opts:["1","2","36","38"],ans:0,exp:"Each turn of the Krebs cycle (per acetyl-CoA) produces: 1 ATP (or GTP), 3 NADH, 1 FADH₂, and releases 2 CO₂. The bulk of ATP comes from oxidative phosphorylation (ETC).",tags:["Krebs cycle","ATP","NADH"]},{id:"q329",unit:"u2",chapter:"u2c8",topic:"u2c8t1",diff:"medium",stem:"The G2 phase of the cell cycle is:",opts:["The phase when chromosomes separate","The phase after S phase, when the cell prepares for division","The period when DNA is synthesised","The first gap phase"],ans:1,exp:"G2 (second gap) follows DNA synthesis (S phase). During G2, the cell continues to grow, synthesises proteins, and checks for DNA replication errors before entering mitosis.",tags:["G2 phase","cell cycle"]},{id:"q330",unit:"u2",chapter:"u2c8",topic:"u2c8t5",diff:"medium",stem:"Meiosis differs from mitosis in that meiosis:",opts:["Occurs in all dividing cells","Produces diploid daughter cells","Involves two rounds of division producing 4 haploid cells","Does not include a S phase before division"],ans:2,exp:"Meiosis involves two rounds of division (meiosis I and II) producing 4 haploid (n) cells, and includes crossing over for genetic variation. Mitosis produces 2 diploid (2n) genetically identical cells.",tags:["meiosis","haploid","gametes"]},{id:"q331",unit:"u2",chapter:"u2c8",topic:"u2c8t5",diff:"medium",stem:"Crossing over (recombination) during meiosis occurs in:",opts:["Metaphase I","Telophase II","Prophase I","Anaphase II"],ans:2,exp:"Crossing over occurs during prophase I of meiosis, when homologous chromosomes pair up (form bivalents/tetrads) and non-sister chromatids exchange segments at chiasmata.",tags:["crossing over","recombination","meiosis","prophase I"]},{id:"q332",unit:"u2",chapter:"u2c8",topic:"u2c8t4",diff:"medium",stem:"Apoptosis is best defined as:",opts:["Uncontrolled cell division","Random cell death by injury","Programmed (controlled) cell death","The G0 resting phase"],ans:2,exp:"Apoptosis is programmed cell death — a normal, controlled process essential for development, immune function, and removal of damaged cells. Uncontrolled apoptosis (too much or too little) is involved in many diseases.",tags:["apoptosis","programmed cell death"]},{id:"q340",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"medium",stem:"Mendel's Law of Independent Assortment applies to genes that are:",opts:["Located on the same chromosome","Alleles of the same gene","Located on different (non-homologous) chromosomes or far apart on the same chromosome","Always co-inherited"],ans:2,exp:"The Law of Independent Assortment states that alleles of different genes segregate independently during gamete formation — this is only true for genes on different chromosomes (or far apart due to recombination).",tags:["independent assortment","Mendel","law"]},{id:"q341",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"hard",stem:"In a cross between two heterozygotes (Tt × Tt), what fraction of offspring with the dominant phenotype will be HOMOZYGOUS dominant?",opts:["1/4","2/4","3/4","1/3"],ans:3,exp:"Tt × Tt gives 1/4 TT, 2/4 Tt, 1/4 tt. Of the 3/4 with dominant phenotype: 1 is TT and 2 are Tt. So TT is 1/3 of all dominant-phenotype individuals.",tags:["Mendel","genotype ratio","probability"]},{id:"q342",unit:"u3",chapter:"u3c10",topic:"u3c10t1",diff:"medium",stem:"In ABO blood groups, which two alleles show codominance?",opts:["iᴬ and i°","iᴮ and i°","iᴬ and iᴮ","i° and i°"],ans:2,exp:"iᴬ and iᴮ are codominant alleles — both are fully expressed when present together, producing blood type AB. The i° allele is recessive to both iᴬ and iᴮ.",tags:["codominance","ABO blood","alleles"]},{id:"q343",unit:"u3",chapter:"u3c10",topic:"u3c10t1",diff:"easy",stem:"Which blood type can donate to ALL other blood types (universal donor)?",opts:["Type A","Type B","Type AB","Type O"],ans:3,exp:"Type O blood has neither A nor B antigens, so it can be given to patients with any ABO blood type without triggering an immune response. Type AB is the universal recipient.",tags:["ABO blood","universal donor","Type O"]},{id:"q344",unit:"u3",chapter:"u3c10",topic:"u3c10t2",diff:"medium",stem:"Which karyotype characterises Klinefelter syndrome?",opts:["45,X","47,XXY","47,XXX","46,XY"],ans:1,exp:"Klinefelter syndrome (47,XXY) results from non-disjunction. Males have an extra X chromosome. Features include tall stature, small testes, and often infertility.",tags:["Klinefelter","XXY","non-disjunction"]},{id:"q345",unit:"u3",chapter:"u3c11",topic:"u3c11t1",diff:"medium",stem:"The Hershey-Chase experiment (1952) used bacteriophages labelled with ³⁵S and ³²P to show that:",opts:["Protein is the genetic material","RNA is the genetic material","DNA is the genetic material","Both DNA and protein are equally the genetic material"],ans:2,exp:"Hershey and Chase labelled phage DNA with ³²P and protein with ³⁵S. After infection, ³²P was found inside bacterial cells (in the next generation of phages), demonstrating that DNA — not protein — is the genetic material.",tags:["Hershey Chase","DNA","genetic material"]},{id:"q346",unit:"u3",chapter:"u3c11",topic:"u3c11t2",diff:"hard",stem:"DNA polymerase can only synthesise DNA in the __ direction.",opts:["3' to 5'","Both 5' to 3' and 3' to 5'","5' to 3'","Either direction depending on template"],ans:2,exp:"DNA polymerase adds nucleotides only to the 3'-OH end, synthesising new DNA in the 5' to 3' direction. This means the two strands must be synthesised differently: one continuously (leading strand) and one in fragments (lagging strand, Okazaki fragments).",tags:["DNA polymerase","5' to 3'","replication","Okazaki fragments"]},{id:"q347",unit:"u3",chapter:"u3c11",topic:"u3c11t3",diff:"medium",stem:"Which enzyme transcribes DNA into mRNA?",opts:["DNA helicase","DNA polymerase","RNA polymerase","RNA ligase"],ans:2,exp:"RNA polymerase binds to the promoter region of a gene, unwinds the DNA, and synthesises a complementary RNA strand (pre-mRNA in eukaryotes).",tags:["RNA polymerase","transcription"]},{id:"q348",unit:"u3",chapter:"u3c11",topic:"u3c11t3",diff:"medium",stem:"What is removed from pre-mRNA during RNA processing in eukaryotes?",opts:["Exons","5' cap","Poly-A tail","Introns"],ans:3,exp:"During RNA processing, non-coding introns are removed by the spliceosome. The remaining exons are joined together. A 5' cap and poly-A tail are added to enhance stability and translation.",tags:["introns","RNA processing","splicing"]},{id:"q349",unit:"u3",chapter:"u3c11",topic:"u3c11t4",diff:"hard",stem:"Which type of RNA brings specific amino acids to the ribosome during translation?",opts:["mRNA","rRNA","hnRNA","tRNA"],ans:3,exp:"Transfer RNA (tRNA) has an anticodon loop that base-pairs with the mRNA codon, and an amino acid attachment site at its 3' end. Each tRNA carries a specific amino acid to the ribosome.",tags:["tRNA","translation","anticodon"]},{id:"q350",unit:"u3",chapter:"u3c11",topic:"u3c11t5",diff:"hard",stem:"Which of the following is an example of gene regulation at the POST-TRANSCRIPTIONAL level?",opts:["Histone modification","Methylation of DNA promoters","microRNA (miRNA) silencing mRNA","Transcription factor binding to enhancers"],ans:2,exp:"microRNA (miRNA) molecules bind to complementary mRNA sequences and block translation or cause mRNA degradation — this is post-transcriptional regulation. The others are transcriptional-level controls.",tags:["miRNA","post-transcriptional","gene regulation"]},{id:"q351",unit:"u3",chapter:"u3c12",topic:"u3c12t1",diff:"medium",stem:"A plasmid used in recombinant DNA technology is a:",opts:["Short segment of E. coli chromosome","Linear DNA fragment","Small circular DNA molecule separate from the main chromosome","RNA molecule that codes for restriction enzymes"],ans:2,exp:"Plasmids are small circular DNA molecules found naturally in many bacteria, separate from the main chromosome. In recombinant DNA technology, they serve as vectors to introduce foreign genes into host cells.",tags:["plasmid","vector","recombinant DNA"]},{id:"q352",unit:"u3",chapter:"u3c12",topic:"u3c12t1",diff:"hard",stem:"Sticky ends are produced when a restriction enzyme makes a:",opts:["Blunt cut across both DNA strands at the same position","Staggered cut that leaves short single-stranded overhangs","Cut only in one strand of DNA","Cut at random positions"],ans:1,exp:'Many restriction enzymes cut asymmetrically, leaving single-stranded overhangs called "sticky ends" (cohesive ends). These can base-pair with complementary sticky ends, making ligation (joining) of different DNA fragments easier.',tags:["sticky ends","restriction enzyme","recombinant DNA"]},{id:"q353",unit:"u3",chapter:"u3c12",topic:"u3c12t2",diff:"easy",stem:"PCR (Polymerase Chain Reaction) is used to:",opts:["Sequence proteins","Separate DNA fragments by size","Amplify (copy) specific DNA sequences millions of times","Introduce foreign genes into organisms"],ans:2,exp:"PCR uses repeated cycles of denaturation, primer annealing, and extension by heat-stable DNA polymerase (Taq) to exponentially amplify a target DNA sequence.",tags:["PCR","amplification","DNA"]},{id:"q354",unit:"u3",chapter:"u3c13",topic:"u3c13t1",diff:"easy",stem:"A karyotype is a:",opts:["Map of a gene's exons","Sequence of amino acids in a protein","List of all proteins expressed in a cell","Ordered display of the chromosomes in a cell"],ans:3,exp:"A karyotype arranges photographs of an individual's chromosomes in homologous pairs, ordered by size. It is used to identify chromosomal abnormalities.",tags:["karyotype","chromosomes"]},{id:"q360",unit:"u4",chapter:"u4c14",topic:"u4c14t1",diff:"easy",stem:"The fossil record provides evidence for evolution primarily by:",opts:["Showing fully formed modern species","Showing a sequence of transitional forms over time","Disproving natural selection","Showing that species never change"],ans:1,exp:"The fossil record documents a progression of life forms over geological time, including transitional fossils (e.g., Archaeopteryx — a transitional bird/reptile). This pattern is consistent with evolution by common descent.",tags:["fossil record","evidence","evolution"]},{id:"q361",unit:"u4",chapter:"u4c15",topic:"u4c15t3",diff:"easy",stem:"Lamarck's theory of inheritance of acquired characteristics claimed that:",opts:["Mutations occur randomly","Traits acquired during an organism's lifetime are passed to offspring","Only the fittest survive","Selection acts on pre-existing variation"],ans:1,exp:"Lamarck proposed that traits acquired through use/disuse during an organism's lifetime were heritable. Modern genetics has disproved this — only DNA changes (mutations) can be inherited.",tags:["Lamarck","acquired characteristics"]},{id:"q362",unit:"u4",chapter:"u4c15",topic:"u4c15t2",diff:"medium",stem:"Analogous structures are similar in function but differ in:",opts:["Position in the body","Evolutionary origin (structural anatomy)","The organism that possesses them","The genes that control their development"],ans:1,exp:"Analogous structures evolved independently in unrelated lineages to serve similar functions (e.g., wings of insects vs wings of birds). They share function but not common ancestry — opposite to homologous structures.",tags:["analogous","convergent evolution","evolution"]},{id:"q363",unit:"u4",chapter:"u4c15",topic:"u4c15t4",diff:"medium",stem:"Which of the following is a condition required for a population to be in Hardy-Weinberg equilibrium?",opts:["Mutations are occurring frequently","Natural selection is operating","Gene flow is present","Random mating is occurring"],ans:3,exp:"Hardy-Weinberg equilibrium requires: no mutations, no gene flow, random mating, large population size, and no natural selection. Meeting all five conditions means allele frequencies are not changing (no evolution).",tags:["Hardy-Weinberg","equilibrium","conditions"]},{id:"q364",unit:"u4",chapter:"u4c15",topic:"u4c15t4",diff:"medium",stem:"The bottleneck effect is a type of genetic drift that occurs when:",opts:["A large population reproduces rapidly","A small group from a population colonises a new area","A population is suddenly reduced in size by a disaster","Two populations merge"],ans:2,exp:"The bottleneck effect occurs when a sudden event (e.g., earthquake, epidemic) dramatically reduces population size. The survivors may not represent the original gene pool, leading to reduced genetic diversity.",tags:["bottleneck effect","genetic drift","population"]},{id:"q365",unit:"u4",chapter:"u4c16",topic:"u4c16t1",diff:"easy",stem:"The concept that evolution occurs gradually through slow accumulation of small changes is called:",opts:["Punctuated equilibrium","Catastrophism","Gradualism","Adaptive radiation"],ans:2,exp:"Gradualism (proposed by Darwin) suggests evolution proceeds by small, continuous changes. Punctuated equilibrium (Gould and Eldredge) proposes that species remain stable for long periods then change rapidly during speciation.",tags:["gradualism","evolution","Darwin"]},{id:"q366",unit:"u4",chapter:"u4c16",topic:"u4c16t2",diff:"medium",stem:"The rapid diversification of a single ancestral species into many species occupying different niches is called:",opts:["Allopatric speciation","Genetic drift","Adaptive radiation","Convergent evolution"],ans:2,exp:"Adaptive radiation is the rapid evolution from one ancestor into many diverse species to fill available ecological niches. Examples: Darwin's finches in the Galápagos; mammalian radiation after the K-Pg extinction.",tags:["adaptive radiation","speciation","diversity"]},{id:"q367",unit:"u4",chapter:"u4c17",topic:"u4c17t1",diff:"easy",stem:"The most widely accepted classification system today recognises how many domains of life?",opts:["2","3","5","6"],ans:1,exp:"Carl Woese's three-domain system (Bacteria, Archaea, Eukarya) is the most widely accepted today. It superseded the five-kingdom system, recognising that Archaea are fundamentally different from Bacteria.",tags:["three domains","classification","Woese"]},{id:"q368",unit:"u4",chapter:"u4c17",topic:"u4c17t1",diff:"medium",stem:"Which domain contains organisms with peptidoglycan in their cell walls?",opts:["Eukarya","Archaea","All three domains","Bacteria"],ans:3,exp:"Only Bacteria have peptidoglycan (murein) in their cell walls. Archaea have pseudopeptidoglycan or other polymers. Eukaryotes have no cell wall (or cellulose/chitin in plants/fungi).",tags:["bacteria","peptidoglycan","domain"]},{id:"q380",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"easy",stem:"Which of the following reproduces by binary fission?",opts:["Viruses","Amoeba","Bacteria","Yeast"],ans:2,exp:"Bacteria reproduce asexually by binary fission — the cell enlarges, duplicates its DNA, and splits into two identical daughter cells. Viruses need host cells; amoeba and yeast divide differently.",tags:["binary fission","bacteria","reproduction"]},{id:"q381",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"medium",stem:"Which structure allows bacteria to attach to surfaces and contribute to antibiotic resistance?",opts:["Flagellum","Pilus","Biofilm","Capsule"],ans:2,exp:"Biofilms are communities of bacteria enclosed in a self-produced matrix of polysaccharides adherent to surfaces. Biofilm bacteria are significantly more resistant to antibiotics and immune defences.",tags:["biofilm","bacteria","antibiotic resistance"]},{id:"q382",unit:"u5",chapter:"u5c18",topic:"u5c18t2",diff:"hard",stem:"Retroviruses like HIV have a unique replication mechanism that involves:",opts:["Using bacterial ribosomes","Converting RNA genome to DNA via reverse transcriptase","Replicating only in the nucleus without host enzymes","Using host DNA polymerase directly on the RNA template"],ans:1,exp:"HIV has an RNA genome and uses reverse transcriptase to make a DNA copy (cDNA). This DNA integrates into the host chromosome as a provirus. This reverse information flow (RNA→DNA) is unique to retroviruses.",tags:["HIV","retrovirus","reverse transcriptase"]},{id:"q383",unit:"u5",chapter:"u5c19",topic:"u5c19t1",diff:"easy",stem:"Protists are characterised by being:",opts:["Prokaryotic, often unicellular","Eukaryotic — primarily unicellular, but some colonial or multicellular","Only autotrophic organisms","Exclusively parasitic"],ans:1,exp:"Protists are eukaryotes that don't fit into plant, animal, or fungi categories. They include unicellular (amoeba, Paramecium) and colonial forms, as well as algae.",tags:["protists","eukaryote","unicellular"]},{id:"q384",unit:"u5",chapter:"u5c19",topic:"u5c19t2",diff:"medium",stem:"Malaria is caused by which organism?",opts:["Bacterium Vibrio cholerae","Fungus Candida","Protozoan Plasmodium","Nematode Wuchereria"],ans:2,exp:"Malaria is caused by Plasmodium (a protozoan parasite) transmitted by female Anopheles mosquitoes. There are five species that infect humans; P. falciparum is the most deadly.",tags:["malaria","Plasmodium","protozoan"]},{id:"q385",unit:"u5",chapter:"u5c20",topic:"u5c20t2",diff:"medium",stem:"Which of the following is an example of a mutualistic relationship between fungi and plant roots?",opts:["Lichen","Mycorrhiza","Rhizobium","Biofilm"],ans:1,exp:"Mycorrhizae are mutualistic associations between fungi and plant roots: the fungus receives sugars from the plant, and the plant gets enhanced mineral absorption (especially phosphorus) via the fungal network.",tags:["mycorrhiza","mutualism","fungi"]},{id:"q386",unit:"u5",chapter:"u5c20",topic:"u5c20t2",diff:"easy",stem:"Penicillin, the first antibiotic, was discovered by:",opts:["Louis Pasteur","Robert Koch","Joseph Lister","Alexander Fleming"],ans:3,exp:"Alexander Fleming discovered penicillin in 1928 when he observed that Penicillium mould inhibited bacterial growth on his Staphylococcus culture plates. This led to the development of antibiotic therapy.",tags:["penicillin","antibiotic","Fleming"]},{id:"q400",unit:"u6",chapter:"u6c21",topic:"u6c21t2",diff:"medium",stem:"Which ion is most important for opening stomata in bright light?",opts:["Na⁺","Cl⁻","Ca²⁺","K⁺"],ans:3,exp:"When light triggers stomata to open, guard cells accumulate K⁺ ions (and associated anions), lowering water potential. Water enters by osmosis, making guard cells turgid and opening the stoma.",tags:["stomata","K+ ions","guard cells"]},{id:"q401",unit:"u6",chapter:"u6c22",topic:"u6c22t1",diff:"easy",stem:"In a dicot root, the vascular tissue (xylem and phloem) is arranged:",opts:["In a ring of vascular bundles","In scattered bundles throughout the cortex","As a central solid xylem star with phloem in the angles","As parallel strands throughout the pith"],ans:2,exp:"In a dicot root, xylem forms a solid central star-shaped core, with phloem bundles alternating between the xylem arms — this is the stele (vascular cylinder).",tags:["dicot root","xylem","vascular tissue"]},{id:"q402",unit:"u6",chapter:"u6c23",topic:"u6c23t1",diff:"medium",stem:"Double fertilisation is a unique feature of:",opts:["Mosses","Ferns","Gymnosperms","Flowering plants (angiosperms)"],ans:3,exp:"In angiosperms, double fertilisation involves two sperm cells: one fuses with the egg (→ zygote, 2n) and one fuses with the two polar nuclei (→ endosperm, 3n), providing nutrients for the developing embryo.",tags:["double fertilisation","angiosperm","endosperm"]},{id:"q403",unit:"u6",chapter:"u6c23",topic:"u6c23t1",diff:"easy",stem:"The process by which pollen is transferred to the stigma of a flower is called:",opts:["Fertilisation","Pollination","Germination","Dispersal"],ans:1,exp:"Pollination is the transfer of pollen grains from an anther to the stigma of a flower. It can be achieved by wind, insects, birds, water, or other agents. Fertilisation occurs later, when pollen tubes grow to the ovule.",tags:["pollination","flower","reproduction"]},{id:"q404",unit:"u6",chapter:"u6c24",topic:"u6c24t1",diff:"medium",stem:"Gibberellins are plant hormones that primarily promote:",opts:["Root growth and leaf senescence","Stem elongation and seed germination","Fruit ripening","Stomatal closure"],ans:1,exp:"Gibberellins (GAs) promote internode elongation, seed germination, and fruit development. They are used commercially to produce seedless grapes and to promote uniform cereal germination.",tags:["gibberellin","plant hormone","stem elongation"]},{id:"q405",unit:"u6",chapter:"u6c24",topic:"u6c24t1",diff:"easy",stem:"The plant hormone responsible for ripening fruits and promoting leaf senescence is:",opts:["Auxin","Cytokinin","Abscisic acid","Ethylene"],ans:3,exp:'Ethylene (C₂H₄) is a gaseous plant hormone that promotes fruit ripening, leaf and fruit abscission, and senescence. It mediates the "one rotten apple spoils the barrel" effect.',tags:["ethylene","plant hormone","ripening"]},{id:"q406",unit:"u6",chapter:"u6c25",topic:"u6c25t2",diff:"medium",stem:"In xylem, which mechanism is primarily responsible for pulling water up tall trees?",opts:["Root pressure alone","Osmosis into the root only","Transpiration-cohesion-tension mechanism","Active pumping by xylem cells"],ans:2,exp:"The transpiration-cohesion-tension mechanism: water evaporates from leaves (transpiration) creating tension; water molecules stick together (cohesion) so the column of water is pulled upward, even in the tallest trees.",tags:["transpiration-cohesion-tension","xylem","water transport"]},{id:"q420",unit:"u7",chapter:"u7c27",topic:"u7c27t2",diff:"easy",stem:"The simplest animals with tissues are:",opts:["Porifera (sponges)","Cnidaria (jellyfish, hydra)","Platyhelminthes (flatworms)","Annelida (earthworms)"],ans:1,exp:"Cnidarians (jellyfish, coral, hydra) are the simplest animals with organised tissues (but no true organs). Sponges lack true tissues; flatworms and up have true organs.",tags:["Cnidaria","tissues","invertebrate"]},{id:"q421",unit:"u7",chapter:"u7c27",topic:"u7c27t2",diff:"medium",stem:"Sponges (Phylum Porifera) are unique among animals because they:",opts:["Are acoelomate","Are the only hermaphrodites","Lack true tissues and organs","Reproduce only asexually"],ans:2,exp:"Sponges are the only animals that lack true tissues — their cells are relatively unspecialised. They feed by filtering water through pores (ostia) using flagellated cells called choanocytes.",tags:["Porifera","sponges","no tissues"]},{id:"q422",unit:"u7",chapter:"u7c28",topic:"u7c28t1",diff:"easy",stem:"Earthworms belong to which phylum?",opts:["Nematoda","Mollusca","Platyhelminthes","Annelida"],ans:3,exp:"Earthworms are annelids (Phylum Annelida) — segmented worms. Other annelids include leeches and polychaete worms.",tags:["annelida","earthworm","phylum"]},{id:"q423",unit:"u7",chapter:"u7c29",topic:"u7c29t1",diff:"easy",stem:"Which class of molluscs includes animals with two shells joined by a hinge?",opts:["Cephalopoda","Gastropoda","Bivalvia","Polyplacophora"],ans:2,exp:"Bivalves (clams, oysters, mussels, scallops) have two shells hinged together. Gastropods (snails) have a single coiled shell, and cephalopods (squid, octopus) have a reduced or absent shell.",tags:["bivalves","mollusca","shells"]},{id:"q424",unit:"u7",chapter:"u7c30",topic:"u7c30t1",diff:"medium",stem:"The water-vascular system, used in locomotion and feeding, is a unique feature of:",opts:["Arthropoda","Annelida","Echinodermata","Cnidaria"],ans:2,exp:"Echinoderms (starfish, sea urchins) have a water-vascular system — a network of water-filled canals connected to tube feet, used for movement, feeding, and gas exchange.",tags:["echinodermata","water vascular system","tube feet"]},{id:"q425",unit:"u7",chapter:"u7c31",topic:"u7c31t1",diff:"medium",stem:"Metamorphosis in insects involves:",opts:["Only growth without structural change","Only two stages: larva and adult","Complete metamorphosis (egg → larva → pupa → adult) or incomplete metamorphosis (egg → nymph → adult)","Random transformation depending on diet"],ans:2,exp:"Complete metamorphosis (holometabolism): egg → larva → pupa → adult (e.g., butterfly, beetle, fly, bee). Incomplete metamorphosis (hemimetabolism): egg → nymph → adult (e.g., grasshopper, cockroach).",tags:["metamorphosis","insect","lifecycle"]},{id:"q440",unit:"u8",chapter:"u8c33",topic:"u8c33t1",diff:"easy",stem:"Fish breathe by extracting oxygen from water using:",opts:["Lungs","Spiracles","Gills","Skin only"],ans:2,exp:"Fish use gills to extract dissolved oxygen from water. Water flows over gill lamellae (rich in capillaries), where O₂ diffuses into and CO₂ diffuses out of the bloodstream by countercurrent exchange.",tags:["fish","gills","gas exchange"]},{id:"q441",unit:"u8",chapter:"u8c33",topic:"u8c33t1",diff:"medium",stem:"Which group of vertebrates was first to evolve a fully terrestrial (amniotic) egg?",opts:["Amphibians","Bony fish","Reptiles","Mammals"],ans:2,exp:"Reptiles were the first to evolve the amniotic egg (with a protective amnion, chorion, and allantois), freeing them from dependence on water for reproduction. This was a key adaptation for fully terrestrial life.",tags:["reptile","amniotic egg","terrestrial"]},{id:"q442",unit:"u8",chapter:"u8c34",topic:"u8c34t1",diff:"easy",stem:"All birds (Class Aves) share which characteristic?",opts:["Flight","Lack of teeth","Endothermy (warm-bloodedness)","Laying eggs"],ans:2,exp:"All birds are endothermic — they generate and maintain body heat internally. Some birds (ostriches, penguins) cannot fly, some ancestral birds had teeth, but all birds are warm-blooded.",tags:["birds","endothermy","characteristics"]},{id:"q443",unit:"u8",chapter:"u8c35",topic:"u8c35t1",diff:"medium",stem:"Which class of vertebrates uses cutaneous respiration (gas exchange through the skin) most significantly?",opts:["Reptilia","Mammalia","Pisces","Amphibia"],ans:3,exp:"Amphibians have thin, moist, permeable skin that allows significant gas exchange. Many salamanders are lungless and rely entirely on cutaneous respiration.",tags:["amphibia","cutaneous respiration","skin"]},{id:"q444",unit:"u8",chapter:"u8c36",topic:"u8c36t1",diff:"hard",stem:"Which mammals give birth to highly undeveloped young that complete development in an external pouch?",opts:["Monotremes","Placentals","Marsupials","Chiroptera"],ans:2,exp:"Marsupials (kangaroos, koalas, wombats, opossums) give birth after a very short gestation to undeveloped joeys, which crawl to the mother's pouch (marsupium) to complete their development.",tags:["marsupials","pouch","joey"]},{id:"q460",unit:"u9",chapter:"u9c38",topic:"u9c38t1",diff:"medium",stem:"The sinoatrial (SA) node initiates the heartbeat and is located in the:",opts:["Left ventricle","Left atrium","Atrioventricular septum","Right atrium"],ans:3,exp:"The SA node (pacemaker) is located in the wall of the right atrium. It generates electrical impulses that spread through the atria, pass through the AV node, and travel down the Bundle of His and Purkinje fibres to trigger ventricular contraction.",tags:["SA node","pacemaker","heart","cardiac cycle"]},{id:"q461",unit:"u9",chapter:"u9c38",topic:"u9c38t2",diff:"easy",stem:"Which type of blood vessel carries blood AWAY from the heart?",opts:["Vein","Capillary","Arteriole only","Artery"],ans:3,exp:"Arteries carry blood away from the heart (high pressure, oxygenated — except pulmonary artery). Veins carry blood toward the heart (low pressure). Capillaries are the gas exchange vessels.",tags:["artery","blood vessel","circulation"]},{id:"q462",unit:"u9",chapter:"u9c39",topic:"u9c39t1",diff:"easy",stem:"Mechanical digestion of food begins in the:",opts:["Oesophagus","Stomach","Small intestine","Mouth"],ans:3,exp:"Mechanical digestion begins in the mouth, where teeth chew (mastication) and the tongue manipulates food. Chemical digestion also begins in the mouth with salivary amylase breaking down starch.",tags:["digestion","mouth","mechanical digestion"]},{id:"q463",unit:"u9",chapter:"u9c39",topic:"u9c39t1",diff:"medium",stem:"The main site of absorption of digested nutrients in the alimentary canal is the:",opts:["Stomach","Large intestine","Liver","Small intestine"],ans:3,exp:"The small intestine (duodenum, jejunum, ileum) is the primary site of nutrient absorption. Its surface area is vastly increased by circular folds, villi, and microvilli, and it receives bile (from the liver) and pancreatic digestive enzymes.",tags:["small intestine","absorption","digestion"]},{id:"q464",unit:"u9",chapter:"u9c39",topic:"u9c39t2",diff:"medium",stem:"Bile is produced by the LIVER but stored in the:",opts:["Pancreas","Duodenum","Stomach","Gall bladder"],ans:3,exp:"Bile is produced continually by hepatocytes (liver cells) and stored and concentrated in the gall bladder. Bile is released into the duodenum when a fatty meal enters, emulsifying fats for digestion.",tags:["bile","liver","gall bladder","digestion"]},{id:"q465",unit:"u9",chapter:"u9c40",topic:"u9c40t2",diff:"medium",stem:"The cerebellum is responsible for:",opts:["Higher cognitive thinking","Vision processing","Regulating breathing rate","Coordination of movement and balance"],ans:3,exp:"The cerebellum coordinates voluntary movements, balance, and fine motor control. It receives sensory input and adjusts motor commands from the cerebral cortex.",tags:["cerebellum","brain","coordination"]},{id:"q466",unit:"u9",chapter:"u9c40",topic:"u9c40t2",diff:"easy",stem:"The peripheral nervous system (PNS) consists of:",opts:["Brain and spinal cord","Only the autonomic nervous system","All nerves outside the brain and spinal cord","Only 12 cranial nerves"],ans:2,exp:"The PNS consists of all nerves outside the central nervous system (CNS = brain + spinal cord), including 12 cranial nerves and 31 spinal nerves, plus the autonomic nervous system.",tags:["PNS","nervous system","peripheral"]},{id:"q467",unit:"u9",chapter:"u9c41",topic:"u9c41t1",diff:"medium",stem:"Insulin is produced by which cells of the pancreas?",opts:["Alpha cells","Delta cells","Beta cells","Acinar cells"],ans:2,exp:"Beta cells of the islets of Langerhans in the pancreas produce insulin (released when blood glucose is high). Alpha cells produce glucagon (released when blood glucose is low).",tags:["insulin","beta cells","pancreas","blood glucose"]},{id:"q468",unit:"u9",chapter:"u9c41",topic:"u9c41t1",diff:"easy",stem:"Type 1 diabetes mellitus is characterised by:",opts:["Insulin resistance in body cells","Overproduction of insulin","Autoimmune destruction of pancreatic beta cells","Diet-induced glucose intolerance"],ans:2,exp:"In Type 1 diabetes, the immune system attacks and destroys the beta cells of the pancreas, so little or no insulin is produced. Patients require daily insulin injections.",tags:["Type 1 diabetes","beta cells","autoimmune"]},{id:"q469",unit:"u9",chapter:"u9c42",topic:"u9c42t1",diff:"medium",stem:"Where does fertilisation of the human egg normally take place?",opts:["Uterus","Ovary","Vagina","Fallopian tube (oviduct)"],ans:3,exp:"Fertilisation normally occurs in the fallopian tube (oviduct), usually in the ampullary region. The fertilised egg (zygote) then travels to the uterus and implants in the endometrium.",tags:["fertilisation","fallopian tube","reproduction"]},{id:"q470",unit:"u9",chapter:"u9c43",topic:"u9c43t2",diff:"medium",stem:"Phagocytes destroy pathogens primarily by:",opts:["Releasing antibodies","Triggering the complement cascade only","Engulfing and digesting them","Secreting interferon"],ans:2,exp:"Phagocytes (neutrophils, macrophages, dendritic cells) engulf pathogens by phagocytosis, trapping them in a phagosome that fuses with a lysosome for enzymatic digestion. This is part of the non-specific (innate) immune response.",tags:["phagocytes","innate immunity","phagocytosis"]},{id:"q480",unit:"u10",chapter:"u10c44",topic:"u10c44t1",diff:"easy",stem:"All organisms of the same species living in the same area at the same time form a:",opts:["Community","Ecosystem","Biome","Population"],ans:3,exp:"A population is a group of individuals of the same species inhabiting a given area at the same time. Communities are all species in an area; ecosystems include abiotic factors.",tags:["population","ecology","definition"]},{id:"q481",unit:"u10",chapter:"u10c44",topic:"u10c44t2",diff:"easy",stem:"A biotic factor in an ecosystem is:",opts:["Temperature","Rainfall","Soil type","Competition between species"],ans:3,exp:"Biotic factors are living components of the environment (predators, prey, parasites, competitors, mutualists). Abiotic factors are non-living (temperature, rainfall, light, soil chemistry).",tags:["biotic abiotic","ecology"]},{id:"q482",unit:"u10",chapter:"u10c45",topic:"u10c45t1",diff:"medium",stem:"Producers in a food chain are organisms that:",opts:["Eat primary consumers","Break down dead organic matter","Eat both plants and animals","Convert solar energy to chemical energy via photosynthesis"],ans:3,exp:"Producers (autotrophs) form the base of food chains. They convert light energy (or chemical energy in chemosynthesisers) into organic molecules, making energy available to all other trophic levels.",tags:["producers","autotrophs","food chain"]},{id:"q483",unit:"u10",chapter:"u10c45",topic:"u10c45t2",diff:"medium",stem:"Which organisms are responsible for returning nutrients from dead organisms back to the soil?",opts:["Primary consumers","Producers","Tertiary consumers","Decomposers (bacteria and fungi)"],ans:3,exp:"Decomposers (mainly bacteria and fungi) break down complex organic compounds in dead organisms into simpler inorganic nutrients (mineralisation), returning them to the soil and water for use by producers.",tags:["decomposers","nutrient cycling","ecology"]},{id:"q484",unit:"u10",chapter:"u10c45",topic:"u10c45t2",diff:"hard",stem:"In the carbon cycle, which process releases CO₂ into the atmosphere from organic molecules?",opts:["Photosynthesis","Nitrogen fixation","Respiration (by all living things) and decomposition","Condensation"],ans:2,exp:"Respiration releases CO₂ as organic molecules are oxidised for energy. Decomposition by microbes also releases CO₂. Combustion of fossil fuels is a major additional source in the modern carbon cycle.",tags:["carbon cycle","respiration","CO2"]},{id:"q485",unit:"u10",chapter:"u10c46",topic:"u10c46t1",diff:"medium",stem:"Which type of population growth curve shows exponential growth followed by levelling off at carrying capacity?",opts:["J-shaped curve","Straight line","Bell curve","S-shaped (sigmoidal/logistic) curve"],ans:3,exp:"Logistic (S-shaped/sigmoidal) growth: a population grows rapidly at first (J-shaped), but growth slows as it approaches carrying capacity (K) due to limiting factors, giving an S-curve.",tags:["logistic growth","S curve","carrying capacity"]},{id:"q486",unit:"u10",chapter:"u10c46",topic:"u10c46t2",diff:"easy",stem:"Both lions and leopards compete for the same prey in a savanna. This is an example of:",opts:["Mutualism","Parasitism","Interspecific competition","Intraspecific competition"],ans:2,exp:"Interspecific competition occurs between individuals of DIFFERENT species competing for the same resource. Intraspecific competition occurs between individuals of the SAME species.",tags:["interspecific competition","ecology","Lions"]},{id:"q487",unit:"u10",chapter:"u10c46",topic:"u10c46t2",diff:"medium",stem:"Which type of symbiosis describes lichens, where a fungus and photosynthetic alga benefit each other?",opts:["Commensalism","Amensalism","Parasitism","Mutualism"],ans:3,exp:"Lichens are a mutualistic symbiosis: the fungus provides structure, moisture, and minerals; the alga (or cyanobacterium) photosynthesises and provides carbohydrates. Both benefit.",tags:["lichens","mutualism","symbiosis"]},{id:"q488",unit:"u10",chapter:"u10c47",topic:"u10c47t2",diff:"medium",stem:"Deforestation most directly increases which environmental problem?",opts:["Ozone depletion","Ocean acidification","Loss of biodiversity and increased atmospheric CO₂","Increased UV radiation"],ans:2,exp:"Deforestation destroys habitats (reducing biodiversity) and releases stored carbon (as CO₂ when trees are burned or decompose), contributing to climate change. It also increases soil erosion and disrupts water cycles.",tags:["deforestation","biodiversity","CO2","climate change"]},{id:"q489",unit:"u10",chapter:"u10c47",topic:"u10c47t2",diff:"easy",stem:"The ozone layer protects Earth's surface from:",opts:["Infrared radiation","Ultraviolet (UV) radiation","X-rays","Cosmic rays only"],ans:1,exp:"The stratospheric ozone layer (15-35 km altitude) absorbs most of the Sun's ultraviolet (UV) radiation, particularly UV-B and UV-C, protecting living organisms from DNA damage and skin cancer.",tags:["ozone layer","UV radiation","atmosphere"]},{id:"q500",unit:"u2",chapter:"u2c4",topic:"u2c4t6",diff:"medium",stem:"Which two organelles are bounded by a DOUBLE membrane?",opts:["Ribosome and vacuole","Lysosome and Golgi","Nucleus and mitochondrion","Smooth ER and centrosome"],ans:2,exp:"The nucleus and mitochondria both have double membranes (the mitochondrion also has inner membrane folds = cristae, and the nucleus has nuclear pores in the outer membrane connecting to the ER).",tags:["double membrane","nucleus","mitochondrion","organelle"]},{id:"q501",unit:"u2",chapter:"u2c8",topic:"u2c8t5",diff:"hard",stem:"After meiosis II, how many chromosomes does each of the four resulting cells contain if the original cell had 46 chromosomes?",opts:["46","92","12","23"],ans:3,exp:"Meiosis reduces chromosome number from diploid (2n=46) to haploid (n=23). After meiosis I, cells have 23 chromosomes (each still consisting of 2 chromatids). After meiosis II (sister chromatids separate), each of the 4 cells has 23 single-stranded chromosomes.",tags:["meiosis","chromosome number","haploid"]},{id:"q502",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"medium",stem:'In genetics, a "test cross" is used to determine:',opts:["The sex of offspring","Linkage between genes","The genotype of an organism with the dominant phenotype","The mutation rate"],ans:2,exp:"A test cross crosses an organism with the dominant phenotype with a homozygous recessive (aa) organism. If all offspring show the dominant phenotype, the tested organism is homozygous dominant; if half show recessive, it is heterozygous.",tags:["test cross","genotype","genetics"]},{id:"q503",unit:"u3",chapter:"u3c11",topic:"u3c11t2",diff:"hard",stem:"Okazaki fragments are short DNA fragments produced during:",opts:["Transcription on the template strand","Lagging strand synthesis during DNA replication","RNA splicing in the nucleus","Protein synthesis at ribosomes"],ans:1,exp:"Because DNA polymerase can only synthesise in the 5'→3' direction, the lagging strand must be synthesised discontinuously as short Okazaki fragments. DNA ligase later joins these fragments.",tags:["Okazaki fragments","lagging strand","DNA replication"]},{id:"q504",unit:"u1",chapter:"u1c2",topic:"u1c2t4",diff:"medium",stem:"Competitive inhibitors of an enzyme work by:",opts:["Permanently binding to the allosteric site and changing the enzyme's shape","Binding to the active site, blocking substrate access, but can be outcompeted by increasing substrate concentration","Heating the enzyme above its optimum temperature","Reducing the pH of the solution"],ans:1,exp:"Competitive inhibitors have a similar shape to the substrate and compete for the same active site. Their effect can be reversed by increasing substrate concentration — this is how many drugs work (e.g., statins inhibiting HMG-CoA reductase).",tags:["competitive inhibition","enzyme","substrate"]},{id:"q505",unit:"u1",chapter:"u1c2",topic:"u1c2t4",diff:"hard",stem:"Which term describes the decrease in enzyme activity when a non-competitive inhibitor binds to the allosteric site?",opts:["Feedback inhibition","End-product inhibition","Non-competitive inhibition","Both B and C are correct"],ans:3,exp:"Non-competitive inhibitors bind to the allosteric site (not the active site), changing the enzyme's shape so it is less effective. This cannot be overcome by adding more substrate. End-product feedback inhibition is a specific example seen in metabolic pathways.",tags:["non-competitive inhibition","allosteric","enzyme regulation"]},{id:"q506",unit:"u4",chapter:"u4c15",topic:"u4c15t1",diff:"hard",stem:"Vestigial structures support the theory of evolution because they:",opts:["Are fully functional adaptations","Demonstrate convergent evolution","Are non-functional remnants of structures useful in ancestors, suggesting common descent","Arise spontaneously in all species"],ans:2,exp:"Vestigial structures (e.g., human tailbone/coccyx, appendix, whale hip bones) are reduced or non-functional structures inherited from ancestors in which they were useful, providing evidence for common descent.",tags:["vestigial","evidence","evolution"]},{id:"q507",unit:"u9",chapter:"u9c40",topic:"u9c40t3",diff:"medium",stem:"The knee-jerk reflex is controlled without involving the brain. It is mediated by a:",opts:["Neuromuscular junction","Spinal reflex arc","Voluntary nerve pathway","Ganglion in the sympathetic chain"],ans:1,exp:"The knee-jerk (patellar) reflex is a monosynaptic spinal reflex arc: stretch receptor in tendon → sensory neuron → spinal cord → motor neuron → muscle contraction. It doesn't involve the brain.",tags:["reflex arc","spinal cord","nervous system"]},{id:"q508",unit:"u9",chapter:"u9c41",topic:"u9c41t2",diff:"medium",stem:"How does a steroid hormone differ from a peptide hormone in how it affects a target cell?",opts:["Steroid hormones bind to cell surface receptors only","Peptide hormones freely enter the nucleus; steroids cannot","Steroid hormones are lipid-soluble and can cross the cell membrane to act directly on DNA","Steroid hormones only affect muscle cells"],ans:2,exp:"Steroid hormones are lipid-soluble, so they diffuse through the plasma membrane and bind to intracellular receptors that act as transcription factors to directly alter gene expression. Peptide hormones are water-soluble and act via second messengers at surface receptors.",tags:["steroid hormone","peptide hormone","mechanism of action"]},{id:"q509",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"hard",stem:"Horizontal gene transfer in bacteria can occur by all of the following EXCEPT:",opts:["Conjugation (direct cell-to-cell plasmid transfer)","Transduction (via bacteriophage)","Transformation (uptake of free DNA from the environment)","Mitosis"],ans:3,exp:"Bacteria do not undergo mitosis (a eukaryotic process). Horizontal gene transfer occurs by: conjugation, transduction, and transformation — all of which allow non-vertical acquisition of genetic material.",tags:["horizontal gene transfer","bacteria","conjugation","transduction"]},{id:"q510",unit:"u6",chapter:"u6c25",topic:"u6c25t2",diff:"hard",stem:"The Casparian strip in plant roots is important because:",opts:["It provides mechanical support to the cortex","It is the site of lateral root formation","It forces water and minerals to pass through cells (symplastic pathway) before entering xylem, allowing selectivity","It prevents insects from entering the root"],ans:2,exp:"The Casparian strip is a band of suberin (waterproof wax) in the cell walls of the endodermis. It blocks the apoplastic pathway, forcing all water and minerals to cross through the living cells of the endodermis, which can select what enters the vascular bundle.",tags:["Casparian strip","endodermis","apoplast","symplast"]}],xv=[{id:"q600",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"easy",stem:"Which property explains why water has a high surface tension?",opts:["Its high boiling point","Its ability to dissolve salts","Hydrogen bonding between water molecules at the surface","Its low density as a liquid"],ans:2,exp:"Hydrogen bonds between water molecules create cohesion. At the surface, molecules have fewer neighbours to hydrogen-bond with, so they bond more strongly with each other — creating surface tension that allows insects like water striders to walk on water.",tags:["surface tension","hydrogen bond","water"]},{id:"q601",unit:"u1",chapter:"u1c2",topic:"u1c2t3",diff:"medium",stem:"Pure water has a pH of:",opts:["0","1","14","7"],ans:3,exp:"Pure water has equal concentrations of H⁺ and OH⁻ (1×10⁻⁷ mol/L each), giving a pH of 7 — defined as neutral on the pH scale.",tags:["pH","water","neutral"]},{id:"q602",unit:"u1",chapter:"u1c2",topic:"u1c2t2",diff:"medium",stem:"Which type of organic molecule provides the quickest source of energy during exercise?",opts:["Lipids","Nucleic acids","Proteins","Carbohydrates"],ans:3,exp:"Carbohydrates (primarily glucose and glycogen) are the body's preferred quick energy source. They are more rapidly broken down to ATP than fats or proteins.",tags:["energy","carbohydrates","exercise"]},{id:"q603",unit:"u1",chapter:"u1c3",topic:"u1c3t4",diff:"medium",stem:"The information in DNA flows to proteins via RNA. This is known as the:",opts:["Genetic code","Central dogma of molecular biology","Molecular hypothesis","Gene expression pathway"],ans:1,exp:"The central dogma (Crick, 1958) describes the flow of genetic information: DNA → (transcription) → RNA → (translation) → Protein. Reverse transcription (RNA→DNA) also occurs in retroviruses.",tags:["central dogma","DNA","RNA","protein"]},{id:"q604",unit:"u1",chapter:"u1c3",topic:"u1c3t1",diff:"hard",stem:"When two monosaccharides join to form a disaccharide, what type of bond forms?",opts:["Peptide bond","Phosphodiester bond","Hydrogen bond","Glycosidic bond"],ans:3,exp:"Glycosidic bonds (formed by dehydration synthesis) join monosaccharides together. For example, two glucose units form maltose via an α-1,4-glycosidic bond.",tags:["glycosidic bond","disaccharide","carbohydrate"]},{id:"q605",unit:"u1",chapter:"u1c3",topic:"u1c3t4",diff:"easy",stem:"DNA differs from RNA in that DNA:",opts:["Contains uracil","Is single-stranded","Contains the sugar deoxyribose and thymine","Is only found in the cytoplasm"],ans:2,exp:"DNA contains deoxyribose (one fewer oxygen) and thymine. RNA contains ribose and uracil. DNA is usually double-stranded; RNA is single-stranded.",tags:["DNA","RNA","differences"]},{id:"q620",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"hard",stem:"The inner membrane of mitochondria is highly folded into structures called:",opts:["Lamellae","Cristae","Grana","Stroma"],ans:1,exp:"The inner mitochondrial membrane is folded into cristae (singular: crista), greatly increasing the surface area available for the electron transport chain and ATP synthase.",tags:["cristae","mitochondria","inner membrane"]},{id:"q621",unit:"u2",chapter:"u2c4",topic:"u2c4t4",diff:"medium",stem:"Cilia and flagella are made of:",opts:["Actin filaments only","Intermediate filaments","A 9+2 arrangement of microtubules","Collagen fibres"],ans:2,exp:'Both cilia and flagella contain a "9+2" array of microtubules (9 doublets around a central pair). Dynein motor proteins use ATP to slide microtubule doublets, causing bending motion.',tags:["cilia","flagella","microtubules","9+2"]},{id:"q622",unit:"u2",chapter:"u2c5",topic:"u2c5t1",diff:"medium",stem:"Facilitated diffusion differs from simple diffusion in that it:",opts:["Moves substances against their concentration gradient","Requires ATP energy","Uses carrier proteins or channel proteins — but still moves down the gradient","Only occurs in animal cells"],ans:2,exp:"Facilitated diffusion uses specific membrane proteins (channels or carriers) to transport substances down their concentration gradient without ATP. Simple diffusion requires no proteins.",tags:["facilitated diffusion","membrane proteins","transport"]},{id:"q623",unit:"u2",chapter:"u2c6",topic:"u2c6t1",diff:"medium",stem:"Which wavelengths of light does chlorophyll absorb MOST efficiently?",opts:["Green and yellow","Blue-violet and red only","All visible wavelengths equally","Ultraviolet only"],ans:1,exp:"Chlorophyll a and b absorb blue-violet (~430-450 nm) and red (~640-680 nm) light most efficiently. Green light (~500-560 nm) is reflected — giving plants their green colour.",tags:["chlorophyll","absorption spectrum","light"]},{id:"q624",unit:"u2",chapter:"u2c6",topic:"u2c6t4",diff:"hard",stem:"What is the product of photosystem I (PSI)?",opts:["O₂ and ATP","NADPH and regenerated plastocyanin","ATP by chemiosmosis","ADP"],ans:1,exp:"Photosystem I re-energises electrons from Photosystem II and passes them via iron-sulfur proteins to ferredoxin, which reduces NADP⁺ to NADPH. PSI absorbs light at ~700 nm (P700).",tags:["photosystem I","NADPH","light reactions"]},{id:"q625",unit:"u2",chapter:"u2c7",topic:"u2c7t2",diff:"hard",stem:"In glycolysis, the 6-carbon glucose molecule is ultimately converted to:",opts:["2 acetyl-CoA","2 lactic acid","2 pyruvate (3C each)","1 citrate"],ans:2,exp:"Glycolysis splits glucose (6C) into 2 molecules of pyruvate (3C each), producing 2 net ATP and 2 NADH. Pyruvate is then decarboxylated to acetyl-CoA before the Krebs cycle.",tags:["glycolysis","pyruvate","ATP"]},{id:"q626",unit:"u2",chapter:"u2c7",topic:"u2c7t4",diff:"medium",stem:"The approximate total ATP yield from one molecule of glucose in aerobic respiration is:",opts:["2 ATP","4 ATP","38 ATP","100 ATP"],ans:2,exp:"Aerobic respiration produces approximately 36-38 ATP per glucose: 2 from glycolysis, 2 from the Krebs cycle, and ~32-34 from oxidative phosphorylation (ETC + ATP synthase).",tags:["ATP yield","aerobic respiration","total"]},{id:"q627",unit:"u2",chapter:"u2c8",topic:"u2c8t2",diff:"easy",stem:"During telophase of mitosis:",opts:["Chromosomes align at the equatorial plate","Sister chromatids are pulled apart","New nuclear envelopes form around each chromosome set and chromosomes decondense","The cell plate forms (in plants)"],ans:2,exp:"During telophase, the separated chromosomes reach the poles, the nuclear envelope re-forms around each chromosome set, and chromosomes decondense back to chromatin.",tags:["telophase","mitosis","nuclear envelope"]},{id:"q640",unit:"u3",chapter:"u3c9",topic:"u3c9t1",diff:"easy",stem:"Gregor Mendel conducted his famous genetics experiments on:",opts:["Fruit flies (Drosophila)","Field peas (Pisum sativum)","Maize (Zea mays)","Mice"],ans:1,exp:"Mendel used garden peas (Pisum sativum) because they had distinct, easily observable traits, naturally self-pollinated, grew quickly, and he could control crosses artificially.",tags:["Mendel","Pisum sativum","peas"]},{id:"q641",unit:"u3",chapter:"u3c9",topic:"u3c9t2",diff:"medium",stem:"An organism with genotype AaBbCc produces how many different types of gametes?",opts:["2","4","8","6"],ans:2,exp:"For each heterozygous gene, 2 types of alleles can go into gametes. With 3 genes (AaBbCc), the number of gamete types = 2³ = 8.",tags:["gametes","genotype","probability"]},{id:"q642",unit:"u3",chapter:"u3c10",topic:"u3c10t1",diff:"hard",stem:"Epistasis is a gene interaction in which:",opts:["Two genes are always co-inherited","One gene masks the expression of another gene at a different locus","Alleles of the same gene interact","Both dominant alleles are expressed"],ans:1,exp:"Epistasis occurs when one gene (epistatic gene) masks or modifies the expression of another gene at a different locus (hypostatic gene). This can alter the expected 9:3:3:1 dihybrid ratio.",tags:["epistasis","gene interaction","dihybrid"]},{id:"q643",unit:"u3",chapter:"u3c10",topic:"u3c10t2",diff:"medium",stem:"A man is colour blind. What is his daughter's relationship to this trait?",opts:["The daughter will definitely be colour blind","The daughter will never be colour blind","The daughter must be a carrier","The daughter may be normal or carrier depending on the mother's genotype"],ans:3,exp:"Colour blindness is X-linked recessive. A colour blind father (XᶜY) must give his X chromosome (Xᶜ) to all daughters. Daughters will be at minimum carriers (XᶜX from mother with normal vision). If the mother is also a carrier or colour blind, the daughter could be colour blind.",tags:["colour blindness","X-linked","carrier"]},{id:"q644",unit:"u3",chapter:"u3c11",topic:"u3c11t2",diff:"medium",stem:"Which enzyme joins the Okazaki fragments on the lagging strand during DNA replication?",opts:["DNA helicase","Primase","DNA polymerase III","DNA ligase"],ans:3,exp:"DNA ligase seals the nicks between Okazaki fragments on the lagging strand by forming phosphodiester bonds, creating a continuous strand.",tags:["DNA ligase","lagging strand","Okazaki fragments"]},{id:"q645",unit:"u3",chapter:"u3c11",topic:"u3c11t3",diff:"hard",stem:"In eukaryotes, where does transcription occur?",opts:["At ribosomes","In the cytoplasm","In the nucleus","On the cell membrane"],ans:2,exp:"Transcription occurs in the nucleus of eukaryotic cells, where RNA polymerase accesses the DNA template. The pre-mRNA is then processed and exported to the cytoplasm for translation.",tags:["transcription","nucleus","eukaryote"]},{id:"q646",unit:"u3",chapter:"u3c11",topic:"u3c11t4",diff:"medium",stem:"Stop codons signal the end of translation. Which of the following is a stop codon?",opts:["AUG","GGG","UAA","CCC"],ans:2,exp:"The three stop codons are UAA (ochre), UAG (amber), and UGA (opal). They do not code for any amino acid; instead, they signal release factors to end translation.",tags:["stop codon","UAA","translation"]},{id:"q647",unit:"u3",chapter:"u3c13",topic:"u3c13t1",diff:"medium",stem:"A deletion mutation of one nucleotide in a coding sequence causes a:",opts:["Silent mutation","Conservative mutation","Missense mutation","Frameshift mutation"],ans:3,exp:"Deletion (or insertion) of one nucleotide shifts the reading frame — all codons downstream are misread. This is a frameshift mutation, usually causing a non-functional protein.",tags:["frameshift mutation","deletion","mutation"]},{id:"q648",unit:"u3",chapter:"u3c13",topic:"u3c13t1",diff:"easy",stem:"A point mutation that results in a DIFFERENT amino acid being coded for is called a:",opts:["Silent mutation","Missense mutation","Nonsense mutation","Frameshift mutation"],ans:1,exp:"A missense mutation changes one codon so that it codes for a different amino acid. This may or may not affect protein function depending on where it occurs and the properties of the new amino acid.",tags:["missense mutation","point mutation"]},{id:"q649",unit:"u3",chapter:"u3c12",topic:"u3c12t3",diff:"medium",stem:"Gene therapy aims to treat genetic disease by:",opts:["Transplanting a donor organ","Cloning the patient","Introducing a functional copy of a defective gene into a patient's cells","Administering a protein that the patient cannot produce"],ans:2,exp:"Gene therapy delivers a functional gene (usually via a viral vector) into the patient's cells to compensate for a defective or missing gene. The first clinical success was treating X-linked SCID (Severe Combined Immunodeficiency).",tags:["gene therapy","genetic disease","viral vector"]},{id:"q660",unit:"u4",chapter:"u4c14",topic:"u4c14t1",diff:"medium",stem:"Relative dating of fossils determines age by:",opts:["Measuring radioactive decay of carbon-14","Analysing DNA preserved in the fossil","Comparing position in rock strata (deeper = older in undisturbed rock)","Using uranium-238 decay rates"],ans:2,exp:"Relative dating uses stratigraphy — the principle that in undisturbed sedimentary rock, lower layers are older. This gives the relative age of fossils but not an absolute date in years.",tags:["relative dating","stratigraphy","fossil"]},{id:"q661",unit:"u4",chapter:"u4c15",topic:"u4c15t2",diff:"medium",stem:"Comparative embryology supports evolution by showing that:",opts:["All embryos look identical at all stages","Unrelated species have identical adult forms","Embryos of different vertebrates look similar in early stages and share structures (e.g., pharyngeal pouches)","Embryos develop faster than adults"],ans:2,exp:"Vertebrate embryos share common features early in development (e.g., pharyngeal pouches, tail), suggesting a shared common ancestor. These features diverge as development proceeds.",tags:["comparative embryology","evidence for evolution","pharyngeal pouch"]},{id:"q662",unit:"u4",chapter:"u4c15",topic:"u4c15t3",diff:"medium",stem:"Which is the correct modern definition of a species?",opts:["A group of organisms that look identical","A group of organisms that share at least one gene","A biological species is a group of populations that can interbreed and produce fertile offspring","Any group of organisms classified in the same genus"],ans:2,exp:"The Biological Species Concept (Mayr, 1942) defines a species as a population of potentially interbreeding organisms that produce fertile offspring and are reproductively isolated from other groups.",tags:["species","biological species concept","Mayr"]},{id:"q663",unit:"u4",chapter:"u4c16",topic:"u4c16t1",diff:"hard",stem:"Which mechanism of evolution requires the SMALLEST population size to have the greatest impact?",opts:["Natural selection","Gene flow","Mutation","Genetic drift"],ans:3,exp:"Genetic drift — random changes in allele frequencies — has the greatest effect in small populations. In a small population, chance events can cause alleles to become fixed or lost, regardless of their adaptive value.",tags:["genetic drift","small population","evolution"]},{id:"q664",unit:"u4",chapter:"u4c17",topic:"u4c17t2",diff:"medium",stem:"The scientific name of an organism written in binomial nomenclature consists of:",opts:["Kingdom and phylum","Family and genus","Genus and species","Order and family"],ans:2,exp:"Binomial nomenclature (Linnaeus) gives each species a two-part name: Genus (capitalised) + species (lowercase). For example, Homo sapiens for modern humans.",tags:["binomial nomenclature","Linnaeus","taxonomy"]},{id:"q665",unit:"u4",chapter:"u4c17",topic:"u4c17t2",diff:"easy",stem:"In Linnaean classification, the most specific taxonomic rank is:",opts:["Class","Phylum","Species","Genus"],ans:2,exp:"The hierarchy from most general to most specific: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species. Species is the most specific rank.",tags:["taxonomy","species","Linnaean classification"]},{id:"q680",unit:"u5",chapter:"u5c18",topic:"u5c18t1",diff:"medium",stem:"Bacteriophages are viruses that infect:",opts:["Human liver cells","Plants only","Bacteria","Fungi"],ans:2,exp:'Bacteriophages (or "phages") are viruses that specifically infect bacteria. They are used in research to study gene regulation and are being explored as alternatives to antibiotics (phage therapy).',tags:["bacteriophage","bacteria","virus"]},{id:"q681",unit:"u5",chapter:"u5c18",topic:"u5c18t2",diff:"medium",stem:"The lysogenic cycle of a bacteriophage differs from the lytic cycle because in the lysogenic cycle:",opts:["The host cell always dies immediately","The virus's genetic material integrates into the host chromosome as a prophage","No viral proteins are ever produced","The virus only infects eukaryotic cells"],ans:1,exp:"In the lysogenic cycle, viral DNA integrates into the host chromosome as a prophage and may remain dormant for many generations. It can be induced to re-enter the lytic cycle by environmental stresses.",tags:["lysogenic cycle","prophage","bacteriophage"]},{id:"q682",unit:"u5",chapter:"u5c19",topic:"u5c19t1",diff:"easy",stem:"Which protist causes African sleeping sickness?",opts:["Plasmodium vivax","Entamoeba histolytica","Trypanosoma brucei","Giardia lamblia"],ans:2,exp:"Trypanosoma brucei causes African trypanosomiasis (sleeping sickness), transmitted by the tsetse fly. It infects the central nervous system, causing neurological symptoms and eventually coma.",tags:["Trypanosoma","sleeping sickness","protozoa"]},{id:"q683",unit:"u5",chapter:"u5c20",topic:"u5c20t1",diff:"medium",stem:"Which structure do all fungi possess that is NOT found in plant cells?",opts:["Cell wall","Vacuole","Chitin-based cell wall","Mitochondria"],ans:2,exp:"Fungal cell walls are made of chitin (not cellulose as in plants). This difference makes fungi more distinct from plants than their cell walls might suggest — and it also means antifungal drugs can target chitin synthesis.",tags:["fungi","chitin","cell wall"]},{id:"q684",unit:"u5",chapter:"u5c20",topic:"u5c20t2",diff:"easy",stem:"Yeast is a unicellular fungus that reproduces asexually by:",opts:["Binary fission","Fragmentation","Budding","Spore formation only"],ans:2,exp:"Yeast reproduces primarily by budding — a small daughter cell forms as an outgrowth from the parent cell, then pinches off. This differs from the binary fission of bacteria.",tags:["yeast","budding","reproduction","fungi"]},{id:"q685",unit:"u5",chapter:"u5c20",topic:"u5c20t2",diff:"medium",stem:"Athlete's foot (tinea pedis) is caused by:",opts:["Ringworm virus","Staphylococcus aureus bacteria","Dermatophyte fungi","Candida yeast"],ans:2,exp:"Athlete's foot is caused by dermatophyte fungi (mainly Trichophyton rubrum), which break down keratin in skin. It is treated with antifungal medications (e.g., clotrimazole).",tags:["athletes foot","dermatophyte","fungal infection"]},{id:"q700",unit:"u6",chapter:"u6c21",topic:"u6c21t3",diff:"medium",stem:"Auxin (IAA) primarily promotes:",opts:["Cell division in the apical meristem only","Elongation of cells on the shaded side of a shoot, causing bending toward light (phototropism)","Root elongation at all concentrations","Fruit ripening and abscission"],ans:1,exp:"Auxin (Indole-3-acetic acid, IAA) moves away from light. Higher concentrations on the shaded side promote cell elongation there, causing the shoot to bend toward light. This is the mechanism of phototropism.",tags:["auxin","IAA","phototropism","cell elongation"]},{id:"q701",unit:"u6",chapter:"u6c21",topic:"u6c21t3",diff:"medium",stem:"Abscisic acid (ABA) is a plant hormone that primarily:",opts:["Promotes cell division","Inhibits seed germination and promotes stomatal closure under drought stress","Causes rapid fruit ripening","Stimulates lateral root growth"],ans:1,exp:'ABA is the "stress hormone" of plants. It induces stomatal closure (conserving water during drought), promotes dormancy, and inhibits germination until conditions are favourable.',tags:["abscisic acid","ABA","drought","stomata"]},{id:"q702",unit:"u6",chapter:"u6c22",topic:"u6c22t1",diff:"easy",stem:"The hypocotyl of a seedling is:",opts:["The first root that emerges","The region of the stem between the roots and the cotyledons","The seed leaf","The shoot apex above the cotyledons"],ans:1,exp:"The hypocotyl is the embryonic stem between the radicle (root) and the cotyledons (seed leaves). In many dicots it elongates rapidly to push the cotyledons above the soil.",tags:["hypocotyl","seedling","germination"]},{id:"q703",unit:"u6",chapter:"u6c22",topic:"u6c22t2",diff:"medium",stem:"What is the difference between monocots and dicots?",opts:["Monocots produce flowers; dicots do not","Dicots have parallel leaf venation; monocots have net venation","Monocots have one cotyledon and parallel leaf veins; dicots have two cotyledons and branching veins","Monocots have secondary growth; dicots do not"],ans:2,exp:"Key differences: monocots — 1 cotyledon, parallel leaf veins, fibrous roots, scattered vascular bundles. Dicots — 2 cotyledons, branching leaf veins, taproot, vascular bundles in a ring.",tags:["monocot","dicot","cotyledon","leaf venation"]},{id:"q704",unit:"u6",chapter:"u6c25",topic:"u6c25t1",diff:"medium",stem:"In phloem translocation, sugar is loaded into sieve elements against a concentration gradient by:",opts:["Passive diffusion only","Osmosis","Active transport (coupled to proton pumps)","Bulk flow only"],ans:2,exp:"Sucrose is actively loaded into phloem sieve elements (companion cells) by proton-coupled sucrose transporters (active transport), creating high osmotic pressure. This drives water in by osmosis, generating the pressure-flow that moves phloem sap.",tags:["phloem loading","active transport","sucrose","pressure flow"]},{id:"q720",unit:"u7",chapter:"u7c27",topic:"u7c27t3",diff:"medium",stem:"Nematodes (roundworms) are unsegmented and have a:",opts:["True coelom lined by mesoderm","Pseudocoelom (false coelom) not fully lined by mesoderm","No body cavity (acoelomate)","Single-layered body wall"],ans:1,exp:"Nematodes have a pseudocoelom — a fluid-filled body cavity that is not fully surrounded by mesoderm (unlike the true coelom of annelids and vertebrates). It serves as a hydrostatic skeleton.",tags:["nematode","pseudocoelom","body cavity"]},{id:"q721",unit:"u7",chapter:"u7c29",topic:"u7c29t2",diff:"easy",stem:"Flatworms (Platyhelminthes) are:",opts:["Coelomate and segmented","Pseudocoelomate with a complete gut","Acoelomate with no distinct digestive system (or only sac-like gut)","Long nematode-like worms"],ans:2,exp:"Flatworms are acoelomate (no body cavity) and have either no gut (tapeworms) or an incomplete gut (one opening). They have bilateral symmetry, three germ layers, and are flat to allow gas exchange by diffusion.",tags:["flatworm","Platyhelminthes","acoelomate"]},{id:"q722",unit:"u7",chapter:"u7c30",topic:"u7c30t1",diff:"medium",stem:"An echinoderm has a body plan based on:",opts:["Bilateral symmetry throughout life","Pentaradial (five-fold) symmetry as adults","Triradial symmetry","Complete asymmetry"],ans:1,exp:"Adult echinoderms (sea stars, sea urchins, sand dollars) have pentaradial (five-fold) symmetry. Their larvae are bilaterally symmetrical, suggesting evolutionary links to bilateral ancestors.",tags:["echinodermata","pentaradial symmetry","body plan"]},{id:"q723",unit:"u7",chapter:"u7c31",topic:"u7c31t1",diff:"medium",stem:"In insects, the open circulatory system is characterised by:",opts:["Blood flowing through closed vessels to all tissues","A four-chambered heart","Haemolymph bathing organs directly in body cavities (haemocoel)","Blood carrying O₂ to cells via haemoglobin"],ans:2,exp:"Insects have an open circulatory system: haemolymph (not true blood) is pumped by a dorsal heart into sinuses (haemocoel) where it directly bathes the organs. Gases are distributed by the tracheal system, not blood.",tags:["insect","open circulatory system","haemolymph"]},{id:"q724",unit:"u7",chapter:"u7c31",topic:"u7c31t2",diff:"easy",stem:"The complete metamorphosis lifecycle of a butterfly (Lepidoptera) is:",opts:["Egg → Nymph → Adult","Egg → Larva → Adult","Egg → Larva (caterpillar) → Pupa (chrysalis) → Adult (butterfly)","Egg → Adult directly"],ans:2,exp:"Butterflies undergo holometabolism (complete metamorphosis): egg → caterpillar (larva, which feeds and grows) → pupa (chrysalis, extensive transformation) → adult butterfly.",tags:["butterfly","complete metamorphosis","holometabolism","lifecycle"]},{id:"q740",unit:"u8",chapter:"u8c33",topic:"u8c33t1",diff:"medium",stem:"Cartilaginous fish (sharks, rays) differ from bony fish in that they:",opts:["Breathe via lungs","Lack scales","Have a skeleton entirely made of cartilage and lack a swim bladder","Are invertebrates"],ans:2,exp:"Chondrichthyes (sharks, rays, chimaeras) have a cartilaginous skeleton (not bone), lack a swim bladder, must keep swimming to avoid sinking, and have placoid scales.",tags:["cartilaginous fish","Chondrichthyes","shark","cartilage"]},{id:"q741",unit:"u8",chapter:"u8c34",topic:"u8c34t1",diff:"medium",stem:"Which adaptation allows birds to have extremely efficient gas exchange for the high metabolic demands of flight?",opts:["Bidirectional airflow through lungs similar to mammals","Blind-ended alveoli for maximum surface area","Air sacs allowing unidirectional airflow through parabronchi for continuous O₂ extraction","Gills partially retained from reptilian ancestors"],ans:2,exp:"Birds have a unique respiratory system with air sacs and parabronchi. Air flows unidirectionally through parabronchi, allowing continuous, efficient O₂ extraction even during both inhalation and exhalation.",tags:["birds","respiration","air sacs","parabronchi"]},{id:"q742",unit:"u8",chapter:"u8c35",topic:"u8c35t1",diff:"medium",stem:"Why must amphibians remain close to water or moist environments?",opts:["They cannot regulate body temperature","They can only eat aquatic prey","Their eggs lack a waterproof membrane and adults lose water through permeable skin","Their limbs are too weak for terrestrial locomotion"],ans:2,exp:"Amphibian eggs lack a waterproof amnion and dry out in air. Adult amphibians have thin, permeable skin that allows water loss (desiccation) — requiring moist environments. Most also need water for reproduction.",tags:["amphibia","water dependence","permeable skin","egg"]},{id:"q743",unit:"u8",chapter:"u8c36",topic:"u8c36t2",diff:"easy",stem:"Which of the following is a primate characteristic?",opts:["One pair of mammary glands only","Claws instead of nails","No stereo vision","Forward-facing eyes providing binocular vision and depth perception"],ans:3,exp:"Primates are characterised by forward-facing eyes (binocular vision), grasping hands with flat nails, enlarged brain, and flexible shoulder joints — adaptations for arboreal (tree-living) life.",tags:["primates","binocular vision","primate characteristics"]},{id:"q760",unit:"u9",chapter:"u9c38",topic:"u9c38t3",diff:"hard",stem:"The lymphatic system's primary roles include all of the following EXCEPT:",opts:["Returning interstitial fluid to the bloodstream","Transporting dietary fats from the intestine","Producing red blood cells in lymph nodes","Immune surveillance and lymphocyte production"],ans:2,exp:"The lymphatic system returns excess interstitial fluid to the blood, transports fats (as chyle via lacteals), and is the site of lymphocyte development and immune responses. Red blood cells are produced in the red bone marrow, NOT lymph nodes.",tags:["lymphatic system","red blood cells","lymph nodes"]},{id:"q761",unit:"u9",chapter:"u9c39",topic:"u9c39t3",diff:"medium",stem:"The liver performs all of the following EXCEPT:",opts:["Detoxification of drugs and alcohol","Storage of glycogen","Production of bile","Secretion of insulin into the bloodstream"],ans:3,exp:"Insulin is produced by the pancreatic beta cells — NOT the liver. The liver does: detoxification, glycogen storage/release, bile production, plasma protein synthesis, urea production, lipid metabolism.",tags:["liver","insulin","function"]},{id:"q762",unit:"u9",chapter:"u9c40",topic:"u9c40t1",diff:"hard",stem:"The myelin sheath around neurons:",opts:["Produces neurotransmitters","Is made by astrocytes in the PNS","Is produced by Schwann cells and increases the speed of nerve impulse conduction","Prevents the action potential entirely"],ans:2,exp:"The myelin sheath is produced by Schwann cells (PNS) and oligodendrocytes (CNS). It insulates the axon, forcing the action potential to jump between Nodes of Ranvier (saltatory conduction), greatly increasing conduction speed.",tags:["myelin sheath","Schwann cells","saltatory conduction","nerve impulse"]},{id:"q763",unit:"u9",chapter:"u9c41",topic:"u9c41t2",diff:"medium",stem:"When blood glucose falls below normal levels, the pancreas secretes:",opts:["Insulin","Adrenaline","Glucagon","Cortisol"],ans:2,exp:"Glucagon (from alpha cells of the pancreas) is released when blood glucose is low. It stimulates glycogenolysis (glycogen breakdown) and gluconeogenesis in the liver, raising blood glucose back to normal.",tags:["glucagon","blood glucose","pancreas","homeostasis"]},{id:"q764",unit:"u9",chapter:"u9c42",topic:"u9c42t2",diff:"medium",stem:"The role of the placenta in human pregnancy includes:",opts:["Production of the embryo's sperm in early gestation","Complete separation of maternal and foetal blood","Exchange of gases, nutrients, and waste products between mother and foetus","Production of gametes"],ans:2,exp:"The placenta allows O₂ and nutrients to diffuse from maternal blood to foetal blood, and CO₂/waste to diffuse in the opposite direction, without direct mixing of blood. It also secretes hCG and progesterone to maintain pregnancy.",tags:["placenta","pregnancy","gas exchange"]},{id:"q765",unit:"u9",chapter:"u9c43",topic:"u9c43t1",diff:"easy",stem:"The first (non-specific) line of defence against pathogens in the human body includes:",opts:["Antibody production","T cell activation","Phagocytosis by macrophages at specific sites","Skin, mucus membranes, and stomach acid"],ans:3,exp:"The first line of defence is physical/chemical barriers: skin (prevents entry), mucus and cilia (trap and remove pathogens), stomach acid (kills organisms), and tears/saliva (lysozyme enzyme). These are non-specific.",tags:["innate immunity","first line defence","skin","mucus"]},{id:"q780",unit:"u10",chapter:"u10c44",topic:"u10c44t2",diff:"medium",stem:"Which biome is characterised by extreme cold, permafrost, and very low precipitation?",opts:["Taiga (boreal forest)","Desert","Temperate grassland","Tundra"],ans:3,exp:"Tundra biomes are found at high latitudes (Arctic) and high altitudes. They have permafrost, very short growing seasons (<60 days), little precipitation, and are dominated by mosses, lichens, and dwarf shrubs.",tags:["tundra","biome","permafrost"]},{id:"q781",unit:"u10",chapter:"u10c44",topic:"u10c44t2",diff:"easy",stem:"The biome with the greatest biodiversity is the:",opts:["Tundra","Temperate forest","Tropical rainforest","Desert"],ans:2,exp:"Tropical rainforests cover about 7% of the land surface but contain over 50% of all species. High year-round temperatures, abundant rainfall, and complex vertical structure support massive biodiversity.",tags:["tropical rainforest","biodiversity","biome"]},{id:"q782",unit:"u10",chapter:"u10c45",topic:"u10c45t2",diff:"medium",stem:"In the nitrogen cycle, denitrification converts:",opts:["N₂ to NH₃","Nitrites to nitrates","Nitrates back to N₂ gas","Ammonium to nitrites"],ans:2,exp:"Denitrification converts nitrates (NO₃⁻) and nitrites (NO₂⁻) back to N₂ gas (or N₂O), returning nitrogen to the atmosphere. It is carried out by anaerobic bacteria (e.g., Pseudomonas) in waterlogged soils.",tags:["denitrification","nitrogen cycle","nitrate"]},{id:"q783",unit:"u10",chapter:"u10c45",topic:"u10c45t2",diff:"medium",stem:"In the phosphorus cycle, unlike nitrogen and carbon, phosphorus:",opts:["Has a fast gaseous phase in the atmosphere","Cycles rapidly between living organisms and air","Has no significant atmospheric phase — it cycles through soil, water, and rock","Is fixed by bacteria in root nodules"],ans:2,exp:"Unlike carbon (CO₂) and nitrogen (N₂), phosphorus has no gaseous phase. It cycles from rock/soil (weathering) → plants → animals → decomposers → soil. Eutrophication is often caused by excess phosphorus runoff.",tags:["phosphorus cycle","no gaseous phase","ecology"]},{id:"q784",unit:"u10",chapter:"u10c46",topic:"u10c46t3",diff:"hard",stem:"Interspecific competition that results in the complete elimination of one species from an ecosystem is an example of:",opts:["Predation","Mutualism","Competitive exclusion principle","Character displacement"],ans:2,exp:"The competitive exclusion principle (Gause's law) states that two species competing for the same limiting resource cannot stably coexist — one will eventually outcompete and eliminate the other.",tags:["competitive exclusion","ecology","Gause"]},{id:"q785",unit:"u10",chapter:"u10c47",topic:"u10c47t1",diff:"medium",stem:"Which of the following best describes primary succession?",opts:["Re-colonisation of an area after a disturbance where soil still exists","Gradual change in species composition in a stable ecosystem","Colonisation of a bare substrate (rock, lava) where no soil exists","Replacement of forest by grassland due to climate"],ans:2,exp:"Primary succession starts on a new substrate with no soil (bare rock, volcanic lava, sand dunes). Pioneer species (lichens, mosses) begin building soil, eventually allowing more complex communities to establish.",tags:["primary succession","pioneer species","ecology"]},{id:"q786",unit:"u10",chapter:"u10c47",topic:"u10c47t2",diff:"easy",stem:"The primary cause of biodiversity loss today is:",opts:["Naturally occurring asteroid impacts","Introduction of domesticated animals","Acid rain from sulfur dioxide","Habitat destruction by humans (deforestation, urbanisation, agriculture)"],ans:3,exp:"Habitat destruction is the leading cause of biodiversity loss. When natural habitats are cleared for farming, cities, or logging, the species that depend on them lose food and shelter. Climate change and pollution also contribute.",tags:["biodiversity loss","habitat destruction","conservation"]},{id:"q800",unit:"u1",chapter:"u1c3",topic:"u1c3t3",diff:"hard",stem:"Which type of bond between R-groups of amino acids is MOST responsible for maintaining a protein's tertiary structure?",opts:["Covalent bonds only","Primarily disulfide bonds, Van der Waals forces, hydrogen bonds, and ionic interactions","Peptide bonds","Glycosidic bonds"],ans:1,exp:"Tertiary structure (the 3D folding of the polypeptide) is maintained by multiple types of interactions between R-groups: disulfide bonds (covalent, very strong), ionic interactions, hydrogen bonds, and hydrophobic/Van der Waals interactions.",tags:["tertiary structure","protein folding","R-groups"]},{id:"q801",unit:"u2",chapter:"u2c4",topic:"u2c4t2",diff:"easy",stem:"Which statement is part of the modern cell theory?",opts:["All cells have a nucleus","Only eukaryotic cells are alive","Cells arise only from pre-existing cells","All cells have cell walls"],ans:2,exp:"The three tenets of modern cell theory: (1) All living things are made of cells; (2) The cell is the basic unit of life; (3) All cells arise from pre-existing cells (Virchow).",tags:["cell theory","modern cell theory"]},{id:"q802",unit:"u3",chapter:"u3c12",topic:"u3c12t4",diff:"hard",stem:"CRISPR-Cas9 is a genome editing tool that:",opts:["Amplifies DNA without altering it","Sequences entire genomes in one step","Uses a guide RNA to direct the Cas9 enzyme to cut DNA at a specific target sequence","Transcribes proteins directly from DNA"],ans:2,exp:"CRISPR-Cas9 (Clustered Regularly Interspaced Short Palindromic Repeats) uses a single guide RNA (sgRNA) to direct the Cas9 nuclease to a specific genome location, where it makes a precise double-strand cut. This enables gene editing, correction, or insertion.",tags:["CRISPR","genome editing","Cas9"]},{id:"q803",unit:"u4",chapter:"u4c15",topic:"u4c15t4",diff:"easy",stem:"Which of the following is an agent (mechanism) of evolution?",opts:["Crossing over","Transcription","Genetic drift","Protein synthesis"],ans:2,exp:"The four main mechanisms of evolution (agents of evolutionary change) are: natural selection, genetic drift, gene flow, and mutation. Crossing over increases variation within a generation but is not itself an agent of evolution.",tags:["mechanisms of evolution","genetic drift","natural selection"]},{id:"q804",unit:"u9",chapter:"u9c38",topic:"u9c38t4",diff:"hard",stem:"During an electrocardiogram (ECG), the QRS complex represents:",opts:["Atrial depolarisation","Atrial repolarisation","Ventricular repolarisation","Ventricular depolarisation (contraction)"],ans:3,exp:"ECG components: P wave = atrial depolarisation; QRS complex = ventricular depolarisation (contraction); T wave = ventricular repolarisation. The atrial repolarisation is hidden within the QRS complex.",tags:["ECG","QRS complex","ventricular depolarisation","heart"]},{id:"q805",unit:"u10",chapter:"u10c45",topic:"u10c45t1",diff:"medium",stem:"A keystone species is one that:",opts:["Is the most abundant species in an ecosystem","Has a disproportionately large effect on its ecosystem relative to its biomass","Is at the top of every food chain","Has the least competition"],ans:1,exp:"A keystone species has an outsized effect on ecosystem structure relative to its abundance. Removing it causes major changes (trophic cascade). Example: sea otters control sea urchin populations, protecting kelp forests.",tags:["keystone species","ecology","trophic cascade"]},{id:"q806",unit:"u5",chapter:"u5c18",topic:"u5c18t3",diff:"medium",stem:"Antibiotic resistance in bacteria spreads primarily through:",opts:["Mutations only, passed to offspring through vertical gene transfer","Horizontal gene transfer (conjugation, transformation, transduction) between bacteria","Spontaneous immune responses to antibiotics","Recombination during meiosis"],ans:1,exp:"Antibiotic resistance genes spread rapidly through populations by horizontal gene transfer (especially conjugation via plasmids). This allows resistance to spread between unrelated bacteria, including across species.",tags:["antibiotic resistance","horizontal gene transfer","bacteria evolution"]},{id:"q807",unit:"u6",chapter:"u6c23",topic:"u6c23t2",diff:"medium",stem:"In plants, the generation that produces spores is called the:",opts:["Gametophyte","Sporangium","Sporophyte","Protonema"],ans:2,exp:"In the plant life cycle, the sporophyte generation is diploid (2n) and produces haploid spores by meiosis. The gametophyte is haploid (n) and produces gametes by mitosis. In mosses the gametophyte dominates; in vascular plants the sporophyte dominates.",tags:["sporophyte","gametophyte","plant life cycle","alternation of generations"]},{id:"q808",unit:"u7",chapter:"u7c32",topic:"u7c32t1",diff:"easy",stem:"Earthworms are beneficial to soil ecology because they:",opts:["Fix nitrogen directly from the atmosphere","Produce oxygen by photosynthesis","Aerate and mix soil, improving its structure and nutrient content","Produce antibiotics that help plants"],ans:2,exp:`Earthworms burrow through soil, improving aeration and drainage. Their casts are rich in minerals and organic matter. Charles Darwin called them "Nature's ploughs" for their role in soil formation.`,tags:["earthworm","soil","ecology","annelida"]},{id:"q809",unit:"u9",chapter:"u9c42",topic:"u9c42t1",diff:"medium",stem:"During the ovarian cycle, which hormone surge triggers ovulation?",opts:["Progesterone","Follicle-stimulating hormone (FSH)","Oestrogen","Luteinising hormone (LH)"],ans:3,exp:"A surge in LH (released from the anterior pituitary) around day 14 triggers the mature follicle to rupture and release the secondary oocyte (ovulation) in a ~28-day cycle.",tags:["ovulation","LH surge","menstrual cycle","reproductive hormones"]},{id:"q810",unit:"u3",chapter:"u3c10",topic:"u3c10t3",diff:"hard",stem:"Genomic imprinting is a form of epigenetic regulation where:",opts:["Alleles are always codominant","Expression of a gene depends on which parent it was inherited from","A gene mutates based on environmental conditions","Both copies of a gene are always silenced"],ans:1,exp:"Genomic imprinting means certain genes are expressed only from the maternal or only from the paternal allele, controlled by methylation patterns set during gamete formation. Example: the Igf2 gene is only expressed from the paternal allele in mammals.",tags:["imprinting","epigenetics","methylation"]}],Bi=[{id:"u1",title:"Principles of Biology",emoji:"🔬",color:"#4ade80",chapters:[{id:"u1c1",title:"The Science of Life",unit:"u1",order:1,topics:[{id:"u1c1t1",title:"Themes of Biology",icon:"🌐",summary:"Biology is unified by core themes: cell theory, evolution, homeostasis, energy, heredity, interdependence of structure and function, and science as a process.",keyPoints:["Cell theory states all living things are made of cells.","Evolution by natural selection explains biodiversity.","Homeostasis maintains internal balance despite external change.","Energy transformations drive all life processes.","Structure and function are always correlated."],facts:['The word "biology" comes from the Greek bios (life) and logos (study).',"There are an estimated 8.7 million eukaryotic species on Earth.","Biology overlaps with chemistry, physics, earth science, and mathematics."],terms:[{word:"Biology",def:"The scientific study of life and living organisms."},{word:"Cell",def:"The basic structural and functional unit of life."},{word:"Homeostasis",def:"The maintenance of a stable internal environment."},{word:"Evolution",def:"Change in the genetic composition of a population over generations."}]},{id:"u1c1t2",title:"The Study of Life",icon:"🧪",summary:"Living organisms share characteristics: organisation, metabolism, growth, reproduction, response to stimuli, and adaptation. Biologists study life across levels from molecules to the biosphere.",keyPoints:["All living things are composed of cells.","Living things reproduce, either sexually or asexually.","Metabolism includes all chemical reactions in an organism.","Living organisms respond to internal and external stimuli.","Adaptation allows organisms to survive in their environment."],facts:["Viruses are considered non-living because they cannot reproduce independently.","The blue whale, Earth's largest animal, can reach 30 m and 180 tonnes.","Tardigrades (water bears) can survive extreme conditions, including space."],terms:[{word:"Organism",def:"Any living individual capable of carrying out life functions."},{word:"Metabolism",def:"All chemical reactions that occur within an organism."},{word:"Reproduction",def:"The production of offspring by living organisms."},{word:"Adaptation",def:"An inherited trait that increases an organism's fitness."}]},{id:"u1c1t3",title:"Tools and Methods of Biology",icon:"🔭",summary:"Biologists use the scientific method (observation, hypothesis, experiment, analysis, conclusion) and tools like microscopes, gel electrophoresis, PCR, and computer modelling.",keyPoints:["The scientific method involves systematic observation and testing.","A hypothesis must be testable and falsifiable.","A controlled experiment changes only one variable at a time.","Light microscopes and electron microscopes extend human vision.","PCR can amplify tiny amounts of DNA for analysis."],facts:["Robert Hooke first observed cells in cork slices in 1665.","Antoni van Leeuwenhoek built microscopes with 270× magnification in the 1670s.","PCR was invented by Kary Mullis in 1983 and earned him a Nobel Prize."],terms:[{word:"Scientific Method",def:"A logical, systematic approach to solving scientific problems."},{word:"Hypothesis",def:"A testable suggested explanation for an observation."},{word:"Variable",def:"A factor that can change in an experiment."},{word:"Control Group",def:"The standard of comparison in an experiment."},{word:"Microscope",def:"An instrument that uses lenses to magnify small objects."}]}]},{id:"u1c2",title:"Chemistry of Life",unit:"u1",order:2,topics:[{id:"u1c2t1",title:"Composition of Matter",icon:"⚛️",summary:"Matter is anything that has mass and takes up space. Atoms are the smallest unit of an element; they consist of protons, neutrons, and electrons.",keyPoints:["An element is a pure substance made of one type of atom.","Protons are positively charged; electrons are negatively charged; neutrons have no charge.","The atomic number equals the number of protons.","Isotopes are atoms of the same element with different numbers of neutrons.","Chemical bonds (covalent, ionic, hydrogen) hold atoms together."],facts:["Carbon, hydrogen, oxygen, and nitrogen make up ~96% of living matter.","A single water molecule is less than 0.3 nm wide.","Radioactive isotopes like Carbon-14 are used in dating fossils."],terms:[{word:"Atom",def:"The smallest unit of an element."},{word:"Element",def:"A pure substance made entirely of one kind of atom."},{word:"Compound",def:"A substance formed from two or more elements chemically combined."},{word:"Covalent Bond",def:"A bond formed by the sharing of electrons between atoms."},{word:"Ionic Bond",def:"A bond formed by the transfer of electrons between atoms."}]},{id:"u1c2t2",title:"Energy",icon:"⚡",summary:"Energy is the ability to do work. Living systems use chemical energy stored in ATP and released through metabolism.",keyPoints:["Kinetic energy is the energy of motion; potential energy is stored energy.","Chemical energy is a form of potential energy stored in chemical bonds.","The first law of thermodynamics: energy cannot be created or destroyed.","ATP is the universal energy currency of cells.","Exergonic reactions release energy; endergonic reactions require energy."],facts:["A human body at rest uses about 80 watts of energy, like a light bulb.","One mole of glucose yields ~36–38 ATP in aerobic respiration.","The sun provides ~3.8 × 10²⁶ watts of energy per second."],terms:[{word:"Energy",def:"The ability to do work or cause change."},{word:"ATP",def:"Adenosine triphosphate — the primary energy carrier in cells."},{word:"Exergonic",def:"A reaction that releases energy to the surroundings."},{word:"Endergonic",def:"A reaction that requires an input of energy."}]},{id:"u1c2t3",title:"Water and Solutions",icon:"💧",summary:"Water's unique properties (cohesion, adhesion, high specific heat, polarity, universal solvent) make it essential for life.",keyPoints:["Water is a polar molecule, giving it cohesion and strong hydrogen bonding.","pH measures the concentration of H⁺ ions on a scale of 0–14.","Acids donate H⁺; bases accept H⁺.","Buffers resist changes in pH.","Water's high specific heat stabilises temperatures in organisms."],facts:["Water expands when it freezes, making ice less dense than liquid water — allowing aquatic life to survive under ice.","Human blood plasma is ~91.5% water.","The ocean is slightly alkaline with an average pH of ~8.1."],terms:[{word:"Polarity",def:"The unequal distribution of charge within a molecule."},{word:"pH",def:"A measure of the concentration of hydrogen ions in a solution."},{word:"Acid",def:"A substance that releases H⁺ ions in water (pH < 7)."},{word:"Base",def:"A substance that accepts H⁺ ions in water (pH > 7)."},{word:"Buffer",def:"A solution that resists changes in pH."}]},{id:"u1c2t4",title:"Chemical Reactions",icon:"⚗️",summary:"Chemical reactions transform reactants into products. Enzymes catalyse biological reactions by lowering activation energy.",keyPoints:["Reactants are the starting materials; products are the substances formed.","Enzymes are biological catalysts, usually proteins.","Enzyme activity is affected by temperature, pH, and substrate concentration.","An active site is where the substrate binds to the enzyme.","Inhibitors can slow or stop enzyme activity."],facts:["The human body contains over 75,000 types of enzymes.",'Enzyme names often end in "-ase", e.g., amylase, lipase, protease.',"Pineapple contains bromelain, an enzyme that breaks down proteins — it can digest your tongue as you eat it!"],terms:[{word:"Enzyme",def:"A biological catalyst that speeds up chemical reactions."},{word:"Substrate",def:"The molecule on which an enzyme acts."},{word:"Active Site",def:"The region of an enzyme where the substrate binds."},{word:"Activation Energy",def:"The energy required to start a chemical reaction."},{word:"Catalyst",def:"A substance that lowers activation energy without being consumed."}]}]},{id:"u1c3",title:"Biochemistry",unit:"u1",order:3,topics:[{id:"u1c3t1",title:"Organic Compounds",icon:"🔗",summary:"Organic compounds contain carbon-hydrogen bonds. The four major classes of biological macromolecules are carbohydrates, lipids, proteins, and nucleic acids.",keyPoints:["Carbon can form four covalent bonds, making it uniquely versatile.","Polymers are large molecules built from repeating monomers.","Dehydration synthesis links monomers; hydrolysis breaks polymers apart.","Functional groups determine the chemical properties of organic molecules."],facts:["Over 10 million organic compounds are known.","Carbon chains can be straight, branched, or ring-shaped.","Friedrich Wöhler synthesised urea in 1828, proving organic compounds could be made in a lab."],terms:[{word:"Organic Compound",def:"A compound that contains carbon and hydrogen."},{word:"Monomer",def:"A small molecule that is the building block of a polymer."},{word:"Polymer",def:"A large molecule made of many repeating monomers."},{word:"Dehydration Synthesis",def:"A reaction that joins monomers by removing water."},{word:"Hydrolysis",def:"The breaking of a polymer by adding water."}]},{id:"u1c3t2",title:"Carbohydrates and Lipids",icon:"🍞",summary:"Carbohydrates provide energy and structural support. Lipids store long-term energy, insulate, and form membranes.",keyPoints:["Monosaccharides (glucose, fructose) are simple sugars — monomers of carbohydrates.","Polysaccharides (starch, glycogen, cellulose) are storage or structural polymers.","Lipids include fats, waxes, steroids, and phospholipids.","Phospholipids form the bilayer of cell membranes.","Saturated fats are solid at room temperature; unsaturated fats are liquid."],facts:["Cellulose is the most abundant organic polymer on Earth.","Cholesterol is essential for cell membranes and is a precursor to steroid hormones.","Fat stores ~9 kcal/g — more than double the energy density of carbohydrates (4 kcal/g)."],terms:[{word:"Glucose",def:"A six-carbon monosaccharide — the primary fuel for cellular respiration."},{word:"Glycogen",def:"The storage form of glucose in animal cells."},{word:"Starch",def:"The storage form of glucose in plant cells."},{word:"Phospholipid",def:"A lipid with a glycerol, two fatty acids, and a phosphate group — makes up cell membranes."},{word:"Saturated Fat",def:"A fat with no double bonds between carbon atoms in its fatty acid chains."}]},{id:"u1c3t3",title:"Proteins",icon:"🧩",summary:"Proteins are structurally diverse polymers of amino acids. They function as enzymes, structural supports, transporters, and signalling molecules.",keyPoints:["Amino acids are linked by peptide bonds to form polypeptides.","There are 20 standard amino acids.","Protein shape (primary → quaternary structure) determines function.","Denaturation disrupts protein shape and destroys function.","Haemoglobin, keratin, insulin, and actin are all proteins."],facts:["The human genome encodes an estimated 20,000–25,000 proteins.","Spider silk (a protein) is stronger than steel by weight.","Enzymes can catalyse up to 10⁷ reactions per second."],terms:[{word:"Amino Acid",def:"The monomer of proteins; has an amino group, carboxyl group, and R-group."},{word:"Peptide Bond",def:"The covalent bond that links amino acids in a polypeptide chain."},{word:"Denaturation",def:"The loss of a protein's normal shape due to heat, pH, or chemicals."},{word:"Primary Structure",def:"The sequence of amino acids in a polypeptide chain."},{word:"Enzyme",def:"A protein that acts as a biological catalyst."}]},{id:"u1c3t4",title:"Nucleic Acids",icon:"🧬",summary:"DNA and RNA store and transmit genetic information. Nucleotides are the monomers of nucleic acids.",keyPoints:["A nucleotide consists of a 5-carbon sugar, a phosphate group, and a nitrogenous base.","DNA contains adenine (A), thymine (T), guanine (G), and cytosine (C).","RNA contains uracil (U) instead of thymine.","DNA is double-stranded; RNA is usually single-stranded.","Base pairing: A–T (in DNA), A–U (in RNA), G–C."],facts:["If all the DNA in a single human cell were stretched out, it would be ~2 metres long.","The human genome contains ~3.2 billion base pairs.","RNA can act as both an information carrier (mRNA) and a catalyst (ribozyme)."],terms:[{word:"Nucleotide",def:"The monomer of nucleic acids; consists of a sugar, phosphate, and base."},{word:"DNA",def:"Deoxyribonucleic acid — the molecule that stores genetic information."},{word:"RNA",def:"Ribonucleic acid — involved in protein synthesis."},{word:"Base Pairing",def:"The complementary pairing of nucleotide bases: A-T, G-C in DNA."},{word:"Genome",def:"The complete genetic material of an organism."}]}]}]},{id:"u2",title:"Cell Biology",emoji:"🔬",color:"#22d3ee",chapters:[{id:"u2c4",title:"Cell Structure and Function",unit:"u2",order:4,topics:[{id:"u2c4t1",title:"History of Cell Biology",icon:"📜",summary:"Cell biology developed through contributions of Hooke, Leeuwenhoek, Schleiden, Schwann, and Virchow.",keyPoints:["Hooke named cells in 1665 viewing cork.","Leeuwenhoek observed living cells in 1675.","Schleiden (1838): plants are made of cells.","Schwann (1839): animals are made of cells.","Virchow (1855): all cells arise from pre-existing cells."],facts:["Hooke's compound microscope magnified objects ~50×.",'Leeuwenhoek called microorganisms "animalcules".',`Rudolf Virchow's phrase "Omnis cellula e cellula" means every cell from a cell.`],terms:[{word:"Cell Theory",def:"The theory that all living things are made of cells, the cell is the basic unit of life, and all cells come from pre-existing cells."}]},{id:"u2c4t2",title:"Cell Theory",icon:"📐",summary:"The unified cell theory summarises our understanding: cells are the basic unit of life, all organisms are made of one or more cells, and all cells arise from pre-existing cells.",keyPoints:["All living organisms are composed of cells.","The cell is the basic unit of structure and function in living things.","Cells can only come from already-existing cells (biogenesis)."],facts:["Spontaneous generation (life from non-life) was disproved by Louis Pasteur's 1859 swan-neck flask experiment.","There are ~37 trillion cells in an adult human body."],terms:[{word:"Biogenesis",def:"The principle that living organisms arise only from other living organisms."}]},{id:"u2c4t3",title:"Prokaryotic and Eukaryotic Cells",icon:"🦠",summary:"Prokaryotes lack a membrane-bound nucleus; eukaryotes have a true nucleus. Both have cell membranes, cytoplasm, DNA, and ribosomes.",keyPoints:["Prokaryotes: bacteria and archaea. Size: 1–10 µm.","Eukaryotes: protists, fungi, plants, animals. Size: 10–100 µm.","Prokaryotes have circular DNA in a nucleoid region.","Eukaryotes have linear DNA enclosed in a nucleus.","Both have ribosomes but different sizes: 70S (prokaryotes) vs 80S (eukaryotes)."],facts:["Prokaryotes are the oldest life forms, dating back ~3.5 billion years.","Some bacterial species can divide every 20 minutes.","Mitochondria and chloroplasts may have evolved from ancient prokaryotic endosymbionts."],terms:[{word:"Prokaryote",def:"A cell without a membrane-bound nucleus (bacteria and archaea)."},{word:"Eukaryote",def:"A cell with a membrane-bound nucleus."},{word:"Nucleoid",def:"The region in a prokaryotic cell where DNA is found."}]},{id:"u2c4t4",title:"Cell Organelles",icon:"🧫",summary:"Membrane-bound organelles divide eukaryotic cells into specialised compartments, each with a specific function.",keyPoints:["Nucleus: control centre, stores DNA.","Mitochondria: ATP production, site of cellular respiration.","Chloroplast: photosynthesis (plant cells only).","Ribosomes: protein synthesis.","ER (rough/smooth): protein and lipid processing.","Golgi apparatus: sorting and shipping proteins.","Lysosome: digestion of waste.","Vacuole: storage; large central vacuole in plants.","Cell membrane: selective barrier.","Cell wall: rigid support (plants, fungi, bacteria)."],facts:["Mitochondria have their own circular DNA.","Human red blood cells have no nucleus or mitochondria.","A single liver cell can contain up to 2,000 mitochondria."],terms:[{word:"Organelle",def:"A specialised structure within a eukaryotic cell that performs a specific function."},{word:"Endoplasmic Reticulum",def:"A network of membranes involved in protein (rough) and lipid (smooth) synthesis."},{word:"Golgi Apparatus",def:"An organelle that modifies, sorts, and packages proteins for secretion or use within the cell."}]}]},{id:"u2c5",title:"Homeostasis and Cell Transport",unit:"u2",order:5,topics:[{id:"u2c5t1",title:"Passive Transport",icon:"⬇️",summary:"Passive transport moves substances down their concentration gradient without energy (ATP). Types: simple diffusion, facilitated diffusion, osmosis.",keyPoints:["Diffusion: movement from high to low concentration.","Osmosis: diffusion of water across a semipermeable membrane.","Facilitated diffusion: uses protein channels/carriers, no energy.","Equilibrium is reached when concentration is equal on both sides.","Tonicity: hypertonic, hypotonic, isotonic."],facts:["O₂ and CO₂ cross cell membranes by simple diffusion.","Red blood cells in distilled water swell and may burst (lysis).","Plant cells placed in salt water lose turgor and wilt (plasmolysis)."],terms:[{word:"Diffusion",def:"The net movement of particles from an area of high to low concentration."},{word:"Osmosis",def:"The diffusion of water through a selectively permeable membrane."},{word:"Isotonic",def:"A solution with equal solute concentration to the cell."},{word:"Hypertonic",def:"A solution with higher solute concentration than the cell."},{word:"Hypotonic",def:"A solution with lower solute concentration than the cell."}]},{id:"u2c5t2",title:"Active Transport",icon:"⬆️",summary:"Active transport moves substances against the concentration gradient using ATP and protein pumps.",keyPoints:["Requires energy (ATP).","Moves substances from low to high concentration.","Uses protein pumps (e.g., sodium-potassium pump).","Maintains concentration gradients essential for nerve and muscle function."],facts:["The Na⁺/K⁺ pump uses ~30% of a neuron's energy.","Plants use active transport to absorb mineral ions from the soil."],terms:[{word:"Active Transport",def:"The movement of substances against a concentration gradient using ATP."},{word:"Sodium-Potassium Pump",def:"A membrane protein that moves 3 Na⁺ out and 2 K⁺ in per ATP molecule hydrolysed."}]},{id:"u2c5t3",title:"Endocytosis and Exocytosis",icon:"🔄",summary:"Large molecules enter cells via endocytosis (phagocytosis, pinocytosis) and leave via exocytosis using vesicles.",keyPoints:["Endocytosis: cell membrane engulfs particles.",'Phagocytosis: "cell eating" — large solid particles.','Pinocytosis: "cell drinking" — fluids and dissolved substances.',"Exocytosis: vesicles fuse with membrane to release contents.","Both processes require energy."],facts:["White blood cells use phagocytosis to engulf bacteria.","Neurons release neurotransmitters by exocytosis."],terms:[{word:"Endocytosis",def:"A process in which the cell membrane engulfs material and brings it into the cell."},{word:"Phagocytosis",def:"A type of endocytosis in which large particles are engulfed."},{word:"Exocytosis",def:"A process in which vesicles fuse with the membrane to release substances outside the cell."}]}]},{id:"u2c6",title:"Photosynthesis",unit:"u2",order:6,topics:[{id:"u2c6t1",title:"Overview of Photosynthesis",icon:"☀️",summary:"Photosynthesis converts light energy into chemical energy stored in glucose. Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.",keyPoints:["Occurs in chloroplasts.","Chlorophyll is the primary pigment.","Two stages: light reactions (thylakoids) and Calvin cycle (stroma).","Autotrophs (producers) make their own food via photosynthesis."],facts:["Earth's atmosphere gained oxygen through ~2.7 billion years of photosynthesis.","Photosynthesis removes ~10 billion tonnes of carbon from the atmosphere each year."],terms:[{word:"Photosynthesis",def:"The process by which autotrophs use light energy to synthesise organic compounds from CO₂ and H₂O."},{word:"Chlorophyll",def:"The green pigment in chloroplasts that absorbs light for photosynthesis."},{word:"Autotroph",def:"An organism that makes its own food using light or chemical energy."}]},{id:"u2c6t2",title:"Light Reactions",icon:"💡",summary:"Light reactions occur in thylakoid membranes. They use light energy to produce ATP, NADPH, and O₂ (released from water splitting).",keyPoints:["Water is split (photolysis), releasing O₂.","Light energy drives photosystems I and II.","ATP and NADPH are produced.","Electron transport chain in thylakoid membrane."],facts:["Each photosystem contains ~300 chlorophyll molecules.","The oxygen we breathe comes entirely from water splitting in photosynthesis."],terms:[{word:"Thylakoid",def:"A membrane-bound sac in the chloroplast where the light reactions occur."},{word:"NADPH",def:"An electron carrier produced in the light reactions; provides reducing power for the Calvin cycle."},{word:"Photolysis",def:"The splitting of water molecules using light energy, releasing O₂."}]},{id:"u2c6t3",title:"Calvin Cycle (Dark Reactions)",icon:"🔁",summary:"The Calvin cycle (in the stroma) uses ATP and NADPH from light reactions to fix CO₂ into glucose (G3P).",keyPoints:["CO₂ fixation by RuBisCO (the most abundant enzyme on Earth).","Three turns of the cycle fix 3 CO₂ to produce 1 G3P (glyceraldehyde-3-phosphate).","Uses 9 ATP and 6 NADPH per 3 CO₂ fixed.","G3P is used to build glucose and other organic compounds."],facts:["RuBisCO is responsible for fixing ~10¹¹ tonnes of CO₂ per year.","C4 plants (maize, sugar cane) have an additional CO₂-concentrating mechanism that improves efficiency."],terms:[{word:"Calvin Cycle",def:"The cycle of reactions in the stroma that uses CO₂, ATP, and NADPH to produce G3P."},{word:"Carbon Fixation",def:"The incorporation of CO₂ into organic molecules."},{word:"G3P",def:"Glyceraldehyde-3-phosphate — the three-carbon sugar produced by the Calvin cycle."}]},{id:"u2c6t4",title:"Factors Affecting Photosynthesis",icon:"📊",summary:"The rate of photosynthesis is affected by light intensity, CO₂ concentration, temperature, and water availability.",keyPoints:["Light intensity: rate increases up to a saturation point.","CO₂ concentration: rate increases with higher CO₂ (up to a limit).","Temperature: rate increases with temperature to an optimum, then falls as enzymes denature.","Water: shortage reduces photosynthesis and may close stomata."],facts:['Plants exhibit a "light compensation point" where photosynthesis rate equals respiration rate.',"At very high light intensities, photoinhibition can damage the photosystems."],terms:[{word:"Limiting Factor",def:"The factor that limits the rate of a process when it is in shortest supply."},{word:"Compensation Point",def:"Light intensity at which photosynthesis rate equals respiration rate."}]}]},{id:"u2c7",title:"Cellular Respiration",unit:"u2",order:7,topics:[{id:"u2c7t1",title:"Overview of Cellular Respiration",icon:"🔋",summary:"Cellular respiration breaks down glucose to release energy stored as ATP. Equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP.",keyPoints:["Aerobic respiration requires O₂, produces ~36–38 ATP per glucose.","Anaerobic respiration (fermentation) occurs without O₂, produces 2 ATP.","Three stages: glycolysis, Krebs cycle, electron transport chain.","Heterotrophs obtain energy by breaking down organic molecules."],facts:["A human at rest uses ~40 kg of ATP per day, but the body only contains ~250 g of ATP at any one time — it is constantly recycled."],terms:[{word:"Cellular Respiration",def:"The process by which cells break down glucose to produce ATP."},{word:"Aerobic Respiration",def:"Cellular respiration that requires oxygen."},{word:"ATP Yield",def:"The number of ATP molecules produced per glucose molecule in respiration."}]},{id:"u2c7t2",title:"Glycolysis",icon:"🍇",summary:"Glycolysis splits one glucose (6C) into two pyruvate (3C) molecules in the cytoplasm, producing 2 ATP net and 2 NADH.",keyPoints:["Occurs in the cytoplasm.","Does not require oxygen (anaerobic).","Net yield: 2 ATP, 2 NADH, 2 pyruvate.","10 enzyme-catalysed steps.","Pyruvate enters the mitochondria for aerobic continuation."],facts:["Glycolysis is the oldest metabolic pathway, shared by virtually all organisms.","The first step of glycolysis requires an investment of 2 ATP."],terms:[{word:"Glycolysis",def:"The partial breakdown of glucose in the cytoplasm to form 2 pyruvate, 2 ATP, and 2 NADH."},{word:"Pyruvate",def:"The 3-carbon product of glycolysis."},{word:"NAD⁺/NADH",def:"An electron carrier that accepts electrons in glycolysis and the Krebs cycle."}]},{id:"u2c7t3",title:"The Krebs Cycle",icon:"🔄",summary:"The Krebs cycle (in the mitochondrial matrix) completes glucose oxidation, yielding CO₂, NADH, FADH₂, and 2 ATP per cycle (run twice per glucose).",keyPoints:["Pyruvate is converted to acetyl-CoA (2C) before entering the cycle.","Per cycle: 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂.","Runs twice per glucose (2 pyruvate).","Total per glucose: 6 NADH, 2 FADH₂, 2 ATP from Krebs."],facts:["The Krebs cycle is also called the citric acid cycle (after its first product, citrate).","Hans Krebs discovered this cycle in 1937 and won the Nobel Prize in 1953."],terms:[{word:"Krebs Cycle",def:"A cyclic series of reactions in the mitochondrial matrix that oxidises acetyl-CoA to CO₂."},{word:"Acetyl-CoA",def:"The 2-carbon molecule that enters the Krebs cycle from pyruvate oxidation."},{word:"FADH₂",def:"An electron carrier produced in the Krebs cycle."}]},{id:"u2c7t4",title:"The Electron Transport Chain",icon:"⚡",summary:"The ETC uses NADH and FADH₂ to pump H⁺ across the inner mitochondrial membrane, driving ATP synthesis by oxidative phosphorylation. Produces ~32–34 ATP.",keyPoints:["Located on the inner mitochondrial membrane.","Electrons pass through protein complexes, releasing energy to pump H⁺.","O₂ is the final electron acceptor, forming water.","ATP synthase uses H⁺ flow (chemiosmosis) to synthesise ATP."],facts:["The inner mitochondrial membrane has ~1 µm² of its surface covered by ATP synthase motors.","Each NADH yields ~2.5 ATP; each FADH₂ yields ~1.5 ATP."],terms:[{word:"Electron Transport Chain",def:"A series of proteins in the inner mitochondrial membrane that transfer electrons to produce ATP."},{word:"Oxidative Phosphorylation",def:"The production of ATP using energy from electron transfer in the ETC."},{word:"Chemiosmosis",def:"The synthesis of ATP driven by the flow of H⁺ through ATP synthase."}]},{id:"u2c7t5",title:"Anaerobic Respiration",icon:"🏃",summary:"Anaerobic respiration (fermentation) regenerates NAD⁺ without O₂, allowing glycolysis to continue. Types: lactic acid fermentation and alcoholic fermentation.",keyPoints:["Lactic acid fermentation: in muscle cells and bacteria; pyruvate → lactate.","Alcoholic fermentation: in yeast; pyruvate → ethanol + CO₂.","Produces only 2 ATP per glucose.","Enables glycolysis to continue under O₂-deficient conditions."],facts:['Lactic acid build-up in muscles causes the "burn" during intense exercise.',"Yeast fermentation is used in bread-making, beer, and wine production.","Some bacteria produce lactic acid during food preservation (yogurt, cheese)."],terms:[{word:"Fermentation",def:"Anaerobic catabolism that regenerates NAD⁺ and produces only 2 ATP per glucose."},{word:"Lactic Acid Fermentation",def:"Conversion of pyruvate to lactate, regenerating NAD⁺."},{word:"Alcoholic Fermentation",def:"Conversion of pyruvate to ethanol and CO₂ by yeast."}]}]},{id:"u2c8",title:"Cell Reproduction",unit:"u2",order:8,topics:[{id:"u2c8t1",title:"The Cell Cycle",icon:"🔵",summary:"The cell cycle describes the ordered sequence of events in cell growth and division: Interphase (G1, S, G2) and Mitotic phase (M).",keyPoints:["Interphase = G1 (growth) + S (DNA synthesis) + G2 (preparation).","S phase: DNA is replicated; cell goes from 2N to 4N DNA content.","Mitotic phase includes mitosis and cytokinesis.","Checkpoints (G1, G2, M) ensure cell cycle fidelity."],facts:["Most human cells spend ~90% of the cell cycle in interphase.","Cancer cells bypass normal cell cycle checkpoints."],terms:[{word:"Cell Cycle",def:"The ordered sequence of events from one cell division to the next."},{word:"Interphase",def:"The phase between cell divisions during which the cell grows and DNA is replicated."},{word:"Mitotic Phase",def:"The stage of the cell cycle that includes mitosis and cytokinesis."}]},{id:"u2c8t2",title:"Mitosis",icon:"🔀",summary:"Mitosis is nuclear division producing two genetically identical daughter cells: Prophase → Metaphase → Anaphase → Telophase.",keyPoints:["PMAT: Prophase, Metaphase, Anaphase, Telophase.","Prophase: chromosomes condense; spindle forms.","Metaphase: chromosomes align at the cell equator.","Anaphase: sister chromatids separate to opposite poles.","Telophase: nuclear envelopes reform; chromosomes de-condense."],facts:["Human mitosis takes 1–2 hours.","Spindle fibres are made of microtubules.","Error in chromosome separation is called non-disjunction."],terms:[{word:"Mitosis",def:"Nuclear division producing two genetically identical daughter nuclei."},{word:"Chromatid",def:"One copy of a duplicated chromosome held together with its identical copy at a centromere."},{word:"Spindle Fibre",def:"A microtubule that moves chromosomes during mitosis and meiosis."}]},{id:"u2c8t3",title:"Cytokinesis",icon:"✂️",summary:"Cytokinesis divides the cytoplasm after mitosis. Animals form a cleavage furrow; plants form a cell plate.",keyPoints:["In animals: contractile ring of actin pinches cell in two (cleavage furrow).","In plants: vesicles fuse to form cell plate in the middle.","Results in two genetically identical daughter cells."],facts:["In plants, cytokinesis begins with Golgi vesicles depositing cell wall material.","Some organisms skip cytokinesis, producing multinucleate cells (e.g., slime moulds)."],terms:[{word:"Cytokinesis",def:"The division of the cytoplasm following mitosis."},{word:"Cleavage Furrow",def:"The indentation in animal cells during cytokinesis."},{word:"Cell Plate",def:"A new cell wall that forms between plant daughter cells after mitosis."}]},{id:"u2c8t4",title:"Regulation of the Cell Cycle",icon:"🛑",summary:"The cell cycle is regulated by cyclins, CDKs, and checkpoints. Mutations in regulatory genes can cause cancer.",keyPoints:["Cyclins activate CDKs (cyclin-dependent kinases) to drive cell cycle progression.","G1 checkpoint: is the cell large enough with enough nutrients?","G2 checkpoint: was DNA replicated correctly?","M checkpoint (spindle assembly): are all chromosomes attached to spindle?","Proto-oncogenes (promote division) and tumour suppressor genes (inhibit division) must be balanced."],facts:['p53, known as the "guardian of the genome", is the most commonly mutated gene in human cancers.',"Telomeres shorten with each division; when too short, the cell stops dividing (Hayflick limit ~50 divisions)."],terms:[{word:"Cyclin",def:"A protein whose concentration fluctuates during the cell cycle, activating CDKs."},{word:"Checkpoint",def:"A point in the cell cycle at which the cell's progress is reviewed."},{word:"Tumour Suppressor Gene",def:"A gene that inhibits cell division and prevents tumour formation."},{word:"Cancer",def:"Uncontrolled cell division due to mutations in cell cycle regulatory genes."}]}]}]},{id:"u3",title:"Genetics",emoji:"🧬",color:"#a78bfa",chapters:[{id:"u3c9",title:"Fundamentals of Genetics",unit:"u3",order:9,topics:[{id:"u3c9t1",title:"Mendel's Work",icon:"🌱",summary:"Gregor Mendel's pea plant experiments (1856–1863) established the foundation of genetics by revealing patterns of inheritance.",keyPoints:["Mendel studied 7 traits in Pisum sativum over 8 years.","He used true-breeding plants for crosses.","Monohybrid cross: one trait; dihybrid cross: two traits.","Used statistical analysis to identify ratios.","Results published 1866; rediscovered 1900."],facts:["Mendel was an Augustinian friar at St. Thomas Abbey in Brno (now Czech Republic).","He grew ~28,000 pea plants in his experiments.","Mendel's work was ignored for 35 years until rediscovered by de Vries, Correns, and Tschermak in 1900."],terms:[{word:"Trait",def:"A specific characteristic of an organism."},{word:"Hybrid",def:"The offspring of crosses between genetically different parents."},{word:"Monohybrid Cross",def:"A cross between individuals differing in one trait."}]},{id:"u3c9t2",title:"Mendelian Genetics",icon:"📊",summary:"Mendel's two laws: Law of Segregation and Law of Independent Assortment underpin all classical genetics.",keyPoints:["Law of Segregation: two alleles for each trait separate during gamete formation.","Law of Independent Assortment: alleles of different genes assort independently.","Dominant allele masks recessive allele in heterozygotes.","F1 cross (Aa × Aa): 3:1 phenotype ratio; 1:2:1 genotype ratio.","Dihybrid cross (AaBb × AaBb): 9:3:3:1 phenotype ratio."],facts:["Independent assortment applies to genes on different (non-homologous) chromosomes.","The 9:3:3:1 ratio was first explained by the dihybrid cross."],terms:[{word:"Allele",def:"One of two or more alternative forms of a gene."},{word:"Dominant",def:"An allele that is expressed when present in one or two copies."},{word:"Recessive",def:"An allele that is only expressed when two copies are present."},{word:"Genotype",def:"The genetic makeup of an organism."},{word:"Phenotype",def:"The observable characteristics of an organism."},{word:"Homozygous",def:"Having two identical alleles for a gene."},{word:"Heterozygous",def:"Having two different alleles for a gene."}]},{id:"u3c9t3",title:"Probability and Genetics",icon:"🎲",summary:"Probability rules predict the likelihood of inheriting particular genotypes and phenotypes.",keyPoints:["Probability = number of desired outcomes / total outcomes.","Multiplication rule: probability of independent events occurring together.","Addition rule: probability of mutually exclusive events.","Punnett squares visualise probability of inheritance.","Chi-square test determines if observed ratios match expected ratios."],facts:["The chance of getting 1 head in a coin flip (50%) mirrors allele segregation.","Chi-square analysis is used to validate experimental genetic ratios."],terms:[{word:"Punnett Square",def:"A diagram used to predict genotype and phenotype ratios of offspring."},{word:"Probability",def:"The likelihood that a particular event will occur."}]}]},{id:"u3c10",title:"Patterns of Heredity",unit:"u3",order:10,topics:[{id:"u3c10t1",title:"Incomplete Dominance and Codominance",icon:"🌸",summary:"Not all traits follow simple dominance. Incomplete dominance produces an intermediate phenotype. Codominance expresses both alleles simultaneously.",keyPoints:["Incomplete dominance: Rr → pink flower (R = red, r = white).","Codominance: both alleles are expressed (e.g., AB blood type).","ABO blood system: iᴬ and iᴮ are codominant; iᴼ is recessive."],facts:["4 o'clock flowers (Mirabilis jalapa) are the classic example of incomplete dominance.","The roan coat in cattle (red + white hairs) is an example of codominance."],terms:[{word:"Incomplete Dominance",def:"A pattern of inheritance in which the heterozygote has an intermediate phenotype."},{word:"Codominance",def:"A pattern in which both alleles are fully expressed in the heterozygote."}]},{id:"u3c10t2",title:"Sex Determination and Sex-linked Traits",icon:"🔵🔴",summary:"Sex is determined by sex chromosomes (XX = female; XY = male in humans). Sex-linked genes are on the X chromosome.",keyPoints:["Humans: 23 pairs of chromosomes (22 autosomes + 1 sex chromosome pair).","X-linked recessive traits appear more often in males.","Examples: colour blindness, haemophilia A, Duchenne muscular dystrophy.","Carrier females (Xᴴx) pass genes to sons without being affected.","Barr bodies are inactivated X chromosomes in female cells."],facts:["Red-green colour blindness affects ~8% of males and 0.5% of females.","Haemophilia was widespread in European royal families descended from Queen Victoria."],terms:[{word:"Sex Chromosome",def:"A chromosome that determines sex (X or Y in humans)."},{word:"X-linked",def:"Genes located on the X chromosome."},{word:"Carrier",def:"An individual who has one copy of a recessive allele and does not show the phenotype."}]},{id:"u3c10t3",title:"Polygenic Traits",icon:"📈",summary:"Polygenic traits are controlled by two or more genes, producing continuous variation.",keyPoints:["Height, skin color, intelligence influenced by many genes.","Shows a continuous range of phenotypes (bell-curve distribution).","Environment can also influence polygenic traits."],facts:["Over 50 genes are linked to human height.","Skin colour in humans is determined by at least 6 gene loci controlling melanin production."],terms:[{word:"Polygenic Trait",def:"A trait controlled by two or more genes, producing a range of phenotypes."},{word:"Continuous Variation",def:"A characteristic that shows a range of values rather than distinct categories."}]},{id:"u3c10t4",title:"Environmental Influences",icon:"🌍",summary:"Phenotype is determined by genotype plus environment. Many traits are influenced by both heredity and environmental factors.",keyPoints:["Identical twins with same genotype can differ due to environment.","Nutrition affects height; UV exposure affects skin darkening.","Gene expression can be switched on/off based on environment (epigenetics)."],facts:["Siamese cat coat colour is temperature-sensitive: enzyme only active in cooler extremities.","Epigenetic changes can sometimes be passed to offspring (transgenerational epigenetics)."],terms:[{word:"Epigenetics",def:"Changes in gene expression that do not involve changes to the DNA sequence."}]}]},{id:"u3c11",title:"DNA and Genes",unit:"u3",order:11,topics:[{id:"u3c11t1",title:"DNA Structure",icon:"🧬",summary:"DNA is a double helix of two antiparallel polynucleotide strands held by complementary base pairing (A–T, G–C).",keyPoints:["Watson and Crick described the double helix in 1953.","Nucleotide = deoxyribose sugar + phosphate + nitrogenous base.","Purines (A, G) pair with pyrimidines (T, C).","Two strands are antiparallel (5'→3' and 3'→5').","Chargaff's rule: [A]=[T]; [G]=[C]."],facts:["Rosalind Franklin's X-ray crystallography Photo 51 was crucial to the double helix discovery.","Chargaff formulated his rules in 1950 — three years before Watson and Crick's structure."],terms:[{word:"Double Helix",def:"The two-stranded, helical structure of DNA."},{word:"Antiparallel",def:"Running in opposite directions (one strand 5'→3', the other 3'→5')."},{word:"Chargaff's Rule",def:"In DNA, [A]=[T] and [G]=[C]."}]},{id:"u3c11t2",title:"DNA Replication",icon:"🔁",summary:"DNA replication is semiconservative and bidirectional. DNA polymerase synthesises new strands using the original as a template.",keyPoints:["Semiconservative: each new DNA has one old + one new strand.","Helicase unwinds the double helix.","Primase adds RNA primers.","DNA polymerase III adds nucleotides 5'→3'.","DNA ligase seals gaps between Okazaki fragments.","Leading strand: continuous; lagging strand: discontinuous (Okazaki fragments)."],facts:["Human DNA is replicated at ~1,000 nucleotides per second.","E. coli replicates its ~4.6 million bp chromosome in ~40 minutes."],terms:[{word:"Semiconservative Replication",def:"Each new DNA molecule has one original strand and one new strand."},{word:"Helicase",def:"An enzyme that unwinds the DNA double helix during replication."},{word:"DNA Polymerase",def:"An enzyme that synthesises DNA by adding nucleotides to a template strand."},{word:"Okazaki Fragments",def:"Short DNA segments synthesised on the lagging strand during replication."}]},{id:"u3c11t3",title:"RNA and Transcription",icon:"📝",summary:"Transcription copies the DNA template into pre-mRNA by RNA polymerase. Three types of RNA: mRNA, tRNA, rRNA.",keyPoints:["RNA polymerase binds the promoter and unwinds DNA.","Template strand read 3'→5'; mRNA synthesised 5'→3'.","Pre-mRNA is processed: 5' cap, 3' poly-A tail, intron splicing.","mRNA carries the codons; tRNA carries amino acids; rRNA is part of ribosomes."],facts:["Over seven RNA polymerase subunits are present in eukaryotic cells.","An average mRNA in humans codes for a protein of ~500 amino acids."],terms:[{word:"Transcription",def:"The synthesis of RNA from a DNA template."},{word:"mRNA",def:"Messenger RNA — carries genetic information from DNA to ribosomes."},{word:"Promoter",def:"A DNA sequence where RNA polymerase binds to initiate transcription."},{word:"Intron",def:"A non-coding sequence spliced out of pre-mRNA."},{word:"Exon",def:"A coding sequence retained in mature mRNA."}]},{id:"u3c11t4",title:"Translation (Protein Synthesis)",icon:"⚙️",summary:"Translation decodes mRNA into protein at the ribosome. tRNA anticodons match mRNA codons, delivering amino acids.",keyPoints:["Initiation: ribosome assembles at start codon AUG (methionine).","Elongation: tRNA delivers amino acids; peptide bonds form.","Termination: stop codon (UAA, UAG, or UGA) releases completed polypeptide.","Genetic code is degenerate (multiple codons for one amino acid).","One mRNA can be translated by multiple ribosomes simultaneously (polyribosome)."],facts:["The ribosome translates mRNA at ~15 amino acids per second.","The genetic code is nearly universal — used by almost all life on Earth."],terms:[{word:"Translation",def:"The synthesis of protein from an mRNA template at the ribosome."},{word:"Codon",def:"A three-nucleotide sequence on mRNA that specifies an amino acid or stop signal."},{word:"Anticodon",def:"A three-nucleotide sequence on tRNA complementary to a mRNA codon."},{word:"Ribosome",def:"The site of protein synthesis, made of rRNA and proteins."}]},{id:"u3c11t5",title:"Gene Regulation",icon:"🎚️",summary:"Gene expression is regulated at transcriptional and post-translational levels. The lac operon is a classic prokaryotic model.",keyPoints:["Prokaryotic operons: lac operon (lactose metabolism in E. coli).","Operator, promoter, and structural genes.","Repressor proteins block RNA polymerase.","Eukaryotic regulation: transcription factors, enhancers, chromatin remodelling, miRNA."],facts:["Only ~2% of human DNA codes for proteins; much of the rest regulates gene expression.","The lac operon was described by Jacob and Monod in 1961 (Nobel Prize 1965)."],terms:[{word:"Operon",def:"A group of prokaryotic genes under one promoter that are co-regulated."},{word:"Repressor",def:"A protein that inhibits gene transcription by blocking the operator."},{word:"Transcription Factor",def:"A protein that helps RNA polymerase bind to a promoter in eukaryotes."}]}]},{id:"u3c12",title:"Gene Technology",unit:"u3",order:12,topics:[{id:"u3c12t1",title:"Genetic Engineering",icon:"🔧",summary:"Genetic engineering alters an organism's DNA using restriction enzymes, vectors, and transformation.",keyPoints:["Restriction enzymes cut DNA at specific sequences.","Vectors (plasmids, viruses) carry DNA into host cells.","Recombinant DNA technology combines DNA from different organisms.","Transgenic organisms contain foreign DNA.","Applications: insulin production, Bt cotton, golden rice."],facts:["Human insulin (Humulin) produced by bacteria has been used since 1982.","Bt (Bacillus thuringiensis) toxin gene is inserted into crops to deter pests.","CRISPR-Cas9 can edit genes with high precision and low cost."],terms:[{word:"Restriction Enzyme",def:"An enzyme that cuts DNA at specific nucleotide sequences."},{word:"Recombinant DNA",def:"DNA made by combining DNA from different sources."},{word:"Plasmid",def:"A small circular DNA molecule in bacteria used as a cloning vector."},{word:"Transgenic",def:"An organism that contains a gene from another species."}]},{id:"u3c12t2",title:"DNA Fingerprinting",icon:"🖕",summary:"DNA fingerprinting (DNA profiling) identifies individuals based on unique repeated DNA sequences (STRs). Used in forensics, paternity, and ancestry testing.",keyPoints:["STRs (short tandem repeats) vary between individuals.","PCR amplifies STR regions.","Gel electrophoresis separates DNA fragments by size.","Probability of two people sharing the same profile < 1 in a billion."],facts:["DNA fingerprinting was invented by Sir Alec Jeffreys in 1984.","The first criminal conviction using DNA evidence was in 1986 in the UK.","Identical twins have the same DNA fingerprint."],terms:[{word:"DNA Fingerprinting",def:"A technique identifying individuals by their unique STR patterns."},{word:"STR",def:"Short tandem repeat — a short DNA sequence repeated a variable number of times."},{word:"Gel Electrophoresis",def:"A technique that separates DNA/protein fragments by size using an electric field."}]},{id:"u3c12t3",title:"Human Genome Project",icon:"🗺️",summary:"The Human Genome Project (HGP 1990–2003) sequenced all ~3 billion base pairs of human DNA, mapping ~20,000–25,000 genes.",keyPoints:["International collaboration involving 20 research centres.","Completed in April 2003, two years ahead of schedule.","Revealed only ~2% of the genome codes for protein.","Has transformed medicine: disease gene identification, personalised treatments."],facts:["The complete human genome would fill ~750 standard novels.","The first complete sequence of a human genome cost ~$3 billion; today a genome costs ~$200."],terms:[{word:"Genome",def:"The complete DNA of an organism."},{word:"Genomics",def:"The study of the structure, function, and evolution of genomes."}]}]},{id:"u3c13",title:"Chromosomes and Human Genetics",unit:"u3",order:13,topics:[{id:"u3c13t1",title:"Chromosomal Structure",icon:"🔵",summary:"Chromosomes are composed of chromatin (DNA + histone proteins). Humans have 46 chromosomes (23 pairs).",keyPoints:["Histone proteins organise DNA into nucleosomes (DNA wrapped around 8 histones).","Chromatin condenses into visible chromosomes during cell division.","Centromere joins sister chromatids.","Telomeres cap chromosome ends, protecting them.","Karyotype: organised display of an individual's chromosomes."],facts:["If DNA were not packaged into nucleosomes, 2 metres of DNA per cell would be impossible to fit into a 6-micrometre nucleus.","Telomeres shorten with each cell division."],terms:[{word:"Chromatin",def:"The complex of DNA and proteins in a eukaryotic chromosome."},{word:"Histone",def:"A protein around which DNA is wrapped in forming nucleosomes."},{word:"Telomere",def:"A repetitive DNA sequence at the end of a chromosome that protects it."},{word:"Karyotype",def:"A photograph of an organism's sorted set of chromosomes."}]},{id:"u3c13t2",title:"Changes in Chromosome Number",icon:"⚠️",summary:"Non-disjunction during meiosis results in aneuploidy: extra or missing chromosomes. Polyploidy (extra chromosome sets) is common in plants.",keyPoints:["Non-disjunction: failure of chromosomes to separate properly in meiosis.","Trisomy: 3 copies of a chromosome (2N+1).","Monosomy: 1 copy (2N-1).","Down syndrome: trisomy 21.","Turner syndrome: monosomy X (45,X).","Klinefelter syndrome: XXY.","Polyploidy is common in crop plants (wheat is hexaploid)."],facts:["About 50% of all spontaneous miscarriages result from chromosomal abnormalities.","Modern wheat (Triticum aestivum) is hexaploid (6 sets of chromosomes, 2n = 42)."],terms:[{word:"Non-disjunction",def:"Failure of chromosomes to separate properly during meiosis or mitosis."},{word:"Aneuploidy",def:"Having an abnormal number of chromosomes."},{word:"Trisomy",def:"Having three copies of a particular chromosome."},{word:"Polyploidy",def:"Having more than two complete sets of chromosomes."}]},{id:"u3c13t3",title:"Human Genetic Disorders",icon:"🩺",summary:"Many human diseases have a genetic basis, including cystic fibrosis, sickle cell anaemia, PKU, Huntington's disease, and BRCA mutations.",keyPoints:["Autosomal recessive: cystic fibrosis, sickle cell anaemia, PKU, albinism.","Autosomal dominant: Huntington's disease, Marfan syndrome.","X-linked recessive: haemophilia A, colour blindness, DMD.","Sickle cell allele provides protection against malaria in Africa."],facts:["Cystic fibrosis is the most common lethal autosomal recessive disorder in people of European descent.","Sickle cell anaemia is most prevalent in malaria-endemic regions including Nigeria.","Over 10,000 human diseases have been linked to specific gene mutations."],terms:[{word:"Cystic Fibrosis",def:"An autosomal recessive disorder causing mucus build-up in lungs and digestive tract."},{word:"Sickle Cell Anaemia",def:"An autosomal recessive disorder causing abnormal (sickle-shaped) haemoglobin."},{word:"Huntington's Disease",def:"An autosomal dominant disorder causing progressive neurodegeneration."}]}]}]},{id:"u4",title:"Evolution",emoji:"🦕",color:"#fbbf24",chapters:[{id:"u4c14",title:"The History of Life",unit:"u4",order:14,topics:[{id:"u4c14t1",title:"Origin of Life",icon:"🌋",summary:"Life on Earth originated ~3.5–4 billion years ago. The Miller-Urey experiment (1953) demonstrated that organic molecules can form from inorganic chemicals.",keyPoints:["Primordial atmosphere lacked O₂; contained CH₄, NH₃, H₂, H₂O.","Miller-Urey (1953): electric discharge through lab simulation produced amino acids.","RNA World hypothesis: RNA was the first self-replicating molecule.","Stromatolites (cyanobacteria mats) are the oldest fossil evidence of life (~3.5 Ga)."],facts:["Cyanobacteria added O₂ to the atmosphere ~2.7 billion years ago (Great Oxidation Event).","The deep sea hydrothermal vent hypothesis proposes life began at alkaline vents."],terms:[{word:"Abiogenesis",def:"The origin of life from non-living matter."},{word:"Stromatolite",def:"A layered rock structure formed by cyanobacterial mats; oldest known fossil."},{word:"RNA World",def:"The hypothesis that RNA was both the genetic material and catalyst in early life."}]},{id:"u4c14t2",title:"The Fossil Record",icon:"🦴",summary:"Fossils provide direct evidence of life in the past. The fossil record supports the evolution of species over time.",keyPoints:["Fossils form in sedimentary rock; deeper layers are older.","Types: cast, mould, amber, permineralized, trace fossils.","Radiometric dating (e.g., carbon-14, potassium-40) determines age.","Transitional fossils show gradual change (e.g., Tiktaalik, Archaeopteryx)."],facts:["Tiktaalik (375 Ma) shows the transition from fish to tetrapods.","Archaeopteryx (150 Ma) shows features of both reptiles and birds.","Carbon-14 dating is reliable for up to ~50,000 years."],terms:[{word:"Fossil",def:"Any preserved evidence of a past organism."},{word:"Radiometric Dating",def:"Using radioactive decay rates to calculate the age of fossils and rocks."},{word:"Transitional Fossil",def:"A fossil showing intermediate features between ancestral and derived forms."}]},{id:"u4c14t3",title:"Geological Time Scale",icon:"📅",summary:"Earth is ~4.6 billion years old. The geological time scale divides Earth's history into eons, eras, periods, and epochs.",keyPoints:["Precambrian (4.6 Ga–541 Ma): earliest life, prokaryotes, first eukaryotes.","Palaeozoic (541–252 Ma): Cambrian explosion, plants colonise land, first amphibians.","Mesozoic (252–66 Ma): age of dinosaurs; first flowering plants and mammals.","Cenozoic (66 Ma–present): age of mammals; human evolution."],facts:["Multicellular animals suddenly diversified in the Cambrian Explosion ~540 Ma.","Dinosaurs dominated Earth for ~165 million years.","Homo sapiens has existed for only ~300,000 years — 0.007% of Earth's history."],terms:[{word:"Geological Time Scale",def:"A timeline dividing Earth's history based on geological and biological events."},{word:"Eon",def:"The largest unit in the geological time scale."},{word:"Cambrian Explosion",def:"A rapid diversification of animal body plans ~540 million years ago."}]},{id:"u4c14t4",title:"Mass Extinctions",icon:"☄️",summary:"Five major mass extinctions have occurred. The K-Pg event (66 Ma) wiped out non-avian dinosaurs. Current rates suggest a sixth mass extinction is underway.",keyPoints:["Big Five: Ordovician-Silurian, Late Devonian, Permian (greatest — 96% of marine species), Triassic-Jurassic, K-Pg.","K-Pg (Cretaceous-Palaeogene): asteroid impact + volcanic activity.","Each extinction was followed by adaptive radiation of survivors."],facts:["The Permian extinction (~252 Ma) killed ~96% of marine and 70% of terrestrial species.","The Chicxulub impactor (~10 km wide) caused the K-Pg extinction.","Currently, species are going extinct at 100–1,000× the background rate."],terms:[{word:"Mass Extinction",def:"A sudden, widespread loss of species across many taxonomic groups."},{word:"K-Pg Event",def:"The boundary event ~66 Ma that caused the extinction of non-avian dinosaurs."},{word:"Adaptive Radiation",def:"The rapid diversification of a species into many ecological niches."}]}]},{id:"u4c15",title:"The Theory of Evolution",unit:"u4",order:15,topics:[{id:"u4c15t1",title:"Darwin and Natural Selection",icon:"🐢",summary:'Charles Darwin published "On the Origin of Species" in 1859, proposing evolution by natural selection.',keyPoints:["Darwin's voyage on HMS Beagle (1831–1836) gathered evidence.","Natural selection: heritable variation + differential reproductive success.","Four postulates: variation, inheritance, selection, differential reproduction.","Fitness: relative reproductive success.","Alfred Russel Wallace independently developed the same theory."],facts:["Darwin delayed publishing for 20 years, fearing public reaction.","Wallace's letter to Darwin in 1858 prompted simultaneous presentation.","Darwin observed 13 distinct finch species in the Galapagos, each adapted to a different food source."],terms:[{word:"Natural Selection",def:"The process by which organisms with favourable traits reproduce more successfully."},{word:"Fitness",def:"The relative ability of an organism to survive and reproduce in its environment."},{word:"Adaptation",def:"A heritable trait that increases fitness in a given environment."}]},{id:"u4c15t2",title:"Evidence for Evolution",icon:"🔍",summary:"Multiple lines of evidence support evolution: fossil record, biogeography, comparative anatomy, comparative biochemistry, and molecular biology.",keyPoints:["Homologous structures: same origin, different function (human arm / bat wing).","Analogous structures: different origin, same function (bird wing / butterfly wing).","Vestigial structures: reduced/non-functional remnants (human appendix, whale pelvis).","Molecular phylogenetics: DNA similarity reveals evolutionary relationships.","Biogeography: species distributions reflect evolutionary history."],facts:["Human and chimpanzee DNA is ~98.7% identical.","The human appendix is a vestigial remnant of the cecum used to digest leaves.","Endogenous retroviruses (ERVs) shared between humans and chimps are evidence of common ancestry."],terms:[{word:"Homologous Structure",def:"Structures in different species with a common evolutionary origin."},{word:"Analogous Structure",def:"Structures that have similar function but different evolutionary origins."},{word:"Vestigial Structure",def:"A reduced, non-functional structure inherited from an ancestor."}]},{id:"u4c15t3",title:"Mechanisms of Evolution",icon:"🎯",summary:"In addition to natural selection, evolution is driven by mutation, gene flow, genetic drift, and sexual selection.",keyPoints:["Mutation: the ultimate source of new alleles.","Gene flow: movement of alleles between populations.","Genetic drift: random change in allele frequency (strong in small populations).","Founder effect: small founding population loses genetic diversity.","Bottleneck effect: population crash reduces diversity.","Sexual selection: mate choice drives evolution of secondary sex characteristics."],facts:["The cheetah has extremely low genetic diversity — evidence of a historical bottleneck.","Northern elephant seals were hunted to ~20 individuals in the 1890s; current population ~170,000 with minimal genetic variation."],terms:[{word:"Genetic Drift",def:"Random change in allele frequencies, more pronounced in small populations."},{word:"Gene Flow",def:"The movement of alleles into or out of a population through migration."},{word:"Founder Effect",def:"Reduced genetic variation in a population founded by a small number of individuals."}]},{id:"u4c15t4",title:"Hardy-Weinberg Equilibrium",icon:"⚖️",summary:"The Hardy-Weinberg principle states allele and genotype frequencies remain stable in a large, non-evolving population.",keyPoints:["HW conditions: no mutation, no gene flow, random mating, no genetic drift, no natural selection.","p + q = 1; p² + 2pq + q² = 1.","Deviations from HW indicate evolution is occurring.","Used to calculate carrier frequency of genetic diseases."],facts:["Hardy (mathematician) and Weinberg (physician) independently formulated the principle in 1908.","No real population exactly meets all 5 HW conditions — it is a null model."],terms:[{word:"Hardy-Weinberg Equilibrium",def:"A state in which allele and genotype frequencies remain constant from generation to generation."},{word:"Allele Frequency",def:"The proportion of a particular allele in a population's gene pool."}]}]},{id:"u4c16",title:"Population Genetics and Speciation",unit:"u4",order:16,topics:[{id:"u4c16t1",title:"Gene Pools",icon:"🌊",summary:"A gene pool is the total collection of alleles in a population. Microevolution is change in allele frequencies over generations.",keyPoints:["Gene pool: all alleles of all genes in a population.","Microevolution: generational change in allele frequency.","Large gene pools maintain genetic variation."],terms:[{word:"Gene Pool",def:"The total of all alleles carried by all individuals in a population."},{word:"Microevolution",def:"A small-scale change in allele frequency within a population over generations."}],facts:["Genetic variation is maintained in populations by mutation and sexual reproduction."]},{id:"u4c16t2",title:"Speciation",icon:"🌿",summary:"Speciation is the formation of new species. It requires reproductive isolation. Types: allopatric, sympatric, parapatric.",keyPoints:["Allopatric speciation: geographic isolation separates populations.","Sympatric speciation: new species arise without geographic separation.","Reproductive isolation: pre-zygotic and post-zygotic barriers.","Biological species concept: species = populations that can interbreed and produce fertile offspring."],facts:["Darwin's finches (Galapagos) are a classic example of allopatric speciation.","Cichlid fish in African rift lakes show rapid sympatric speciation."],terms:[{word:"Speciation",def:"The formation of new species from a common ancestor."},{word:"Allopatric Speciation",def:"Speciation driven by geographic isolation of populations."},{word:"Reproductive Isolation",def:"Barriers that prevent two species from interbreeding successfully."}]}]},{id:"u4c17",title:"Classification of Organisms",unit:"u4",order:17,topics:[{id:"u4c17t1",title:"Modern Classification Systems",icon:"📋",summary:"Modern taxonomy uses a hierarchical system: Domain > Kingdom > Phylum > Class > Order > Family > Genus > Species.",keyPoints:["Linnaeus (1758) established binomial nomenclature.","Genus + species epithet (e.g., Homo sapiens).","Three domains: Bacteria, Archaea, Eukarya.","Cladistics groups organisms by shared derived characters."],facts:["KPCOFGS mnemonic: King Philip Came Over For Good Soup.","Over 1.8 million species have been formally described; estimates suggest 8.7 million total."],terms:[{word:"Taxonomy",def:"The science of classifying organisms."},{word:"Binomial Nomenclature",def:"The two-part naming system using genus and species (Genus species)."},{word:"Domain",def:"The highest level of classification in the three-domain system."}]}]}]},{id:"u5",title:"Microorganisms",emoji:"🦠",color:"#fb7185",chapters:[{id:"u5c18",title:"Bacteria and Viruses",unit:"u5",order:18,topics:[{id:"u5c18t1",title:"Characteristics of Bacteria",icon:"🧫",summary:"Bacteria are prokaryotes. Shapes: coccus (round), bacillus (rod), spirillum (spiral). Most have cell walls of peptidoglycan.",keyPoints:["Gram-positive: thick peptidoglycan wall; stains purple.","Gram-negative: thin wall + outer membrane; stains pink.","Capsule, flagella, pili are accessory structures.","Most bacteria are beneficial (nitrogen fixation, gut microbiome)."],facts:["There are ~10³⁰ bacteria on Earth.","The human gut contains ~38 trillion bacterial cells."],terms:[{word:"Gram Stain",def:"A staining technique that differentiates bacteria based on cell wall type."},{word:"Peptidoglycan",def:"The carbohydrate-protein polymer making up the bacterial cell wall."}]},{id:"u5c18t2",title:"Viruses",icon:"🔴",summary:"Viruses are non-living, infectious agents composed of nucleic acid (DNA or RNA) surrounded by a protein coat (capsid). They require host cells to replicate.",keyPoints:["Not cells; consist of genetic material + capsid (± envelope).","Replication: attachment → injection → synthesis → assembly → release.","Lytic cycle: host cell is destroyed.","Lysogenic cycle: viral DNA integrates into host genome.","Examples: HIV (lentivirus), influenza (ssRNA), HPV (dsDNA)."],facts:["Influenza infects ~1 billion people globally per year.","HIV destroys CD4⁺ T cells, knocking out immune defence.","Bacteriophages outnumber bacteria 10:1 on Earth."],terms:[{word:"Capsid",def:"The protein coat surrounding a virus."},{word:"Lytic Cycle",def:"A viral replication cycle that destroys the host cell."},{word:"Lysogenic Cycle",def:"A viral cycle in which viral DNA integrates into the host genome."},{word:"HIV",def:"Human immunodeficiency virus — causes AIDS by destroying T cells."}]}]},{id:"u5c19",title:"Protists",unit:"u5",order:19,topics:[{id:"u5c19t1",title:"Characteristics of Protists",icon:"🌿",summary:"Protists are a diverse, mostly unicellular, eukaryotic kingdom. They include animal-like (protozoa), plant-like (algae), and fungus-like forms.",keyPoints:["All are eukaryotes.","Most are unicellular.","Live in moist/aquatic environments.","Include producers (photosynthetic algae) and consumers (protozoa)."],facts:["Plasmodium (malaria parasite) is a protist; malaria kills ~600,000 people per year.","Diatoms produce ~25% of Earth's oxygen."],terms:[{word:"Protist",def:"A diverse group of mostly unicellular eukaryotes that do not fit into plant, animal, or fungi kingdoms."},{word:"Protozoa",def:"Animal-like protists; heterotrophic and motile."}]}]},{id:"u5c20",title:"Fungi",unit:"u5",order:20,topics:[{id:"u5c20t1",title:"Characteristics of Fungi",icon:"🍄",summary:"Fungi are heterotrophs with absorptive nutrition. They secrete digestive enzymes externally and absorb the products. Cell walls are made of chitin.",keyPoints:["Body = hyphae (filaments) forming mycelium.","Reproduce by spores (sexual and asexual).","Cell walls contain chitin.","Major decomposers in ecosystems.","Mutualist mycorrhizae colonise ~90% of plant root systems."],facts:["Honey fungus (Armillaria ostoyae) in Oregon spans 10 km² — the world's largest organism.","Penicillin (first antibiotic) was derived from the fungus Penicillium notatum.","Fungi split from animals ~1 billion years ago."],terms:[{word:"Mycelium",def:"The mass of hyphae making up the body of a fungus."},{word:"Hypha",def:"A single filament of a fungal body."},{word:"Mycorrhiza",def:"A mutualistic association between fungal hyphae and plant roots."},{word:"Chitin",def:"The structural polysaccharide in fungal cell walls and insect exoskeletons."}]}]}]},{id:"u6",title:"Plants",emoji:"🌿",color:"#34d399",chapters:[{id:"u6c21",title:"Introduction to Plants",unit:"u6",order:21,topics:[{id:"u6c21t1",title:"Characteristics and Origins of Land Plants",icon:"🌱",summary:"Plants are multicellular, photosynthetic eukaryotes with cell walls of cellulose. Land plants evolved from green algae ~470 Ma.",keyPoints:["Adaptations to land: cuticle, stomata, vascular tissue, seeds.","Alternation of generations: sporophyte (diploid) and gametophyte (haploid).","Major groups: bryophytes, pteridophytes, gymnosperms, angiosperms."],facts:["There are ~350,000 described plant species.","Plants produce ~50% of Earth's oxygen."],terms:[{word:"Cuticle",def:"A waxy waterproof layer covering plant surfaces, preventing desiccation."},{word:"Stomata",def:"Pores in leaves that regulate gas exchange and water loss."},{word:"Alternation of Generations",def:"Plant life cycle alternating between multicellular haploid (gametophyte) and diploid (sporophyte) stages."}]}]},{id:"u6c25",title:"Plant Structure and Function",unit:"u6",order:25,topics:[{id:"u6c25t1",title:"Roots, Stems, and Leaves",icon:"🌲",summary:"Roots absorb water and minerals; stems support and transport; leaves are the primary photosynthetic organs.",keyPoints:["Xylem transports water and minerals upward (dead cells, one-way).","Phloem transports sugars downward and upward (living cells, bi-directional).","Root hairs increase surface area for absorption.","Leaves have stomata (guard cells regulate opening/closing)."],facts:["A single rye plant can have over 14 billion root hairs.","Stomata open during the day (CO₂ intake) and close at night."],terms:[{word:"Xylem",def:"Vascular tissue that transports water and dissolved minerals from roots to all plant parts."},{word:"Phloem",def:"Vascular tissue that transports sugars and other nutrients throughout the plant."},{word:"Transpiration",def:"The loss of water vapour from leaves through stomata."}]}]}]},{id:"u7",title:"Invertebrates",emoji:"🦑",color:"#f97316",chapters:[{id:"u7c27",title:"Introduction to Animals",unit:"u7",order:27,topics:[{id:"u7c27t1",title:"Characteristics of Animals",icon:"🐾",summary:"Animals are multicellular, heterotrophic eukaryotes without cell walls. They move, reproduce sexually, and respond to stimuli.",keyPoints:["All animals are heterotrophs.","Symmetry: asymmetric, radial, bilateral.","True coelom: fluid-filled body cavity.","Germ layers: ectoderm, mesoderm, endoderm (triploblastic)."],facts:["Over 1.3 million animal species have been described.","~97% of all animal species are invertebrates."],terms:[{word:"Coelom",def:"A fluid-filled body cavity within the mesoderm of some animals."},{word:"Bilateral Symmetry",def:"Body plan in which the left and right sides are mirror images."},{word:"Invertebrate",def:"An animal lacking a vertebral column."}]}]},{id:"u7c31",title:"Arthropods",unit:"u7",order:31,topics:[{id:"u7c31t1",title:"Characteristics of Arthropods",icon:"🦗",summary:"Arthropods (insects, spiders, crustaceans) are the most diverse animal phylum. Key features: exoskeleton of chitin, jointed appendages, segmented body.",keyPoints:["Exoskeleton provides protection and muscle attachment; must be shed (ecdysis) for growth.","Open circulatory system.","Insects: 3 body segments (head, thorax, abdomen), 3 pairs of legs, 1–2 pairs of wings.","Spiders: 2 segments, 4 pairs of legs. Crustaceans: 2 body segments, 5+ pairs of legs."],facts:["Over 1 million insect species are described — more than all other animals combined.","Insects are the only invertebrates capable of flight."],terms:[{word:"Arthropod",def:"An invertebrate with an exoskeleton, jointed appendages, and a segmented body."},{word:"Exoskeleton",def:"A hard external skeleton made of chitin in arthropods."},{word:"Ecdysis",def:"The shedding of the exoskeleton in arthropods to allow growth."}]}]}]},{id:"u8",title:"Vertebrates",emoji:"🐟",color:"#60a5fa",chapters:[{id:"u8c36",title:"Mammals",unit:"u8",order:36,topics:[{id:"u8c36t1",title:"Characteristics of Mammals",icon:"🦁",summary:"Mammals are endothermic vertebrates with hair, mammary glands, and a four-chambered heart. Three subclasses: monotremes, marsupials, placentals.",keyPoints:["Endothermic (warm-blooded).","Hair/fur for insulation.","Live birth in most (except monotremes).","Nurse young with milk from mammary glands.","Well-developed cerebral cortex."],facts:["Mammals evolved ~220 Ma in the Triassic period.","The bat is the only mammal capable of true flight.","The blue whale is the largest animal ever known to exist."],terms:[{word:"Endotherm",def:"An animal that generates body heat internally (warm-blooded)."},{word:"Monotreme",def:"An egg-laying mammal (e.g., platypus, echidna)."},{word:"Marsupial",def:"A mammal that completes development in a pouch (e.g., kangaroo, koala)."}]}]}]},{id:"u9",title:"Human Biology",emoji:"🫀",color:"#e879f9",chapters:[{id:"u9c38",title:"Circulatory and Respiratory Systems",unit:"u9",order:38,topics:[{id:"u9c38t1",title:"The Heart and Blood Vessels",icon:"❤️",summary:"The human heart is a four-chambered, myogenic pump. The circulatory system carries O₂, nutrients, hormones, and waste.",keyPoints:["Right side: receives deoxygenated blood from body, pumps to lungs (pulmonary).","Left side: receives oxygenated blood from lungs, pumps to body (systemic).","Arteries carry blood away from the heart; veins carry blood toward the heart.","Sinoatrial (SA) node is the pacemaker.","Blood: plasma, red blood cells, white blood cells, platelets."],facts:["The heart beats ~100,000 times per day.","Coronary artery disease is the leading cause of death globally.","Red blood cells live ~120 days; platelets ~10 days."],terms:[{word:"Atrium",def:"The upper chamber of the heart that receives blood."},{word:"Ventricle",def:"The lower, muscular chamber of the heart that pumps blood out."},{word:"Artery",def:"A blood vessel that carries blood away from the heart."},{word:"Vein",def:"A blood vessel that carries blood toward the heart."},{word:"Capillary",def:"The smallest blood vessel; where gas and nutrient exchange occurs."}]},{id:"u9c38t2",title:"The Respiratory System",icon:"🫁",summary:"The respiratory system provides O₂ to tissues and removes CO₂. Gas exchange occurs in the alveoli.",keyPoints:["Pathway: nasal cavity → pharynx → larynx → trachea → bronchi → bronchioles → alveoli.","Diaphragm contraction increases lung volume (inhalation).","O₂ and CO₂ exchange by diffusion across thin alveolar-capillary walls.","Haemoglobin carries O₂ in red blood cells."],facts:["Lungs contain ~500 million alveoli with ~70 m² surface area.","Haemoglobin carries ~98.5% of oxygen in blood; 1.5% dissolved in plasma."],terms:[{word:"Alveolus",def:"A tiny air sac in the lung where gas exchange occurs."},{word:"Diaphragm",def:"The muscular sheet beneath the lungs that drives breathing."},{word:"Haemoglobin",def:"An iron-containing protein in RBCs that transports oxygen."}]}]},{id:"u9c40",title:"The Nervous System",unit:"u9",order:40,topics:[{id:"u9c40t1",title:"Neurons and Neural Impulses",icon:"⚡",summary:"Neurons transmit electrochemical signals. An action potential is generated when depolarisation exceeds the threshold.",keyPoints:["Resting potential: −70 mV (Na⁺ outside, K⁺ inside).","Action potential: Na⁺ rushes in → depolarisation.","All-or-nothing principle: neuron fires fully or not at all.","Synapse: neurotransmitters bridge the gap between neurons.","Myelination speeds conduction (saltatory conduction)."],facts:["The fastest nerve signals travel at 120 m/s.","The brain contains ~86 billion neurons.","The human brain uses ~20% of total body energy."],terms:[{word:"Neuron",def:"A nerve cell that transmits electrical signals."},{word:"Action Potential",def:"A rapid electrical change across the neuron membrane that propagates a nerve signal."},{word:"Synapse",def:"The junction between two neurons where neurotransmitters are released."},{word:"Neurotransmitter",def:"A chemical that transmits signals across a synapse."}]}]},{id:"u9c43",title:"The Immune System",unit:"u9",order:43,topics:[{id:"u9c43t1",title:"Specific Immunity",icon:"🛡️",summary:"Specific (adaptive) immunity involves B cells and T cells that recognise specific antigens, producing targeted antibody responses and immunological memory.",keyPoints:["B cells: produce antibodies (humoral immunity).","T cells: cytotoxic T (kill infected cells), helper T (coordinate response).","Antigen: any molecule recognised by the immune system.","Antibody: Y-shaped protein that binds antigens.","Memory cells enable rapid response on second exposure.","Vaccines stimulate memory without disease."],facts:["Jenner developed the first vaccine (smallpox) in 1796 using cowpox.","The smallpox vaccine eradicated the disease by 1980.","HIV targets CD4⁺ helper T cells, collapsing the immune system."],terms:[{word:"Antigen",def:"A molecule that triggers an immune response."},{word:"Antibody",def:"A protein produced by B cells that binds specifically to an antigen."},{word:"Vaccine",def:"A preparation of antigens that stimulates immunity without causing disease."},{word:"Memory Cell",def:"A long-lived lymphocyte that enables a rapid secondary immune response."}]}]}]},{id:"u10",title:"Ecology",emoji:"🌍",color:"#86efac",chapters:[{id:"u10c44",title:"The Biosphere",unit:"u10",order:44,topics:[{id:"u10c44t1",title:"Biomes of the World",icon:"🗺️",summary:"A biome is a major terrestrial or aquatic ecosystem characterised by its climate and dominant vegetation.",keyPoints:["Tropical rainforest: high rainfall, biodiversity hotspot.","Savanna: seasonal rainfall, grasses + scattered trees (home of Nigeria's wildlife).","Desert: <25 cm rainfall/year.","Temperate forest: deciduous trees, 4 seasons.","Taiga: coniferous forests.","Tundra: permafrost, extreme cold."],facts:["The Amazon is the world's largest tropical rainforest and contains ~10% of all species.","Nigeria's ecosystems range from mangrove swamps in the south to Sahel in the north."],terms:[{word:"Biome",def:"A major terrestrial or aquatic region characterised by its climate and dominant organisms."},{word:"Biosphere",def:"All regions of Earth (air, land, water) where living organisms exist."}]}]},{id:"u10c45",title:"Ecosystems",unit:"u10",order:45,topics:[{id:"u10c45t1",title:"Energy Flow in Ecosystems",icon:"⚡",summary:"Energy flows from producers to consumers through food chains. Only ~10% of energy is transferred between trophic levels.",keyPoints:["Producer (autotroph) → Primary consumer → Secondary consumer → Tertiary consumer.","10% rule: ~10% of energy passes between trophic levels.","Food web: interconnecting food chains.","Ecological pyramids: energy, biomass, number.","GPP = Gross Primary Production; NPP = GPP − Respiration."],facts:["It takes ~10 kg of grain to produce 1 kg of beef.","The total global NPP of land plants is ~120 billion tonnes of carbon per year."],terms:[{word:"Trophic Level",def:"A position in a food chain; the level at which organisms feed."},{word:"GPP",def:"Gross Primary Production — total energy fixed by photosynthesis."},{word:"NPP",def:"Net Primary Production — GPP minus the energy used by plants in respiration."}]},{id:"u10c45t2",title:"Nutrient Cycles",icon:"🔄",summary:"Nutrients cycle through ecosystems via biogeochemical cycles: carbon, nitrogen, and water cycles.",keyPoints:["Carbon cycle: photosynthesis fixes CO₂; respiration and decomposition release it.","Nitrogen cycle: fixation (Rhizobium bacteria) → nitrification → assimilation → denitrification.","Water cycle (hydrological cycle): evaporation → condensation → precipitation → runoff.","Human activity disrupts cycles: greenhouse gases (carbon), fertiliser runoff (nitrogen)."],facts:["Nitrogen-fixing bacteria in legume root nodules can fix ~200 kg N per hectare per year.","Atmospheric CO₂ has increased from 280 ppm (pre-industrial) to over 420 ppm today."],terms:[{word:"Nitrogen Fixation",def:"The conversion of atmospheric N₂ to ammonia (NH₃) by bacteria."},{word:"Carbon Cycle",def:"The cycling of carbon through living things, the atmosphere, and other reservoirs."},{word:"Denitrification",def:"The conversion of nitrates back to N₂ gas by bacteria."}]}]},{id:"u10c46",title:"Populations and Communities",unit:"u10",order:46,topics:[{id:"u10c46t1",title:"Population Growth and Limiting Factors",icon:"📈",summary:"Populations grow exponentially when unchecked. Limiting factors (food, predators, disease) cause logistic (S-curve) growth.",keyPoints:["Exponential growth (J-curve): unlimited resources.","Logistic growth (S-curve): carrying capacity (K) limits population.","Density-dependent factors: competition, predation, disease (stronger at high density).","Density-independent factors: natural disasters, weather (unrelated to density)."],facts:["Earth's human population hit 8 billion in 2022.","The world population doubles approximately every 70 years at 1% growth rate."],terms:[{word:"Carrying Capacity (K)",def:"The maximum population size an environment can sustain."},{word:"Logistic Growth",def:"A population growth model in which growth slows as the population approaches K."},{word:"Limiting Factor",def:"An environmental factor that limits population size."}]},{id:"u10c46t2",title:"Community Interactions",icon:"🤝",summary:"Species interactions include predation, competition, and symbiosis (mutualism, commensalism, parasitism).",keyPoints:["Predation: +/−; prey population limits predator.","Competition (−/−): intraspecific and interspecific.","Mutualism (+/+): both benefit; e.g., mycorrhizae, nitrogen fixation.","Commensalism (+/0): one benefits, other unaffected.","Parasitism (+/−): parasite benefits, host is harmed."],facts:["The relationship between Rhizobium bacteria and legumes is a classic mutualism.","The hemi-parasite mistletoe (Loranthus) is conspicuous on trees in Nigeria."],terms:[{word:"Mutualism",def:"A symbiotic relationship in which both species benefit."},{word:"Parasitism",def:"A symbiotic relationship in which one organism benefits at the expense of the other."},{word:"Commensalism",def:"A relationship in which one organism benefits and the other is unaffected."}]}]},{id:"u10c47",title:"Humans and the Environment",unit:"u10",order:47,topics:[{id:"u10c47t1",title:"Human Impact and Conservation",icon:"🌱",summary:"Human activities — deforestation, pollution, climate change — threaten biodiversity. Conservation strategies include protected areas, restoration, and sustainable development.",keyPoints:["Deforestation in Nigeria: threats to Cross River National Park, Niger Delta mangroves.","Pollution: air (CO₂, NOₓ), water (eutrophication), land (plastic).","Biodiversity: ~1 million species face extinction in coming decades.","Conservation: in-situ (game reserves, national parks) and ex-situ (zoos, seed banks).","Sustainable development: meets present needs without compromising future generations."],facts:["Nigeria's forests declined from 50% to ~4% forest cover in 50 years.","The Niger Delta is one of the most polluted places on Earth from oil spills."],terms:[{word:"Deforestation",def:"The removal of forest cover, leading to habitat loss and climate change."},{word:"Eutrophication",def:"Excessive nutrient enrichment of water bodies, causing algal blooms and oxygen depletion."},{word:"Biodiversity",def:"The variety of life on Earth at all levels, from genes to ecosystems."},{word:"Sustainable Development",def:"Development that meets present needs without compromising future generations' ability to meet their needs."}]}]}]}];function _v(){return Bi.flatMap(i=>i.chapters.map(e=>({...e,unitTitle:i.title,unitColor:i.color,unitEmoji:i.emoji})))}function cd(){return _v().flatMap(i=>i.topics.map(e=>({...e,chapterTitle:i.title,chapterId:i.id,unitId:i.unit})))}function wv(i){return cd().find(e=>e.id===i)}const Fi=[...vv,...bv,...xv];let _n=null;function Av(){if(_n)return _n;_n=[];const i=cd(),e=[];return i.forEach(t=>{(t.terms||[]).forEach(n=>{e.push({term:n,topic:t})})}),e.forEach(({term:t,topic:n},s)=>{var f,d,h,g,b,m;const a=e.filter((p,_)=>_!==s).slice(s%(e.length-4),s%(e.length-4)+3).map(p=>p.term.def),o=si([t.def,...a.slice(0,3)]);_n.push({id:`ts_${n.id}_${s}_def`,unit:((f=n.id.match(/^(u\d+)/))==null?void 0:f[1])||"u1",chapter:((d=n.id.match(/^(u\d+c\d+)/))==null?void 0:d[1])||n.id,topic:n.id,diff:"easy",type:"mcq",stem:`What is "${t.word}" in biology?`,opts:o,ans:o.indexOf(t.def),exp:`${t.word}: ${t.def}`,tags:["definition","vocabulary"]});const r=e.filter((p,_)=>_!==s).slice(s*3%(e.length-4),s*3%(e.length-4)+3).map(p=>p.term.word),c=si([t.word,...r.slice(0,3)]);_n.push({id:`ts_${n.id}_${s}_rev`,unit:((h=n.id.match(/^(u\d+)/))==null?void 0:h[1])||"u1",chapter:((g=n.id.match(/^(u\d+c\d+)/))==null?void 0:g[1])||n.id,topic:n.id,diff:"medium",type:"fill_in",stem:`Which term is defined as: "${t.def}"?`,opts:c,ans:c.indexOf(t.word),exp:`The term "${t.word}" means: ${t.def}`,tags:["definition","vocabulary","reverse"]});const l=s%2===0,u=e[(s+5)%e.length].term.def;_n.push({id:`ts_${n.id}_${s}_tf`,unit:((b=n.id.match(/^(u\d+)/))==null?void 0:b[1])||"u1",chapter:((m=n.id.match(/^(u\d+c\d+)/))==null?void 0:m[1])||n.id,topic:n.id,diff:"easy",type:"true_false",stem:l?`TRUE or FALSE: "${t.word}" is defined as "${t.def}"`:`TRUE or FALSE: "${t.word}" is defined as "${u}"`,opts:["True","False","Partially true","Cannot be determined"],ans:l?0:1,exp:`"${t.word}" is defined as: ${t.def}`,tags:["vocabulary","true_false"]})}),_n=_n.filter(t=>t.ans>=0&&t.ans<4&&t.opts.length===4),_n}const lc=[i=>i,i=>"Which of the following best answers: "+i.replace(/^Which of the following/i,""),i=>"Select the CORRECT statement: "+i,i=>"According to modern biology, "+i.charAt(0).toLowerCase()+i.slice(1),i=>"A student is asked: "+i.charAt(0).toLowerCase()+i.slice(1),i=>"For a secondary school biology exam: "+i,i=>"Based on what you have learned, "+i.charAt(0).toLowerCase()+i.slice(1),i=>"Consider the following question — "+i],Mv=["easy","medium","hard"];function si(i){const e=i.slice();for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function dd(i,e){const t=e%2===0,n=i.opts[i.ans],s=i.opts[(i.ans+1)%4],a=t?`TRUE or FALSE: "${n}" is the correct answer to the question: "${i.stem}"`:`TRUE or FALSE: "${s}" is the correct answer to the question: "${i.stem}"`;return{id:i.id+"_tf"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:i.diff,type:"true_false",stem:a,opts:["True","False","Partially true","Cannot be determined"],ans:t?0:1,exp:i.exp,tags:i.tags}}const cc="______";function ud(i,e){const t=i.opts[i.ans];i.stem.split(" ");let n=i.stem;const s=t.length<40?t.split("(")[0].trim():t.split(" ").slice(0,3).join(" "),a=new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i");a.test(n)?n=n.replace(a,cc):n=i.stem.replace(/\?$/,"")+` — the answer is ${cc}.`;const o=Fi.filter(l=>l.id!==i.id&&l.ans!==i.ans).slice(e*3,e*3+3).map(l=>l.opts[l.ans]),r=si([t,...o.slice(0,3)]),c=r.indexOf(t);return{id:i.id+"_fi"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:i.diff,type:"fill_in",stem:n,opts:r,ans:c,exp:i.exp,tags:i.tags}}function hd(i,e){const t=lc[e%lc.length],n=t(i.stem),s=i.opts[i.ans],a=[i.opts[e%4],i.opts[(e+1)%4],i.opts[(e+2)%4],i.opts[(e+3)%4]],o=[...new Set(a)];for(;o.length<4;)o.push(i.opts[o.length%4]);return{id:i.id+"_sh"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:Mv[(i.diff==="easy"?0:i.diff==="medium"?1:2)+e%3]||i.diff,type:"mcq",stem:n,opts:o,ans:o.indexOf(s),exp:i.exp,tags:i.tags}}function pd(i,e){const n=`Which question has "${i.opts[i.ans]}" as its CORRECT answer?`,s=Fi.filter(l=>l.id!==i.id),a=s[e%s.length].stem,o=s[(e+7)%s.length].stem,r=s[(e+13)%s.length].stem,c=si([i.stem,a,o,r]);return{id:i.id+"_rv"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:"hard",type:"reverse",stem:n,opts:c,ans:c.indexOf(i.stem),exp:i.exp,tags:i.tags}}const dc=[(i,e)=>`A biology student is studying "${e}". Based on the concept in this topic, which statement is correct?`,(i,e)=>`During a laboratory investigation, a student observes a phenomenon related to "${e}". What conclusion should be drawn?`,(i,e)=>`A doctor examines a patient whose condition relates to "${e}". What is the most likely scientific explanation?`,(i,e)=>`In an ecosystem, a process involving "${e}" occurs. Which of the following best explains this?`,(i,e)=>`A teacher asks: "Explain how ${e} is significant in biology." Which answer is most correct?`];function fd(i,e){const t=i.opts[i.ans],n=dc[e%dc.length],s=n(i,t.split("(")[0].trim()),a=t,o=i.opts[(i.ans+1)%4],r=i.opts[(i.ans+2)%4],c=i.opts[(i.ans+3)%4],l=si([a,o,r,c]);return{id:i.id+"_sc"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:"medium",type:"scenario",stem:s,opts:l,ans:l.indexOf(a),exp:i.exp,tags:i.tags}}function md(i,e){i.opts.filter((a,o)=>o!==i.ans);const t=i.stem.replace(/^Which of the following/,"Which of the following is NOT").replace(/\?$/," (Choose the EXCEPTION)?"),n=i.opts[i.ans],s=si(i.opts.slice());return{id:i.id+"_ng"+e,unit:i.unit,chapter:i.chapter,topic:i.topic,diff:i.diff==="easy"?"medium":"hard",type:"negative",stem:t,opts:s,ans:s.indexOf(n),exp:`This is an EXCEPT-type question. The correct (but in this case unwanted) answer "${n}" is actually TRUE — it is the exception. The others are all FALSE for this question. ${i.exp}`,tags:[...i.tags,"except_type"]}}let Ki=null;function Sv(){if(Ki)return Ki;const i=[];return Fi.forEach(e=>{i.push({...e,type:e.type||"mcq"});for(let t=0;t<8;t++)i.push(hd(e,t));for(let t=0;t<6;t++)i.push(ud(e,t));for(let t=0;t<4;t++)i.push(dd(e,t));for(let t=0;t<4;t++)i.push(pd(e,t));for(let t=0;t<5;t++)i.push(fd(e,t));for(let t=0;t<3;t++)i.push(md(e,t))}),i.push(...Av()),Ki=i.filter(e=>e.ans>=0&&e.ans<4&&e.opts.length===4),console.log(`[QuestionBank] Generated ${Ki.length.toLocaleString()} questions from ${Fi.length} seeds + vocabulary terms`),Ki}function Tv(i,e){const t=[],n=Math.min(e*30,300),s=Math.min(e*20,200),a=Math.min(e*15,150),o=Math.min(e*10,100),r=Math.min(e*5,50),c=Math.min(e*5,50);for(let l=8;l<8+n;l++)t.push(hd(i,l));for(let l=6;l<6+s;l++)t.push(ud(i,l));for(let l=5;l<5+a;l++)t.push(fd(i,l));for(let l=4;l<4+o;l++)t.push(dd(i,l));for(let l=4;l<4+r;l++)t.push(pd(i,l));for(let l=3;l<3+c;l++)t.push(md(i,l));return t.filter(l=>l.ans>=0&&l.ans<4&&l.opts.length===4)}function Ev({unitIds:i=[],chapterIds:e=[],topicIds:t=[],types:n=["mcq"],difficulty:s="all",count:a=20,seed:o=null}={}){let r=Sv();i.length&&(r=r.filter(u=>i.includes(u.unit))),e.length&&(r=r.filter(u=>e.includes(u.chapter))),t.length&&(r=r.filter(u=>t.includes(u.topic))),n.length&&(r=r.filter(u=>n.includes(u.type))),s!=="all"&&(r=r.filter(u=>u.diff===s));const c=r.length;if(a>r.length){const u=Fi.filter(f=>!(i.length&&!i.includes(f.unit)||e.length&&!e.includes(f.chapter)||t.length&&!t.includes(f.topic)));for(const f of u)if(r.push(...Tv(f,10)),r.length>=a*2)break;r=r.filter(f=>f.ans>=0&&f.ans<4&&f.opts.length===4)}return{questions:(o!==null?Cv(r,o):si(r)).slice(0,a),totalAvailable:c}}function Cv(i,e){const t=i.slice();let n=e;for(let s=t.length-1;s>0;s--){n=n*1664525+1013904223&4294967295;const a=Math.abs(n)%(s+1);[t[s],t[a]]=[t[a],t[s]]}return t}function ya(i={}){const{unitIds:e=[],chapterIds:t=[],topicIds:n=[],types:s=["mcq"],difficulty:a="all"}=i,o={mcq:9,fill_in:6,true_false:4,reverse:4,scenario:5,negative:3},r={mcq:300,fill_in:200,true_false:100,reverse:50,scenario:150,negative:50},c=Fi.filter(h=>!(e.length&&!e.includes(h.unit)||t.length&&!t.includes(h.chapter)||n.length&&!n.includes(h.topic))).length,l=s.reduce((h,g)=>h+(o[g]||1),0),u=s.reduce((h,g)=>h+(r[g]||0),0),f=l+u,d=c*f;return a==="all"?d:Math.floor(d/3)}const ni={u1:{label:"Principles of Biology",emoji:"🔬",color:"#4ade80"},u2:{label:"Cell Biology",emoji:"🧫",color:"#22d3ee"},u3:{label:"Genetics",emoji:"🧬",color:"#a78bfa"},u4:{label:"Evolution",emoji:"🦕",color:"#fb923c"},u5:{label:"Microorganisms",emoji:"🦠",color:"#f472b6"},u6:{label:"Plants",emoji:"🌱",color:"#86efac"},u7:{label:"Invertebrates",emoji:"🦋",color:"#fde68a"},u8:{label:"Vertebrates",emoji:"🐟",color:"#67e8f9"},u9:{label:"Human Biology",emoji:"🧠",color:"#fb7185"},u10:{label:"Ecology",emoji:"🌍",color:"#34d399"}},rr={mcq:{label:"Multiple Choice",emoji:"🔘"},fill_in:{label:"Fill in the Blank",emoji:"✏️"},true_false:{label:"True / False",emoji:"✅"},reverse:{label:"Reverse Question",emoji:"🔄"},scenario:{label:"Scenario / Applied",emoji:"🧪"},negative:{label:"Except / Negative",emoji:"🚫"}};let le={phase:"setup",questions:[],current:0,selected:null,score:0,streak:0,maxStreak:0,unitStats:{},timerId:null,timeLeft:0,TIMER_SECS:20,selectedUnits:new Set(Object.keys(ni)),selectedTypes:new Set(["mcq"]),difficulty:"all",questionCount:20};function gd(){const i=document.getElementById("view-quiz");!i||i.dataset.quizReady==="1"||(i.dataset.quizReady="1",yd())}function yd(){const i=document.getElementById("view-quiz");Pv(),i.innerHTML=`
    <div id="quiz-setup">
      <h2 class="quiz-setup-title">🏆 Biology Quiz</h2>
      <p class="quiz-setup-sub">Test your knowledge — from organelles to ecosystems</p>

      <div class="quiz-section-label">Choose Units</div>
      <div class="quiz-cat-grid" id="quiz-cat-grid"></div>

      <div class="quiz-section-label" style="margin-top:1.2rem">Question Types</div>
      <div class="quiz-cat-grid" id="quiz-type-grid"></div>

      <div class="quiz-config-row">
        <div class="quiz-config-group">
          <div class="quiz-section-label">Difficulty</div>
          <div class="quiz-diff-btns" id="quiz-diff-btns">
            <button class="quiz-diff-btn active" data-diff="all">All</button>
            <button class="quiz-diff-btn" data-diff="easy">Easy</button>
            <button class="quiz-diff-btn" data-diff="medium">Medium</button>
            <button class="quiz-diff-btn" data-diff="hard">Hard</button>
          </div>
        </div>
        <div class="quiz-config-group">
          <div class="quiz-section-label">Questions</div>
          <div class="quiz-count-btns" id="quiz-count-btns">
            <button class="quiz-count-btn" data-count="10">10</button>
            <button class="quiz-count-btn" data-count="20">20</button>
            <button class="quiz-count-btn active" data-count="30">30</button>
            <button class="quiz-count-btn" data-count="50">50</button>
            <button class="quiz-count-btn" data-count="100">100</button>
          </div>
        </div>
      </div>

      <button class="quiz-start-btn" id="quiz-start-btn">
        <span>Start Quiz</span>
        <span class="quiz-start-arrow">→</span>
      </button>
      <div class="quiz-pool-count" id="quiz-pool-count"></div>
    </div>
  `;const e=document.getElementById("quiz-cat-grid");Object.entries(ni).forEach(([n,s])=>{const a=ya({unitIds:[n],types:["mcq"]}),o=document.createElement("button");o.className="cat-select-card selected",o.setAttribute("data-unit",n),o.style.setProperty("--cat-accent",s.color),o.innerHTML=`
      <span class="cat-card-emoji">${s.emoji}</span>
      <span class="cat-card-label">${s.label}</span>
      <span class="cat-card-count">${a}q+</span>
      <span class="cat-check">✓</span>
    `,o.addEventListener("click",()=>{le.selectedUnits.has(n)&&le.selectedUnits.size<=1||(le.selectedUnits.has(n)?(le.selectedUnits.delete(n),o.classList.remove("selected")):(le.selectedUnits.add(n),o.classList.add("selected")),$s())}),e.appendChild(o)});const t=document.getElementById("quiz-type-grid");Object.entries(rr).forEach(([n,s])=>{const a=document.createElement("button");a.className=n==="mcq"?"cat-select-card selected":"cat-select-card",a.setAttribute("data-type",n),a.style.setProperty("--cat-accent","#a78bfa"),a.innerHTML=`
      <span class="cat-card-emoji">${s.emoji}</span>
      <span class="cat-card-label">${s.label}</span>
      <span class="cat-check">✓</span>
    `,a.addEventListener("click",()=>{le.selectedTypes.has(n)&&le.selectedTypes.size<=1||(le.selectedTypes.has(n)?(le.selectedTypes.delete(n),a.classList.remove("selected")):(le.selectedTypes.add(n),a.classList.add("selected")),$s())}),t.appendChild(a)}),document.querySelectorAll(".quiz-diff-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".quiz-diff-btn").forEach(s=>s.classList.remove("active")),n.classList.add("active"),le.difficulty=n.dataset.diff,$s()})}),document.querySelectorAll(".quiz-count-btn").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".quiz-count-btn").forEach(s=>s.classList.remove("active")),n.classList.add("active"),le.questionCount=parseInt(n.dataset.count)||20})}),document.getElementById("quiz-start-btn").addEventListener("click",vd),$s()}function $s(){const i=ya({unitIds:[...le.selectedUnits],types:[...le.selectedTypes],difficulty:le.difficulty}),e=document.getElementById("quiz-pool-count");e&&(e.textContent=`~${i.toLocaleString()} questions available`,e.style.color=i===0?"#fb7185":"var(--text-muted)");const t=document.getElementById("quiz-start-btn");t&&(t.disabled=i===0)}function Rv(){const{questions:i}=Ev({unitIds:[...le.selectedUnits],types:[...le.selectedTypes],difficulty:le.difficulty,count:le.questionCount});return i}function Pv(){cs(),le.phase="setup",le.current=0,le.selected=null,le.score=0,le.streak=0,le.maxStreak=0,le.unitStats={},Object.keys(ni).forEach(i=>{le.unitStats[i]={correct:0,total:0}})}function vd(){const i=Rv();le.questions=i,le.current=0,le.phase="question",bd()}function bd(){var s,a,o,r,c;const i=document.getElementById("view-quiz"),e=le.questions[le.current],t=le.questions.length,n=Math.round(le.current/t*100);i.innerHTML=`
    <div id="quiz-active">

      <!-- Top bar: progress + stats -->
      <div class="quiz-top-bar">
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-bar" id="quiz-progress-bar" style="width:${n}%"></div>
        </div>
        <div class="quiz-stats-row">
          <div class="quiz-stat">
            <span class="quiz-stat-label">Question</span>
            <span class="quiz-stat-value">${le.current+1}<span style="color:var(--text-muted)">/${t}</span></span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-label">Score</span>
            <span class="quiz-stat-value" id="quiz-score-display">${le.score}</span>
          </div>
          <div class="quiz-stat">
            <span class="quiz-stat-label">Streak 🔥</span>
            <span class="quiz-stat-value" id="quiz-streak-display">${le.streak}</span>
          </div>
          <div class="quiz-timer-wrap">
            <svg class="quiz-timer-ring" viewBox="0 0 36 36">
              <circle class="quiz-timer-bg" cx="18" cy="18" r="15.9"/>
              <circle class="quiz-timer-arc" id="quiz-timer-arc" cx="18" cy="18" r="15.9"
                stroke-dasharray="100 100" stroke-dashoffset="0"/>
            </svg>
            <span class="quiz-timer-num" id="quiz-timer-num">${le.TIMER_SECS}</span>
          </div>
        </div>
      </div>

      <!-- Category badge -->
      <div class="quiz-cat-badge" style="--badge-color:${((s=ni[e.unit])==null?void 0:s.color)||"#4ade80"}">
        ${((a=ni[e.unit])==null?void 0:a.emoji)||"🔬"} ${((o=ni[e.unit])==null?void 0:o.label)||e.unit}
        <span class="quiz-diff-badge quiz-diff-${e.diff}">${e.diff}</span>
        <span class="quiz-diff-badge" style="background:rgba(167,139,250,0.2);color:#a78bfa">${((r=rr[e.type||"mcq"])==null?void 0:r.emoji)||""} ${((c=rr[e.type||"mcq"])==null?void 0:c.label)||"MCQ"}</span>
      </div>

      <!-- Question card -->
      <div class="quiz-question-card" id="quiz-question-card">
        <p class="quiz-question-text">${e.stem}</p>
      </div>

      <!-- Options grid -->
      <div class="quiz-options-grid" id="quiz-options-grid">
        ${e.opts.map((l,u)=>`
          <button class="quiz-opt-btn" data-idx="${u}">
            <span class="quiz-opt-letter">${"ABCD"[u]}</span>
            <span class="quiz-opt-text">${l}</span>
          </button>
        `).join("")}
      </div>

      <!-- Explanation (hidden until answer) -->
      <div class="quiz-explanation" id="quiz-explanation" hidden></div>

      <!-- Next button (hidden until answer) -->
      <div class="quiz-nav-row" id="quiz-nav-row" hidden>
        <button class="quiz-next-btn" id="quiz-next-btn">
          ${le.current+1<t?"Next Question →":"View Results 🏆"}
        </button>
      </div>

    </div>
  `,document.querySelectorAll(".quiz-opt-btn").forEach(l=>{l.addEventListener("click",()=>xd(parseInt(l.dataset.idx)))}),Nv()}function Nv(i){le.timeLeft=le.TIMER_SECS,cs(),uc(le.timeLeft),le.timerId=setInterval(()=>{le.timeLeft--,uc(le.timeLeft),le.timeLeft<=0&&(cs(),xd(null))},1e3)}function uc(i){const e=document.getElementById("quiz-timer-num"),t=document.getElementById("quiz-timer-arc");if(!e||!t)return;e.textContent=i;const n=i/le.TIMER_SECS*100;t.setAttribute("stroke-dasharray",`${n} 100`),e.className="quiz-timer-num",t.className="quiz-timer-arc",i<=4?(e.classList.add("critical"),t.classList.add("critical")):i<=8&&(e.classList.add("warning"),t.classList.add("warning"))}function cs(){le.timerId&&(clearInterval(le.timerId),le.timerId=null)}function xd(i){cs();const e=le.questions[le.current],t=i===e.ans,n=i===null;le.selected=i,le.phase="feedback",le.unitStats[e.unit]||(le.unitStats[e.unit]={correct:0,total:0}),le.unitStats[e.unit].total++,t?(le.score++,le.streak++,le.maxStreak=Math.max(le.maxStreak,le.streak),le.unitStats[e.unit].correct++,document.getElementById("quiz-score-display").textContent=le.score,document.getElementById("quiz-streak-display").textContent=le.streak):(le.streak=0,document.getElementById("quiz-streak-display").textContent="0"),document.querySelectorAll(".quiz-opt-btn").forEach(o=>{const r=parseInt(o.dataset.idx);o.disabled=!0,r===e.ans?o.classList.add("correct"):r===i&&!t&&o.classList.add("wrong"),o.setAttribute("tabindex","-1")});const s=document.getElementById("quiz-explanation");if(s){s.hidden=!1,s.className=n?"quiz-explanation timeout-exp":t?"quiz-explanation correct-exp":"quiz-explanation wrong-exp";const o=n?"⏱":t?"✅":"❌",r=n?"Time's up!":t?"Correct!":"Not quite…";s.innerHTML=`
      <div class="exp-header">
        <span class="exp-icon">${o}</span>
        <strong>${r}</strong>
        ${!t&&!n?`<span class="exp-correct-ans">Correct: <strong>${e.opts[e.ans]}</strong></span>`:""}
      </div>
      <p class="exp-text">${e.exp}</p>
    `}const a=document.getElementById("quiz-nav-row");a&&(a.hidden=!1,document.getElementById("quiz-next-btn").addEventListener("click",Dv))}function Dv(){le.current++,le.current>=le.questions.length?Iv():(le.phase="question",bd())}function Iv(){cs();const i=document.getElementById("view-quiz"),e=le.questions.length,t=e>0?Math.round(le.score/e*100):0,n=Lv(t),s=Object.entries(le.unitStats).filter(([,a])=>a.total>0).map(([a,o])=>{const r=ni[a]||{emoji:"🔬",label:a,color:"#4ade80"},c=o.total>0?Math.round(o.correct/o.total*100):0;return`
        <div class="results-cat-row">
          <span class="results-cat-emoji">${r.emoji}</span>
          <span class="results-cat-name">${r.label}</span>
          <div class="results-cat-bar-wrap">
            <div class="results-cat-bar" style="width:${c}%;background:${r.color}"></div>
          </div>
          <span class="results-cat-score" style="color:${r.color}">${o.correct}/${o.total}</span>
        </div>
      `}).join("");i.innerHTML=`
    <div id="quiz-results">
      <div class="results-header">
        <div class="results-grade-ring" style="--grade-pct:${t};--grade-color:${n.color}">
          <div class="results-grade-inner">
            <span class="results-grade-pct">${t}%</span>
            <span class="results-grade-letter">${n.letter}</span>
          </div>
        </div>
        <div class="results-summary">
          <h2 class="results-title">${n.title}</h2>
          <p class="results-sub">${n.message}</p>
          <div class="results-stats">
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#4ade80">${le.score}</span>
              <span class="results-stat-lbl">Correct</span>
            </div>
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#fb7185">${e-le.score}</span>
              <span class="results-stat-lbl">Wrong</span>
            </div>
            <div class="results-stat-item">
              <span class="results-stat-num" style="color:#fbbf24">${le.maxStreak}</span>
              <span class="results-stat-lbl">Best Streak 🔥</span>
            </div>
          </div>
        </div>
      </div>

      <div class="results-breakdown">
        <h3 class="results-breakdown-title">Performance by Topic</h3>
        ${s}
      </div>

      <div class="results-actions">
        <button class="results-btn-retry" id="results-retry-btn">
          🔄 Try Again
        </button>
        <button class="results-btn-new" id="results-new-btn">
          🎲 New Setup
        </button>
      </div>
    </div>
  `,document.getElementById("results-retry-btn").addEventListener("click",vd),document.getElementById("results-new-btn").addEventListener("click",()=>yd())}function Lv(i){return i>=90?{letter:"A+",color:"#4ade80",title:"🌟 Outstanding!",message:"You're a biology master. Incredible work!"}:i>=80?{letter:"A",color:"#4ade80",title:"🎉 Excellent!",message:"Strong performance — you really know your biology."}:i>=70?{letter:"B",color:"#22d3ee",title:"👍 Great Work!",message:"Above average — a few more study sessions and you'll ace it."}:i>=60?{letter:"C",color:"#fbbf24",title:"📚 Good Effort!",message:"Solid foundation! Review the topics you missed."}:i>=50?{letter:"D",color:"#f97316",title:"💪 Keep Going!",message:"You're getting there — explore BioSphere to sharpen your skills."}:{letter:"F",color:"#fb7185",title:"🔬 Keep Learning!",message:"Don't worry — dive into the Cell Atlas and Body Systems to build your knowledge!"}}let Ut={};function Uv(){const i=document.getElementById("view-study");!i||i.dataset.studyReady==="1"||(i.dataset.studyReady="1",Ov(),Bv(i))}function Ov(){try{Ut=JSON.parse(localStorage.getItem("bio_progress")||"{}")}catch{Ut={}}}function Fv(){try{localStorage.setItem("bio_progress",JSON.stringify(Ut))}catch{}}function kv(i){Ut[i]=!0,Fv();const e=document.querySelector(`[data-progress="${i}"]`);e&&(e.textContent="✓",e.classList.add("done")),Wv()}function Bv(i){i.innerHTML=`
    <div id="study-layout">
      <aside id="study-sidebar">
        <div id="study-sidebar-header">
          <h2>📚 Curriculum</h2>
          <div id="study-overall-progress"></div>
        </div>
        <div id="study-tree"></div>
      </aside>
      <main id="study-content">
        <div id="study-welcome">
          <div class="study-welcome-icon">📚</div>
          <h2>Modern Biology</h2>
          <p>Nigerian Secondary School Curriculum</p>
          <p class="study-welcome-sub">Select a topic from the sidebar to start studying.</p>
          <div class="study-unit-cards" id="study-unit-cards"></div>
        </div>
      </main>
    </div>
  `,zv(),Hv(),_d()}function zv(){const i=document.getElementById("study-tree");i&&Bi.forEach(e=>{const t=document.createElement("div");t.className="study-unit-item",t.style.setProperty("--unit-color",e.color||"#4ade80");const n=e.chapters.reduce((r,c)=>r+c.topics.length,0),s=e.chapters.reduce((r,c)=>r+c.topics.filter(l=>Ut[l.id]).length,0),a=document.createElement("button");a.className="study-unit-header",a.setAttribute("data-unit",e.id),a.setAttribute("aria-expanded","false"),a.innerHTML=`
      <span class="study-unit-emoji">${e.emoji}</span>
      <span class="study-unit-title">${e.title}</span>
      <span class="study-unit-prog" data-uprog="${e.id}">${s}/${n}</span>
      <span class="study-unit-chevron">›</span>
    `;const o=document.createElement("div");o.className="study-chapter-list",o.hidden=!0,e.chapters.forEach(r=>{const c=document.createElement("div");c.className="study-chapter-item";const l=document.createElement("button");l.className="study-chapter-header",l.setAttribute("data-chapter",r.id);const u=r.topics.filter(d=>Ut[d.id]).length;l.innerHTML=`
        <span class="study-chapter-title">${r.title}</span>
        <span class="study-chapter-prog" data-cprog="${r.id}">${u}/${r.topics.length}</span>
        <span class="study-ch-chevron">›</span>
      `;const f=document.createElement("div");f.className="study-topic-list",f.hidden=!0,r.topics.forEach(d=>{const h=document.createElement("button");h.className="study-topic-btn",Ut[d.id]&&h.classList.add("studied"),h.setAttribute("data-topic",d.id),h.innerHTML=`
          <span class="study-topic-icon">${d.icon||"📌"}</span>
          <span class="study-topic-title">${d.title}</span>
          <span class="study-topic-check" data-progress="${d.id}">${Ut[d.id]?"✓":""}</span>
        `,h.addEventListener("click",()=>Vv(d.id)),f.appendChild(h)}),l.addEventListener("click",()=>{const d=!f.hidden;f.hidden=d,l.setAttribute("aria-expanded",String(!d)),l.querySelector(".study-ch-chevron").textContent=d?"›":"⌄",c.classList.toggle("open",!d)}),c.appendChild(l),c.appendChild(f),o.appendChild(c)}),a.addEventListener("click",()=>{const r=!o.hidden;o.hidden=r,a.setAttribute("aria-expanded",String(!r)),a.querySelector(".study-unit-chevron").textContent=r?"›":"⌄",t.classList.toggle("open",!r)}),t.appendChild(a),t.appendChild(o),i.appendChild(t)})}function Hv(){const i=document.getElementById("study-unit-cards");i&&Bi.forEach(e=>{const t=e.chapters.reduce((r,c)=>r+c.topics.length,0),n=e.chapters.reduce((r,c)=>r+c.topics.filter(l=>Ut[l.id]).length,0),s=t>0?Math.round(n/t*100):0,a=ya({unitIds:[e.id],types:["mcq"]}),o=document.createElement("button");o.className="study-unit-card",o.style.setProperty("--uc-color",e.color||"#4ade80"),o.innerHTML=`
      <span class="uc-emoji">${e.emoji}</span>
      <span class="uc-title">${e.title}</span>
      <span class="uc-meta">${t} topics · ${a}+ questions</span>
      <div class="uc-progress-bar"><div class="uc-progress-fill" style="width:${s}%"></div></div>
      <span class="uc-pct">${s}% studied</span>
    `,o.addEventListener("click",()=>Gv(e.id)),i.appendChild(o)})}function Gv(i){const e=document.querySelector(`[data-unit="${i}"]`);if(e){const t=e.nextElementSibling;t&&t.hidden&&e.click(),e.scrollIntoView({behavior:"smooth",block:"start"})}}function Vv(i){var r,c,l,u,f;const e=wv(i);if(!e)return;const t=Bi.find(d=>d.chapters.some(h=>h.topics.some(g=>g.id===i))),n=(t==null?void 0:t.color)||"#4ade80",s=document.getElementById("study-content");if(!s)return;document.querySelectorAll(".study-topic-btn").forEach(d=>d.classList.remove("active"));const a=document.querySelector(`[data-topic="${i}"]`);a&&(a.classList.add("active"),a.scrollIntoView({behavior:"smooth",block:"nearest"}));const o=ya({topicIds:[i],types:["mcq","fill_in","true_false"]});s.innerHTML=`
    <div id="study-topic-view">
      <div class="study-topic-header" style="--th-color:${n}">
        <span class="study-topic-header-icon">${e.icon||"📌"}</span>
        <div class="study-topic-header-text">
          <h2>${e.title}</h2>
          <p class="study-topic-unit-label">${(t==null?void 0:t.emoji)||""} ${(t==null?void 0:t.title)||""}</p>
        </div>
        <button class="study-mark-btn ${Ut[i]?"marked":""}" id="study-mark-btn">
          ${Ut[i]?"✓ Studied":"Mark as Studied"}
        </button>
      </div>

      <div class="study-topic-summary">${e.summary||""}</div>

      <!-- Key Points -->
      ${(r=e.keyPoints)!=null&&r.length?`
      <section class="study-section">
        <h3 class="study-section-title">🎯 Key Points</h3>
        <ul class="study-keypoints">
          ${e.keyPoints.map(d=>`<li class="study-keypoint">${d}</li>`).join("")}
        </ul>
      </section>`:""}

      <!-- Facts -->
      ${(c=e.facts)!=null&&c.length?`
      <section class="study-section">
        <h3 class="study-section-title">💡 Did You Know?</h3>
        <div class="study-facts-grid">
          ${e.facts.map(d=>`<div class="study-fact-card">${d}</div>`).join("")}
        </div>
      </section>`:""}

      <!-- Terms / Vocabulary (flashcard mode) -->
      ${(l=e.terms)!=null&&l.length?`
      <section class="study-section">
        <h3 class="study-section-title">📖 Vocabulary</h3>
        <div class="study-terms-grid" id="study-terms-grid">
          ${e.terms.map((d,h)=>`
            <div class="study-flashcard" id="fc_${h}" data-flipped="false" role="button" tabindex="0"
                 aria-label="Flashcard: ${d.word}">
              <div class="study-flashcard-inner">
                <div class="study-flashcard-front">
                  <span class="fc-word">${d.word}</span>
                  <span class="fc-hint">Tap to reveal definition</span>
                </div>
                <div class="study-flashcard-back">
                  <span class="fc-def">${d.def}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </section>`:""}

      <!-- Quiz this topic -->
      <section class="study-section">
        <div class="study-quiz-cta">
          <div class="study-quiz-cta-text">
            <h3>🧪 Test Your Knowledge</h3>
            <p>${o}+ questions available for this topic</p>
          </div>
          <button class="study-quiz-btn" id="study-quiz-this-btn" data-topic="${i}">
            Start Topic Quiz →
          </button>
        </div>
      </section>

    </div>
  `,document.querySelectorAll(".study-flashcard").forEach(d=>{const h=()=>{const g=d.dataset.flipped==="true";d.dataset.flipped=String(!g),d.classList.toggle("flipped",!g)};d.addEventListener("click",h),d.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&h()})}),(u=document.getElementById("study-mark-btn"))==null||u.addEventListener("click",()=>{kv(i);const d=document.getElementById("study-mark-btn");d&&(d.textContent="✓ Studied",d.classList.add("marked"));const h=document.querySelector(`[data-topic="${i}"]`);h&&h.classList.add("studied"),_d()}),(f=document.getElementById("study-quiz-this-btn"))==null||f.addEventListener("click",()=>{qv(i)})}function qv(i){document.querySelectorAll(".nav-tab").forEach(s=>s.classList.remove("active"));const e=document.querySelector('[data-view="quiz"]');e&&e.classList.add("active"),document.querySelectorAll(".view-section").forEach(s=>{s.hidden=!0,s.classList.remove("active")});const t=document.getElementById("view-quiz");t&&(t.hidden=!1,t.classList.add("active"));const n=new CustomEvent("biosphere:quizTopic",{detail:{topicId:i},bubbles:!0});document.dispatchEvent(n),gd()}function Wv(){Bi.forEach(i=>{i.chapters.forEach(e=>{const t=e.topics.filter(s=>Ut[s.id]).length,n=document.querySelector(`[data-cprog="${e.id}"]`);n&&(n.textContent=`${t}/${e.topics.length}`)}),Xv(i)})}function Xv(i){const e=i.chapters.reduce((s,a)=>s+a.topics.length,0),t=i.chapters.reduce((s,a)=>s+a.topics.filter(o=>Ut[o.id]).length,0),n=document.querySelector(`[data-uprog="${i.id}"]`);n&&(n.textContent=`${t}/${e}`)}function _d(){const i=Bi.flatMap(a=>a.chapters.flatMap(o=>o.topics)),e=i.length,t=i.filter(a=>Ut[a.id]).length,n=e>0?Math.round(t/e*100):0,s=document.getElementById("study-overall-progress");s&&(s.innerHTML=`
      <div class="study-overall-bar-wrap">
        <div class="study-overall-bar" style="width:${n}%"></div>
      </div>
      <span class="study-overall-label">${t}/${e} topics studied (${n}%)</span>
    `)}const lr=["home","cell","dna","body","genetics","taxonomy","3d","quiz","study"];let js="home";const ia=new Set;function ro(i){if(!lr.includes(i)||i===js)return;i==="home"&&wd(),js==="3d"&&rv();const e=document.getElementById(`view-${js}`);e&&(e.classList.remove("visible"),setTimeout(()=>{e.classList.remove("active"),e.hidden=!0},300));const t=document.getElementById(`view-${i}`);t&&(t.hidden=!1,t.classList.add("active"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add("visible")})})),document.querySelectorAll(".nav-tab").forEach(n=>{const s=n.getAttribute("data-view");n.classList.toggle("active",s===i),n.setAttribute("aria-selected",s===i?"true":"false")}),js=i,i==="3d"&&ia.has("3d")&&lv(),ia.has(i)||(ia.add(i),$v(i))}function $v(i){switch(i){case"dna":kd();break;case"body":Gd();break;case"genetics":Wd();break;case"taxonomy":tu();break;case"3d":ov();break;case"quiz":gd();break;case"study":Uv();break;case"cell":Dd();break}}function hc(){ru(),Pd(),ia.add("home"),wd();const i=document.getElementById("view-home");i&&(i.classList.add("active"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{i.classList.add("visible")})})),document.querySelectorAll(".home-card, [data-nav]").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-nav");t&&ro(t)})}),document.querySelectorAll(".nav-tab").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-view");t&&ro(t)})}),document.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;const t=parseInt(e.key);t>=1&&t<=lr.length&&ro(lr[t-1])})}function wd(){try{const i=JSON.parse(localStorage.getItem("biosphere_studied")||"[]"),t=Math.round(i.length/200*100),n=document.getElementById("stat-progress");n&&(n.textContent=`${t}%`)}catch(i){console.warn("Failed to update progress",i)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",hc):hc();
