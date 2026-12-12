# Front em Vue e API em Django

O formato mais comum de trabalho: uma API Django e um front Vue (ou React) em repositórios separados. No Fabroku, cada repositório vira um app, e os dois ficam no mesmo projeto.

```
projeto "Sistema da Biblioteca"
├── app biblioteca-api  →  https://biblioteca-api.class.fabricadesoftware.ifc.edu.br
└── app biblioteca-web  →  https://biblioteca-web.class.fabricadesoftware.ifc.edu.br
```

Cada app recebe o endereço `<nome-do-app>.class.fabricadesoftware.ifc.edu.br`.

## 1. Publique a API primeiro

Siga o [guia do Django](/guia/django) e o [Primeiro deploy](/guia/primeiro-deploy). Anote o endereço da API: o front precisa dele.

## 2. Deixe o front chamar a API

O navegador bloqueia chamadas de um domínio para outro, a menos que a API permita. No Django, isso é o `django-cors-headers`:

```txt [requirements.txt]
django-cors-headers
```

```python
# settings.py
import os

INSTALLED_APPS = [
    # ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # antes do CommonMiddleware
    'django.middleware.common.CommonMiddleware',
    # ...
]

ALLOWED_HOSTS = os.environ.get('ALLOWED_HOSTS', 'localhost').split(',')
CORS_ALLOWED_ORIGINS = os.environ.get('CORS_ALLOWED_ORIGINS', 'http://localhost:5173').split(',')
CSRF_TRUSTED_ORIGINS = CORS_ALLOWED_ORIGINS
```

No painel, nas variáveis do app **biblioteca-api**:

| Variável | Valor |
|---|---|
| `ALLOWED_HOSTS` | `biblioteca-api.class.fabricadesoftware.ifc.edu.br` |
| `CORS_ALLOWED_ORIGINS` | `https://biblioteca-web.class.fabricadesoftware.ifc.edu.br` |

Salvar variáveis reinicia o app. Com mais de uma mudança, faça todas e clique em **Aplicar e reiniciar** uma vez só ([como usar o painel](/guia/painel)).

## 3. Aponte o front para a API

No Vue com Vite, o endereço da API entra como variável de build:

```js
// src/api.js
export const API_URL = import.meta.env.VITE_API_URL
```

No painel, nas variáveis do app **biblioteca-web**:

| Variável | Valor |
|---|---|
| `VITE_API_URL` | `https://biblioteca-api.class.fabricadesoftware.ifc.edu.br` |

O Vite lê a variável durante o build. Depois de mudar o `VITE_API_URL`, faça um novo deploy do front: só reiniciar não basta. Os arquivos que o front precisa estão no [guia do Vue / Vite](/guia/frontend).

## 4. Confira

Abra o front, abra o console do navegador (F12) e use uma tela que chama a API.

| Erro no console | Causa |
|---|---|
| `blocked by CORS policy` | O endereço do front não está no `CORS_ALLOWED_ORIGINS`, ou tem `/` no fim |
| `Bad Request (400)` direto na API | O endereço da API não está no `ALLOWED_HOSTS` |
| A chamada vai para `undefined/...` ou `localhost` | O `VITE_API_URL` não estava definido no build. Defina e faça deploy do front |
| `CSRF verification failed` | O endereço do front não está no `CSRF_TRUSTED_ORIGINS` |

Quer ver os dois lados funcionando antes de mexer no seu? Os [projetos de exemplo](/guia/exemplos) têm uma API Django e um front Vue mínimos, prontos para deploy.
