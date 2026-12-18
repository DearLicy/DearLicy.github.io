import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const command = process.argv[2] ?? 'dev';
const args = process.argv.slice(3);
const root = path.dirname(fileURLToPath(import.meta.url));
const env = { ...process.env };

if (process.platform === 'darwin') {
  const hook = path.join(root, 'rollup-wasm-hook.cjs');
  env.NODE_OPTIONS = [env.NODE_OPTIONS, `--require=${hook}`].filter(Boolean).join(' ');
}

const executable = process.platform === 'win32' ? 'astro.cmd' : 'astro';
const child = spawn(executable, [command, ...args], { stdio: 'inherit', env });

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
