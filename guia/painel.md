# Usar o painel

Depois do primeiro deploy, quase tudo se faz na tela do app: **Projetos → seu projeto → seu app**.

## Criar um projeto e chamar a equipe

Em **Projetos → Novo projeto**, dê um nome e busque os colegas pelo usuário do GitHub. Todos os membros podem criar e mexer nos apps do projeto.

<video class="clipe" src="/videos/criar-projeto.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Criando o projeto Sistema da Biblioteca e adicionando a colega maria pelo GitHub"></video>

## Variáveis de ambiente

No card **Variáveis de Ambiente** você adiciona, edita e remove variáveis. Nada é salvo na hora: cada mudança fica marcada como **nova**, **alterada** ou **removida**, e só vai para o app quando você clica em **Aplicar e reiniciar**. Várias mudanças viram um reinício só.

<video class="clipe" src="/videos/variaveis.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Adicionando API_URL, mudando DEBUG para true, removendo ALLOWED_HOSTS e aplicando tudo de uma vez"></video>

- **Descartar** desfaz tudo o que ainda não foi aplicado.
- Uma variável removida pode voltar com **Restaurar**, enquanto não for aplicada.
- **Importar .env** aceita o conteúdo de um arquivo `.env` colado (`CHAVE=valor`, uma por linha).
- Enquanto o app reinicia, o card fica travado. Ele libera sozinho quando o app volta.

### Importar um .env

Cole o conteúdo do seu `.env` em **Importar .env**. As variáveis entram como novas e vão para o app no **Aplicar e reiniciar**.

<video class="clipe" src="/videos/importar-env.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Colando três variáveis no Importar .env e aplicando"></video>

## Processos

A escala do `web` e do `worker` fica no card **Processos**. Veja [Procfile e processos](./procfile#ajustar-a-escala).

## Logs e comandos

O card **Logs** mostra a saída do app, do deploy e dos comandos.

<video class="clipe" src="/videos/logs.mp4" autoplay loop muted playsinline controls preload="metadata" aria-label="Filtrando os logs, pausando e retomando o ao vivo e rodando python manage.py migrate"></video>

- **Filtrar logs** busca no texto; os botões ao lado separam por fonte (App, Deploy, Comandos) e por nível (Info, Avisos, Erros), com a contagem de cada um.
- **AO VIVO** acompanha os logs novos. **Pausar** congela a lista; **Retomar** volta a acompanhar.
- Rolar para cima também pausa a rolagem automática. O botão **Ir para o fim** volta ao último log.
- O campo com `$` roda comandos permitidos no container, como `python manage.py migrate` ou `python manage.py createsuperuser`. Digite e aperte **Enter**.
