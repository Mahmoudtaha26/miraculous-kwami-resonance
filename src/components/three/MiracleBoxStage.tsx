"use client";

import React, { Component, Suspense, useEffect, useState } from "react";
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
  errorMessage,
}: {
  primary?: string;
  accent?: string;
  secondary?: string;
  errorMessage?: string | null;
}) {
  return (
    <div
      className="fixed inset-0 w-screen h-screen z-0 overflow-hidden pointer-events-none transition-colors duration-1000"
      style={{
        background: `radial-gradient(circle at 50% 38%, ${primary}38 0%, ${secondary}99 45%, #070510 100%)`,
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <svg
          viewBox="0 0 600 600"
          className="w-[min(86vw,640px)] h-[min(86vw,640px)] animate-[spin_90s_linear_infinite]"
        >
          <polygon
            points="190,40 410,40 560,190 560,410 410,560 190,560 40,410 40,190"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.8"
            strokeDasharray="6 6"
          />
          <polygon
            points="220,95 380,95 505,220 505,380 380,505 220,505 95,380 95,220"
            fill="none"
            stroke={accent}
            strokeWidth="1.4"
          />
          <circle
            cx="300"
            cy="300"
            r="140"
            fill="none"
            stroke={primary}
            strokeWidth="1.5"
            strokeOpacity="0.75"
          />
        </svg>
      </div>
      {errorMessage && (
        <div className="fixed bottom-3 left-3 z-50 rounded-lg border border-amber-400/40 bg-black/75 px-3 py-1.5 text-[11px] text-amber-200">
          3D Fallback Active: {errorMessage}
        </div>
      )}
    </div>
  );
}

interface ErrorBoundaryProps {
  onError: (msg: string) => void;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  { hasError: boolean }
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("[MiracleBoxStage WebGL Error]", error);
    this.props.onError(error.message || "WebGL renderer error");
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface MiracleBoxStageProps
  extends Omit<MiracleBoxSceneProps, "onWebGLError"> {
  is3DEnabled: boolean;
}

export function MiracleBoxStage({
  is3DEnabled,
  phase,
  activeKwami,
  topTwoKwamiIds,
  surgingKwamiIds,
  progress,
  isGimmi,
  pulseKey,
  pulseColor,
}: MiracleBoxStageProps) {
  const [webglError, setWebglError] = useState<string | null>(null);

  useEffect(() => {
    if (!is3DEnabled) return;
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        const msg = "WebGL is unavailable in this browser.";
        console.error("[MiracleBoxStage]", msg);
        setWebglError(msg);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "WebGL check failed";
      console.error("[MiracleBoxStage]", msg);
      setWebglError(msg);
    }
  }, [is3DEnabled]);

  const fallbackNode = (
    <SanctuaryFallback
      primary={activeKwami.colors.primary}
      accent={activeKwami.colors.accent}
      secondary={activeKwami.colors.secondary}
      errorMessage={webglError}
    />
  );

  if (!is3DEnabled || webglError) {
    return fallbackNode;
  }

  return (
    <WebGLErrorBoundary
      onError={(msg) => setWebglError(msg)}
      fallback={fallbackNode}
    >
      <Suspense fallback={fallbackNode}>
        <MiracleBoxScene
          phase={phase}
          activeKwami={activeKwami}
          topTwoKwamiIds={topTwoKwamiIds}
          surgingKwamiIds={surgingKwamiIds}
          progress={progress}
          isGimmi={isGimmi}
          pulseKey={pulseKey}
          pulseColor={pulseColor}
          onWebGLError={(msg) => setWebglError(msg)}
        />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
