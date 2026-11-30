# Redis

Serviço para filas, cache e tarefas em segundo plano. É o jeito de rodar Celery no Fabroku.

## Criar e vincular

No app, clique em **Criar serviço → Redis**. O Fabroku cria o Redis, vincula ao app e reinicia o app.

## Variável

O primeiro Redis vinculado ganha `REDIS_URL`. Se o app já tem outro serviço usando `REDIS_URL`, o novo ganha um nome baseado no nome do serviço, em maiúsculas e terminando em `_URL`. Caracteres inválidos viram `_`.

```bash
# Primeiro Redis
REDIS_URL=redis://...

# Segundo Redis, de um serviço chamado "cache-sessoes"
CACHE_SESSOES_URL=redis://...
```

## Django com Celery

```bash
pip install celery redis
```

```python
# settings.py
import environ

env = environ.Env()

CELERY_BROKER_URL = env('REDIS_URL')
CELERY_RESULT_BACKEND = env('REDIS_URL')
```

O Redis também pode ser o cache do Django, se você quiser:

```python
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': env('REDIS_URL'),
    },
}
```

## Worker no Procfile

O Celery só processa tarefas se o app tiver um processo `worker`:

```txt
web: gunicorn config.wsgi:application --log-file -
worker: celery -A config worker -l info
```

Depois do deploy, ajuste a escala na tela de **Processos**. Veja [Procfile e processos](/guia/procfile).

::: warning
O RabbitMQ não é oferecido pelo Fabroku. Para Celery, use o Redis como broker e como result backend.
:::
