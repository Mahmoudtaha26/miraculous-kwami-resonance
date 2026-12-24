"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { QUESTIONS, QUIZ_ACTS } from "@/data/questions";
import type { Kwami } from "@/types/miraculous";
import type { AnswerMap } from "@/lib/scoring";

interface QuizViewProps {
  currentIndex: number;
  answers: AnswerMap;
  leadingKwami: Kwami;
  onSelectAnswer: (questionId: number, label: "A" | "B" | "C" | "D") => void;
  onBack: () => void;
  onNext: () => void;
  onFinish: () => void;
}

const OPTION_KEYS: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

export function QuizView({
  currentIndex,
  answers,
  leadingKwami,
  onSelectAnswer,
  onBack,
  onNext,
  onFinish,
}: QuizViewProps) {
  const question = QUESTIONS[currentIndex];
  const selectedLabel = answers[question.id];
  const answeredCount = Object.keys(answers).length;
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const allAnswered = answeredCount === QUESTIONS.length;
  const currentAct = QUIZ_ACTS.find((a) => a.act === question.act)!;

  // Keyboard shortcuts: A / B / C / D to answer, Backspace / ArrowLeft to go back
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key.toUpperCase();
      if (OPTION_KEYS.includes(key as "A" | "B" | "C" | "D")) {
        e.preventDefault();
        onSelectAnswer(question.id, key as "A" | "B" | "C" | "D");
      } else if (e.key === "Backspace" || e.key === "ArrowLeft") {
        if (currentIndex > 0) {
          e.preventDefault();
          onBack();
        }
      } else if (e.key === "ArrowRight" && selectedLabel) {
        e.preventDefault();
        if (isLastQuestion && allAnswered) {
          onFinish();
        } else if (!isLastQuestion) {
          onNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    question.id,
    currentIndex,
    selectedLabel,
    isLastQuestion,
    allAnswered,
    onSelectAnswer,
    onBack,
    onNext,
    onFinish,
  ]);

  const percentComplete = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 pb-16 pt-2 pointer-events-none">
      {/* 5-Act Progress Header */}
      <div className="pointer-events-auto rounded-2xl border border-amber-300/30 bg-[#120e1f]/55 p-4 backdrop-blur-md shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 font-bold uppercase tracking-wider text-amber-200">
              Act {currentAct.act} of 5
            </span>
            <span className="font-serif text-sm font-semibold text-amber-50">
              {currentAct.title}
            </span>
          </div>
          <div className="flex items-center gap-3 text-amber-100/75">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px]">
              <span
                className="h-2 w-2 rounded-full transition-colors duration-700"
                style={{
                  backgroundColor: leadingKwami.colors.primary,
                  boxShadow: `0 0 10px ${leadingKwami.colors.glow}`,
                }}
              />
              Aura Shifting
            </span>
            <span className="font-mono font-semibold text-amber-200">
              Q{question.id} / {QUESTIONS.length}
            </span>
          </div>
        </div>

        {/* Continuous Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            initial={false}
            animate={{ width: `${percentComplete}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{
              background: `linear-gradient(90deg, #D4AF37, ${leadingKwami.colors.primary})`,
              boxShadow: `0 0 14px ${leadingKwami.colors.glow}`,
            }}
          />
        </div>

        {/* 5 Act Segmented Pills */}
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {QUIZ_ACTS.map((act) => {
            const isCurrent = act.act === question.act;
            const isDone = act.act < question.act;
            return (
              <div
                key={act.act}
                className={`rounded-lg px-2 py-1 text-center text-[10px] font-semibold transition ${
                  isCurrent
                    ? "border border-amber-400/50 bg-amber-400/15 text-amber-200"
                    : isDone
                      ? "bg-emerald-500/15 text-emerald-200/80"
                      : "bg-white/[0.04] text-amber-100/40"
                }`}
              >
                <span className="hidden sm:inline">Act {act.act} · </span>
                {act.range}
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.99 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="pointer-events-auto rounded-3xl border border-amber-300/35 bg-[#120e1f]/55 p-6 sm:p-7 backdrop-blur-md shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
        >
          {question.flavor && (
            <p className="mb-2 text-xs italic tracking-wide text-amber-300/80">
              ✦ {question.flavor}
            </p>
          )}
          <h2 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-white">
            {question.prompt}
          </h2>

          <div className="mt-6 grid gap-3">
            {question.options.map((opt) => {
              const isSelected = selectedLabel === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onSelectAnswer(question.id, opt.label)}
                  className={`group relative flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-amber-300 bg-amber-400/25 shadow-[0_0_24px_rgba(245,208,97,0.28)]"
                      : "border-white/15 bg-[#0e0a1a]/45 hover:border-amber-300/60 hover:bg-[#19122b]/65"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                      isSelected
                        ? "border-amber-200 bg-amber-300 text-[#120919]"
                        : "border-amber-400/35 bg-black/40 text-amber-200 group-hover:border-amber-300"
                    }`}
                  >
                    {opt.label}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-relaxed text-amber-50/92">
                    {opt.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onBack}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-amber-100/80 transition hover:border-amber-400/40 hover:text-amber-200 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            <span className="hidden sm:inline text-[11px] text-amber-100/45">
              Shortcuts: <kbd className="rounded bg-white/10 px-1.5 py-0.5">A</kbd>–
              <kbd className="rounded bg-white/10 px-1.5 py-0.5">D</kbd> to answer ·{" "}
              <kbd className="rounded bg-white/10 px-1.5 py-0.5">Backspace</kbd> back
            </span>

            {isLastQuestion ? (
              <button
                type="button"
                onClick={onFinish}
                disabled={!allAnswered}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(230,30,58,0.45)] transition hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Reveal My Kwami
              </button>
            ) : (
              <button
                type="button"
                onClick={onNext}
                disabled={!selectedLabel}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/25 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
