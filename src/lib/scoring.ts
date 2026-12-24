import { KWAMI_MAP, STANDARD_KWAMIS, TRAIT_AXES } from "@/data/kwamis";
import { QUESTIONS } from "@/data/questions";
import type {
  Kwami,
  KwamiId,
  KwamiScore,
  QuizResult,
  TraitAxis,
  TraitVector,
  UnificationInfo,
} from "@/types/miraculous";

export type AnswerMap = Record<number, "A" | "B" | "C" | "D">;

const ALL_AXES: TraitAxis[] = TRAIT_AXES.map((a) => a.key);

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function emptyVector(fill = 0): TraitVector {
  return {
    energy: fill,
    discipline: fill,
    social: fill,
    mischief: fill,
    wisdom: fill,
    emotion: fill,
    creativity: fill,
    devotion: fill,
  };
}

/**
 * Computes the user's normalized 0–10 trait vector from their current answers.
 * Calibrated around the exact per-axis random expectation (= 5.0) so low-trait
 * and high-trait Kwamis occupy symmetrically balanced regions of 8D space.
 */
export function computeUserVector(answers: AnswerMap): TraitVector {
  const answeredIds = Object.keys(answers).map(Number);
  if (answeredIds.length === 0) {
    return emptyVector(5);
  }

  const raw = emptyVector(0);
  const expectedMean = emptyVector(0);
  const maxPossible = emptyVector(0);

  for (const q of QUESTIONS) {
    const chosenLabel = answers[q.id];
    if (!chosenLabel) continue;

    const qMax = emptyVector(0);
    const qSum = emptyVector(0);
    for (const opt of q.options) {
      for (const axis of ALL_AXES) {
        const d = opt.traitDeltas[axis] ?? 0;
        if (d > qMax[axis]) qMax[axis] = d;
        qSum[axis] += d;
      }
    }
    for (const axis of ALL_AXES) {
      maxPossible[axis] += qMax[axis];
      expectedMean[axis] += qSum[axis] / q.options.length;
    }

    const chosen = q.options.find((o) => o.label === chosenLabel);
    if (!chosen) continue;

    for (const axis of ALL_AXES) {
      raw[axis] += chosen.traitDeltas[axis] ?? 0;
    }
  }

  const normalized = emptyVector(5);
  for (const axis of ALL_AXES) {
    const mean = expectedMean[axis];
    const maxP = maxPossible[axis];
    if (maxP <= 0 || mean <= 0) {
      normalized[axis] = 5;
      continue;
    }

    if (raw[axis] <= mean) {
      // Map [0, mean] -> [0, 5] with slight contrast around the midpoint
      const ratio = raw[axis] / mean;
      normalized[axis] = Number(clamp(ratio * 5, 0, 5).toFixed(2));
    } else {
      // Map [mean, mean + 0.58*(maxP - mean)] -> [5, 10]
      const upperSpan = Math.max((maxP - mean) * 0.58, 0.5);
      const ratio = (raw[axis] - mean) / upperSpan;
      normalized[axis] = Number(clamp(5 + ratio * 5, 5, 10).toFixed(2));
    }
  }

  return normalized;
}

/**
 * Computes hybrid vector similarity (centered cosine + normalized Euclidean)
 * in [0, 1], with mean-centered angular precision so extreme and moderate vectors
 * are equally reachable.
 */
function computeVectorSimilarity(
  userVec: TraitVector,
  targetVec: TraitVector
): number {
  let sqDist = 0;
  let dot = 0;
  let magU = 0;
  let magT = 0;

  for (const axis of ALL_AXES) {
    const u = userVec[axis];
    const t = targetVec[axis];
    const diff = u - t;
    sqDist += diff * diff;

    const uc = u - 5;
    const tc = t - 5;
    dot += uc * tc;
    magU += uc * uc;
    magT += tc * tc;
  }

  const euclideanDist = Math.sqrt(sqDist);
  const euclideanSim = clamp(1 - euclideanDist / 20.0, 0, 1);

  let cosineSimNorm = 0.5;
  if (magU > 0.001 && magT > 0.001) {
    const cos = dot / (Math.sqrt(magU) * Math.sqrt(magT));
    cosineSimNorm = (cos + 1) / 2;
  }

  // Emphasize angular profile direction (cosine) so no centroid-adjacent Kwami dominates
  return 0.3 * euclideanSim + 0.7 * cosineSimNorm;
}

/**
 * Generates custom canon-inspired Unification lore when #1 and #2 are within 8% resonance.
 */
export function buildUnificationInfo(
  kwamiA: Kwami,
  kwamiB: Kwami,
  deltaPercent: number
): UnificationInfo {
  const pairKey = [kwamiA.id, kwamiB.id].sort().join("+");

  const specialLores: Record<string, { title: string; lore: string }> = {
    "plagg+tikki": {
      title: "Cosmic Balance — Creation & Destruction",
      lore: "The twin pillars of the universe harmonize within you. You can conjure miraculous solutions with Lucky Charm and sweep away obstacles with Cataclysm—standing at the threshold of Reality itself.",
    },
    "tikki+trixx": {
      title: "Mirage of Genesis — Creation & Illusion",
      lore: "Reality and illusion intertwine at your fingertips. Your Lucky Charms strike from impossible angles while Mirage conceals every move until victory is already sealed.",
    },
    "fluff+sass": {
      title: "Chronos Weaver — Evolution & Intuition",
      lore: "Past, present, and branching futures bend to your foresight. Second Chance lets you refine a heartbeat while Burrow opens doorways across entire centuries.",
    },
    "longg+wayzz": {
      title: "Tempest Bastion — Perfection & Protection",
      lore: "An immovable emerald sanctuary wrapped in living lightning and wind. You shield every ally with Shell-ter while commanding the elements with serene precision.",
    },
    "plagg+xuppu": {
      title: "Anarchy Unleashed — Destruction & Derision",
      lore: "No tyrant's plan survives five seconds around you. Uproar scrambles every grand scheme into comedy while Cataclysm turns serious fortresses into confetti.",
    },
    "duusu+nooroo": {
      title: "Resonant Heart — Emotion & Transmission",
      lore: "Your empathy bridges souls and breathes living form into deepest feeling—uniting Kamikization's empowerment with Amokization's heartfelt creations.",
    },
    "daizzi+nooroo": {
      title: "Beacon of Grace — Jubilation & Transmission",
      lore: "You uplift weary hearts from miles away—revealing every soul's brightest Gift and sharing radiant light to turn ordinary bystanders into champions.",
    },
    "kaalki+liiri": {
      title: "Unbound Horizon — Migration & Freedom",
      lore: "No border, lock, or invisible cage can contain your path. Voyage opens portals to distant skies while Liberation frees every mind you encounter.",
    },
    "barkk+stompp": {
      title: "Iron Oath — Adoration & Determination",
      lore: "Unbreakable loyalty meets immovable resolve. Resistance makes you impervious to every threat while Fetch ensures nothing precious ever slips from your grasp.",
    },
    "orikko+ziggy": {
      title: "Atelier of Dawn — Pretension & Passion",
      lore: "Pure artistic invention fused with fearless ambition. Genesis paints any object into existence while Sublimation claims whatever extraordinary talent the moment demands.",
    },
    "mullo+pollen": {
      title: "Sovereign Swarm — Multiplication & Action",
      lore: "Coordinated, crisp, and unstoppable. Multitude splits your presence across the entire battlefield so a single decisive Venom strike lands with royal perfection.",
    },
    "roaar+stompp": {
      title: "Seismic Vanguard — Elation & Determination",
      lore: "Unstoppable force meets immovable object. Shrug off any strike with Resistance, then answer with a thunderous Clout shockwave that shakes the skyline.",
    },
  };

  const preset = specialLores[pairKey];
  const fusedConcept = `Unification of ${kwamiA.concept} & ${kwamiB.concept}`;

  const lore =
    preset?.lore ??
    `Your spirit resonates across two Miraculouses simultaneously—channeling ${kwamiA.name}'s ${kwamiA.superpowerName} (${kwamiA.concept}) in tandem with ${kwamiB.name}'s ${kwamiB.superpowerName} (${kwamiB.concept}). Few Guardians achieve dual harmony without losing balance.`;

  return {
    kwamiA,
    kwamiB,
    title: preset?.title ?? `${kwamiA.name} × ${kwamiB.name} Unification`,
    fusedConcept,
    lore,
    deltaPercent: Number(deltaPercent.toFixed(1)),
  };
}

/**
 * Full hybrid scoring engine combining z-calibrated 8-axis vector similarity
 * and exact variance-normalized direct Kwami affinity boosts, plus
 * Gimmi Cosmic Fusion & Miraculous Unification detection.
 */
export function evaluateQuiz(answers: AnswerMap): QuizResult {
  const userVector = computeUserVector(answers);

  const rawBoosts: Record<string, number> = {};
  const expectedBoosts: Record<string, number> = {};
  const varianceBoosts: Record<string, number> = {};

  for (const k of STANDARD_KWAMIS) {
    rawBoosts[k.id] = 0;
    expectedBoosts[k.id] = 0;
    varianceBoosts[k.id] = 0;
  }

  for (const q of QUESTIONS) {
    const chosenLabel = answers[q.id];
    if (!chosenLabel) continue;

    // Exact per-question mean & variance for each Kwami so every Kwami starts on equal footing
    for (const k of STANDARD_KWAMIS) {
      const vals = q.options.map((opt) => opt.kwamiBoosts[k.id] ?? 0);
      const mean = (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
      const variance =
        vals.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / 4;
      expectedBoosts[k.id] += mean;
      varianceBoosts[k.id] += variance;
    }

    const chosen = q.options.find((o) => o.label === chosenLabel);
    if (!chosen) continue;

    for (const [kid, pts] of Object.entries(chosen.kwamiBoosts) as [
      KwamiId,
      number,
    ][]) {
      if (rawBoosts[kid] !== undefined) {
        rawBoosts[kid] += pts;
      }
    }
  }

  // First pass: raw vector similarities so we can z-standardize across all 20 Kwamis
  // (removes any residual geometric advantage of central vs corner Kwamis)
  const rawVecSims = STANDARD_KWAMIS.map((k) =>
    computeVectorSimilarity(userVector, k.targetVector)
  );
  const vecMean =
    rawVecSims.reduce((sum, v) => sum + v, 0) / rawVecSims.length;
  const vecStd = Math.max(
    Math.sqrt(
      rawVecSims.reduce((sum, v) => sum + (v - vecMean) * (v - vecMean), 0) /
        rawVecSims.length
    ),
    0.05
  );

  // Score all 20 standard Kwamis with balanced z-standardized hybrid resonance
  const standardScores: KwamiScore[] = STANDARD_KWAMIS.map((kwami, idx) => {
    const rawVec = rawVecSims[idx];
    const zVec = (rawVec - vecMean) / vecStd;

    const stdBoost = Math.max(Math.sqrt(varianceBoosts[kwami.id]), 0.85);
    const zDirect = (rawBoosts[kwami.id] - expectedBoosts[kwami.id]) / stdBoost;

    // Hybrid blend: 40% 8-axis personality vector + 60% direct narrative resonance
    const combinedZ = 0.4 * zVec + 0.6 * zDirect;
    const normalizedDirect = clamp(0.5 + zDirect / 6.0, 0, 1);
    const combinedRaw = clamp(0.5 + combinedZ / 6.5, 0, 1);

    // Map combinedZ to an expressive Resonance Percentage (typical top winner: 84%–98%)
    const resonancePercent = Number(
      clamp(66 + combinedZ * 9.2, 28, 99).toFixed(1)
    );

    return {
      kwami,
      resonancePercent,
      vectorScore: Number((rawVec * 100).toFixed(1)),
      directScore: Number((normalizedDirect * 100).toFixed(1)),
      combinedRaw: combinedZ,
    };
  }).sort((a, b) => b.combinedRaw - a.combinedRaw);

  const top1 = standardScores[0];
  const top2 = standardScores[1];

  const tikkiScore = standardScores.find((s) => s.kwami.id === "tikki")!;
  const plaggScore = standardScores.find((s) => s.kwami.id === "plagg")!;
  const tikkiRank = standardScores.findIndex((s) => s.kwami.id === "tikki");
  const plaggRank = standardScores.findIndex((s) => s.kwami.id === "plagg");
  const tikkiPlaggGap = Math.abs(
    tikkiScore.resonancePercent - plaggScore.resonancePercent
  );

  // Cosmic Fusion Unlock Condition (Gimmi — Kwami of Reality):
  // 1. Tikki & Plagg finish #1 and #2 within 5.0% resonance of each other, OR
  // 2. Extreme Creation–Destruction cosmic balance: the respondent resonates
  //    strongly with BOTH Creation (Tikki) and Destruction (Plagg) in equilibrium
  //    (direct affinities both >= 60%, overall resonance gap <= 7.0%, and
  //    either choosing Cosmic Equilibrium on Q48 or both finishing in Top 6).
  const topTwoAreTikkiPlagg =
    (top1.kwami.id === "tikki" && top2.kwami.id === "plagg") ||
    (top1.kwami.id === "plagg" && top2.kwami.id === "tikki");

  const directBalanceGap = Math.abs(
    tikkiScore.directScore - plaggScore.directScore
  );

  const extremeCosmicBalance =
    tikkiScore.directScore >= 58 &&
    plaggScore.directScore >= 58 &&
    (tikkiPlaggGap <= 6.5 || directBalanceGap <= 11) &&
    answers[48] === "A";

  const isGimmiUnlocked =
    (topTwoAreTikkiPlagg && tikkiPlaggGap <= 5.0) || extremeCosmicBalance;

  if (isGimmiUnlocked) {
    const gimmiKwami = KWAMI_MAP.gimmi;
    const avgCosmic = Number(
      clamp(
        (tikkiScore.resonancePercent + plaggScore.resonancePercent) / 2 + 4.0,
        90,
        99.5
      ).toFixed(1)
    );
    const gimmiScore: KwamiScore = {
      kwami: gimmiKwami,
      resonancePercent: avgCosmic,
      vectorScore: Number(
        (
          computeVectorSimilarity(userVector, gimmiKwami.targetVector) * 100
        ).toFixed(1)
      ),
      directScore: Number(
        ((tikkiScore.directScore + plaggScore.directScore) / 2).toFixed(1)
      ),
      combinedRaw: 10.0,
    };

    const gimmiReason = topTwoAreTikkiPlagg
      ? `Tikki (${tikkiScore.resonancePercent}%) and Plagg (${plaggScore.resonancePercent}%) resonated within ${tikkiPlaggGap.toFixed(1)}% as your top two Kwamis—summoning Cosmic Fusion!`
      : `You achieved rare Cosmic Equilibrium between Creation (Tikki ${tikkiScore.resonancePercent}%) and Destruction (Plagg ${plaggScore.resonancePercent}%) while honoring Reality's balance!`;

    const unification = buildUnificationInfo(
      KWAMI_MAP.tikki,
      KWAMI_MAP.plagg,
      tikkiPlaggGap
    );

    const runnerUps = [
      tikkiScore,
      plaggScore,
      ...standardScores.filter(
        (s) => s.kwami.id !== "tikki" && s.kwami.id !== "plagg"
      ),
    ].slice(0, 3);

    return {
      primary: gimmiScore,
      runnerUps,
      allScores: [gimmiScore, ...standardScores],
      userVector,
      isGimmiUnlocked: true,
      gimmiReason,
      unification,
    };
  }

  // Standard result + Unification check when #1 and #2 are within 8%
  const topGap = Math.abs(top1.resonancePercent - top2.resonancePercent);
  const unification =
    topGap <= 8.0 ? buildUnificationInfo(top1.kwami, top2.kwami, topGap) : null;

  return {
    primary: top1,
    runnerUps: standardScores.slice(1, 4),
    allScores: standardScores,
    userVector,
    isGimmiUnlocked: false,
    unification,
  };
}

/**
 * Lightweight helper used during the quiz to get the currently leading Kwami
 * for real-time 3D scene lighting & particle shifts.
 */
export function getLeadingKwami(answers: AnswerMap): Kwami {
  if (Object.keys(answers).length === 0) {
    return KWAMI_MAP.tikki;
  }
  const result = evaluateQuiz(answers);
  return result.primary.kwami;
}
