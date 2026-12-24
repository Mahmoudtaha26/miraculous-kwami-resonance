"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Cpu,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { KWAMI_MAP } from "@/data/kwamis";
import { QUESTIONS } from "@/data/questions";
import { soundEngine } from "@/lib/audio";
import { evaluateQuiz, getLeadingKwami, type AnswerMap } from "@/lib/scoring";
import type { AppPhase, Kwami, KwamiId, QuizResult } from "@/types/miraculous";
import { MiracleBoxStage } from "./three/MiracleBoxStage";
import { QuizView } from "./QuizView";
import { ResultsDashboard } from "./ResultsDashboard";
import { KwamiArchiveModal } from "./KwamiArchiveModal";

const STORAGE_KEY = "miraculous-kwami-resonance-save-v1";

interface SavedSession {
  answers: AnswerMap;
  currentIndex: number;
  completed?: boolean;
}

export function MiraculousApp() {
  const [phase, setPhase] = useState<AppPhase>("landing");
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [hasSavedProgress, setHasSavedProgress] = useState(false);

  // 3D enabled by default on initial load
  const [is3DEnabled, setIs3DEnabled] = useState(true);
  const [muted, setMuted] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveInitialKwami, setArchiveInitialKwami] = useState<Kwami | null>(
    null
  );

  // Shockwave pulse trigger, color, and surging Kwamis whenever user answers or clicks Next
  const [pulseKey, setPulseKey] = useState(0);
  const [pulseColor, setPulseColor] = useState("#E61E3A");
  const [surgingKwamiIds, setSurgingKwamiIds] = useState<KwamiId[]>([]);

  // Hydrate saved progress from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedSession;
      if (parsed && parsed.answers && Object.keys(parsed.answers).length > 0) {
        setAnswers(parsed.answers);
        setCurrentIndex(
          Math.min(Math.max(0, parsed.currentIndex ?? 0), QUESTIONS.length - 1)
        );
        setHasSavedProgress(true);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  // Auto-save quiz progress to localStorage
  useEffect(() => {
    if (Object.keys(answers).length === 0) return;
    try {
      const payload: SavedSession = {
        answers,
        currentIndex,
        completed: phase === "results",
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers, currentIndex, phase]);

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  };

  const liveEvaluation = useMemo(() => {
    if (Object.keys(answers).length === 0) return null;
    return evaluateQuiz(answers);
  }, [answers]);

  const leadingKwami = useMemo(() => {
    if (result && (phase === "revealing" || phase === "results")) {
      return result.primary.kwami;
    }
    return liveEvaluation?.primary.kwami ?? getLeadingKwami(answers);
  }, [answers, liveEvaluation, phase, result]);

  const topTwoKwamiIds = useMemo<[KwamiId, KwamiId]>(() => {
    if (result && (phase === "revealing" || phase === "results")) {
      return [
        result.primary.kwami.id,
        result.runnerUps[0]?.kwami.id ?? "plagg",
      ];
    }
    if (liveEvaluation) {
      return [
        liveEvaluation.primary.kwami.id,
        liveEvaluation.runnerUps[0]?.kwami.id ?? "plagg",
      ];
    }
    return ["tikki", "plagg"];
  }, [liveEvaluation, phase, result]);

  const progressFraction = useMemo(() => {
    return Object.keys(answers).length / QUESTIONS.length;
  }, [answers]);

  const triggerPulse = useCallback((colorHex: string) => {
    setPulseColor(colorHex);
    setPulseKey((k) => k + 1);
  }, []);

  const handleOpenMiracleBox = (resumeSaved = false) => {
    if (!resumeSaved) {
      setAnswers({});
      setCurrentIndex(0);
      setResult(null);
      setHasSavedProgress(false);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }

    soundEngine.playBoxOpenChime();
    triggerPulse("#F5D061");
    setPhase("opening");
    setTimeout(() => {
      setPhase("quiz");
    }, 1250);
  };

  const handleFinishQuiz = useCallback(
    (finalAnswers: AnswerMap) => {
      const evaluated = evaluateQuiz(finalAnswers);
      setResult(evaluated);
      triggerPulse(evaluated.primary.kwami.colors.glow);
      setPhase("revealing");
      soundEngine.playRevealFanfare(evaluated.isGimmiUnlocked);
      setTimeout(() => {
        setPhase("results");
      }, 1750);
    },
    [triggerPulse]
  );

  const handleSelectAnswer = useCallback(
    (questionId: number, label: "A" | "B" | "C" | "D") => {
      const optIdx = ["A", "B", "C", "D"].indexOf(label);
      soundEngine.playAnswerChime(optIdx);

      const currentQ = QUESTIONS[currentIndex];
      const chosenOption = currentQ?.options.find((o) => o.label === label);

      // Extract the 2–4 Kwamis that earned boosts from this answer so they surge forward!
      let optionColor = leadingKwami.colors.primary;
      if (chosenOption) {
        const entries = Object.entries(chosenOption.kwamiBoosts) as [
          KwamiId,
          number,
        ][];
        entries.sort((a, b) => b[1] - a[1]);
        const boostedIds = entries.map(([kid]) => kid);
        setSurgingKwamiIds(boostedIds);
        const topId = entries[0]?.[0];
        if (topId && KWAMI_MAP[topId]) {
          optionColor = KWAMI_MAP[topId].colors.primary;
        }
      }
      triggerPulse(optionColor);

      const nextAnswers: AnswerMap = {
        ...answers,
        [questionId]: label,
      };
      setAnswers(nextAnswers);

      const nextQ = QUESTIONS[currentIndex + 1];
      if (nextQ) {
        if (nextQ.act !== currentQ.act) {
          soundEngine.playActCompleteChime();
        }
        setTimeout(() => {
          setCurrentIndex((prev) => Math.min(prev + 1, QUESTIONS.length - 1));
        }, 180);
      } else if (Object.keys(nextAnswers).length === QUESTIONS.length) {
        setTimeout(() => {
          handleFinishQuiz(nextAnswers);
        }, 240);
      }
    },
    [answers, currentIndex, handleFinishQuiz, leadingKwami, triggerPulse]
  );

  const handleNext = useCallback(() => {
    triggerPulse(leadingKwami.colors.primary);
    setCurrentIndex((prev) => Math.min(QUESTIONS.length - 1, prev + 1));
  }, [leadingKwami, triggerPulse]);

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setHasSavedProgress(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    triggerPulse("#E61E3A");
    setPhase("landing");
  };

  const handleOpenArchive = (kwami: Kwami | null = null) => {
    setArchiveInitialKwami(kwami);
    setArchiveOpen(true);
  };

  const savedAnsweredCount = Object.keys(answers).length;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-amber-50 selection:bg-rose-500/40 selection:text-white">
      {/* Persistent Interactive 3D Miracle Box & Flying Kwamis Stage at z-0 */}
      <MiracleBoxStage
        is3DEnabled={is3DEnabled}
        phase={phase}
        activeKwami={leadingKwami ?? KWAMI_MAP.tikki}
        topTwoKwamiIds={topTwoKwamiIds}
        surgingKwamiIds={surgingKwamiIds}
        progress={progressFraction}
        isGimmi={Boolean(
          result?.isGimmiUnlocked &&
            (phase === "revealing" || phase === "results")
        )}
        pulseKey={pulseKey}
        pulseColor={pulseColor}
      />

      {/* Foreground UI Overlay: relative z-10 pointer-events-none so mouse passes straight to 3D Canvas */}
      <div className="relative z-10 flex min-h-screen flex-col pointer-events-none">
        {/* Top Guardian Sanctuary Navigation Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-amber-400/20 bg-[#0d0818]/45 px-4 py-3 backdrop-blur-md sm:px-8 pointer-events-auto">
          <button
            type="button"
            onClick={() => setPhase("landing")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-rose-700 to-[#1A0A14] font-serif text-sm font-bold text-amber-200 shadow-[0_0_16px_rgba(230,30,58,0.45)]">
              M
            </span>
            <div>
              <div className="font-serif text-sm sm:text-base font-bold tracking-wide text-amber-100">
                Kwami Resonance
              </div>
              <div className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-amber-300/75">
                Parisian Guardian Sanctuary
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpenArchive(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/25 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span className="hidden sm:inline">Kwami Archive</span>
              <span className="sm:hidden">21</span>
            </button>

            <button
              type="button"
              onClick={() => setIs3DEnabled((prev) => !prev)}
              title="Toggle between interactive 3D Mode and lightweight Performance Mode"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                is3DEnabled
                  ? "border-amber-300/50 bg-amber-400/15 text-amber-100 hover:bg-amber-400/25"
                  : "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {is3DEnabled ? "3D Mode" : "Perf Mode: ON"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={
                muted ? "Unmute mystical chimes" : "Mute mystical chimes"
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-100/90 transition hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-rose-300" />
              ) : (
                <Volume2 className="h-4 w-4 text-amber-300" />
              )}
            </button>
          </div>
        </header>

        {/* Transparent Main Stage */}
        <main className="flex flex-1 flex-col justify-center pointer-events-none">
          <AnimatePresence mode="wait">
            {/* LANDING HERO */}
            {phase === "landing" && (
              <motion.section
                key="landing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-8 text-center pointer-events-none"
              >
                {/* Open window over the levitating 3D Miracle Box */}
                <div className="h-36 sm:h-52 pointer-events-none" />

                <div className="pointer-events-auto rounded-3xl border border-amber-300/35 bg-[#120e1f]/55 p-6 sm:p-9 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200">
                    <Sparkles className="h-3.5 w-3.5 text-rose-400" />
                    21 Canon Kwamis • 50-Question Soul Resonance
                  </div>

                  <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(230,30,58,0.45)]">
                    Miraculous: Kwami Resonance
                  </h1>
                  <p className="mt-2 font-serif text-lg sm:text-xl text-amber-300">
                    Which Kwami Are You?
                  </p>

                  <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-amber-50/90">
                    Step inside the Parisian Guardian Sanctuary and unlock the
                    Chinese Miracle Box. Answer 50 story-driven scenarios across
                    five Acts to measure your 8-axis spirit geometry—discovering
                    your true Kwami bond, rare Miraculous Unifications, or even
                    the secret Cosmic Fusion of{" "}
                    <span className="font-semibold text-fuchsia-300">
                      Gimmi
                    </span>
                    .
                  </p>

                  <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => handleOpenMiracleBox(false)}
                      className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#E61E3A] to-[#B91C1C] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_0_35px_rgba(230,30,58,0.6)] ring-1 ring-amber-300/70 transition hover:scale-[1.02] hover:brightness-110 cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-amber-200 transition group-hover:rotate-12" />
                      Open the Miracle Box
                    </button>

                    {hasSavedProgress && savedAnsweredCount > 0 && (
                      <button
                        type="button"
                        onClick={() => handleOpenMiracleBox(true)}
                        className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/50 bg-amber-400/15 px-6 py-4 text-xs font-bold uppercase tracking-wider text-amber-100 transition hover:bg-amber-400/25 cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Resume ({savedAnsweredCount}/50)
                      </button>
                    )}
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-center text-xs text-amber-100/80">
                    <div>
                      <div className="font-serif text-lg font-bold text-amber-300">
                        21
                      </div>
                      Wiki-Verified Kwamis
                    </div>
                    <div>
                      <div className="font-serif text-lg font-bold text-amber-300">
                        8 Axes
                      </div>
                      Soul Vector Geometry
                    </div>
                    <div>
                      <div className="font-serif text-lg font-bold text-amber-300">
                        5 Acts
                      </div>
                      50 Original Dilemmas
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* OPENING MIRACLE BOX CINEMATIC TRANSITION */}
            {phase === "opening" && (
              <motion.section
                key="opening"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto flex flex-col items-center px-4 text-center pointer-events-none"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="rounded-3xl border border-amber-300/45 bg-[#120e1f]/55 px-8 py-6 backdrop-blur-md"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
                    Unsealing the Sanctuary
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-white">
                    The Miracle Box Awakens...
                  </h2>
                </motion.div>
              </motion.section>
            )}

            {/* 50-QUESTION QUIZ PHASE */}
            {phase === "quiz" && (
              <motion.section
                key="quiz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full py-4 pointer-events-none"
              >
                <QuizView
                  currentIndex={currentIndex}
                  answers={answers}
                  leadingKwami={leadingKwami}
                  onSelectAnswer={handleSelectAnswer}
                  onBack={() =>
                    setCurrentIndex((prev) => Math.max(0, prev - 1))
                  }
                  onNext={handleNext}
                  onFinish={() => handleFinishQuiz(answers)}
                />
              </motion.section>
            )}

            {/* DRAMATIC KWAMI REVEAL BURST */}
            {phase === "revealing" && result && (
              <motion.section
                key="revealing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto flex flex-col items-center px-4 text-center pointer-events-none"
              >
                <motion.div
                  initial={{ scale: 0.82, opacity: 0 }}
                  animate={{ scale: 1.04, opacity: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="rounded-3xl border border-amber-300/55 bg-[#120e1f]/55 px-10 py-8 backdrop-blur-md shadow-[0_0_80px_rgba(245,208,97,0.35)]"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
                    {result.isGimmiUnlocked
                      ? "Creation & Destruction Converge"
                      : "Resonance Locked"}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white">
                    {result.isGimmiUnlocked
                      ? "Gimmi, Reveal Yourself!"
                      : `Summoning ${result.primary.kwami.name}...`}
                  </h2>
                </motion.div>
              </motion.section>
            )}

            {/* RESULTS DASHBOARD */}
            {phase === "results" && result && (
              <motion.section
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full py-6 pointer-events-none"
              >
                <ResultsDashboard
                  result={result}
                  onRetake={handleRetake}
                  onOpenArchive={(kwami) => handleOpenArchive(kwami ?? null)}
                />
              </motion.section>
            )}
          </AnimatePresence>
        </main>

        {/* Quick Reset Button when inside quiz */}
        {phase === "quiz" && savedAnsweredCount > 0 && (
          <div className="fixed bottom-4 right-4 z-20 pointer-events-auto">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#120e1f]/65 px-3.5 py-2 text-[11px] font-semibold text-amber-100/85 backdrop-blur-md transition hover:border-rose-400/50 hover:text-rose-200 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Restart
            </button>
          </div>
        )}
      </div>

      {/* Miracle Box Compendium Modal (All 21 Kwamis) */}
      <KwamiArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        initialKwami={archiveInitialKwami}
      />
    </div>
  );
}
