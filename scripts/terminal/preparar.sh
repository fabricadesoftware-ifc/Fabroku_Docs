#!/bin/bash
# Sobe a API falsa, cria a config da CLI e os projetos de exemplo, e grava cada .tape.
set -e
node /gravar/api-falsa.mjs 2>/dev/null &
export FABROKU_CONFIG_DIR=/root/.fabroku FABROKU_SKIP_UPDATE_CHECK=1
mkdir -p $FABROKU_CONFIG_DIR
echo '{"api_url":"http://127.0.0.1:8787","token":"demo","user":{"id":42,"username":"jonatasperaza"}}' > $FABROKU_CONFIG_DIR/config.json

# meu-tcc: projeto Django com o .python-version no formato antigo (o verify corrige)
mkdir -p /demo/meu-tcc && cd /demo/meu-tcc
touch manage.py && printf 'django==5.2.9\ngunicorn\n' > requirements.txt
printf 'web: gunicorn config.wsgi --log-file -\n' > Procfile && printf 'python-3.13.2\n' > .python-version

# biblioteca-api: repositório git ligado ao app biblioteca-api da API falsa
mkdir -p /demo/biblioteca-api && cd /demo/biblioteca-api
touch manage.py && printf 'django==5.2.9\ngunicorn\n' > requirements.txt
printf 'web: gunicorn config.wsgi --log-file -\n' > Procfile && printf '3.13\n' > .python-version
git init -q -b main && git remote add origin https://github.com/fabroku-exemplos/django-minimo.git

# tcc-loja: requirements.txt com erro de digitação (o deploy falha)
mkdir -p /demo/tcc-loja && cd /demo/tcc-loja
touch manage.py && printf 'Djngo==5.2.9\ngunicorn\n' > requirements.txt
printf 'web: gunicorn config.wsgi --log-file -\n' > Procfile && printf '3.13\n' > .python-version
git init -q -b main && git remote add origin https://github.com/fabroku-exemplos/flask-minimo.git

sleep 1
cd /demo
for tape in /tapes/*.tape; do
  [ -n "$1" ] && [ "$(basename "$tape" .tape)" != "$1" ] && continue
  echo "gravando $(basename "$tape")"
  vhs "$tape"
done
