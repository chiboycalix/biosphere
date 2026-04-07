// ============================================================
// geneticsData.js — Genetics Lab Traits Dataset
// ============================================================

export const traits = [
  {
    id: "tongue-rolling",
    name: "Tongue Rolling",
    emoji: "👅",
    description: "The ability to roll the tongue into a U-shape is a classic genetics example. Rolling (R) is dominant over non-rolling (r), though environment also plays a role.",
    dominant: { allele: "R", phenotype: "Can roll tongue", description: "A person with at least one R allele can roll their tongue into a tube shape." },
    recessive: { allele: "r", phenotype: "Cannot roll tongue", description: "A person with rr genotype cannot form a tongue tube." },
    realWorldNote: "About 65–81% of people are rollers. Identical twins don't always share the trait, suggesting environment also matters.",
    inheritanceType: "autosomal"
  },
  {
    id: "earlobe",
    name: "Earlobe Attachment",
    emoji: "👂",
    description: "Earlobes may hang freely (unattached) or be attached directly to the side of the head. Free earlobes (F) are generally considered dominant.",
    dominant: { allele: "F", phenotype: "Free (detached) earlobes", description: "Earlobes hang freely from the face — the classic 'pendulous' earlobe." },
    recessive: { allele: "f", phenotype: "Attached earlobes", description: "Earlobes are attached directly to the side of the head — no hanging lobe." },
    realWorldNote: "This trait is actually polygenic in reality, but serves as an excellent teaching example for simple Mendelian genetics.",
    inheritanceType: "autosomal"
  },
  {
    id: "widows-peak",
    name: "Widow's Peak",
    emoji: "💇",
    description: "A widow's peak is a V-shaped hairline point at the center of the forehead. Its presence (W) is dominant over a straight hairline (w).",
    dominant: { allele: "W", phenotype: "Widow's peak present", description: "The hairline has a distinctive downward V-point at the center of the forehead." },
    recessive: { allele: "w", phenotype: "Straight hairline", description: "The hairline runs in a roughly even line across the forehead." },
    realWorldNote: "Famous widow's peaks: Count Dracula (fictional), Eddie Munster, and many real celebrities including Keanu Reeves and Kourtney Kardashian.",
    inheritanceType: "autosomal"
  },
  {
    id: "pea-color",
    name: "Pea Seed Color (Mendel's Classic)",
    emoji: "🫘",
    description: "Gregor Mendel's foundational experiment. Yellow seed color (Y) is dominant over green (y). This established the laws of segregation.",
    dominant: { allele: "Y", phenotype: "Yellow seeds", description: "Seeds appear yellow — the dominant phenotype Mendel observed in 75% of offspring in F2 crosses." },
    recessive: { allele: "y", phenotype: "Green seeds", description: "Seeds appear green — only expressed when the plant is homozygous recessive (yy)." },
    realWorldNote: "Mendel tracked 7 traits in pea plants. He published his laws in 1866 — but they went unnoticed until 1900 when three scientists independently rediscovered them.",
    inheritanceType: "autosomal"
  },
  {
    id: "hitchhiker-thumb",
    name: "Hitchhiker's Thumb",
    emoji: "👍",
    description: "The ability to bend the thumb back to a 45° or greater angle (hyperextension). Straight thumb (H) is dominant; hitchhiker's/flexible thumb (h) is recessive.",
    dominant: { allele: "H", phenotype: "Straight thumb (non-flexible)", description: "Thumb bends back only slightly — the joint is relatively stiff." },
    recessive: { allele: "h", phenotype: "Hitchhiker's thumb (hyper-flexible)", description: "Thumb bends strongly backward (≥45°) — ligament hyperlaxity." },
    realWorldNote: "About 24–30% of people have hitchhiker's thumbs. The trait may vary by population and is influenced by multiple genes.",
    inheritanceType: "autosomal"
  },
  {
    id: "freckles",
    name: "Freckles",
    emoji: "🌞",
    description: "Freckling (F) is dominant over non-freckling (f). Freckles are clusters of melanin-dense keratinocytes that appear most in sun-exposed areas.",
    dominant: { allele: "F", phenotype: "Freckles present", description: "Small, flat, tan or light-brown spots appear on sun-exposed skin — most common in fair-skinned individuals." },
    recessive: { allele: "f", phenotype: "No freckles", description: "Melanin is distributed evenly across the skin without freckling." },
    realWorldNote: "Freckles are associated with the MC1R gene and are more common in people with red or blonde hair. They become more visible in summer sunlight.",
    inheritanceType: "autosomal"
  },
  {
    id: "blood-type-abo",
    name: "ABO Blood Type",
    emoji: "🩸",
    description: "Blood type involves codominance (A and B are both dominant and express together) and recessiveness (O). This is a classic example of multiple alleles and codominance.",
    dominant: { allele: "I^A / I^B", phenotype: "Type A or B (codominant)", description: "I^A and I^B alleles are codominant — a person with I^A I^B has both A and B antigens → Blood type AB." },
    recessive: { allele: "i", phenotype: "Type O", description: "The i allele produces no ABO antigens. A person with ii genotype has neither A nor B antigens → Blood type O." },
    realWorldNote: "Type O blood is the universal donor (no antigens), while AB is the universal plasma donor. Blood type varies dramatically by population — type O is most common worldwide at ~44%.",
    inheritanceType: "codominant",
    isSpecial: true,
    genotypeOptions: [
      { label: "I^A I^A (Type A)", value: "IAIA" },
      { label: "I^A i (Type A carrier)", value: "IAi" },
      { label: "I^B I^B (Type B)", value: "IBIB" },
      { label: "I^B i (Type B carrier)", value: "IBi" },
      { label: "I^A I^B (Type AB)", value: "IAIB" },
      { label: "ii (Type O)", value: "ii" }
    ]
  }
];

// Codon → Amino Acid table (standard genetic code)
export const codonTable = {
  UUU: "Phe", UUC: "Phe", UUA: "Leu", UUG: "Leu",
  CUU: "Leu", CUC: "Leu", CUA: "Leu", CUG: "Leu",
  AUU: "Ile", AUC: "Ile", AUA: "Ile", AUG: "Met (Start)",
  GUU: "Val", GUC: "Val", GUA: "Val", GUG: "Val",
  UCU: "Ser", UCC: "Ser", UCA: "Ser", UCG: "Ser",
  CCU: "Pro", CCC: "Pro", CCA: "Pro", CCG: "Pro",
  ACU: "Thr", ACC: "Thr", ACA: "Thr", ACG: "Thr",
  GCU: "Ala", GCC: "Ala", GCA: "Ala", GCG: "Ala",
  UAU: "Tyr", UAC: "Tyr", UAA: "Stop", UAG: "Stop",
  CAU: "His", CAC: "His", CAA: "Gln", CAG: "Gln",
  AAU: "Asn", AAC: "Asn", AAA: "Lys", AAG: "Lys",
  GAU: "Asp", GAC: "Asp", GAA: "Glu", GAG: "Glu",
  UGU: "Cys", UGC: "Cys", UGA: "Stop", UGG: "Trp",
  CGU: "Arg", CGC: "Arg", CGA: "Arg", CGG: "Arg",
  AGU: "Ser", AGC: "Ser", AGA: "Arg", AGG: "Arg",
  GGU: "Gly", GGC: "Gly", GGA: "Gly", GGG: "Gly"
};

// DNA base complement pairs
export const dnaComplements = { A: "T", T: "A", G: "C", C: "G" };
export const rnaTranscribe  = { A: "U", T: "A", G: "C", C: "G" };
