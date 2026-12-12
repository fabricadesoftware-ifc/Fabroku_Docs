// API falsa do Fabroku para gravar os vídeos da CLI. Dados fictícios.
// Responde só o que os comandos gravados usam: apps, deploy (redeploy + status) e run migrate.
import { createServer } from "node:http";

const agora = () => new Date().toISOString();
const apps = [
  { id: 1, name: "biblioteca-api", status: "RUNNING", project: 7, domain: "biblioteca-api.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/django-minimo.git", branch: "main" },
  { id: 2, name: "biblioteca-web", status: "RUNNING", project: 7, domain: "biblioteca-web.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/vue-vite.git", branch: "main" },
  { id: 3, name: "tcc-api", status: "STOPPED", project: 9, domain: "tcc-api.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/fastapi-minimo.git", branch: "main" },
  { id: 4, name: "tcc-loja", status: "RUNNING", project: 9, domain: "tcc-loja.class.fabricadesoftware.ifc.edu.br", git: "https://github.com/fabroku-exemplos/flask-minimo.git", branch: "main" },
];

// Deploy do tcc-loja falha: o requirements.txt tem "Djngo" em vez de "Django".
const FALHA = new Map([[4, "ERROR: No matching distribution found for Djngo==5.2.9"]]);
let webhookCriado = false;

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
  // Deploy com erro: falha na instalação das dependências, por volta dos 7 s.
  if (FALHA.has(appId) && op.etapas === DEPLOY && s >= 7) {
    return { state: "FAILURE", task_id: op.taskId, current: 40, status: FALHA.get(appId) };
  }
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

function diagnostico(appId) {
  const app = apps.find(a => a.id === appId);
  const ok = (message) => ({ ok: true, message });
  return {
    app: { name: app.name, git: app.git, branch: app.branch },
    webhook_url: "https://fabroku-api.fabricadesoftware.ifc.edu.br/api/webhooks/github/",
    checks: {
      backend_url_public: ok("https://fabroku-api.fabricadesoftware.ifc.edu.br"),
      user_git_token: ok("token do GitHub válido"),
      project_git_token: ok("2 membros com token"),
      git_url_parseable: ok(`${app.git.replace("https://github.com/", "").replace(".git", "")}`),
      webhook_exists: webhookCriado
        ? ok("ativo, escutando push")
        : { ok: false, message: "nenhum webhook do Fabroku neste repositório" },
      last_commit: { ok: true, message: "a1b2c3d Ajusta a página de empréstimos", sha: "a1b2c3d4e5f60718293a4b5c6d7e8f9012345678" },
    },
  };
}

const rotas = [
  ["GET", /^\/api\/auth\/users\/me\/$/, () => ({ id: 42, username: "jonatasperaza", name: "Aluno de exemplo" })],
  ["GET", /^\/api\/auth\/check\/$/, () => ({ user: { id: 42, username: "jonatasperaza" } })],
  ["GET", /^\/api\/apps\/apps\/$/, () => ({ count: apps.length, next: null, previous: null, results: apps })],
  ["GET", /^\/api\/apps\/apps\/(\d+)\/$/, m => apps.find(a => a.id === Number(m[1]))],
  ["GET", /^\/api\/apps\/apps\/(\d+)\/get_app_status\/$/, m => status(Number(m[1]))],
  ["GET", /^\/api\/apps\/apps\/(\d+)\/diagnose_webhook\/$/, m => diagnostico(Number(m[1]))],
  ["POST", /^\/api\/apps\/apps\/(\d+)\/setup_webhook\/$/, () => {
    webhookCriado = true;
    return { status: "webhook criado", webhook_url: "https://fabroku-api.fabricadesoftware.ifc.edu.br/api/webhooks/github/", hook_id: 512345678 };
  }],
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
