#!/usr/bin/env python3
"""Voz de las nueve lecciones y tiempos por paso, alineados con la animación.

Lee el JSON que produce src/lecciones/dump.ts y escribe:
  voice/capNN/*.mp3
  audio/capNN.m4a
  src/lecciones/tiempos.ts
"""
from __future__ import annotations

import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
VOICE = "es-MX-DaliaNeural"
RATE = "-6%"
FPS = 30


def dur(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    )
    return float(out.strip())


async def say(text: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 1000:
        return
    await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(dest))


async def main() -> None:
    data = json.loads(Path(sys.argv[1]).read_text())
    tiempos: dict[str, list[list[int]]] = {}
    for lec in data:
        cap = lec["cap"]
        rows: list[list[int]] = []
        clips: list[Path] = []
        folder = ROOT / "voice" / f"cap{cap}"
        for si, slide in enumerate(lec["slides"]):
            parts = [f"{slide['title']}. {slide['lead']}".strip()] + slide["steps"]
            frames: list[int] = []
            for pi, text in enumerate(parts):
                clean = " ".join(text.replace("μ", " micro").replace("Ω", " ohm").replace("τ", " tau").replace("ε", " épsilon").replace("ρ", " ro").replace("σ", " sigma").replace("λ", " lambda").replace("κ", " kappa").replace("θ", " teta").replace("Φ", " fi").split())
                dest = folder / f"s{si:02d}-p{pi:02d}.mp3"
                await say(clean, dest)
                seconds = max(0.45, dur(dest) + 0.28)
                n = max(12, round(seconds * FPS))
                frames.append(n)
                clips.append(dest)
            rows.append(frames)
        tiempos[str(cap)] = rows
        # audio del capítulo, con silencio para igualar cada tramo
        list_path = folder / "concat.txt"
        lines = []
        for row, slide_i in zip(rows, range(len(rows))):
            for pi, n in enumerate(row):
                src = folder / f"s{slide_i:02d}-p{pi:02d}.mp3"
                hold = n / FPS
                lines.append(f"file '{src.resolve()}'")
                # el silencio extra se mete con apad al mezclar; aquí solo concatenamos los mp3
                # y después estiramos el archivo completo no: cada clip debe durar `hold`.
                # Generamos un wav por tramo ya con el silencio.
                wav = folder / f"s{slide_i:02d}-p{pi:02d}.wav"
                subprocess.check_call(
                    ["ffmpeg", "-y", "-v", "error", "-i", str(src), "-af", f"apad=pad_dur={hold}", "-t", f"{hold:.3f}", "-ar", "48000", "-ac", "2", str(wav)],
                )
                lines.append(f"file '{wav.resolve()}'")
        # El bucle de arriba mete el mp3 Y el wav. Solo el wav.
        lines = [ln for ln in lines if ln.endswith(".wav'")]
        list_path.write_text("\n".join(lines) + "\n")
        out = ROOT / "audio" / f"cap{cap}.m4a"
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.check_call(
            ["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(list_path), "-c:a", "aac", "-b:a", "160k", str(out)],
        )
        print(f"cap {cap}: {sum(sum(r) for r in rows) / FPS:.1f}s -> {out}", flush=True)
    body = ["/** Generado por voice/gen_lecciones.py. Cuadros de intro y de cada paso. */", "export const tiempos: Record<number, number[][]> = {"]
    for cap, rows in tiempos.items():
        rendered = ",".join("[" + ",".join(str(n) for n in row) + "]" for row in rows)
        body.append(f"  {cap}: [{rendered}],")
    body.append("};")
    body.append("")
    (ROOT / "src" / "lecciones" / "tiempos.ts").write_text("\n".join(body))


if __name__ == "__main__":
    asyncio.run(main())
