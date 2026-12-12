# Do zero ao ar pelo terminal

Um projeto Django saindo do seu computador e ficando no ar, quase tudo pela [CLI](/cli/). Só a criação do app é no painel, e é uma vez.

## 1. Instale e entre

```bash
npm i -g fabroku
fabroku login
```

O `login` abre o navegador para entrar com o GitHub. Precisa do Node.js 20.9 ou mais novo.

## 2. Confira os arquivos de deploy

Na pasta do projeto:

```bash
fabroku verify --fix
```

O `--fix` cria o `Procfile`, o `requirements.txt` e o `.python-version` que faltarem, e corrige o `.python-version` no formato antigo (`python-3.13.2` vira `3.13`).

<video class="clipe" src="/videos/cli-verify.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku verify acusa o .python-version no formato python-3.13.2 e o --fix corrige para 3.13"></video>

Confira o `requirements.txt` antes de seguir: o `--fix` não sabe quais pacotes o seu projeto usa. O mínimo para Django está no [guia do Django](/guia/django).

## 3. Mande para o GitHub

```bash
git add .
git commit -m "arquivos de deploy"
git push
```

O Fabroku baixa o código do GitHub. O que está só no seu computador não entra no deploy.

## 4. Crie o app no painel (uma vez)

No [painel](https://fabroku.fabricadesoftware.ifc.edu.br), dentro do projeto, crie o app apontando para o repositório e a branch. Se o app usa banco, crie um PostgreSQL e vincule ao app: o Fabroku configura a `DATABASE_URL`. Os detalhes estão em [Primeiro deploy](/guia/primeiro-deploy) e [PostgreSQL](/servicos/postgres).

## 5. Publique

```bash
fabroku deploy
```

Dentro da pasta do repositório, a CLI acha o app pelo `git remote` e acompanha o deploy até o fim.

<video class="clipe" src="/videos/cli-deploy.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku deploy localiza o app pelo git remote, verifica os arquivos, dispara o deploy e mostra o progresso até concluir"></video>

Se o deploy falhar, a mensagem mostra a causa. No exemplo abaixo, o `requirements.txt` tem `Djngo` no lugar de `Django`:

<video class="clipe" src="/videos/cli-deploy-falha.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku deploy falha com No matching distribution found for Djngo e o cat requirements.txt mostra o erro de digitação"></video>

Corrija, faça `git push` e rode `fabroku deploy` de novo. Outros erros comuns estão em [Problemas comuns](/problemas).

## 6. Migrations e admin

Com a linha `release: python manage.py migrate --noinput` no `Procfile`, as migrations rodam sozinhas em cada deploy. Para rodar na mão:

```bash
fabroku run migrate
```

<video class="clipe" src="/videos/cli-migrate.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku run migrate roda as migrations no app e mostra a saída do Django"></video>

Para criar o usuário do admin do Django:

```bash
fabroku run createsuperuser
```

## 7. Deploy a cada push

Para não precisar rodar `fabroku deploy` toda vez, ligue o webhook. O `--setup` cria o webhook no GitHub, e a partir daí cada `git push` na branch do app dispara um deploy:

```bash
fabroku apps                 # mostra o ID do app
fabroku webhook <id> --setup
```

<video class="clipe" src="/videos/cli-webhook.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku webhook diagnostica o app, acusa que falta o webhook, e o --setup cria o webhook"></video>

## Resumo

```bash
fabroku verify --fix && git add . && git commit -m "deploy" && git push
fabroku deploy
fabroku run createsuperuser   # só na primeira vez
```
