import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import "katex/dist/katex.min.css";
import { framesOf, type Leccion, type Slide } from "./types";
import { tiempos } from "./tiempos";
import { Diagram } from "./diagrams";
import { Tex } from "./Tex";

const clock = (frame: number) => {
  const s = Math.floor(frame / 30);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const activeStep = (cap: number, index: number, slide: Slide, local: number) => {
  const parts = tiempos[cap]?.[index];
  if (parts) {
    let acc = 0;
    for (let i = 0; i < parts.length; i++) {
      if (local < acc + parts[i]) return i;
      acc += parts[i];
    }
    return parts.length;
  }
  if (slide.kind === "portada") return Math.min(slide.steps.length, Math.floor(local / 42));
  const intro = slide.kind === "ejercicio" ? 84 : 48;
  if (local < intro) return 0;
  return Math.min(slide.steps.length, 1 + Math.floor((local - intro) / 138));
};

export const framesDe = (cap: number, slides: Slide[]): number => {
  const rows = tiempos[cap];
  if (!rows || rows.length !== slides.length) return slides.reduce((n, s) => n + framesOf(s), 0);
  return rows.reduce((n, row) => n + row.reduce((a, b) => a + b, 0), 0);
};

export const Lesson: React.FC<Leccion> = ({ cap, bloque, titulo, slides }) => {
  const frame = useCurrentFrame();
  const rows = tiempos[cap];
  const lengths = slides.map((s, i) => (rows && rows[i] ? rows[i].reduce((a, b) => a + b, 0) : framesOf(s)));
  const total = lengths.reduce((a, b) => a + b, 0);
  let acc = 0;
  let index = slides.length - 1;
  let local = lengths[index];
  for (let i = 0; i < slides.length; i++) {
    if (frame < acc + lengths[i]) {
      index = i;
      local = frame - acc;
      break;
    }
    acc += lengths[i];
  }
  const slide = slides[index];
  const shown = activeStep(cap, index, slide, local);

  return (
    <AbsoluteFill style={{ background: "#070d16", color: "#edf2f8", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        .tex .katex { color: #f4efe4; }
        .tex .katex-display { margin: 0; }
      `}</style>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(900px 480px at 12% 0%, #1a3d62 0%, transparent 60%), radial-gradient(700px 420px at 100% 100%, #14342e 0%, transparent 55%)" }} />
      {slide.kind === "portada" ? (
        <Portada cap={cap} bloque={bloque} titulo={titulo} slide={slide} shown={shown} />
      ) : (
        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%", padding: "28px 36px 22px" }}>
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24 }}>
            <div style={{ color: "#e4c07a", letterSpacing: 1.4, fontSize: 18, fontWeight: 650 }}>
              CAPÍTULO {cap} · {bloque.toUpperCase()}
            </div>
            <div style={{ color: "#93a4b8", fontSize: 18 }}>{clock(frame)} / {clock(total)}</div>
          </header>
          <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", gap: 24, alignItems: "end" }}>
            <div>
              <div style={{ color: "#9be7c4", fontSize: 16, letterSpacing: 0.6 }}>{slide.kicker}</div>
              <h1 style={{ margin: "4px 0 0", fontFamily: "Liberation Serif, serif", fontWeight: 500, fontSize: 40, lineHeight: 1.05 }}>{slide.title}</h1>
            </div>
            <div style={{ color: "#93a4b8", fontSize: 18 }}>{index + 1} / {slides.length}</div>
          </div>
          <div style={{ flex: 1, display: "flex", gap: 28, minHeight: 0, marginTop: 18 }}>
            <div style={{ flex: "1.15", minWidth: 0, borderRadius: 28, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
              <Diagram name={slide.diagram} frame={local} />
            </div>
            <div style={{ flex: "0.85", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {slide.steps.map((step, i) => (
                <div key={i} style={{ opacity: i < shown ? 1 : 0.18, transform: `translateY(${i < shown ? 0 : 8}px)`, transition: "none", background: i === shown - 1 ? "rgba(228,192,122,0.1)" : "rgba(255,255,255,0.03)", border: `1px solid ${i === shown - 1 ? "rgba(228,192,122,0.45)" : "rgba(255,255,255,0.06)"}`, borderRadius: 16, padding: "10px 14px" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 26, height: 26, borderRadius: 13, background: i < shown ? "#e4c07a" : "#243246", color: "#1a1408", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 auto" }}>{i + 1}</div>
                    <div style={{ fontSize: 20, lineHeight: 1.35 }}>{step.text}</div>
                  </div>
                  {step.tex && i < shown ? (
                    <div style={{ marginTop: 6, marginLeft: 36 }}>
                      <Tex tex={step.tex} display size={26} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
          {slide.lead ? (
            <div style={{ marginTop: 14, background: "rgba(255,255,255,0.04)", borderRadius: 16, padding: "12px 16px", fontSize: 22, lineHeight: 1.35 }}>
              <span style={{ color: "#e4c07a", fontWeight: 700, marginRight: 10 }}>{slide.kind === "ejercicio" ? "Enunciado" : "Para qué sirve"}</span>
              {slide.lead}
            </div>
          ) : null}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, display: "flex", gap: 3, padding: "0 8px 0" }}>
        {lengths.map((len, i) => (
          <div key={i} style={{ flex: len, background: i < index ? "#e4c07a" : i === index ? "rgba(228,192,122,0.45)" : "rgba(255,255,255,0.08)", borderRadius: 3 }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Portada: React.FC<{ cap: number; bloque: string; titulo: string; slide: Slide; shown: number }> = ({ cap, bloque, titulo, slide, shown }) => (
  <div style={{ position: "relative", height: "100%", padding: "64px 80px", display: "flex", gap: 40 }}>
    <div style={{ flex: 1.1 }}>
      <div style={{ color: "#9be7c4", letterSpacing: 2, fontSize: 20 }}>{bloque.toUpperCase()}</div>
      <div style={{ fontFamily: "Liberation Serif, serif", fontSize: 168, lineHeight: 0.85, color: "#e4c07a", marginTop: 12 }}>{cap}</div>
      <h1 style={{ margin: "18px 0 0", fontFamily: "Liberation Serif, serif", fontWeight: 500, fontSize: 58, lineHeight: 1.05, maxWidth: 820 }}>{titulo}</h1>
      <p style={{ fontSize: 24, lineHeight: 1.4, color: "#d5deea", maxWidth: 760 }}>{slide.lead}</p>
    </div>
    <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
      {slide.steps.map((step, i) => (
        <div key={i} style={{ opacity: i < shown ? 1 : 0.2, fontSize: 26, lineHeight: 1.3, padding: "12px 0", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <span style={{ color: "#e4c07a", marginRight: 12 }}>0{i + 1}</span>
          {step.text}
        </div>
      ))}
    </div>
  </div>
);
