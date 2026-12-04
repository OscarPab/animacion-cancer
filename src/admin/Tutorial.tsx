import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Phone } from "./Phone";
import type { Capitulo } from "./guion";

export const Tutorial: React.FC<{ cap: Capitulo; frames: number[] }> = ({ cap, frames }) => {
  const frame = useCurrentFrame();
  const total = frames.reduce((a, b) => a + b, 0);
  let acc = 0;
  let index = frames.length - 1;
  let local = 0;
  for (let i = 0; i < frames.length; i++) {
    if (frame < acc + frames[i]) {
      index = i;
      local = frame - acc;
      break;
    }
    acc += frames[i];
  }
  const paso = cap.pasos[index];
  const entrar = Math.min(1, local / 10);

  return (
    <AbsoluteFill style={{ background: "#F4EEE6", color: "#2B1B15", fontFamily: "DM Sans, Inter, sans-serif" }}>
      <style>{`
        @font-face { font-family: Fredoka; src: url('${staticFile("fonts/Fredoka.ttf")}') format('truetype'); font-weight: 500 700; }
        @font-face { font-family: "DM Sans"; src: url('${staticFile("fonts/DMSans.ttf")}') format('truetype'); font-weight: 400 700; }
      `}</style>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "36px 40px 28px", opacity: entrar }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ color: "#BE1A3E", fontWeight: 700, letterSpacing: 1.1, fontSize: 18 }}>PERSONAL · LA ROUTE 14</div>
          <div style={{ color: "#7D6B62" }}>{index + 1} / {cap.pasos.length}</div>
        </div>
        <h1 style={{ fontFamily: "Fredoka, Inter, sans-serif", fontWeight: 650, fontSize: 48, margin: "8px 0 12px", lineHeight: 1 }}>{cap.titulo}</h1>
        <div style={{ background: "#fff", borderRadius: 18, padding: "14px 16px", fontSize: 26, lineHeight: 1.35, boxShadow: "0 2px 0 #EADFD0" }}>{paso.texto}</div>
        <div style={{ flex: 1, minHeight: 0, marginTop: 18 }}>
          <Phone pantalla={paso.pantalla} foco={paso.foco} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 28, right: 28, bottom: 14, display: "flex", gap: 6 }}>
        {frames.map((n, i) => (
          <div key={i} style={{ flex: n, height: 6, borderRadius: 3, background: i < index ? "#BE1A3E" : i === index ? "rgba(190,26,62,.45)" : "#EADFD0" }} />
        ))}
      </div>
      <div style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>{total}</div>
    </AbsoluteFill>
  );
};

export const framesDe = (n: number) => Array.from({ length: n }, () => 150);
