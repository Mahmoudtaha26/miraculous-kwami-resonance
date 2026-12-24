"use client";

import { TRAIT_AXES } from "@/data/kwamis";
import type { QuizResult } from "@/types/miraculous";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a high-resolution (1200x1600) collector-grade PNG Guardian Card
 * directly on an HTML5 canvas so it works reliably across all browsers and Tailwind v4.
 */
export function downloadGuardianCardPng(result: QuizResult) {
  const { primary, userVector, unification, isGimmiUnlocked } = result;
  const kwami = primary.kwami;

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // 1. Deep Parisian Lacquer Backdrop
  const bg = ctx.createRadialGradient(
    width / 2,
    420,
    80,
    width / 2,
    height / 2,
    1100
  );
  bg.addColorStop(0, isGimmiUnlocked ? "#3B0764" : "#241118");
  bg.addColorStop(0.55, "#110B18");
  bg.addColorStop(1, "#07050B");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle Kwami Glow Aura
  const aura = ctx.createRadialGradient(width / 2, 390, 20, width / 2, 390, 420);
  aura.addColorStop(0, `${kwami.colors.primary}66`);
  aura.addColorStop(0.5, `${kwami.colors.secondary}22`);
  aura.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, width, 900);

  // 2. Ornate Gold Lacquer Border
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  // Corner Octagonal Filigree Dots
  const corners = [
    [52, 52],
    [width - 52, 52],
    [52, height - 52],
    [width - 52, height - 52],
  ];
  ctx.fillStyle = "#F5D061";
  for (const [x, y] of corners) {
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Top Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#E8C96D";
  ctx.font = "600 22px Georgia, serif";
  ctx.fillText("MIRACULOUS: KWAMI RESONANCE  •  GUARDIAN ARCHIVE CARD", width / 2, 112);

  ctx.fillStyle = kwami.colors.accent;
  ctx.font = "700 26px system-ui, sans-serif";
  ctx.fillText(
    `${kwami.miracleBox.toUpperCase()}  •  ${primary.resonancePercent.toFixed(0)}% RESONANCE`,
    width / 2,
    158
  );

  // 4. Central Octagonal Medallion
  const cx = width / 2;
  const cy = 365;
  const r = 135;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i - Math.PI / 8;
    const px = cx + r * Math.cos(a);
    const py = cy + r * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const medGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  medGrad.addColorStop(0, kwami.colors.primary);
  medGrad.addColorStop(1, kwami.colors.secondary);
  ctx.fillStyle = medGrad;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#F5D061";
  ctx.stroke();

  // Inner Sacred Ring
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(9, 7, 16, 0.55)";
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = kwami.colors.accent;
  ctx.stroke();

  // Monogram & Concept inside Medallion
  ctx.fillStyle = "#FFFDF5";
  ctx.font = "700 84px Georgia, serif";
  ctx.fillText(kwami.name[0], cx, cy + 20);
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.fillStyle = kwami.colors.accent;
  ctx.fillText(kwami.concept.toUpperCase(), cx, cy + 62);
  ctx.restore();

  // 5. Kwami Name & Title
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 76px Georgia, serif";
  ctx.fillText(kwami.name, width / 2, 580);

  ctx.fillStyle = "#F5D061";
  ctx.font = "600 30px Georgia, serif";
  ctx.fillText(`${kwami.title}  •  ${kwami.animal}`, width / 2, 628);

  // 6. Lore Grid Panel
  const panelX = 92;
  const panelY = 670;
  const panelW = width - 184;
  const panelH = 380;
  ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
  ctx.fillRect(panelX, panelY, panelW, panelH);
  ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(panelX, panelY, panelW, panelH);

  ctx.textAlign = "left";
  const rows: [string, string][] = [
    ["MIRACULOUS JEWEL", kwami.miraculousJewel],
    ["TRANSFORMATION", kwami.transformationPhrase],
    ["SUPERPOWER", kwami.superpowerName],
    ["FAVORITE TREAT", kwami.favoriteTreat],
    ["NOTABLE HOLDERS", kwami.canonHolders.slice(0, 3).join(", ")],
  ];

  let ry = panelY + 54;
  for (const [label, value] of rows) {
    ctx.fillStyle = "#D4AF37";
    ctx.font = "700 18px system-ui, sans-serif";
    ctx.fillText(label, panelX + 36, ry);

    ctx.fillStyle = "#F8F4EC";
    ctx.font = "500 22px system-ui, sans-serif";
    const lines = wrapText(ctx, value, panelW - 310);
    ctx.fillText(lines[0] ?? "", panelX + 275, ry);
    ry += 68;
  }

  // 7. 8-Axis Trait Bars
  ctx.textAlign = "center";
  ctx.fillStyle = "#E8C96D";
  ctx.font = "700 20px system-ui, sans-serif";
  ctx.fillText("8-AXIS SOUL RESONANCE PROFILE", width / 2, 1110);

  const colW = 460;
  const startY = 1152;
  TRAIT_AXES.forEach((axis, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    const x = col === 0 ? 110 : 630;
    const y = startY + row * 56;
    const val = userVector[axis.key];

    ctx.textAlign = "left";
    ctx.fillStyle = "#E6DEC8";
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillText(axis.label.toUpperCase(), x, y);

    ctx.textAlign = "right";
    ctx.fillStyle = "#F5D061";
    ctx.fillText(`${val.toFixed(1)}/10`, x + colW, y);

    // Track
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fillRect(x, y + 10, colW, 12);

    // Fill
    ctx.fillStyle = kwami.colors.primary;
    ctx.fillRect(x, y + 10, (colW * val) / 10, 12);
  });

  // 8. Unification Banner or Quote
  ctx.textAlign = "center";
  if (unification) {
    ctx.fillStyle = "rgba(212, 175, 55, 0.14)";
    ctx.fillRect(92, 1388, width - 184, 92);
    ctx.strokeStyle = "#F5D061";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(92, 1388, width - 184, 92);

    ctx.fillStyle = "#F5D061";
    ctx.font = "700 21px system-ui, sans-serif";
    ctx.fillText(
      `✦ MIRACULOUS UNIFICATION UNLOCKED: ${unification.fusedConcept.toUpperCase()} ✦`,
      width / 2,
      1426
    );
    ctx.fillStyle = "#F5EFE2";
    ctx.font = "italic 20px Georgia, serif";
    ctx.fillText(
      `${unification.kwamiA.name} + ${unification.kwamiB.name} (${unification.deltaPercent}% resonance spread)`,
      width / 2,
      1462
    );
  } else {
    ctx.fillStyle = "#E6DEC8";
    ctx.font = "italic 23px Georgia, serif";
    const quoteLines = wrapText(ctx, `“${kwami.quote}”`, width - 220);
    quoteLines.slice(0, 2).forEach((line, idx) => {
      ctx.fillText(line, width / 2, 1425 + idx * 34);
    });
  }

  // Footer
  ctx.fillStyle = "rgba(232, 201, 109, 0.7)";
  ctx.font = "600 17px system-ui, sans-serif";
  ctx.fillText(
    "MIRACULOUS: KWAMI RESONANCE  •  PARISIAN GUARDIAN SANCTUARY",
    width / 2,
    1526
  );

  // Trigger download
  const link = document.createElement("a");
  link.download = `kwami-resonance-${kwami.id}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
