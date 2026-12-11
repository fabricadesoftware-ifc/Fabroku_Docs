#!/bin/bash
# Grava os vídeos da CLI. Uso: bash gravar.sh [nome-do-tape]
# Precisa de Docker. A CLI vem de ../../../Fabroku_CLI (ou CLI_DIR=...).
set -e
cd "$(dirname "$0")"
CLI_DIR=${CLI_DIR:-../../../Fabroku_CLI}
rm -rf cli && mkdir cli && git -C "$CLI_DIR" archive HEAD | tar xf - -C cli
docker build -q -t fabroku-vhs . >/dev/null
mkdir -p saida
docker run --rm -v "$PWD/tapes:/tapes" -v "$PWD/saida:/saida" fabroku-vhs "$@"
rm -rf cli
for f in saida/*.mp4; do cp "$f" "../../public/videos/cli-$(basename "$f")"; done
echo "vídeos copiados para public/videos/cli-*.mp4"
