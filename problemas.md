# Problemas comuns

## Login e acesso

| Problema | Solução |
|---|---|
| "Não autenticado" | `fabroku login` |
| Token expirado ou inválido | `fabroku login` de novo |
| Login demorou mais de 2 minutos | Confira se o navegador abriu e tente de novo |
| A IA não conecta no MCP | Instale a CLI globalmente, faça `fabroku login` e reinicie a ferramenta de IA |

## Deploy

| Problema | Solução |
|---|---|
| Tipo de projeto não detectado | `fabroku verify --type frontend` ou `--type backend` |
| Faltam arquivos | `fabroku verify --fix` |
| `requirements.txt` não existe | `pip freeze > requirements.txt` |
| "Nenhum app encontrado" | Confira `git remote -v` ou use `--app <nome>` |
| HTTP 409 | Já tem um deploy em andamento, espere terminar |
| Deploy passou de 10 minutos | Veja o log no painel |
| Mudei e não apareceu | Faltou `git push`. O deploy usa o que está no GitHub |
| `No matching distribution found for X` | Nome ou versão do pacote errado no `requirements.txt` |
| `Failed to sync Git repository and deploy` | Mensagem final genérica: a causa está nas linhas `ERROR` logo acima |

### Ler o log de um deploy que falhou

O erro de verdade quase sempre está nas primeiras linhas vermelhas, não na última. Neste exemplo o `requirements.txt` tem `Djngo` em vez de `Django`:

<video class="clipe" src="/videos/deploy-erro.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Deploy que falha: o app fica em Error e o log mostra No matching distribution found for Djngo"></video>

1. Role o log até a primeira linha `ERROR`.
2. Corrija o arquivo citado no seu repositório.
3. Faça `git push`. O app tenta de novo sozinho.

Pela CLI, o `fabroku deploy` mostra a mesma causa no fim:

<video class="clipe" src="/videos/cli-deploy-falha.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku deploy falha com No matching distribution found for Djngo e o cat requirements.txt mostra o erro de digitação"></video>

## Dados

| Problema | Solução |
|---|---|
| Fixture não encontrado | O arquivo precisa estar no repositório publicado; faça deploy antes do `loaddata` |
| `dumpdata` sem `--output` | Informe `--output ./arquivo.json` |
| Uploads somem depois do deploy | Use o [Armazenamento S3](/servicos/s3) |

## Webhook

| Problema | Solução |
|---|---|
| Push não dispara deploy | `fabroku webhook <id> --test` para diagnosticar |
