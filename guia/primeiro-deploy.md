# Primeiro deploy

## Antes de começar

- Um repositório no GitHub com o projeto.
- Login no [painel](https://fabroku.fabricadesoftware.ifc.edu.br) com a conta GitHub.

Quer ver o Fabroku funcionando antes de mexer no seu projeto? Faça o deploy de um [projeto de exemplo](./exemplos).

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

### Quanto tempo leva

Este é um deploy de verdade do [django-minimo](https://github.com/fabroku-exemplos/django-minimo) no Fabroku. O vídeo está acelerado; o relógio no canto mostra o tempo real.

<video class="clipe" src="/videos/deploy-real.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Deploy real do django-minimo: formulário, log do build, migrations e o app no ar depois de 3 minutos e 37 segundos"></video>

| Etapa | Tempo aproximado |
|---|---|
| Criar o app e baixar o código | 30 s |
| Build (instalar dependências, `collectstatic`) | 40 s |
| Release (`migrate`) e subir o container | 30 s |
| Certificado HTTPS (Let's Encrypt) | 1 a 2 min, só no primeiro deploy |

O botão do deploy mostra o andamento (Publicando… N%) e vira **No ar** quando termina. Para mudar variáveis, processos e ver os logs depois, veja [Usar o painel](./painel).

## 4. Próximos deploys

Depois de cada `git push`:

```bash
fabroku deploy
```

Apps criados pelo painel já vêm com o webhook ligado: o `git push` na branch do app dispara o deploy sozinho. Com o [webhook](/cli/webhook) configurado, o resultado também aparece no commit do GitHub.

<video class="clipe" src="/videos/deploy-push.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Depois de um git push, o painel mostra o novo commit e publica sozinho em menos de 2 minutos"></video>

Sem o certificado para emitir, um deploy por push leva menos de 2 minutos.
