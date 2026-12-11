# VHS (gravador de terminal) + Node + a CLI do Fabroku, para gerar os vídeos da CLI.
FROM ghcr.io/charmbracelet/vhs:latest
COPY --from=node:22-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
 && apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/*
COPY cli /cli
RUN cd /cli && npm ci --no-audit --no-fund && npm run build \
 && printf '#!/bin/sh\nexec node /cli/bin/fabroku.js "$@"\n' > /usr/local/bin/fabroku && chmod +x /usr/local/bin/fabroku
COPY api-falsa.mjs preparar.sh /gravar/
ENTRYPOINT ["/bin/bash", "/gravar/preparar.sh"]
