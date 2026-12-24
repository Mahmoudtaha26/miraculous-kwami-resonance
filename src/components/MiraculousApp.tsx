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
import type { AppPhase, Kwami, QuizResult } from "@/types/miraculous";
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

  const [muted, setMuted] = useState(false);
  const [performanceMode, setPerformanceMode] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveInitialKwami, setArchiveInitialKwami] = useState<Kwami | null>(
    null
  );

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

  const leadingKwami = useMemo(() => {
    if (result && (phase === "revealing" || phase === "results")) {
      return result.primary.kwami;
    }
    return getLeadingKwami(answers);
  }, [answers, phase, result]);

  const progressFraction = useMemo(() => {
    return Object.keys(answers).length / QUESTIONS.length;
  }, [answers]);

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
    setPhase("opening");
    setTimeout(() => {
      setPhase("quiz");
    }, 1350);
  };

  const handleFinishQuiz = useCallback(
    (finalAnswers: AnswerMap) => {
      const evaluated = evaluateQuiz(finalAnswers);
      setResult(evaluated);
      setPhase("revealing");
      soundEngine.playRevealFanfare(evaluated.isGimmiUnlocked);
      setTimeout(() => {
        setPhase("results");
      }, 1750);
    },
    []
  );

  const handleSelectAnswer = useCallback(
    (questionId: number, label: "A" | "B" | "C" | "D") => {
      const optIdx = ["A", "B", "C", "D"].indexOf(label);
      soundEngine.playAnswerChime(optIdx);

      const nextAnswers: AnswerMap = {
        ...answers,
        [questionId]: label,
      };
      setAnswers(nextAnswers);

      const currentQ = QUESTIONS[currentIndex];
      const nextQ = QUESTIONS[currentIndex + 1];

      if (nextQ) {
        if (nextQ.act !== currentQ.act) {
          soundEngine.playActCompleteChime();
        }
        // Gentle short delay so selection highlight registers cleanly
        setTimeout(() => {
          setCurrentIndex((prev) => Math.min(prev + 1, QUESTIONS.length - 1));
        }, 160);
      } else if (Object.keys(nextAnswers).length === QUESTIONS.length) {
        setTimeout(() => {
          handleFinishQuiz(nextAnswers);
        }, 220);
      }
    },
    [answers, currentIndex, handleFinishQuiz]
  );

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
    setPhase("landing");
  };

  const handleOpenArchive = (kwami: Kwami | null = null) => {
    setArchiveInitialKwami(kwami);
    setArchiveOpen(true);
  };

  const savedAnsweredCount = Object.keys(answers).length;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-amber-50 selection:bg-rose-500/40 selection:text-white">
      {/* Persistent 3D Miracle Box Stage (with Performance Mode & SSR Fallback) */}
      <MiracleBoxStage
        performanceMode={performanceMode}
        phase={phase}
        activeKwami={leadingKwami ?? KWAMI_MAP.tikki}
        progress={progressFraction}
        isGimmi={Boolean(result?.isGimmiUnlocked && (phase === "revealing" || phase === "results"))}
      />

      {/* Subtle Vignette Readability Layer */}
      <div className="pointer-events-none fixed inset-0 -z-[5] bg-gradient-to-b from-[#090510]/65 via-transparent to-[#090510]/85" />

      {/* Top Guardian Sanctuary Navigation Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-amber-400/15 bg-[#0A0612]/65 px-4 py-3 backdrop-blur-md sm:px-8">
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
            <div className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-amber-300/65">
              Parisian Guardian Sanctuary
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleOpenArchive(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/20 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden sm:inline">Kwami Archive</span>
            <span className="sm:hidden">21</span>
          </button>

          <button
            type="button"
            onClick={() => setPerformanceMode((p) => !p)}
            title="Toggle lightweight Performance Mode for mobile or low-end devices"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              performanceMode
                ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                : "border-white/15 bg-white/5 text-amber-100/75 hover:border-amber-400/40"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {performanceMode ? "Perf Mode: ON" : "3D Mode"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute mystical chimes" : "Mute mystical chimes"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-amber-100/80 transition hover:border-amber-400/45 hover:text-amber-200 cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-rose-300" />
            ) : (
              <Volume2 className="h-4 w-4 text-amber-300" />
            )}
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="relative z-10 flex min-h-[calc(100vh-61px)] flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* LANDING HERO */}
          {phase === "landing" && (
            <motion.section
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 py-12 text-center"
            >
              {/* Spacer to keep the levitating 3D Miracle Box framed cleanly */}
              <div className="h-28 sm:h-40" />

              <div className="rounded-3xl border border-amber-400/30 bg-[#100818]/75 p-6 sm:p-10 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200">
                  <Sparkles className="h-3.5 w-3.5 text-rose-400" />
                  21 Canon Kwamis • 50-Question Soul Resonance
                </div>

                <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(230,30,58,0.35)]">
                  Miraculous: Kwami Resonance
                </h1>
                <p className="mt-2 font-serif text-lg sm:text-xl text-amber-300">
                  Which Kwami Are You?
                </p>

                <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-amber-50/80">
                  Step inside the Parisian Guardian Sanctuary and unlock the
                  Chinese Miracle Box. Answer 50 story-driven scenarios across
                  five Acts to measure your 8-axis spirit geometry—discovering
                  your true Kwami bond, rare Miraculous Unifications, or even
                  the secret Cosmic Fusion of{" "}
                  <span className="font-semibold text-fuchsia-300">Gimmi</span>.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleOpenMiracleBox(false)}
                    className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#E61E3A] to-[#B91C1C] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_0_35px_rgba(230,30,58,0.55)] ring-1 ring-amber-300/60 transition hover:scale-[1.02] hover:brightness-110 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-amber-200 transition group-hover:rotate-12" />
                    Open the Miracle Box
                  </button>

                  {hasSavedProgress && savedAnsweredCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleOpenMiracleBox(true)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/45 bg-amber-400/15 px-6 py-4 text-xs font-bold uppercase tracking-wider text-amber-100 transition hover:bg-amber-400/25 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Resume ({savedAnsweredCount}/50)
                    </button>
                  )}
                </div>

                <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center text-xs text-amber-100/70">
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
              className="mx-auto flex flex-col items-center px-4 text-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl border border-amber-400/40 bg-black/55 px-8 py-6 backdrop-blur-lg"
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
              className="w-full py-4"
            >
              <QuizView
                currentIndex={currentIndex}
                answers={answers}
                leadingKwami={leadingKwami}
                onSelectAnswer={handleSelectAnswer}
                onBack={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                onNext={() =>
                  setCurrentIndex((prev) =>
                    Math.min(QUESTIONS.length - 1, prev + 1)
                  )
                }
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
              className="mx-auto flex flex-col items-center px-4 text-center"
            >
              <motion.div
                initial={{ scale: 0.82, opacity: 0 }}
                animate={{ scale: 1.04, opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="rounded-3xl border border-amber-300/50 bg-[#100818]/75 px-10 py-8 backdrop-blur-xl shadow-[0_0_80px_rgba(245,208,97,0.35)]"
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
              className="w-full py-6"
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

      {/* Quick Reset Button when inside quiz if user wants a fresh start */}
      {phase === "quiz" && savedAnsweredCount > 0 && (
        <div className="fixed bottom-4 right-4 z-20">
          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 text-[11px] font-semibold text-amber-100/70 backdrop-blur-md transition hover:border-rose-400/50 hover:text-rose-200 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Restart
          </button>
        </div>
      )}

      {/* Miracle Box Compendium Modal (All 21 Kwamis) */}
      <KwamiArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        initialKwami={archiveInitialKwami}
      />
    </div>
  );
}
