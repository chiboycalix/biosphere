// ============================================================
// taxonomyData.js — Taxonomy Browser Dataset
// ============================================================

export const kingdoms = [
  { id: "animalia", name: "Animalia", emoji: "🦁", desc: "Multicellular, heterotrophic eukaryotes with specialized tissues" },
  { id: "plantae", name: "Plantae", emoji: "🌿", desc: "Multicellular, photosynthetic eukaryotes with cell walls" },
  { id: "fungi", name: "Fungi", emoji: "🍄", desc: "Heterotrophic eukaryotes that digest externally and absorb nutrients" },
  { id: "protista", name: "Protista", emoji: "🦠", desc: "Diverse eukaryotes, mostly unicellular or simple multicellular" },
  { id: "bacteria", name: "Bacteria", emoji: "⚙️", desc: "Prokaryotes — the most abundant life form on Earth" },
  { id: "archaea", name: "Archaea", emoji: "🌋", desc: "Prokaryotes often living in extreme environments" }
];

export const organisms = [
  {
    id: "human",
    commonName: "Human",
    emoji: "👤",
    kingdom: "animalia",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "All organisms with membrane-bound nuclei and complex organelles." },
      { rank: "Kingdom", name: "Animalia", commonName: "Animals", fact: "~8.7 million animal species; multicellular, motile, heterotrophic." },
      { rank: "Phylum", name: "Chordata", commonName: "Chordates", fact: "Have a notochord at some life stage; includes all vertebrates and some invertebrates." },
      { rank: "Class", name: "Mammalia", commonName: "Mammals", fact: "Warm-blooded; nurse young with milk; ~5,500 species; characterized by hair and a neocortex." },
      { rank: "Order", name: "Primates", commonName: "Primates", fact: "77 species; characterized by forward-facing eyes, grasping hands, and large brains relative to body size." },
      { rank: "Family", name: "Hominidae", commonName: "Great Apes", fact: "Includes chimpanzees, gorillas, orangutans, bonobos, and humans — the great apes." },
      { rank: "Genus", name: "Homo", commonName: "Homo", fact: "Modern humans (H. sapiens) are the only surviving species of Homo; H. neanderthalensis went extinct ~40,000 years ago." },
      { rank: "Species", name: "Homo sapiens", commonName: "Modern Human", fact: "First appeared in Africa ~300,000 years ago. Share 98.7% of DNA with chimpanzees and 60% with fruit flies." }
    ]
  },
  {
    id: "lion",
    commonName: "African Lion",
    emoji: "🦁",
    kingdom: "animalia",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "All organisms with membrane-bound nuclei." },
      { rank: "Kingdom", name: "Animalia", commonName: "Animals", fact: "Multicellular, heterotrophic organisms." },
      { rank: "Phylum", name: "Chordata", commonName: "Chordates", fact: "Possess a notochord at some stage of development." },
      { rank: "Class", name: "Mammalia", commonName: "Mammals", fact: "Warm-blooded vertebrates that nurse their young." },
      { rank: "Order", name: "Carnivora", commonName: "Carnivores", fact: "Includes cats, dogs, bears, seals — defined by their carnassial teeth." },
      { rank: "Family", name: "Felidae", commonName: "Cats", fact: "37 species of cats; all are obligate carnivores with retractile claws (except the cheetah)." },
      { rank: "Genus", name: "Panthera", commonName: "Big Cats", fact: "The 5 'roaring cats': lion, tiger, leopard, jaguar, and snow leopard — distinguished by a modified hyoid bone." },
      { rank: "Species", name: "Panthera leo", commonName: "African Lion", fact: "Only truly social cat species; lion prides can have up to 40 members. Males' manes signal genetic fitness." }
    ]
  },
  {
    id: "whale",
    commonName: "Blue Whale",
    emoji: "🐋",
    kingdom: "animalia",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "Cells with membrane-bound nuclei." },
      { rank: "Kingdom", name: "Animalia", commonName: "Animals", fact: "Multicellular, heterotrophic." },
      { rank: "Phylum", name: "Chordata", commonName: "Chordates", fact: "Notochord present at some stage." },
      { rank: "Class", name: "Mammalia", commonName: "Mammals", fact: "Warm-blooded; breathe air; nurse young despite living in the ocean." },
      { rank: "Order", name: "Artiodactyla", commonName: "Even-toed Ungulates", fact: "Whales are most closely related to hippopotamuses — they share a common ancestor ~54 million years ago." },
      { rank: "Family", name: "Balaenopteridae", commonName: "Rorqual Whales", fact: "Includes blue, fin, humpback, and minke whales — all have pleated throats for lunge feeding." },
      { rank: "Genus", name: "Balaenoptera", commonName: "Rorquals", fact: "8 species; characterized by pointed rostrums and long, streamlined bodies." },
      { rank: "Species", name: "Balaenoptera musculus", commonName: "Blue Whale", fact: "Largest animal to ever exist (~30 m, ~180 tonnes). Its heart weighs ~400 lb. Its call reaches 188 dB — louder than a jet engine." }
    ]
  },
  {
    id: "rose",
    commonName: "Rose",
    emoji: "🌹",
    kingdom: "plantae",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "Nucleus-bearing cells with complex organelles." },
      { rank: "Kingdom", name: "Plantae", commonName: "Plants", fact: "~350,000 species; all photosynthesize; have cell walls of cellulose." },
      { rank: "Phylum", name: "Tracheophyta", commonName: "Vascular Plants", fact: "Plants with xylem and phloem for conducting water and nutrients; ~90% of all plant species." },
      { rank: "Class", name: "Magnoliopsida", commonName: "Dicotyledons", fact: "Two seed leaves (cotyledons); includes most familiar flowering plants and trees." },
      { rank: "Order", name: "Rosales", commonName: "Roses & Relatives", fact: "Diverse order including roses, strawberries, apples, figs, mulberries, and cannabis." },
      { rank: "Family", name: "Rosaceae", commonName: "Rose Family", fact: "~3,000 species including roses, apples, pears, cherries, almonds, strawberries — one of the most economically important plant families." },
      { rank: "Genus", name: "Rosa", commonName: "Roses", fact: "~150 species; native to Asia, Europe, and North America; thorns are actually modified stem tissue (prickles)." },
      { rank: "Species", name: "Rosa damascena", commonName: "Damask Rose", fact: "Source of rose otto (attar of roses) used in perfumery; 3–5 tonnes of petals are needed to produce 1 kg of rose oil." }
    ]
  },
  {
    id: "sequoia",
    commonName: "Giant Sequoia",
    emoji: "🌲",
    kingdom: "plantae",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "Membrane-bound nuclei; complex internal structure." },
      { rank: "Kingdom", name: "Plantae", commonName: "Plants", fact: "Photosynthetic, sessile, with cell walls." },
      { rank: "Phylum", name: "Coniferophyta", commonName: "Conifers", fact: "Seed plants that produce cones; ~630 species including pines, spruces, and redwoods." },
      { rank: "Class", name: "Pinopsida", commonName: "Conifers (Class)", fact: "The dominant forests of boreal and montane zones worldwide." },
      { rank: "Order", name: "Cupressales", commonName: "Cypress Order", fact: "Includes cypresses, junipers, redwoods, and the swamp cypress." },
      { rank: "Family", name: "Cupressaceae", commonName: "Cypress Family", fact: "Includes the world's largest (sequoia) and tallest (coast redwood) trees." },
      { rank: "Genus", name: "Sequoiadendron", commonName: "Giant Sequoia", fact: "Only 1 living species exists; once more widespread before ice ages; can live 3,000+ years." },
      { rank: "Species", name: "Sequoiadendron giganteum", commonName: "Giant Sequoia", fact: "The largest tree by volume on Earth. General Sherman Tree weighs ~1,385 tonnes. Bark is up to 90 cm thick and highly fire-resistant." }
    ]
  },
  {
    id: "mushroom",
    commonName: "Portobello Mushroom",
    emoji: "🍄",
    kingdom: "fungi",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "Complex cells with internal membranes." },
      { rank: "Kingdom", name: "Fungi", commonName: "Fungi", fact: "~3.8 million estimated species; digest food externally then absorb it; cell walls made of chitin." },
      { rank: "Phylum", name: "Basidiomycota", commonName: "Club Fungi", fact: "~30,000 species; includes mushrooms, toadstools, puffballs, rusts, and smuts." },
      { rank: "Class", name: "Agaricomycetes", commonName: "Agaricomycetes", fact: "The largest class of fungi; most familiar mushroom-forming species belong here." },
      { rank: "Order", name: "Agaricales", commonName: "Gilled Mushrooms", fact: "~33 families including button mushrooms, death cap, fly agaric, and oyster mushrooms." },
      { rank: "Family", name: "Agaricaceae", commonName: "Mushroom Family", fact: "Includes the common button mushroom and many edible and inedible species." },
      { rank: "Genus", name: "Agaricus", commonName: "Field Mushrooms", fact: "~200 species; saprophytic — they decompose organic matter, recycling nutrients." },
      { rank: "Species", name: "Agaricus bisporus", commonName: "Portobello / Button Mushroom", fact: "The world's most cultivated mushroom; white button, cremini, and portobello are all the same species at different ages. Consumes dead organic matter — nature's recycler." }
    ]
  },
  {
    id: "ecoli",
    commonName: "E. coli",
    emoji: "🦠",
    kingdom: "bacteria",
    taxonomy: [
      { rank: "Domain", name: "Bacteria", commonName: "Bacteria", fact: "Prokaryotes — no nucleus; most abundant life form on Earth; an estimated 10³⁰ prokaryotic cells exist." },
      { rank: "Phylum", name: "Pseudomonadota", commonName: "Proteobacteria", fact: "Most diverse bacterial phylum; includes nitrogen-fixers, pathogens, and gut commensals." },
      { rank: "Class", name: "Gammaproteobacteria", commonName: "Gamma Proteobacteria", fact: "Includes many medically important bacteria: Salmonella, Pseudomonas, Vibrio (cholera)." },
      { rank: "Order", name: "Enterobacterales", commonName: "Enteric Bacteria", fact: "Typically inhabit animal intestines; includes E. coli, Salmonella, Klebsiella, and Yersinia (plague)." },
      { rank: "Family", name: "Enterobacteriaceae", commonName: "Enterobacteria", fact: "Gram-negative rod-shaped bacteria; facultative anaerobes; common gut residents." },
      { rank: "Genus", name: "Escherichia", commonName: "Escherichia", fact: "Named after Theodor Escherich, who discovered it in infant feces in 1885." },
      { rank: "Species", name: "Escherichia coli", commonName: "E. coli", fact: "Essential gut commensal that synthesizes vitamin K; doubles its population every 20 minutes; most popular model organism in molecular biology. Only some strains are pathogenic." }
    ]
  },
  {
    id: "paramecium",
    commonName: "Paramecium",
    emoji: "🔬",
    kingdom: "protista",
    taxonomy: [
      { rank: "Domain", name: "Eukaryota", commonName: "Eukaryotes", fact: "Cells with membrane-bound nuclei — even in single-celled organisms." },
      { rank: "Kingdom", name: "Protista", commonName: "Protists", fact: "A polyphyletic group of mostly unicellular eukaryotes — algae, amoebae, ciliates, and more." },
      { rank: "Phylum", name: "Ciliophora", commonName: "Ciliates", fact: "~8,000 species; covered in cilia used for locomotion and feeding; some of the most complex single cells known." },
      { rank: "Class", name: "Oligohymenophorea", commonName: "Oligohymenophorea", fact: "Ciliates with a small number of membranelles (fused cilia) in the oral groove." },
      { rank: "Order", name: "Peniculida", commonName: "Peniculids", fact: "Free-living ciliates with a strong oral groove and peniculi (ciliary organelles)." },
      { rank: "Family", name: "Parameciidae", commonName: "Paramecia Family", fact: "Beloved model organism in early cell biology studies — 'the hay infusion animalcule' of Leeuwenhoek's microscopy." },
      { rank: "Genus", name: "Paramecium", commonName: "Paramecium", fact: "Has two nuclei: macronucleus (controls metabolism) and micronucleus (for sexual conjugation). Can reverse direction of cilia beating to escape obstacles." },
      { rank: "Species", name: "Paramecium caudatum", commonName: "Slipper Animalcule", fact: "One of the best-studied protozoa. Feeds on bacteria via a cytostome. Exchanges genetic material during conjugation without reproducing — a form of sex without offspring." }
    ]
  }
];
