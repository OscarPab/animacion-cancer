"""Voz del tutorial de personal. Escribe src/admin/tiempos.ts y audio/admin-*.m4a."""
import asyncio
import re
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
GUION = (ROOT / "src/admin/guion.ts").read_text()
VOICE = "es-MX-DaliaNeural"
RATE = "-4%"

caps = re.findall(r'id: "([^"]+)",\s*titulo: "([^"]+)",\s*pasos: \[(.*?)\]\s*,\s*\}', GUION, re.S)
if len(caps) != 7:
    raise SystemExit(f"esperaba 7 capítulos, hay {len(caps)}")


def partes(bloque: str) -> list[str]:
    return re.findall(r'texto: "((?:[^"\\]|\\.)*)"', bloque)


async def main() -> None:
    tiempos: dict[str, list[int]] = {}
    for cid, _titulo, bloque in caps:
        textos = partes(bloque)
        carpeta = ROOT / "voice" / cid
        carpeta.mkdir(parents=True, exist_ok=True)
        wavs = []
        frames = []
        for i, texto in enumerate(textos):
            mp3 = carpeta / f"{i:02d}.mp3"
            wav = carpeta / f"{i:02d}.wav"
            if not mp3.exists() or mp3.stat().st_size < 1000:
                await edge_tts.Communicate(texto, VOICE, rate=RATE).save(str(mp3))
            dur = float(subprocess.check_output(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)],
                text=True,
            ).strip())
            hold = max(1.6, dur + 0.45)
            n = max(36, round(hold * 30))
            frames.append(n)
            subprocess.check_call([
                "ffmpeg", "-y", "-v", "error", "-i", str(mp3),
                "-af", f"apad,loudnorm=I=-16:TP=-1.5:LRA=11",
                "-t", f"{hold:.3f}", "-ar", "48000", "-ac", "1", str(wav),
            ])
            wavs.append(wav)
        lista = carpeta / "concat.txt"
        lista.write_text("".join(f"file '{p.name}'\n" for p in wavs))
        out = ROOT / "audio" / f"{cid}.m4a"
        out.parent.mkdir(exist_ok=True)
        subprocess.check_call([
            "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lista),
            "-c:a", "aac", "-b:a", "160k", str(out),
        ])
        tiempos[cid] = frames
        print(cid, sum(frames) / 30, "s", frames)
    lineas = ["export const tiemposAdmin: Record<string, number[]> = {"]
    for cid, frames in tiempos.items():
        lineas.append(f"  {cid}: [{', '.join(str(n) for n in frames)}],")
    lineas.append("};\n")
    (ROOT / "src/admin/tiempos.ts").write_text("\n".join(lineas))


if __name__ == "__main__":
    asyncio.run(main())
