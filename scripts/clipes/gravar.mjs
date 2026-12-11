// Grava os clipes dos tutoriais no painel em modo mock (dados fictícios).
// Pré-requisito: Fabroku_FrontEnd rodando com `npm run dev:mock -- --port 5199`.
// Saída: saida/<clipe>.webm e saida/clipes.json (início e recorte de cada um),
// que o converter.sh usa para gerar public/videos/<clipe>.mp4.
import { mkdir, rename, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const BASE = process.env.FABROKU_URL ?? 'http://localhost:5199'
const CANAL = process.env.NAVEGADOR ?? 'msedge' // ou 'chrome'
const W = 1280
const H = 800
const SIDEBAR = 256

// O vídeo do Playwright não mostra o mouse: desenha um cursor.
const CURSOR = `
  addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div')
    c.style.cssText = 'position:fixed;z-index:99999;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(255,255,255,.85);border:2px solid #7c4dff;box-shadow:0 2px 8px rgba(0,0,0,.4);pointer-events:none;transition:transform .12s;left:-50px;top:-50px'
    document.body.append(c)
    addEventListener('mousemove', e => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px' }, true)
    addEventListener('mousedown', () => { c.style.transform = 'scale(.7)' }, true)
    addEventListener('mouseup', () => { c.style.transform = '' }, true)
    const s = document.createElement('style')
    s.textContent = '#vue-inspector-container,#__vue-devtools-container__{display:none!important}'
    document.head.append(s)
  })`

const espera = (page, ms) => page.waitForTimeout(ms)

async function clica (page, alvo, depois = 600) {
  await alvo.waitFor()
  const box = await alvo.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 25 })
  await espera(page, 350)
  await page.mouse.down()
  await espera(page, 80)
  await page.mouse.up()
  await espera(page, 200)
  // tira o cursor de cima do que mudou
  await page.mouse.move(box.x + box.width / 2 + 40, box.y + box.height + 90, { steps: 12 })
  await espera(page, depois)
}

async function digita (page, campo, texto) {
  await clica(page, campo, 150)
  await campo.pressSequentially(texto, { delay: 65 })
  await espera(page, 300)
}

async function centraliza (page, alvo) {
  await alvo.waitFor()
  await alvo.evaluate(el => el.scrollIntoView({ block: 'center' }))
  await espera(page, 700)
}

const CLIPES = {
  // guia/primeiro-deploy.md
  'criar-app': {
    recorte: null,
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/new`)
      await page.getByPlaceholder('meu-tcc-2026').waitFor()
      await espera(page, 800)
      marca()
      await digita(page, page.getByPlaceholder('meu-tcc-2026'), 'meu-tcc')
      await clica(page, page.getByPlaceholder('Buscar repositório...'), 700)
      await clica(page, page.getByRole('option', { name: /meu-tcc/ }).first(), 1200)
      await clica(page, page.getByRole('button', { name: /Deploy App/ }), 9500)
    },
  },
  // servicos/postgres.md
  'criar-postgres': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/2`)
      const card = page.locator('.v-card', { hasText: 'Serviços Vinculados' }).first()
      await centraliza(page, card)
      marca()
      await espera(page, 600)
      await clica(page, card.getByRole('button', { name: /Criar serviço/ }), 700)
      await clica(page, page.getByText('PostgreSQL', { exact: true }).last(), 3500)
      await clica(page, card.getByRole('button', { name: /DATABASE_URL/ }), 2200)
    },
  },
  // guia/painel.md
  'variaveis': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/1`)
      const card = page.locator('.v-card', { hasText: 'Variáveis de Ambiente' }).first()
      await centraliza(page, card)
      marca()
      await espera(page, 600)
      await clica(page, card.getByRole('button', { name: 'Adicionar' }), 600)
      const dlg = page.locator('.v-dialog').last()
      await digita(page, dlg.getByLabel('Chave').first(), 'API_URL')
      await digita(page, dlg.getByLabel('Valor').first(), 'https://api.exemplo.com')
      await clica(page, dlg.getByRole('button', { name: /^Adicionar/ }), 1000)
      await clica(page, card.locator('.env-row', { hasText: 'DEBUG' }).getByRole('button', { name: 'Editar' }), 600)
      const dlg2 = page.locator('.v-dialog').last()
      const valor = dlg2.getByLabel('Valor')
      await clica(page, valor, 150)
      await valor.selectText()
      await valor.pressSequentially('true', { delay: 90 })
      await clica(page, dlg2.getByRole('button', { name: 'OK' }), 1000)
      await clica(page, card.locator('.env-row', { hasText: 'ALLOWED_HOSTS' }).getByRole('button', { name: 'Remover' }), 2200)
      await clica(page, card.getByRole('button', { name: /Aplicar e reiniciar/ }), 6000)
    },
  },
  // guia/procfile.md
  'processos': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/1`)
      const card = page.locator('.v-card', { hasText: 'Processos' }).first()
      await centraliza(page, card)
      marca()
      await espera(page, 600)
      await clica(page, card.getByRole('button', { name: 'Aumentar' }).first(), 700)
      await clica(page, card.getByRole('button', { name: 'Diminuir' }).nth(1), 1400)
      await clica(page, card.getByRole('button', { name: /Aplicar escala/ }), 3000)
    },
  },
  // guia/painel.md
  'logs': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/1`)
      const card = page.locator('.logs-and-console').first()
      await centraliza(page, card)
      await espera(page, 800)
      marca()
      await espera(page, 600)
      await digita(page, card.getByPlaceholder('Filtrar logs...'), '200 2')
      await espera(page, 900)
      await card.getByPlaceholder('Filtrar logs...').fill('')
      await clica(page, card.getByRole('button', { name: /Pausar/ }), 1000)
      await clica(page, card.getByRole('button', { name: /Retomar/ }), 800)
      const prompt = card.locator('.logs-console__input')
      await digita(page, prompt, 'python manage.py migrate')
      await espera(page, 500)
      await prompt.press('Enter')
      await espera(page, 3500)
    },
  },
  // guia/painel.md
  'criar-projeto': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/new`)
      await page.getByPlaceholder('Meu projeto incrível').waitFor()
      await espera(page, 800)
      marca()
      await digita(page, page.getByPlaceholder('Meu projeto incrível'), 'Sistema da Biblioteca')
      await digita(page, page.locator('.v-autocomplete input').first(), 'maria')
      await espera(page, 1200)
      await clica(page, page.getByRole('option').first(), 1000)
      await page.keyboard.press('Escape')
      await espera(page, 500)
      await clica(page, page.getByRole('button', { name: /Criar Projeto/ }), 3000)
    },
  },
  // servicos/s3.md
  'criar-s3': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/2`)
      const card = page.locator('.v-card', { hasText: 'Serviços Vinculados' }).first()
      await centraliza(page, card)
      marca()
      await espera(page, 600)
      await clica(page, card.getByRole('button', { name: /Criar serviço/ }), 700)
      await clica(page, page.getByText('Armazenamento S3', { exact: true }).last(), 4500)
    },
  },
  // guia/painel.md
  'importar-env': {
    recorte: 'conteudo',
    async roteiro (page, marca) {
      await page.goto(`${BASE}/projects/p1/1`)
      const card = page.locator('.v-card', { hasText: 'Variáveis de Ambiente' }).first()
      await centraliza(page, card)
      marca()
      await espera(page, 600)
      await clica(page, card.getByRole('button', { name: /Importar \.env/ }), 600)
      const dlg = page.locator('.v-dialog').last()
      const texto = dlg.getByLabel('Conteúdo do .env')
      await clica(page, texto, 150)
      await texto.pressSequentially('EMAIL_HOST=smtp.exemplo.com\nEMAIL_PORT=587\nSITE_NAME=Biblioteca', { delay: 35 })
      await espera(page, 600)
      await clica(page, dlg.getByRole('button', { name: /^Importar$/ }), 1500)
      await centraliza(page, card.getByRole('button', { name: /Aplicar e reiniciar/ }))
      await clica(page, card.getByRole('button', { name: /Aplicar e reiniciar/ }), 5000)
    },
  },
}

const navegador = await chromium.launch({ channel: CANAL, headless: true })
await mkdir('saida', { recursive: true })
const so = process.argv.slice(2)
const resultado = {}

for (const [nome, clipe] of Object.entries(CLIPES)) {
  if (so.length > 0 && !so.includes(nome)) continue
  const contexto = await navegador.newContext({
    viewport: { width: W, height: H },
    recordVideo: { dir: 'saida/tmp', size: { width: W, height: H } },
    reducedMotion: 'no-preference',
  })
  const inicio = Date.now()
  await contexto.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE })
  await contexto.addInitScript(CURSOR)
  await contexto.addInitScript(() => {
    localStorage.setItem('fabroku-tema', 'dark')
    for (const k of ['fabroku-mock-deploy-falha', 'fabroku-mock-task-orfa', 'fabroku-mock-delay']) localStorage.removeItem(k)
  })
  const page = await contexto.newPage()
  page.on('pageerror', e => console.log(`[${nome}] erro na página:`, e.message))
  let comeco = 0
  await clipe.roteiro(page, () => { comeco = (Date.now() - inicio) / 1000 })
  const video = page.video()
  await contexto.close()
  await rename(await video.path(), `saida/${nome}.webm`)
  const recorte = clipe.recorte === 'conteudo' ? { x: SIDEBAR, y: 0, w: W - SIDEBAR, h: H } : null
  resultado[nome] = { inicio: Number(comeco.toFixed(2)), recorte }
  console.log(`ok ${nome} (começa em ${comeco.toFixed(1)} s)`)
}

await navegador.close()
await writeFile('saida/clipes.json', JSON.stringify(resultado, null, 2))
