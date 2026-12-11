# CLI em 1 minuto

A CLI `fabroku` faz pelo terminal o que o painel faz: deploy, migrations, banco e logs. Precisa do Node.js 20.9 ou mais novo.

## O fluxo do dia a dia

```bash
npm i -g fabroku        # 1. instala (uma vez)
fabroku login           # 2. entra com o GitHub (uma vez)

cd meu-projeto          # 3. na pasta do repositório...
fabroku verify --fix    #    confere e cria os arquivos de deploy
git push                # 4. manda o código para o GitHub
fabroku deploy          # 5. publica e acompanha até ficar no ar
fabroku run migrate     # 6. roda as migrations (Django)
```

<video class="clipe" src="/videos/cli-deploy.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="fabroku deploy localiza o app pelo git remote, verifica os arquivos, dispara o deploy e mostra o progresso até concluir"></video>

Dentro da pasta do repositório, a CLI descobre sozinha qual é o app pelo `git remote`. Fora dela, use `--app <nome>`.

## Cola dos comandos

| Comando | Para quê | Página |
|---|---|---|
| `fabroku login` / `whoami` / `logout` | Entrar, ver quem está logado, sair | [Instalação e login](./instalacao) |
| `fabroku verify --fix` | Conferir e criar `Procfile`, `requirements.txt`, `.python-version` | [verify](./verify) |
| `fabroku deploy` | Publicar o último commit da branch | [deploy e apps](./deploy) |
| `fabroku apps` | Listar os seus apps | [deploy e apps](./deploy) |
| `fabroku run migrate` | Rodar `manage.py migrate` no app | [run](./run) |
| `fabroku run createsuperuser` | Criar o admin do Django | [run](./run) |
| `fabroku run loaddata` / `dumpdata` | Importar ou baixar dados | [run](./run) |
| `fabroku db connect` | Abrir o `psql` no banco do app | [db connect](./db) |
| `fabroku webhook --setup` | Deploy automático a cada push | [webhook](./webhook) |
| `fabroku config` | Tema e interface da CLI | [config](./config) |
| `fabroku mcp` | Deixar uma IA operar o Fabroku por você | [MCP local](../ia/mcp) |

## Sem cores, para scripts e CI

```bash
FABROKU_UI=simples fabroku deploy --no-wait
```

`FABROKU_UI=simples` troca a interface por texto simples, e `--no-wait` dispara o deploy sem esperar terminar.
