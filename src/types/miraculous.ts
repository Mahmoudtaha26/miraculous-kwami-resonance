export type TraitAxis =
  | "energy"
  | "discipline"
  | "social"
  | "mischief"
  | "wisdom"
  | "emotion"
  | "creativity"
  | "devotion";

export type TraitVector = Record<TraitAxis, number>;

export type KwamiTier =
  | "top-tier"
  | "zodiac"
  | "native-american"
  | "cosmic-fusion";

export type KwamiId =
  | "tikki"
  | "plagg"
  | "nooroo"
  | "duusu"
  | "wayzz"
  | "trixx"
  | "pollen"
  | "mullo"
  | "stompp"
  | "roaar"
  | "fluff"
  | "longg"
  | "sass"
  | "kaalki"
  | "ziggy"
  | "xuppu"
  | "orikko"
  | "barkk"
  | "daizzi"
  | "liiri"
  | "gimmi";

export interface KwamiColors {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
}

export interface Kwami {
  id: KwamiId;
  name: string;
  title: string;
  animal: string;
  concept: string;
  tier: KwamiTier;
  miracleBox: string;
  miraculousJewel: string;
  transformationPhrase: string;
  villainTransformationPhrase?: string;
  detransformationPhrase: string;
  villainDetransformationPhrase?: string;
  superpowerName: string;
  superpowerMechanics: string;
  favoriteTreat: string;
  canonHolders: string[];
  personalityTraits: string[];
  speechQuirks: string;
  bio: string;
  quote: string;
  colors: KwamiColors;
  targetVector: TraitVector;
}

export type QuizActNumber = 1 | 2 | 3 | 4 | 5;

export interface QuizOption {
  label: "A" | "B" | "C" | "D";
  text: string;
  traitDeltas: Partial<Record<TraitAxis, number>>;
  kwamiBoosts: Partial<Record<KwamiId, number>>;
}

export interface QuizQuestion {
  id: number;
  act: QuizActNumber;
  actTitle: string;
  prompt: string;
  flavor?: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
}

export interface KwamiScore {
  kwami: Kwami;
  resonancePercent: number;
  vectorScore: number;
  directScore: number;
  combinedRaw: number;
}

export interface UnificationInfo {
  kwamiA: Kwami;
  kwamiB: Kwami;
  title: string;
  fusedConcept: string;
  lore: string;
  deltaPercent: number;
}

export interface QuizResult {
  primary: KwamiScore;
  runnerUps: KwamiScore[];
  allScores: KwamiScore[];
  userVector: TraitVector;
  isGimmiUnlocked: boolean;
  gimmiReason?: string;
  unification: UnificationInfo | null;
}

export type AppPhase = "landing" | "opening" | "quiz" | "revealing" | "results";
