import { KWAMIS, STANDARD_KWAMIS, TRAIT_AXES } from "../src/data/kwamis";
import { QUESTIONS } from "../src/data/questions";
import { evaluateQuiz, type AnswerMap } from "../src/lib/scoring";
import type { KwamiId, TraitAxis } from "../src/types/miraculous";

// Deterministic PRNG (Mulberry32) for reproducible balance audits
function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LABELS = ["A", "B", "C", "D"] as const;
const ALL_AXES: TraitAxis[] = TRAIT_AXES.map((a) => a.key);

function runAudit() {
  const TOTAL_RUNS = 10000;
  const RANDOM_RUNS = 4000; // Pure uniform random respondents
  const ARCHETYPE_RUNS = 6000; // Realistic human archetypes with noise (across all 21 personas)
  const rng = createRng(20261224);

  const winCounts: Record<KwamiId, number> = {} as Record<KwamiId, number>;
  const randomWinCounts: Record<KwamiId, number> = {} as Record<KwamiId, number>;
  let unificationCount = 0;

  for (const k of KWAMIS) {
    winCounts[k.id] = 0;
    randomWinCounts[k.id] = 0;
  }

  // 1. Audit question coverage stats first
  const boostCounts: Record<string, number> = {};
  const boostPointSums: Record<string, number> = {};
  for (const k of STANDARD_KWAMIS) {
    boostCounts[k.id] = 0;
    boostPointSums[k.id] = 0;
  }
  for (const q of QUESTIONS) {
    for (const opt of q.options) {
      for (const [kid, pts] of Object.entries(opt.kwamiBoosts)) {
        boostCounts[kid] = (boostCounts[kid] ?? 0) + 1;
        boostPointSums[kid] = (boostPointSums[kid] ?? 0) + (pts ?? 0);
      }
    }
  }

  console.log("=== QUESTION BANK COVERAGE AUDIT ===");
  console.log(`Total Questions: ${QUESTIONS.length}`);
  console.log(
    `Total Options: ${QUESTIONS.reduce((s, q) => s + q.options.length, 0)}`
  );
  for (const k of STANDARD_KWAMIS) {
    console.log(
      `  ${k.name.padEnd(9)} | appearances: ${String(boostCounts[k.id]).padStart(2)} | total boost pts: ${String(boostPointSums[k.id]).padStart(2)}`
    );
  }

  // 2. Pure random simulation (4,000 runs)
  for (let i = 0; i < RANDOM_RUNS; i++) {
    const answers: AnswerMap = {};
    for (const q of QUESTIONS) {
      answers[q.id] = LABELS[Math.floor(rng() * 4)];
    }
    const res = evaluateQuiz(answers);
    winCounts[res.primary.kwami.id]++;
    randomWinCounts[res.primary.kwami.id]++;
    if (res.unification) unificationCount++;
  }

  // 3. Archetype-weighted simulation with human-like noise (6,000 runs across all 21 Kwamis)
  for (let i = 0; i < ARCHETYPE_RUNS; i++) {
    const targetKwami = KWAMIS[i % KWAMIS.length];
    const isGimmiArchetype = targetKwami.id === "gimmi";
    const answers: AnswerMap = {};

    for (const q of QUESTIONS) {
      // Score each option by how well it aligns with this respondent's noisy persona
      const weights = q.options.map((opt) => {
        let affinity = 0.35; // baseline exploration probability

        if (isGimmiArchetype) {
          // Gimmi respondents feel dual pull toward Tikki and Plagg equally
          const tBoost = opt.kwamiBoosts.tikki ?? 0;
          const pBoost = opt.kwamiBoosts.plagg ?? 0;
          affinity += (tBoost + pBoost) * 1.4;
          if (q.id === 48 && opt.label === "A") affinity += 8.0;
          // Moderate trait alignment toward balanced cosmic wisdom/creativity
          for (const axis of ALL_AXES) {
            const d = opt.traitDeltas[axis] ?? 0;
            if (axis === "wisdom" || axis === "creativity") {
              affinity += d * 0.45;
            }
          }
        } else {
          // Direct affinity + trait alignment
          const direct = opt.kwamiBoosts[targetKwami.id] ?? 0;
          affinity += direct * 1.15;

          for (const axis of ALL_AXES) {
            const d = opt.traitDeltas[axis] ?? 0;
            if (d > 0) {
              const targetTrait = targetKwami.targetVector[axis];
              // Reward options pushing axes the archetype scores high on
              affinity += ((targetTrait - 3.5) / 6.5) * d * 0.45;
            }
          }
        }

        // Add realistic human noise
        const noise = rng() * 1.1;
        return Math.max(0.08, affinity + noise);
      });

      // Softmax-like weighted selection (sharpness exponent)
      const powered = weights.map((w) => Math.pow(w, 2.2));
      const total = powered.reduce((a, b) => a + b, 0);
      let roll = rng() * total;
      let chosenIdx = 0;
      for (let idx = 0; idx < powered.length; idx++) {
        roll -= powered[idx];
        if (roll <= 0) {
          chosenIdx = idx;
          break;
        }
      }
      answers[q.id] = LABELS[chosenIdx];
    }

    const res = evaluateQuiz(answers);
    winCounts[res.primary.kwami.id]++;
    if (res.unification) unificationCount++;
  }

  console.log("\n=== 10,000-RUN BALANCE AUDIT RESULTS ===");
  console.log(
    `(4,000 Pure Random + 6,000 Noisy Archetype-Weighted Runs | All 21 Kwamis)\n`
  );
  console.log(
    "Kwami      | Tier            | Total Wins | Win Rate | Random Wins | Status"
  );
  console.log(
    "-----------+-----------------+------------+----------+-------------+-------"
  );

  let allPassed = true;
  let maxRate = 0;
  let minRate = 100;

  for (const k of KWAMIS) {
    const wins = winCounts[k.id];
    const rate = (wins / TOTAL_RUNS) * 100;
    const randWins = randomWinCounts[k.id];
    if (rate > maxRate) maxRate = rate;
    if (rate < minRate) minRate = rate;

    const ok = rate >= 2.0 && rate <= 10.5;
    if (!ok) allPassed = false;

    console.log(
      `${k.name.padEnd(10)} | ${k.tier.padEnd(15)} | ${String(wins).padStart(10)} | ${rate.toFixed(2).padStart(7)}% | ${String(randWins).padStart(11)} | ${ok ? "PASS" : "TUNE"}`
    );
  }

  console.log("\nSummary:");
  console.log(`  Min Win Rate : ${minRate.toFixed(2)}% (Target >= 2.00%)`);
  console.log(`  Max Win Rate : ${maxRate.toFixed(2)}% (Target <= 10.50%)`);
  console.log(
    `  Unifications : ${unificationCount} (${((unificationCount / TOTAL_RUNS) * 100).toFixed(1)}% of runs)`
  );
  console.log(`  Overall Audit: ${allPassed ? "ALL 21 KWAMIS BALANCED ✅" : "NEEDS TUNING ⚠️"}`);

  if (!allPassed) {
    process.exitCode = 1;
  }
}

runAudit();
