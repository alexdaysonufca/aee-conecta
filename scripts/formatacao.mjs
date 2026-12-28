// Confere a formatação com o Prettier só nos arquivos versionados no Git.
// Uso: node scripts/formatacao.mjs           (confere, como no npm run lint)
//      node scripts/formatacao.mjs --write   (formata, como no npm run format)

import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const prettier = require.resolve('prettier/bin/prettier.cjs');

const arquivos = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);
const modo = process.argv.includes('--write') ? '--write' : '--check';

try {
  execFileSync(
    process.execPath,
    [prettier, modo, '--ignore-unknown', ...arquivos],
    { stdio: 'inherit' },
  );
} catch (erro) {
  process.exit(erro.status ?? 1);
}
