#!/bin/bash
# Render de las nueve lecciones (1920x1080). Uso: scripts/render-lecciones.sh [Cap27 ...]
CHROME="${CHROME:-}"
if [ -z "$CHROME" ]; then
  if [ -x "/opt/google/chrome/chrome" ]; then CHROME="/opt/google/chrome/chrome"
  elif [ -x "/usr/bin/google-chrome" ]; then CHROME="/usr/bin/google-chrome"
  else CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"; fi
fi
ids=("$@")
if [ ${#ids[@]} -eq 0 ]; then ids=(Cap27 Cap28 Cap29 Cap30 Cap31 Cap32 Cap33 Cap34 Cap35); fi
mkdir -p out/final
for id in "${ids[@]}"; do
  n="${id#Cap}"
  mkdir -p "out/$id"
  echo "START $id $(date -Is)"
  npx remotion render src/index.ts "$id" "out/$id/video.mp4" --codec h264 --crf 20 --scale 1 --gl=angle --browser-executable "$CHROME" --timeout 180000 --concurrency=2 --log=error
  echo "RENDER $id exit:$? $(date -Is)"
  if [ -f "out/$id/video.mp4" ] && [ -f "audio/cap${n}.m4a" ]; then
    ffmpeg -y -v error -i "out/$id/video.mp4" -i "audio/cap${n}.m4a" -c:v copy -c:a copy -movflags +faststart -shortest "out/final/Capitulo ${n}.mp4"
    echo "MUX $id $(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "out/final/Capitulo ${n}.mp4")"
  fi
done
echo ALL_DONE
