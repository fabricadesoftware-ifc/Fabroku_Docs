#!/usr/bin/env bash
# Converte saida/*.webm em ../../public/videos/*.mp4 (H.264, sem áudio, até 1000 px).
# Precisa de ffmpeg com libx264 e de jq.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p ../../public/videos
for nome in $(jq -r 'keys[]' saida/clipes.json); do
  inicio=$(jq -r ".\"$nome\".inicio" saida/clipes.json)
  filtro="scale='min(1000,iw)':-2"
  if [ "$(jq -r ".\"$nome\".recorte" saida/clipes.json)" != "null" ]; then
    read -r x y w h < <(jq -r ".\"$nome\".recorte | \"\(.x) \(.y) \(.w) \(.h)\"" saida/clipes.json)
    filtro="crop=$w:$h:$x:$y,$filtro"
  fi
  ffmpeg -nostdin -loglevel error -y -ss "$inicio" -i "saida/$nome.webm" -vf "$filtro" \
    -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -an -movflags +faststart \
    "../../public/videos/$nome.mp4"
  echo "ok public/videos/$nome.mp4"
done
