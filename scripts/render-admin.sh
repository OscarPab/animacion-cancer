#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
export CHROME="${CHROME:-/opt/google/chrome/chrome}"
mkdir -p out/raw out/final
ids=(AdminEntrar AdminPedidos AdminMenu AdminHorario AdminSellos AdminGaleria AdminMas)
for id in "${ids[@]}"; do
  echo "RENDER $id"
  npx remotion render src/index.ts "$id" "out/raw/${id}.mp4" \
    --codec h264 --crf 20 --scale 1 --concurrency 2 \
    --browser-executable "$CHROME" --gl angle --timeout 180000 --log error
  ffmpeg -y -v error -i "out/raw/${id}.mp4" -i "audio/${id}.m4a" \
    -c:v copy -c:a aac -b:a 160k -shortest "out/final/${id}.mp4"
  echo "LISTO $id"
done
