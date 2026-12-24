"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import type { MiracleBoxSceneProps } from "./MiracleBoxScene";

const MiracleBoxScene = dynamic(() => import("./MiracleBoxScene"), {
  ssr: false,
  loading: () => <SanctuaryFallback />,
});

function SanctuaryFallback({
  primary = "#E61E3A",
  accent = "#F5D061",
  secondary = "#1A0D18",
}: {
  primary?: string;
  accent?: string;
  secondary?: string;
}) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-1000"
      style={{
        background: `radial-gradient(circle at 50% 38%, ${primary}2E 0%, ${secondary}99 42%, #090510 100%)`,
      }}
    >
      {/* Lightweight Guardian Octagon Constellation for Performance Mode & SSR */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <svg
          viewBox="0 0 600 600"
          className="w-[min(86vw,640px)] h-[min(86vw,640px)] animate-[spin_90s_linear_infinite]"
        >
          <polygon
            points="190,40 410,40 560,190 560,410 410,560 190,560 40,410 40,190"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <polygon
            points="220,95 380,95 505,220 505,380 380,505 220,505 95,380 95,220"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
          />
          <circle
            cx="300"
            cy="300"
            r="140"
            fill="none"
            stroke={primary}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>
      </div>
    </div>
  );
}

interface MiracleBoxStageProps extends MiracleBoxSceneProps {
  performanceMode: boolean;
}

export function MiracleBoxStage({
  performanceMode,
  phase,
  activeKwami,
  progress,
  isGimmi,
}: MiracleBoxStageProps) {
  if (performanceMode) {
    return (
      <SanctuaryFallback
        primary={activeKwami.colors.primary}
        accent={activeKwami.colors.accent}
        secondary={activeKwami.colors.secondary}
      />
    );
  }

  return (
    <Suspense
      fallback={
        <SanctuaryFallback
          primary={activeKwami.colors.primary}
          accent={activeKwami.colors.accent}
          secondary={activeKwami.colors.secondary}
        />
      }
    >
      <MiracleBoxScene
        phase={phase}
        activeKwami={activeKwami}
        progress={progress}
        isGimmi={isGimmi}
      />
    </Suspense>
  );
}
