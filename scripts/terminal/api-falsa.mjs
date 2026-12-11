// API falsa do Fabroku para gravar os vídeos da CLI. Dados fictícios.
// Responde só o que os comandos gravados usam: apps, deploy (redeploy + status) e run migrate.
import { createServer } from "node:http";

const agora = () => new Date().toISOString();
const apps = [
  { id: 1, name: "biblioteca-api", status: "RUNNING", project: 7, domain: "biblioteca-api.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/django-minimo.git", branch: "main" },
  { id: 2, name: "biblioteca-web", status: "RUNNING", project: 7, domain: "biblioteca-web.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/vue-vite.git", branch: "main" },
  { id: 3, name: "tcc-api", status: "STOPPED", project: 9, domain: "tcc-api.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/fastapi-minimo.git", branch: "main" },
];

// Operação em andamento por app: { taskId, inicio, etapas }
const operacoes = new Map();
const DEPLOY = [
  [0, 5, "Na fila"],
  [2, 15, "Clonando o repositório"],
  [5, 40, "Instalando dependências (pip)"],
  [8, 70, "Build da imagem"],
  [11, 90, "Release: python manage.py migrate"],
  [13, 95, "Healthcheck e certificado SSL"],
];
const MIGRATE = [
  [0, 10, "Conectando ao app"],
  [2, 60, "Rodando python manage.py migrate"],
];

function status(appId) {
  const op = operacoes.get(appId);
  if (!op) return { state: "SUCCESS", task_id: null, current: 100, status: "Pronto" };
  const s = (Date.now() - op.inicio) / 1000;
  const etapa = [...op.etapas].reverse().find(([t]) => s >= t);
  const fim = op.etapas.at(-1)[0] + 3;
  if (s >= fim) {
    return { state: "SUCCESS", task_id: op.taskId, current: 100, status: "Concluído", output: op.saida };
  }
  return { state: "PROGRESS", task_id: op.taskId, current: etapa[1], status: etapa[2] };
}

function inicia(appId, etapas, saida) {
  const taskId = `${Math.random().toString(16).slice(2, 10)}-demo-0000-0000-000000000000`;
  operacoes.set(appId, { taskId, inicio: Date.now(), etapas, saida });
  return { status: "accepted", task_id: taskId };
}

const rotas = [
  ["GET", /^\/api\/auth\/users\/me\/$/, () => ({ id: 42, username: "jonatasperaza", name: "Aluno de exemplo" })],
  ["GET", /^\/api\/auth\/check\/$/, () => ({ user: { id: 42, username: "jonatasperaza" } })],
  ["GET", /^\/api\/apps\/apps\/$/, () => ({ count: apps.length, next: null, previous: null, results: apps })],
  ["GET", /^\/api\/apps\/apps\/(\d+)\/$/, m => apps.find(a => a.id === Number(m[1]))],
  ["GET", /^\/api\/apps\/apps\/(\d+)\/get_app_status\/$/, m => status(Number(m[1]))],
  ["POST", /^\/api\/apps\/apps\/(\d+)\/redeploy\/$/, m => inicia(Number(m[1]), DEPLOY)],
  ["POST", /^\/api\/apps\/apps\/(\d+)\/run_migrate\/$/, m => inicia(Number(m[1]), MIGRATE,
    "Operations to perform:\n  Apply all migrations: admin, auth, contenttypes, livros, sessions\nRunning migrations:\n  Applying livros.0003_emprestimo... OK\n  Applying livros.0004_emprestimo_devolvido_em... OK")],
];

createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  for (const [metodo, re, fn] of rotas) {
    const m = url.pathname.match(re);
    if (m && req.method === metodo) {
      const corpo = fn(m);
      res.writeHead(corpo ? 200 : 404, { "content-type": "application/json" });
      return res.end(JSON.stringify(corpo ?? { detail: "Não encontrado" }));
    }
  }
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ detail: `rota sem mock: ${req.method} ${url.pathname}` }));
}).listen(8787, "127.0.0.1", () => console.error("api falsa em :8787", agora()));
