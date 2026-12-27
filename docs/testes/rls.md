# Testes de segurança do banco (RLS)

Resultado dos testes de Row Level Security e das verificações do banco do
AEE Conecta no Supabase.

- **Data:** 26/12/2026
- **Ambiente:** projeto Supabase de desenvolvimento, região São Paulo
  (`sa-east-1`), somente com dados fictícios.
- **Migrações:** `20261227013812_schema_inicial` e
  `20261227013817_tipos_barreira`.

## 1. Testes automatizados

O script `scripts/test-rls.mjs` usa as APIs de Auth e REST do Supabase, as
mesmas usadas pelo app, com dois usuários de teste (A e B).

```bash
node --env-file=.env --env-file=.env.test.local scripts/test-rls.mjs
```

| Perfil | Verificação | Resultado |
| --- | --- | --- |
| Visitante | Não lê atendimentos | Aprovado |
| Visitante | Não lê tipos de barreira | Aprovado |
| A (dono) | Lê os 5 tipos de barreira | Aprovado |
| A (dono) | Insere um atendimento | Aprovado |
| A (dono) | O banco preenche `user_id` com A | Aprovado |
| A (dono) | Status padrão é Pendente | Aprovado |
| A (dono) | Lê o próprio atendimento | Aprovado |
| A (dono) | Atualiza o próprio atendimento | Aprovado |
| A (dono) | Trigger atualiza `updated_at` | Aprovado |
| A (dono) | Recusa nome com menos de 2 caracteres | Aprovado |
| B (outra pessoa) | Não vê o atendimento de A | Aprovado |
| B (outra pessoa) | Não edita o atendimento de A | Aprovado |
| B (outra pessoa) | Não exclui o atendimento de A | Aprovado |
| B (outra pessoa) | Atendimento de A continua intacto | Aprovado |
| B (outra pessoa) | Não insere atendimento em nome de A | Aprovado |
| A (dono) | Exclui o próprio atendimento | Aprovado |

Total: 16 aprovados, 0 reprovados. Ao final, os registros de teste foram
removidos (0 atendimentos restantes).

## 2. Verificações da estrutura

Consultas somente leitura com `npx supabase db query --remote --read-only`.

- **RLS ativo:** `atendimentos_aee` e `tipos_barreira`.
- **Políticas:** quatro em `atendimentos_aee` (select, insert, update e
  delete, para `authenticated`) e uma em `tipos_barreira` (select, para
  `authenticated`).
- **Tipos de barreira:** os 5 cadastrados, na ordem prevista.

Permissões por papel (resultado de `has_table_privilege`):

| Tabela | Papel | Leitura | Inserção | Edição | Exclusão |
| --- | --- | --- | --- | --- | --- |
| `atendimentos_aee` | `anon` | não | não | não | não |
| `atendimentos_aee` | `authenticated` | sim | sim | sim | sim |
| `tipos_barreira` | `anon` | não | não | não | não |
| `tipos_barreira` | `authenticated` | sim | não | não | não |

## 3. Verificações do Supabase (advisors)

Comando: `npx supabase issues --remote` (segurança, desempenho e saúde).

| Item | Nível | Decisão |
| --- | --- | --- |
| Proteção contra senhas vazadas desativada | Alerta | Aceito |
| Índice `atendimentos_aee_tipo_idx` ainda não usado | Informação | Mantido |

- **Senhas vazadas:** a verificação no HaveIBeenPwned só existe no plano
  Pro do Supabase, e o projeto usa o plano gratuito. Como mitigação, a
  senha exige 8 ou mais caracteres, com letras e números.
- **Índice não usado:** a tabela ainda está vazia. O índice cobre a chave
  estrangeira `tipo_barreira_id` e evita o alerta de chave estrangeira sem
  índice quando houver dados.
