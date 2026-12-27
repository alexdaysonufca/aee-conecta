// Verifica o contraste dos tokens de cor conforme a WCAG 2.2.
// Texto: mínimo 4,5:1 (critério 1.4.3).
// Componentes e ícones: mínimo 3:1 (critério 1.4.11).
// Uso: node scripts/check-contrast.mjs

import { readFileSync } from 'node:fs';

const tokens = JSON.parse(
  readFileSync(new URL('../src/theme/tokens.json', import.meta.url), 'utf8'),
);

const TEXTO = 4.5;
const NAO_TEXTO = 3;

// [cor de frente, cor de fundo, mínimo exigido, onde é usada]
const pares = [
  ['onSurface', 'background', TEXTO, 'Texto principal'],
  ['onSurface', 'surface', TEXTO, 'Texto em cards'],
  ['onSurface', 'surfaceVariant', TEXTO, 'Texto em campos'],
  ['onSurfaceVariant', 'surface', TEXTO, 'Texto secundário'],
  ['onSurfaceVariant', 'surfaceVariant', TEXTO, 'Rótulo de campo'],
  ['primary', 'surface', TEXTO, 'Botão de texto e link'],
  ['onPrimary', 'primary', TEXTO, 'Botão principal'],
  ['onPrimaryContainer', 'primaryContainer', TEXTO, 'FAB'],
  ['onSecondaryContainer', 'secondaryContainer', TEXTO, 'Item selecionado'],
  ['error', 'surface', TEXTO, 'Mensagem de erro'],
  ['onError', 'error', TEXTO, 'Botão destrutivo'],
  ['statusPendente', 'surface', TEXTO, 'Status Pendente'],
  ['statusAndamento', 'surface', TEXTO, 'Status Em andamento'],
  ['statusConcluido', 'surface', TEXTO, 'Status Concluído'],
  ['inverseOnSurface', 'inverseSurface', TEXTO, 'Texto da mensagem'],
  ['inversePrimary', 'inverseSurface', TEXTO, 'Ação da mensagem'],
  ['onSurface', 'elevation.level3', TEXTO, 'Texto da busca'],
  ['onSurfaceVariant', 'elevation.level3', TEXTO, 'Dica da busca'],
  ['outline', 'surface', NAO_TEXTO, 'Borda de campo'],
  ['outline', 'background', NAO_TEXTO, 'Borda de card'],
  ['primary', 'background', NAO_TEXTO, 'Foco e ícones'],
];

// Aceita caminhos como 'elevation.level3'.
function cor(cores, caminho) {
  return caminho.split('.').reduce((objeto, chave) => objeto[chave], cores);
}

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a, b) {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

let falhas = 0;

for (const [tema, cores] of Object.entries(tokens)) {
  console.log(`\nTema ${tema}`);
  for (const [frente, fundo, minimo, uso] of pares) {
    const razao = contraste(cor(cores, frente), cor(cores, fundo));
    const ok = razao >= minimo;
    if (!ok) falhas += 1;
    console.log(
      `${ok ? 'OK   ' : 'FALHA'} ${razao.toFixed(2).padStart(5)}:1` +
        ` (mín. ${minimo}:1) ${frente} / ${fundo} – ${uso}`,
    );
  }
}

console.log(
  falhas
    ? `\n${falhas} par(es) abaixo do mínimo.`
    : '\nTodos os pares atendem à WCAG 2.2 AA.',
);
process.exit(falhas ? 1 : 0);
