"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Crown,
  Search,
  Sparkles,
  Utensils,
  Wand2,
  X,
} from "lucide-react";
import { KWAMIS } from "@/data/kwamis";
import type { Kwami, KwamiTier } from "@/types/miraculous";
import { KwamiEmblem } from "./KwamiEmblem";

interface KwamiArchiveModalProps {
  open: boolean;
  onClose: () => void;
  initialKwami?: Kwami | null;
}

const TIER_FILTERS: { key: "all" | KwamiTier; label: string }[] = [
  { key: "all", label: "All (21)" },
  { key: "top-tier", label: "Top Tier (7)" },
  { key: "zodiac", label: "Zodiac (12)" },
  { key: "native-american", label: "Native American (1)" },
  { key: "cosmic-fusion", label: "Cosmic Fusion (1)" },
];

export function KwamiArchiveModal({
  open,
  onClose,
  initialKwami = null,
}: KwamiArchiveModalProps) {
  const [tierFilter, setTierFilter] = useState<"all" | KwamiTier>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Kwami | null>(initialKwami);

  React.useEffect(() => {
    if (open) {
      setSelected(initialKwami);
    }
  }, [open, initialKwami]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KWAMIS.filter((k) => {
      if (tierFilter !== "all" && k.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        k.name.toLowerCase().includes(q) ||
        k.concept.toLowerCase().includes(q) ||
        k.animal.toLowerCase().includes(q) ||
        k.superpowerName.toLowerCase().includes(q) ||
        k.canonHolders.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [tierFilter, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-amber-400/30 bg-[#100916]/95 shadow-[0_0_80px_rgba(212,175,55,0.18)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-amber-400/20 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-amber-100">
                    Miracle Box Compendium — Kwami Archive
                  </h2>
                  <p className="text-xs text-amber-100/60">
                    All 21 wiki-verified canon Kwamis across Chinese, Native
                    American &amp; Cosmic tiers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-amber-100/70 transition hover:border-amber-400/40 hover:text-amber-200 cursor-pointer"
                aria-label="Close Kwami Archive"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Filters & Search */}
            {!selected && (
              <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div className="flex flex-wrap gap-1.5">
                  {TIER_FILTERS.map((f) => {
                    const active = tierFilter === f.key;
                    return (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setTierFilter(f.key)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? "border border-amber-300/60 bg-amber-400/20 text-amber-200"
                            : "border border-white/10 bg-white/5 text-amber-100/65 hover:border-amber-400/30 hover:text-amber-100"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full sm:w-60">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-200/50" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Kwami, power, holder..."
                    className="w-full rounded-xl border border-white/15 bg-black/40 py-2 pl-9 pr-3 text-xs text-amber-50 placeholder:text-amber-100/40 focus:border-amber-400/60 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {selected ? (
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20 cursor-pointer"
                  >
                    ← Back to all 21 Kwamis
                  </button>

                  <div
                    className="rounded-2xl border p-5 sm:p-6"
                    style={{
                      borderColor: `${selected.colors.primary}55`,
                      background: `linear-gradient(135deg, ${selected.colors.primary}1F 0%, rgba(15,10,22,0.92) 60%)`,
                    }}
                  >
                    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                      <KwamiEmblem kwami={selected} size={112} className="shrink-0" />
                      <div className="flex-1 text-center sm:text-left">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-black/40 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                          <Crown className="h-3 w-3" />
                          {selected.miracleBox}
                        </div>
                        <h3 className="mt-2 font-serif text-3xl font-bold text-white">
                          {selected.name}
                        </h3>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: selected.colors.accent }}
                        >
                          {selected.title} • {selected.animal}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-amber-50/85">
                          {selected.bio}
                        </p>
                        <blockquote className="mt-3 border-l-2 border-amber-400/60 pl-3 text-xs italic text-amber-200/90">
                          “{selected.quote}”
                        </blockquote>
                      </div>
                    </div>
                  </div>

                  {/* Wiki-Verified Lore Grid */}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Miraculous Jewel &amp; Invocations
                      </div>
                      <dl className="mt-2.5 space-y-2 text-xs text-amber-50/85">
                        <div>
                          <dt className="text-amber-200/60">Jewel:</dt>
                          <dd className="font-medium">{selected.miraculousJewel}</dd>
                        </div>
                        <div>
                          <dt className="text-amber-200/60">
                            Transformation (Hero):
                          </dt>
                          <dd className="font-semibold text-amber-200">
                            {selected.transformationPhrase}
                          </dd>
                        </div>
                        {selected.villainTransformationPhrase && (
                          <div>
                            <dt className="text-amber-200/60">
                              Transformation (Villain):
                            </dt>
                            <dd className="font-semibold text-rose-300">
                              {selected.villainTransformationPhrase}
                            </dd>
                          </div>
                        )}
                        <div>
                          <dt className="text-amber-200/60">Detransformation:</dt>
                          <dd className="font-medium">
                            {selected.detransformationPhrase}
                            {selected.villainDetransformationPhrase
                              ? ` / ${selected.villainDetransformationPhrase}`
                              : ""}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <Wand2 className="h-3.5 w-3.5" />
                        Superpower: {selected.superpowerName}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-amber-50/85">
                        {selected.superpowerMechanics}
                      </p>
                      <div className="mt-3 border-t border-white/10 pt-2.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                          <Utensils className="h-3 w-3" />
                          Favorite Treat
                        </div>
                        <p className="mt-1 text-xs text-amber-50/85">
                          {selected.favoriteTreat}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        Personality &amp; Speech Quirks
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selected.personalityTraits.map((trait) => (
                          <span
                            key={trait}
                            className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-100"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-amber-50/80">
                        {selected.speechQuirks}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                        Notable Canon Holders
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-amber-50/85">
                        {selected.canonHolders.map((holder) => (
                          <li key={holder} className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: selected.colors.primary }}
                            />
                            {holder}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((kwami) => (
                    <button
                      key={kwami.id}
                      type="button"
                      onClick={() => setSelected(kwami)}
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition hover:-translate-y-0.5 hover:border-amber-400/45 hover:bg-white/[0.07] cursor-pointer"
                    >
                      <KwamiEmblem kwami={kwami} size={60} className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate font-serif text-base font-bold text-white group-hover:text-amber-200">
                            {kwami.name}
                          </h3>
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: kwami.colors.primary,
                              boxShadow: `0 0 10px ${kwami.colors.glow}`,
                            }}
                          />
                        </div>
                        <p className="truncate text-xs text-amber-200/80">
                          {kwami.concept} • {kwami.animal}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-amber-100/50">
                          {kwami.superpowerName}
                        </p>
                      </div>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="col-span-full py-12 text-center text-sm text-amber-100/60">
                      No Kwamis match &ldquo;{query}&rdquo;.
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
