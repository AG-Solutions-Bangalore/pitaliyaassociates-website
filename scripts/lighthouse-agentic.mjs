import { spawn } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'

const configPath = fileURLToPath(
  new URL('../lighthouse/agentic.config.mjs', import.meta.url),
)

const args = process.argv.slice(2)
const urlArg = args.find((arg) => arg.startsWith('--url='))
const targetUrl = urlArg ? urlArg.slice('--url='.length) : 'http://localhost:4173/'
const outputFlag = args.find((arg) => arg.startsWith('--output='))
const outputFormat = outputFlag ? outputFlag.slice('--output='.length) : 'html'

const lighthouseArgs = [
  'lighthouse@latest',
  targetUrl,
  `--config-path=${configPath}`,
  '--only-categories=agentic-browsing,accessibility,seo',
  `--output=${outputFormat}`,
  '--chrome-flags=--enable-features=WebMCPTesting --headless=new',
]

console.log(`Running Lighthouse Agentic Browsing audit against: ${targetUrl}`)
console.log(
  'Note: Requires Chrome 150+ (or Canary) and Lighthouse CLI supporting the experimental agentic-browsing category.',
)

const child = spawn('npx', lighthouseArgs, {
  stdio: 'inherit',
  shell: true,
})

child.on('exit', (code) => {
  process.exit(code ?? 1)
})
