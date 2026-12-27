# Modelo de dados – AEE Conecta

Modelo do banco de dados do aplicativo AEE Conecta no Supabase
(PostgreSQL). O esquema é criado por migrações versionadas em
`supabase/migrations/`.

## 1. Visão geral

O modelo tem três entidades:

- **Usuário** (`auth.users`): profissional do AEE com conta no app.
  Tabela gerenciada pelo Supabase Auth.
- **Tipo de barreira** (`public.tipos_barreira`): lista de referência
  com os cinco tipos de barreira usados no app. O app só lê esta tabela.
- **Atendimento** (`public.atendimentos_aee`): demanda de acessibilidade
  registrada por um profissional para um estudante.

Relacionamentos:

- um usuário registra zero ou mais atendimentos; cada atendimento pertence
  a exatamente um usuário;
- um tipo de barreira classifica zero ou mais atendimentos; cada
  atendimento tem exatamente um tipo de barreira.

## 2. Diagrama entidade-relacionamento

```mermaid
erDiagram
  AUTH_USERS ||--o{ ATENDIMENTOS_AEE : "registra"
  TIPOS_BARREIRA ||--o{ ATENDIMENTOS_AEE : "classifica"
  AUTH_USERS {
    uuid id PK
    text email
  }
  TIPOS_BARREIRA {
    smallint id PK
    text nome UK
    text descricao
    smallint ordem
  }
  ATENDIMENTOS_AEE {
    uuid id PK
    uuid user_id FK
    text nome_estudante
    text turma_ou_curso
    smallint tipo_barreira_id FK
    text recurso_acessibilidade
    text observacoes
    text status
    timestamptz created_at
    timestamptz updated_at
  }
```

Descrição textual: `ATENDIMENTOS_AEE.user_id` aponta para
`AUTH_USERS.id` e `ATENDIMENTOS_AEE.tipo_barreira_id` aponta para
`TIPOS_BARREIRA.id`, ambos em relações de um para muitos.

## 3. Dicionário de dados

### 3.1 `auth.users`

Tabela interna do Supabase Auth. O app usa apenas:

| Campo | Tipo | Uso no app |
| --- | --- | --- |
| `id` | `uuid` | Dono dos atendimentos |
| `email` | `text` | Login |

### 3.2 `public.tipos_barreira`

| Campo | Tipo | Obrig. | Regra |
| --- | --- | --- | --- |
| `id` | `smallint` | sim | Gerado pelo banco (identity) |
| `nome` | `text` | sim | Único |
| `descricao` | `text` | sim | Texto de apoio exibido no formulário |
| `ordem` | `smallint` | sim | Ordem de exibição; padrão 0 |

Valores cadastrados (migração de dados de apoio):

| Ordem | Nome | Descrição |
| --- | --- | --- |
| 1 | Comunicacional | Dificulta expressar ou receber mensagens |
| 2 | Pedagógica | Práticas ou materiais que ignoram a diversidade |
| 3 | Tecnológica | Falta de tecnologia assistiva ou recurso digital |
| 4 | Arquitetônica | Obstáculos físicos em edificações e espaços |
| 5 | Atitudinal | Atitudes que prejudicam a participação |

As descrições acima estão resumidas; o texto completo está na migração.

### 3.3 `public.atendimentos_aee`

| Campo | Tipo | Obrig. | Regra |
| --- | --- | --- | --- |
| `id` | `uuid` | sim | Gerado pelo banco |
| `user_id` | `uuid` | sim | Dono; padrão `auth.uid()` |
| `nome_estudante` | `text` | sim | 2 a 120 caracteres |
| `turma_ou_curso` | `text` | sim | 1 a 80 caracteres |
| `tipo_barreira_id` | `smallint` | sim | Chave para `tipos_barreira` |
| `recurso_acessibilidade` | `text` | sim | 2 a 160 caracteres |
| `observacoes` | `text` | não | Até 500 caracteres |
| `status` | `text` | sim | Pendente, Em andamento ou Concluído |
| `created_at` | `timestamptz` | sim | Data de criação |
| `updated_at` | `timestamptz` | sim | Atualizado por trigger |

Os limites de tamanho ignoram espaços no início e no fim (`trim`) e são
os mesmos validados no formulário do app.

## 4. Regras de integridade

- **Dono automático:** `user_id` tem padrão `auth.uid()`. O app não envia
  esse campo, e a política de inserção recusa qualquer outro valor.
- **Exclusão em cascata:** se a conta for removida, os atendimentos dela
  também são removidos (`on delete cascade`).
- **Tipo de barreira válido:** chave estrangeira para `tipos_barreira`;
  não é possível usar um tipo inexistente.
- **Status controlado:** restrição `check` aceita só os três valores.
- **Data de atualização confiável:** a função `set_updated_at()` e o
  trigger `atendimentos_aee_set_updated_at` gravam a data do servidor a
  cada alteração, sem depender do relógio do celular. A função usa
  `search_path` vazio, como recomenda o Security Advisor do Supabase.

## 5. Segurança (Row Level Security)

O RLS fica ativo nas duas tabelas. Sem uma política que permita, nenhum
acesso acontece.

| Tabela | Operação | Quem | Condição |
| --- | --- | --- | --- |
| `tipos_barreira` | select | autenticados | Todas as linhas |
| `tipos_barreira` | escrita | ninguém | Sem política |
| `atendimentos_aee` | select | autenticados | `auth.uid() = user_id` |
| `atendimentos_aee` | insert | autenticados | `auth.uid() = user_id` |
| `atendimentos_aee` | update | autenticados | `auth.uid() = user_id` |
| `atendimentos_aee` | delete | autenticados | `auth.uid() = user_id` |

- Visitantes sem login (papel `anon`) não têm política e não acessam
  nada.
- A política de update verifica o dono antes (`using`) e depois
  (`with check`) da alteração, o que impede transferir um registro para
  outra pessoa.
- As políticas usam `(select auth.uid())`, forma recomendada pelo
  Supabase para o valor ser calculado uma vez por consulta.

## 6. Índices

| Índice | Colunas | Motivo |
| --- | --- | --- |
| `atendimentos_aee_user_updated_idx` | `user_id`, `updated_at desc` | Lista |
| `atendimentos_aee_tipo_idx` | `tipo_barreira_id` | Chave estrangeira |

O primeiro atende à consulta principal da Tela 2 (atendimentos do usuário,
mais recentes primeiro). O segundo evita o alerta de chave estrangeira sem
índice do Performance Advisor.

## 7. Operações do app

| Tela | Operação | Tabela |
| --- | --- | --- |
| Tela 2 | Listar atendimentos com o nome da barreira | ambas |
| Tela 2 | Excluir atendimento | `atendimentos_aee` |
| Tela 3 | Listar tipos de barreira | `tipos_barreira` |
| Tela 3 | Ler um atendimento para edição | `atendimentos_aee` |
| Tela 3 | Inserir atendimento | `atendimentos_aee` |
| Tela 3 | Atualizar atendimento | `atendimentos_aee` |

A listagem usa o relacionamento do Supabase para trazer o nome da
barreira na mesma consulta: `tipos_barreira ( id, nome )`.

## 8. Privacidade (LGPD)

- Os registros envolvem dados pessoais de crianças e adolescentes e podem
  revelar informação de saúde, que a LGPD trata como dado sensível.
- O modelo coleta o mínimo: nome, turma, barreira, recurso, status e
  observações opcionais. Não há data de nascimento, documento, diagnóstico
  nem foto.
- Em desenvolvimento, testes e demonstrações, o banco recebe somente dados
  fictícios.
- O campo de observações não deve receber diagnóstico ou laudo; o
  formulário orienta isso no texto de apoio.

## 9. Decisões de modelagem

- **Tabela de apoio em vez de texto livre:** os tipos de barreira ficam
  em uma tabela lida pelo app. Isso padroniza os dados, permite descrição
  para cada opção e demonstra leitura de base de dados com
  relacionamento.
- **Status como texto com `check`:** são só três valores fixos, ligados à
  regra de negócio; uma restrição simples basta e deixa as consultas
  legíveis.
- **Tipos de barreira como migração:** são dados de referência do sistema
  e precisam existir em qualquer ambiente, por isso não ficam em
  `seed.sql`, que o Supabase só aplica no ambiente local.
- **Chave `uuid` nos atendimentos:** evita identificadores sequenciais
  previsíveis em registros com dados pessoais.
