# Projetos de exemplo

A organização [fabroku-exemplos](https://github.com/fabroku-exemplos) tem projetos mínimos que sobem no Fabroku sem nenhuma variável obrigatória. Use para testar o Fabroku antes do seu projeto, ou para comparar com o seu quando um deploy falhar.

| Repositório | Stack | Como o Fabroku detecta |
|---|---|---|
| [django-minimo](https://github.com/fabroku-exemplos/django-minimo) | Python + Django | `requirements.txt` + `Procfile` |
| [fastapi-minimo](https://github.com/fabroku-exemplos/fastapi-minimo) | Python + FastAPI | `requirements.txt` + `Procfile` (uvicorn) |
| [flask-minimo](https://github.com/fabroku-exemplos/flask-minimo) | Python + Flask | `requirements.txt` + `Procfile` (gunicorn) |
| [express-minimo](https://github.com/fabroku-exemplos/express-minimo) | Node + Express | `package.json` + `Procfile` |
| [go-minimo](https://github.com/fabroku-exemplos/go-minimo) | Go | `go.mod` |
| [docker-node](https://github.com/fabroku-exemplos/docker-node) | Qualquer stack | `Dockerfile` na raiz |
| [vue-vite](https://github.com/fabroku-exemplos/vue-vite) | Vue + Vite (site estático) | `.buildpacks` + `static.json` |

## Testar um exemplo

1. No painel, abra um projeto e clique em **Novo App**.
2. Em **URL Manual**, cole a URL do repositório, por exemplo `https://github.com/fabroku-exemplos/django-minimo.git`.
3. Clique em **Deploy App**.

Um deploy do `django-minimo` leva uns 3 minutos e meio, contando o certificado HTTPS.

## O que vale para qualquer linguagem

- **Porta:** o app precisa escutar na porta da variável `PORT`. O Fabroku define essa variável. Em Python com gunicorn isso já acontece sozinho; no uvicorn use `--port $PORT`.
- **Processo web:** o `Procfile` diz qual comando sobe o app (`web: ...`). Sem ele, o Fabroku tenta adivinhar.
- **Dockerfile:** se o repositório tem um `Dockerfile` na raiz, o Fabroku usa ele e ignora a detecção de linguagem. A porta vem do `EXPOSE`.
- **Go:** o binário leva o nome do último pedaço do módulo no `go.mod`. Com `module github.com/voce/minha-api`, o `Procfile` fica `web: bin/minha-api`.

::: code-group

```txt [Procfile (FastAPI)]
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

```txt [Procfile (Flask)]
web: gunicorn app:app --log-file -
```

```txt [Procfile (Express)]
web: npm start
```

```dockerfile [Dockerfile]
FROM node:22-alpine
WORKDIR /app
COPY server.js .
ENV PORT=5000
EXPOSE 5000
USER node
CMD ["node", "server.js"]
```

:::
