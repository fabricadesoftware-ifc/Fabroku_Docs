# Vídeos da CLI

Gravados com o [VHS](https://github.com/charmbracelet/vhs) a partir dos roteiros em `tapes/`.
A CLI roda contra `api-falsa.mjs` (dados fictícios), então não precisa de login nem toca na produção.
O `verify` e o `config` não usam a API.

```bash
bash scripts/terminal/gravar.sh           # grava todos
bash scripts/terminal/gravar.sh deploy    # só um
```

- `preparar.sh` sobe a API falsa, cria a config da CLI e duas pastas de exemplo (`meu-tcc` e `biblioteca-api`).
- Os MP4 saem em `public/videos/cli-<nome>.mp4`.
- Mudou a CLI? Rode de novo: os vídeos usam o código do `HEAD` do Fabroku_CLI.
