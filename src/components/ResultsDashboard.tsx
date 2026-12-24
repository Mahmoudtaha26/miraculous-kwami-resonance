"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Check,
  Crown,
  Download,
  RotateCcw,
  Share2,
  Sparkles,
  Utensils,
  Wand2,
} from "lucide-react";
import type { Kwami, QuizResult } from "@/types/miraculous";
import { downloadGuardianCardPng } from "@/lib/exportCard";
import { KwamiEmblem } from "./KwamiEmblem";
import { SoulRadarChart } from "./SoulRadarChart";

interface ResultsDashboardProps {
  result: QuizResult;
  onRetake: () => void;
  onOpenArchive: (kwami?: Kwami | null) => void;
}

export function ResultsDashboard({
  result,
  onRetake,
  onOpenArchive,
}: ResultsDashboardProps) {
  const [copied, setCopied] = useState(false);
  const { primary, runnerUps, userVector, isGimmiUnlocked, gimmiReason, unification } =
    result;
  const kwami = primary.kwami;

  const handleShare = async () => {
    const shareText = `I opened the Miracle Box and resonated with ${kwami.name} (${kwami.title}) — ${primary.resonancePercent.toFixed(0)}% Resonance!${
      unification ? ` Unlocked: ${unification.fusedConcept}!` : ""
    }`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Miraculous: Kwami Resonance",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard if user cancels or share fails
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-20 pt-4 pointer-events-none"
    >
      {/* Cosmic Fusion Special Banner (Gimmi Only) */}
      {isGimmiUnlocked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="pointer-events-auto rounded-3xl border border-fuchsia-400/50 bg-gradient-to-r from-[#FF2E63]/25 via-purple-900/55 to-[#08D9D6]/25 p-5 text-center backdrop-blur-md shadow-[0_0_55px_rgba(232,121,249,0.3)]"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-black/50 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
            Rare Cosmic Fusion Unlocked — Creation + Destruction
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          </div>
          <p className="mt-2.5 text-sm text-amber-50/90">{gimmiReason}</p>
        </motion.div>
      )}

      {/* Primary Kwami Reveal Card */}
      <div
        className="pointer-events-auto relative overflow-hidden rounded-3xl border p-6 sm:p-9 backdrop-blur-md shadow-[0_25px_90px_rgba(0,0,0,0.55)]"
        style={{
          borderColor: `${kwami.colors.primary}66`,
          background: isGimmiUnlocked
            ? "linear-gradient(145deg, rgba(255,46,99,0.2) 0%, rgba(18,14,31,0.68) 48%, rgba(8,217,214,0.2) 100%)"
            : `linear-gradient(145deg, ${kwami.colors.primary}26 0%, rgba(18,14,31,0.68) 55%, ${kwami.colors.secondary}44 100%)`,
        }}
      >
        {/* Top Row: Emblem + Identity */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          <div className="relative flex flex-col items-center">
            <div
              className="rounded-3xl p-2"
              style={{
                boxShadow: `0 0 45px ${kwami.colors.glow}55`,
              }}
            >
              <KwamiEmblem kwami={kwami} size={136} />
            </div>
            <div
              className="mt-3 rounded-full border px-4 py-1 text-sm font-bold tracking-wide"
              style={{
                borderColor: `${kwami.colors.accent}88`,
                backgroundColor: "rgba(10,6,18,0.75)",
                color: kwami.colors.accent,
              }}
            >
              {primary.resonancePercent.toFixed(0)}% Resonance
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-200">
              <Crown className="h-3.5 w-3.5" />
              {kwami.miracleBox}
            </div>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {kwami.name}
            </h1>
            <p
              className="mt-1 text-base sm:text-lg font-semibold"
              style={{ color: kwami.colors.accent }}
            >
              {kwami.title} • {kwami.animal}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-amber-50/90">
              {kwami.bio}
            </p>

            <blockquote className="mt-4 rounded-2xl border border-amber-400/25 bg-black/35 px-4 py-3 text-sm italic text-amber-200/95">
              “{kwami.quote}”
            </blockquote>

            <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
              {kwami.personalityTraits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-amber-100"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Lore Specs Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Miraculous Jewel
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">
              {kwami.miraculousJewel}
            </p>
            <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
              Concept
            </div>
            <p className="mt-0.5 text-xs text-amber-100/80">{kwami.concept}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Transformation Phrase
            </div>
            <p className="mt-1.5 text-sm font-semibold text-amber-200">
              “{kwami.transformationPhrase}”
            </p>
            {kwami.villainTransformationPhrase && (
              <p className="mt-1 text-xs text-rose-300">
                Dark: “{kwami.villainTransformationPhrase}”
              </p>
            )}
            <div className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
              Detransformation
            </div>
            <p className="mt-0.5 text-xs text-amber-100/80">
              {kwami.detransformationPhrase}
              {kwami.villainDetransformationPhrase
                ? ` / ${kwami.villainDetransformationPhrase}`
                : ""}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Wand2 className="h-3.5 w-3.5" />
              Superpower: {kwami.superpowerName}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-amber-50/85">
              {kwami.superpowerMechanics}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Utensils className="h-3.5 w-3.5" />
              Favorite Treat
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">
              {kwami.favoriteTreat}
            </p>
            <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-amber-300/80">
              Canon Holders
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-amber-100/80">
              {kwami.canonHolders.join(" • ")}
            </p>
          </div>
        </div>

        {/* Speech Quirks Footer */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-amber-100/80">
          <strong className="text-amber-200 uppercase tracking-wider">
            Canon Speech &amp; Mannerisms:
          </strong>{" "}
          {kwami.speechQuirks}
        </div>
      </div>

      {/* Miraculous Unification Card (Triggered when #1 and #2 are within 8%) */}
      {unification && (
        <div className="pointer-events-auto rounded-3xl border border-amber-300/45 bg-gradient-to-r from-amber-500/18 via-[#120e1f]/65 to-rose-500/18 p-6 backdrop-blur-md shadow-[0_0_40px_rgba(212,175,55,0.18)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-200">
                <Sparkles className="h-3.5 w-3.5" />
                Miraculous Unification Unlocked ({unification.deltaPercent}% Spread)
              </div>
              <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                {unification.fusedConcept}
              </h2>
              <p className="text-xs font-semibold text-amber-300">
                {unification.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <KwamiEmblem kwami={unification.kwamiA} size={58} />
              <span className="font-serif text-xl font-bold text-amber-300">×</span>
              <KwamiEmblem kwami={unification.kwamiB} size={58} />
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-amber-50/90">
            {unification.lore}
          </p>
        </div>
      )}

      {/* 8-Axis Soul Radar + Top Runner-Ups Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Soul Radar Chart Card */}
        <div className="pointer-events-auto rounded-3xl border border-amber-300/30 bg-[#120e1f]/60 p-6 backdrop-blur-md">
          <h2 className="font-serif text-xl font-bold text-amber-100">
            8-Axis Soul Resonance Radar
          </h2>
          <p className="mt-1 text-xs text-amber-100/60">
            Comparing your 50-question spirit geometry against {kwami.name}&apos;s
            canon archetype
          </p>
          <div className="mt-4">
            <SoulRadarChart userVector={userVector} kwami={kwami} />
          </div>
        </div>

        {/* Runner-Ups & Actions */}
        <div className="pointer-events-auto flex flex-col justify-between gap-6 rounded-3xl border border-amber-300/30 bg-[#120e1f]/60 p-6 backdrop-blur-md">
          <div>
            <h2 className="font-serif text-xl font-bold text-amber-100">
              Closest Secondary Resonances
            </h2>
            <p className="mt-1 text-xs text-amber-100/60">
              Click any runner-up to inspect their complete wiki-verified lore
            </p>

            <div className="mt-5 space-y-4">
              {runnerUps.map((entry, idx) => (
                <button
                  key={entry.kwami.id}
                  type="button"
                  onClick={() => onOpenArchive(entry.kwami)}
                  className="group w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-amber-400/45 hover:bg-white/[0.07] cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <KwamiEmblem
                      kwami={entry.kwami}
                      size={52}
                      className="shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-base font-bold text-white group-hover:text-amber-200">
                          #{idx + 2} {entry.kwami.name}
                        </span>
                        <span
                          className="font-mono text-sm font-bold"
                          style={{ color: entry.kwami.colors.accent }}
                        >
                          {entry.resonancePercent.toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-xs text-amber-100/65">
                        {entry.kwami.concept} • {entry.kwami.superpowerName}
                      </p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${entry.resonancePercent}%`,
                            backgroundColor: entry.kwami.colors.primary,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => downloadGuardianCardPng(result)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#140B1A] shadow-[0_0_24px_rgba(245,208,97,0.3)] transition hover:brightness-110 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Guardian Card
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/15 px-4 py-3 text-xs font-bold uppercase tracking-wider text-amber-100 transition hover:bg-amber-400/25 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-300" />
                  Copied Summary!
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  Share Result
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenArchive(null)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-bold uppercase tracking-wider text-amber-100 transition hover:border-amber-400/45 hover:bg-white/[0.1] cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Kwami Archive (21)
            </button>

            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-400/35 bg-rose-500/15 px-4 py-3 text-xs font-bold uppercase tracking-wider text-rose-100 transition hover:bg-rose-500/25 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
