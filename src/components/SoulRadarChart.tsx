"use client";

import React, { useState } from "react";
import { TRAIT_AXES } from "@/data/kwamis";
import type { Kwami, TraitVector } from "@/types/miraculous";

interface SoulRadarChartProps {
  userVector: TraitVector;
  kwami: Kwami;
}

export function SoulRadarChart({ userVector, kwami }: SoulRadarChartProps) {
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  const size = 360;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 118;
  const levels = [2, 4, 6, 8, 10];
  const count = TRAIT_AXES.length;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (Math.max(0, Math.min(10, value)) / 10) * maxRadius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const toPolygonPoints = (vec: TraitVector) =>
    TRAIT_AXES.map((axis, idx) => {
      const pt = getPoint(idx, vec[axis.key]);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(" ");

  const activeAxisInfo =
    hoveredAxis !== null ? TRAIT_AXES[hoveredAxis] : null;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[380px]">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-auto overflow-visible select-none"
          role="img"
          aria-label={`8-Axis Soul Radar Chart comparing your resonance with ${kwami.name}`}
        >
          <defs>
            <radialGradient id="radar-user-fill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5D061" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.12" />
            </radialGradient>
            <radialGradient id="radar-kwami-fill" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={kwami.colors.primary}
                stopOpacity="0.45"
              />
              <stop
                offset="100%"
                stopColor={kwami.colors.accent}
                stopOpacity="0.14"
              />
            </radialGradient>
          </defs>

          {/* Concentric octagonal web rings */}
          {levels.map((lvl) => {
            const pts = TRAIT_AXES.map((_, idx) => {
              const p = getPoint(idx, lvl);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            }).join(" ");
            return (
              <polygon
                key={lvl}
                points={pts}
                fill="none"
                stroke="rgba(212,175,55,0.18)"
                strokeWidth={lvl === 10 ? 1.4 : 0.9}
                strokeDasharray={lvl === 10 ? undefined : "3 3"}
              />
            );
          })}

          {/* Spokes */}
          {TRAIT_AXES.map((axis, idx) => {
            const outer = getPoint(idx, 10);
            const isHovered = hoveredAxis === idx;
            return (
              <line
                key={axis.key}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke={
                  isHovered
                    ? "rgba(255,215,102,0.8)"
                    : "rgba(212,175,55,0.22)"
                }
                strokeWidth={isHovered ? 1.8 : 1}
              />
            );
          })}

          {/* Matched Kwami Target Polygon */}
          <polygon
            points={toPolygonPoints(kwami.targetVector)}
            fill="url(#radar-kwami-fill)"
            stroke={kwami.colors.primary}
            strokeWidth="2.2"
            strokeDasharray="5 3"
          />

          {/* User Soul Polygon */}
          <polygon
            points={toPolygonPoints(userVector)}
            fill="url(#radar-user-fill)"
            stroke="#F5D061"
            strokeWidth="2.4"
          />

          {/* Interactive Vertices & Axis Labels */}
          {TRAIT_AXES.map((axis, idx) => {
            const userPt = getPoint(idx, userVector[axis.key]);
            const kwamiPt = getPoint(idx, kwami.targetVector[axis.key]);
            const labelPt = getPoint(idx, 12.6);
            const isHovered = hoveredAxis === idx;

            return (
              <g
                key={axis.key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredAxis(idx)}
                onMouseLeave={() => setHoveredAxis(null)}
                onClick={() =>
                  setHoveredAxis((prev) => (prev === idx ? null : idx))
                }
              >
                <circle
                  cx={kwamiPt.x}
                  cy={kwamiPt.y}
                  r={isHovered ? 5.5 : 3.8}
                  fill={kwami.colors.primary}
                  stroke="#0C0914"
                  strokeWidth="1.5"
                />
                <circle
                  cx={userPt.x}
                  cy={userPt.y}
                  r={isHovered ? 6 : 4.2}
                  fill="#F5D061"
                  stroke="#0C0914"
                  strokeWidth="1.5"
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={isHovered ? "#FFF4C2" : "#D8CFC0"}
                  fontSize={isHovered ? "11.5" : "10.5"}
                  fontWeight={isHovered ? "700" : "600"}
                  className="tracking-wide uppercase"
                >
                  {axis.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-5 text-xs text-amber-100/80">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_8px_#f5d061]" />
          Your Soul Profile
        </span>
        <span className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-white/40"
            style={{ backgroundColor: kwami.colors.primary }}
          />
          {kwami.name}&apos;s Canon Archetype
        </span>
      </div>

      {/* Hover / Tap Axis Inspector */}
      <div className="mt-3 min-h-[58px] w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-2.5 text-center text-xs transition-all">
        {activeAxisInfo ? (
          <div>
            <div className="font-semibold tracking-wider text-amber-200 uppercase">
              {activeAxisInfo.label}: {activeAxisInfo.lowLabel} ↔{" "}
              {activeAxisInfo.highLabel}
            </div>
            <div className="mt-1 flex items-center justify-center gap-5 text-amber-50/90">
              <span>
                You:{" "}
                <strong className="text-amber-300">
                  {userVector[activeAxisInfo.key].toFixed(1)}/10
                </strong>
              </span>
              <span>
                {kwami.name}:{" "}
                <strong style={{ color: kwami.colors.accent }}>
                  {kwami.targetVector[activeAxisInfo.key].toFixed(1)}/10
                </strong>
              </span>
            </div>
          </div>
        ) : (
          <p className="text-amber-100/60 leading-relaxed pt-1">
            Hover or tap any axis on the radar chart to inspect how your spirit
            aligns with {kwami.name}&apos;s canon traits.
          </p>
        )}
      </div>
    </div>
  );
}
