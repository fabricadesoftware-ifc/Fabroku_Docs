# Primeiro deploy

## Antes de começar

- Um repositório no GitHub com o projeto.
- Login no [painel](https://fabroku.fabricadesoftware.ifc.edu.br) com a conta GitHub.

## 1. Prepare o repositório

Cada tipo de projeto precisa de alguns arquivos na raiz. A CLI cria os que faltam:

```bash
npm i -g fabroku
fabroku login
cd meu-projeto
fabroku verify --fix
```

A lista de arquivos de cada tipo está nos guias de [Django](/guia/django) e [Vue / Vite](/guia/frontend).

## 2. Envie para o GitHub

O Fabroku baixa o código do GitHub. Alterações que estão só no seu computador não vão para o deploy.

```bash
git add .
git commit -m "prepara deploy"
git push origin main
```

## 3. Crie o app no painel

1. Abra o projeto ou crie um.
2. Clique em **Novo app**, cole a URL do repositório e escolha a branch.
3. Se o app usa banco, crie o serviço em **Criar serviço → PostgreSQL**.
4. Configure as variáveis de ambiente (`SECRET_KEY`, `DEBUG`...).
5. Clique em **Deploy** e acompanhe o log.

<video class="clipe" src="/videos/criar-app.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Criando o app meu-tcc no painel e acompanhando o deploy até o app ficar no ar"></video>

O botão do deploy mostra o andamento (Publicando… N%) e vira **No ar** quando termina. Para mudar variáveis, processos e ver os logs depois, veja [Usar o painel](./painel).

## 4. Próximos deploys

Depois de cada `git push`:

```bash
fabroku deploy
```

Com o [webhook](/cli/webhook) configurado, o push já dispara o deploy e o resultado aparece no commit do GitHub.
