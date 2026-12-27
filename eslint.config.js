// Configuração do ESLint (formato flat) com as regras do Expo.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

const globaisJest = Object.fromEntries(
  [
    'jest',
    'describe',
    'it',
    'test',
    'expect',
    'beforeAll',
    'beforeEach',
    'afterAll',
    'afterEach',
  ].map((nome) => [nome, 'readonly']),
);

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ['dist/*', '.expo/*', '.venv/*', 'node_modules/*', 'supabase/*'],
  },
  {
    files: ['__tests__/**/*.js', '**/*.test.js', 'jest.setup.js'],
    languageOptions: { globals: globaisJest },
  },
  {
    // Scripts Node.js (fora do app): podem ler variáveis de ambiente por nome.
    files: ['scripts/**/*.mjs'],
    rules: { 'expo/no-dynamic-env-var': 'off' },
  },
]);
