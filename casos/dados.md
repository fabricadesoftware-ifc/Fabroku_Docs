# Levar os dados do computador para o Fabroku

O projeto já tem dados no SQLite do seu computador (categorias, produtos, usuários de teste) e você quer os mesmos dados no PostgreSQL do app. O caminho é exportar um fixture JSON, mandar pelo repositório e carregar com `fabroku run loaddata`.

::: warning Dados pessoais
O fixture vai para o repositório e o deploy. Não exporte nomes, e-mails ou senhas de pessoas reais, principalmente se o repositório for público. Use dados de teste.
:::

## 1. Exporte do SQLite

No seu computador, com o ambiente do projeto ativo:

```bash
mkdir -p fixtures
python manage.py dumpdata --natural-foreign --natural-primary \
  -e contenttypes -e auth.Permission -e admin.logentry -e sessions \
  --indent 2 -o fixtures/dados.json
```

- `-e` deixa de fora tabelas que o Django recria sozinho no banco novo. Sem isso, o `loaddata` costuma falhar com chave duplicada.
- Para exportar só um app: `python manage.py dumpdata loja --indent 2 -o fixtures/loja.json`.

## 2. Mande o fixture junto com o código

O `loaddata` só enxerga arquivos que estão no deploy:

```bash
git add fixtures/dados.json
git commit -m "fixture com os dados iniciais"
git push
fabroku deploy
```

## 3. Carregue no app

Com o deploy no ar e as migrations aplicadas:

```bash
fabroku run loaddata fixtures/dados.json --django
```

O caminho é relativo à raiz do repositório e precisa terminar em `.json`. A CLI confere se o arquivo existe na sua pasta antes de mandar o comando.

## Trazer dados do Fabroku para o computador

O caminho contrário usa o `dumpdata`. O JSON é gerado no app e salvo na sua pasta:

```bash
fabroku run dumpdata --django --output ./backup.json
fabroku run dumpdata --django --output ./loja.json -- --indent 2 loja
```

Os argumentos depois de `--` vão direto para o `manage.py dumpdata`. Para carregar no SQLite local: `python manage.py loaddata backup.json`.

## Se der erro

| Erro | O que fazer |
|---|---|
| `UNIQUE constraint failed` ou `duplicate key value` | Faltou o `-e contenttypes -e auth.Permission` no `dumpdata` |
| `Problem installing fixture ... no such table` | As migrations não rodaram. Rode `fabroku run migrate` |
| `O fixture precisa estar dentro do diretório usado no deploy` | Rode o comando na raiz do repositório ou passe `--dir` |
| O fixture não é encontrado no app | O arquivo não foi para o GitHub. Faça `git push` e `fabroku deploy` |

Todas as opções estão em [run (rotinas Django)](/cli/run).
