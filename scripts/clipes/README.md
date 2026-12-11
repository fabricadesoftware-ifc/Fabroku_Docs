# Clipes dos tutoriais

Os vídeos em `public/videos/` são gravados do painel em **modo mock** (dados fictícios), para
nenhum dado real aparecer e para dar para regravar tudo quando a tela mudar.

1. No `Fabroku_FrontEnd`: `npm run dev:mock -- --port 5199`
2. Aqui: `npm install` e `npm run gravar` (ou `node gravar.mjs variaveis logs` para só alguns).
   Usa o Edge instalado; para o Chrome, `NAVEGADOR=chrome npm run gravar`.
3. `bash converter.sh` (precisa de `ffmpeg` com libx264 e `jq`) gera `public/videos/*.mp4`.

Cada clipe é um roteiro em `gravar.mjs`. O `clipes.json` guarda onde o clipe começa e o recorte
(sem a barra lateral).
