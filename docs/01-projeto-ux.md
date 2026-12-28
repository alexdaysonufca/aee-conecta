# Projeto de UX/UI – AEE Conecta

Documento de projeto da interface e da experiência de uso do aplicativo
AEE Conecta. Define para quem o app é feito, como as pessoas navegam, como
cada tela se organiza e quais regras visuais e de linguagem valem em todo o
app.

## 1. Objetivo do aplicativo

Permitir que profissionais do Atendimento Educacional Especializado (AEE)
registrem e acompanhem, pelo celular, as demandas de acessibilidade dos
estudantes: qual barreira foi identificada, qual recurso de acessibilidade
é necessário e em que situação está o atendimento.

O app segue o modelo social da deficiência e a Lei Brasileira de Inclusão
(Lei 13.146/2015): o registro descreve a barreira do ambiente, não uma
característica da pessoa.

## 2. Personas

As personas são fictícias e representam os perfis de uso previstos. Cada
profissional vê e gerencia apenas os próprios registros.

### 2.1 Joana Ribeiro – professora de sala de recursos

- **Perfil:** 38 anos, professora do AEE em uma sala de recursos
  multifuncionais de escola municipal no Cariri cearense.
- **Tecnologia:** celular Android intermediário, com a fonte do sistema
  ampliada por causa da presbiopia. Internet móvel instável na escola.
- **Rotina:** atende vários estudantes por dia, em intervalos curtos.
  Hoje anota as demandas em um caderno e perde o histórico.
- **Objetivos:** registrar uma demanda em menos de um minuto, logo após o
  atendimento, e saber o que ainda está pendente.
- **Frustrações:** formulários longos, textos pequenos e aplicativos que
  perdem o que foi digitado quando a internet cai.
- **O que o app precisa oferecer:** formulário curto com opções prontas,
  textos que crescem com a fonte do sistema sem quebrar o layout e aviso
  claro quando algo não foi salvo.

### 2.2 Carlos Menezes – professor do AEE, pessoa cega

- **Perfil:** 45 anos, professor do AEE em um instituto federal. É cego e
  usa o celular com o leitor de tela TalkBack.
- **Tecnologia:** celular Android com TalkBack e teclado virtual por voz.
- **Rotina:** acompanha estudantes de vários cursos e precisa revisar
  com frequência os atendimentos pendentes.
- **Objetivos:** filtrar rapidamente os atendimentos por status e
  atualizar o status sem depender de ajuda.
- **Frustrações:** botões sem nome ("botão, botão"), ícones sem
  descrição, mensagens de erro que aparecem só na tela e não são lidas, e
  listas em que não se sabe a que registro um botão pertence.
- **O que o app precisa oferecer:** rótulos completos em todos os
  controles, ordem de leitura lógica, anúncios de sucesso e erro e botões
  que dizem de qual estudante é o registro ("Excluir atendimento de Ana
  Souza").

## 3. Cenários de uso

1. **Primeiro acesso:** Joana instala o app, cria a conta com e-mail e
   senha e vê uma tela inicial vazia que explica o primeiro passo.
2. **Registro rápido:** ao fim de um atendimento, Joana toca em "Novo
   atendimento", escolhe a barreira em opções prontas, digita o recurso e
   salva. O registro aparece no topo da lista.
3. **Atualização de status:** o recurso chegou. Joana busca o nome do
   estudante, abre a edição e muda o status para "Concluído".
4. **Revisão por leitor de tela:** Carlos filtra "Pendente", percorre os
   cards com o TalkBack e ouve, em cada um, estudante, barreira, recurso e
   status.
5. **Exclusão segura:** Carlos encontra um registro duplicado, toca em
   "Excluir atendimento de Marcos Lima", ouve a confirmação e decide.
6. **Falha de conexão:** a internet cai durante o salvamento. O app avisa
   que não foi possível salvar e mantém os dados no formulário para tentar
   de novo.

## 4. Jornada do usuário

### 4.1 Entrar

- **Ação:** abrir o app e entrar com e-mail e senha.
- **Pontos de atenção:** esquecer a regra de senha; teclado cobrindo os
  campos.
- **Resposta do projeto:** regra de senha visível antes de digitar,
  gerenciador de senhas permitido, tela com rolagem e sessão mantida
  depois do primeiro login.

### 4.2 Registrar

- **Ação:** cadastrar um atendimento.
- **Pontos de atenção:** pressa; dúvida sobre o tipo de barreira.
- **Resposta do projeto:** opções prontas com descrição de cada barreira,
  `Enter` avançando entre campos e status já preenchido como "Pendente".

### 4.3 Acompanhar

- **Ação:** ver o que está pendente.
- **Pontos de atenção:** listas longas; status percebido só pela cor.
- **Resposta do projeto:** busca, filtro por status, status com ícone e
  texto e registros mais recentes primeiro.

### 4.4 Atualizar

- **Ação:** mudar status ou corrigir dados.
- **Pontos de atenção:** redigitar tudo; sair sem salvar.
- **Resposta do projeto:** formulário de edição já preenchido e aviso
  "Descartar alterações?".

### 4.5 Excluir e sair

- **Ação:** remover um registro e encerrar a sessão.
- **Pontos de atenção:** exclusão acidental.
- **Resposta do projeto:** confirmação com o nome do estudante e
  confirmação antes de sair.

## 5. Fluxo de navegação

```mermaid
flowchart TD
  A(["Abrir o app"]) --> B{"Sessão ativa?"}
  B -- "Não" --> L["Tela 1: Entrar ou criar conta"]
  B -- "Sim" --> H["Tela 2: Meus atendimentos"]
  L -- "Entrou ou criou a conta" --> H
  H -- "Novo atendimento" --> F["Tela 3: Formulário"]
  H -- "Editar" --> F
  F -- "Salvar" --> H
  F -- "Voltar ou Cancelar" --> D{"Há alterações?"}
  D -- "Não" --> H
  D -- "Descartar" --> H
  D -- "Continuar editando" --> F
  H -- "Excluir e confirmar" --> H
  H -- "Sair e confirmar" --> L
```

Descrição textual do fluxo:

1. Ao abrir o app, se houver sessão ativa, a pessoa vai direto para a
   Tela 2; se não houver, vai para a Tela 1.
2. Na Tela 1, depois de entrar ou criar a conta, a pessoa vai para a
   Tela 2.
3. Na Tela 2, "Novo atendimento" e "Editar" abrem a Tela 3. Excluir
   (depois de confirmar) mantém a pessoa na Tela 2. Sair (depois de
   confirmar) volta para a Tela 1.
4. Na Tela 3, "Salvar" volta para a Tela 2 com a mensagem "Atendimento
   salvo". "Voltar" ou "Cancelar" sem alterações volta para a Tela 2; com
   alterações, pergunta se a pessoa quer descartá-las.

## 6. Wireframes de baixa fidelidade

Os wireframes mostram a hierarquia e a ordem dos elementos, não o visual
final. Convenções: `[ texto ]` é botão ou campo, `( )` é opção não
selecionada, `(o)` é opção selecionada e `(!)` é mensagem de erro.

### 6.1 Tela 1 – Entrar (padrão)

```text
+------------------------------------------+
| AEE Conecta                    (título)  |
| Acompanhe as demandas de acessibilidade  |
| dos estudantes.                          |
|                                          |
| [ (o) Entrar   |   ( ) Criar conta    ]  |
|                                          |
| * campo obrigatório                      |
|                                          |
| E-mail *                                 |
| [ nome@escola.edu.br                  ]  |
|                                          |
| Senha *                                  |
| [ ********                 [ Mostrar ]]  |
|                                          |
| [               Entrar                ]  |
+------------------------------------------+
```

### 6.2 Tela 1 – Entrar (com erros)

```text
+------------------------------------------+
| AEE Conecta                    (título)  |
|                                          |
| [ (o) Entrar   |   ( ) Criar conta    ]  |
|                                          |
| * campo obrigatório                      |
|                                          |
| E-mail *                                 |
| [ joana@escola                        ]  |
| (!) Digite um e-mail válido, como        |
|     nome@escola.edu.br.                  |
|                                          |
| Senha *                                  |
| [ ********                 [ Mostrar ]]  |
|                                          |
| (!) E-mail ou senha incorretos. Confira  |
|     e tente novamente.     (anunciado)   |
|                                          |
| [               Entrar                ]  |
+------------------------------------------+
```

### 6.3 Tela 1 – Criar conta

```text
+------------------------------------------+
| AEE Conecta                    (título)  |
| Acompanhe as demandas de acessibilidade  |
| dos estudantes.                          |
|                                          |
| [ ( ) Entrar   |   (o) Criar conta    ]  |
|                                          |
| * campo obrigatório                      |
|                                          |
| E-mail *                                 |
| [ nome@escola.edu.br                  ]  |
|                                          |
| Senha *                                  |
| [ ********                 [ Mostrar ]]  |
| Use 8 ou mais caracteres, com letras e   |
| números.                                 |
|                                          |
| [            Criar conta              ]  |
+------------------------------------------+
```

### 6.4 Tela 2 – Meus atendimentos (com registros)

```text
+------------------------------------------+
| Meus atendimentos           [ Sair ]     |
|                                          |
| [ Buscar por estudante ou recurso     ]  |
|                                          |
| Filtrar (rolagem lateral):               |
| (o) Todos  ( ) Pendente  ( ) Em and...   |
|                                          |
| 2 atendimentos                           |
|                                          |
| +------------------------------------+   |
| | Ana Souza                          |   |
| | 5º ano B                           |   |
| | Barreira: Comunicacional           |   |
| | Recurso: Intérprete de Libras      |   |
| | [relógio] Pendente                 |   |
| | [ Editar ]             [ Excluir ] |   |
| +------------------------------------+   |
|                                          |
| +------------------------------------+   |
| | Marcos Lima                        |   |
| | 1º ano – Informática               |   |
| | Barreira: Tecnológica              |   |
| | Recurso: Leitor de tela            |   |
| | [progresso] Em andamento           |   |
| | [ Editar ]             [ Excluir ] |   |
| +------------------------------------+   |
|                                          |
|              [ + Novo atendimento ]      |
+------------------------------------------+
```

### 6.5 Tela 2 – Primeiro uso (lista vazia)

```text
+------------------------------------------+
| Meus atendimentos           [ Sair ]     |
|                                          |
|       (ilustração decorativa,            |
|        ignorada pelo leitor de tela)     |
|                                          |
| Nenhum atendimento ainda                 |
|                                          |
| Registre a primeira demanda de           |
| acessibilidade para acompanhar o         |
| andamento aqui.                          |
|                                          |
| [ Cadastrar o primeiro atendimento    ]  |
+------------------------------------------+
```

### 6.6 Tela 2 – Busca sem resultado

```text
+------------------------------------------+
| Meus atendimentos           [ Sair ]     |
|                                          |
| [ Paulo                          [x]  ]  |
|                                          |
| Nenhum resultado para "Paulo".           |
| Confira o nome ou busque pelo recurso.   |
|                                          |
| [ Limpar busca ]                         |
+------------------------------------------+
```

### 6.7 Tela 2 – Erro de conexão

```text
+------------------------------------------+
| Meus atendimentos           [ Sair ]     |
|                                          |
| (!) Não foi possível carregar os         |
|     atendimentos.                        |
|                                          |
| Verifique sua conexão com a internet e   |
| tente de novo.                           |
|                                          |
| [ Tentar novamente ]                     |
+------------------------------------------+
```

### 6.8 Tela 2 – Confirmação de exclusão

```text
+------------------------------------------+
| (fundo escurecido)                       |
|                                          |
| +------------------------------------+   |
| | Excluir atendimento?               |   |
| |                                    |   |
| | O atendimento de Ana Souza será    |   |
| | excluído. Esta ação não pode ser   |   |
| | desfeita.                          |   |
| |                                    |   |
| |          [ Cancelar ] [ Excluir ]  |   |
| +------------------------------------+   |
+------------------------------------------+
```

### 6.9 Tela 3 – Novo atendimento

```text
+------------------------------------------+
| [<- Voltar]  Novo atendimento            |
|                                          |
| * campo obrigatório                      |
|                                          |
| Nome do estudante *                      |
| [                                     ]  |
|                                          |
| Turma ou curso *                         |
| [ Ex.: 5º ano B                       ]  |
|                                          |
| Tipo de barreira *                       |
| ( ) Comunicacional  ( ) Pedagógica       |
| ( ) Tecnológica     ( ) Arquitetônica    |
| ( ) Atitudinal                           |
|                                          |
| Recurso de acessibilidade *              |
| [ Ex.: Intérprete de Libras           ]  |
|                                          |
| Status                                   |
| [(o) Pendente | Em andamento | Concl. ]  |
|                                          |
| Observações                              |
| [                                     ]  |
| [                                     ]  |
|                                   0/500  |
|                                          |
| [ Cancelar ]     [ Salvar atendimento ]  |
+------------------------------------------+
```

### 6.10 Tela 3 – Erros de validação

```text
+------------------------------------------+
| [<- Voltar]  Novo atendimento            |
|                                          |
| * campo obrigatório                      |
|                                          |
| Nome do estudante *        (foco aqui)   |
| [ A                                   ]  |
| (!) Digite pelo menos 2 caracteres.      |
|                                          |
| Turma ou curso *                         |
| [ 5º ano B                            ]  |
|                                          |
| Tipo de barreira *                       |
| ( ) Comunicacional  ( ) Pedagógica       |
| ( ) Tecnológica     ( ) Arquitetônica    |
| ( ) Atitudinal                           |
| (!) Escolha o tipo de barreira.          |
|                                          |
| Anúncio: "2 campos precisam de           |
| correção. Nome do estudante: digite      |
| pelo menos 2 caracteres."                |
+------------------------------------------+
```

### 6.11 Tela 3 – Alterações não salvas

```text
+------------------------------------------+
| (fundo escurecido)                       |
|                                          |
| +------------------------------------+   |
| | Descartar alterações?              |   |
| |                                    |   |
| | As alterações feitas neste         |   |
| | atendimento não foram salvas.      |   |
| |                                    |   |
| | [ Continuar editando ] [Descartar] |   |
| +------------------------------------+   |
+------------------------------------------+
```

## 7. Ordem de leitura e foco

A ordem de leitura do leitor de tela segue a ordem visual, de cima para
baixo.

- **Tela 1:** título → descrição → seletor Entrar/Criar conta → legenda
  de campo obrigatório → e-mail → senha → regra da senha → botão
  principal. Erros de envio são anunciados assim que aparecem.
- **Tela 2:** título e botão "Sair" → busca → filtros → contagem de
  resultados → cards (cada card é lido como um bloco, seguido dos botões
  "Editar" e "Excluir" daquele estudante) → botão "Novo atendimento".
- **Tela 3:** voltar e título → legenda de campo obrigatório → campos na
  ordem do formulário → "Cancelar" → "Salvar atendimento". Ao salvar com
  erro, o foco vai para o primeiro campo inválido.

Leitura de um card pelo leitor de tela: "Ana Souza, 5º ano B. Barreira
comunicacional. Recurso: intérprete de Libras. Status: pendente".

## 8. Tokens de design

### 8.1 Cores

Fonte única: `src/theme/tokens.json`. Verificação automática:
`node scripts/check-contrast.mjs` (fórmula de luminância relativa da WCAG
2.2). Resultado atual: os 42 pares verificados (21 por tema) atendem ao
nível AA.

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| background | `#FFFFFF` | `#121316` | Fundo das telas |
| surface | `#FFFFFF` | `#1B1C20` | Cards, diálogos |
| surfaceVariant | `#F1F3F9` | `#2A2C31` | Fundo de campos |
| onSurface | `#1B1B1F` | `#E3E2E6` | Texto principal |
| onSurfaceVariant | `#44474F` | `#C4C6D0` | Texto secundário |
| outline | `#74777F` | `#8E9099` | Bordas de campos e cards |
| primary | `#0B57D0` | `#A8C7FA` | Ação principal, foco |
| onPrimary | `#FFFFFF` | `#062E6F` | Texto sobre primary |
| primaryContainer | `#D8E2FF` | `#0842A0` | Fundo do FAB |
| onPrimaryContainer | `#001A41` | `#D8E2FF` | Texto do FAB |
| secondaryContainer | `#DAE2F9` | `#3E4759` | Item selecionado |
| onSecondaryContainer | `#131C2B` | `#DAE2F9` | Texto selecionado |
| error | `#B3261E` | `#F2B8B5` | Erros |
| onError | `#FFFFFF` | `#601410` | Texto sobre error |
| statusPendente | `#8A4B00` | `#FFB870` | Status Pendente |
| statusAndamento | `#0B57D0` | `#A8C7FA` | Status Em andamento |
| statusConcluido | `#146C2E` | `#6DD58C` | Status Concluído |
| inverseSurface | `#303034` | `#E3E2E6` | Fundo da mensagem |
| inverseOnSurface | `#F2F0F4` | `#303034` | Texto da mensagem |
| inversePrimary | `#A8C7FA` | `#0B57D0` | Ação da mensagem |
| elevation.level3 | `#E4EDFA` | `#2B2F38` | Fundo da busca |

Os níveis de elevação (`elevation.level1` a `level5`) misturam a cor
primária com a superfície (5% a 14%), como no Material Design 3, para não
herdar o roxo padrão do React Native Paper.

Menores razões de contraste encontradas:

- texto: 6,39:1 no tema claro e 4,95:1 no tema escuro (mínimo 4,5:1);
- bordas e ícones: 4,48:1 no tema claro e 5,35:1 no tema escuro (mínimo
  3:1).

### 8.2 Status

O status nunca depende só da cor (WCAG 1.4.1): sempre aparece com ícone e
texto.

| Status | Ícone (Material Community) | Texto |
| --- | --- | --- |
| Pendente | `clock-outline` | Pendente |
| Em andamento | `progress-clock` | Em andamento |
| Concluído | `check-circle-outline` | Concluído |

### 8.3 Tipografia

Escala do Material Design 3, com a fonte do sistema (Roboto no Android,
San Francisco no iOS). Todos os tamanhos acompanham a fonte escolhida no
celular (`allowFontScaling` ativo).

| Estilo MD3 | Tamanho | Uso |
| --- | --- | --- |
| headlineSmall | 24 | Título da tela |
| titleMedium | 16 | Nome do estudante no card |
| bodyLarge | 16 | Campos e textos principais |
| bodyMedium | 14 | Textos secundários do card |
| labelLarge | 14 | Botões e filtros |
| bodySmall | 12 | Contador de caracteres |

### 8.4 Espaçamento, forma e toque

- Grade de 8 dp: espaçamentos de 4, 8, 16 e 24 dp.
- Margem lateral das telas: 16 dp.
- Área de toque mínima: 48 × 48 dp, com pelo menos 8 dp entre alvos.
- Cantos e elevação: padrão do Material Design 3 (React Native Paper).
- Nenhuma altura fixa em elementos com texto.

## 9. Componentes e padrões de interação

| Componente | Onde | Regra principal |
| --- | --- | --- |
| `Appbar.Header` | Telas 2 e 3 | Título da tela como cabeçalho |
| `FormField` (`TextInput`) | Telas 1 e 3 | Label visível; erro no rótulo |
| `HelperText` | Telas 1 e 3 | Erro abaixo do campo, anunciado |
| `SeletorModo` | Telas 1 a 3 | Abas ou opções; quebra linha |
| `Chip` | Telas 2 e 3 | Filtros e tipo de barreira |
| `Searchbar` | Tela 2 | Busca por estudante ou recurso |
| `Card` | Tela 2 | Um atendimento por card |
| `ConfirmDialog` | Telas 2 e 3 | Em `Modal`; botões quebram linha |
| `FAB` | Tela 2 | Label visível "Novo atendimento" |
| `Snackbar` | Global | Sucesso e erro, sem mover o foco |
| `ActivityIndicator` | Telas 2 e 3 | Carregamento com rótulo |

Padrões:

- Botão principal à direita; ação destrutiva com cor de erro e sempre
  confirmada.
- Botão "Salvar" sempre habilitado: ao tocar, valida e explica o que
  falta.
- Operações em andamento bloqueiam o toque duplo e mostram carregamento
  no próprio botão.
- Mensagens de sucesso no Snackbar global, que continua visível depois de
  mudar de tela.

## 10. Guia de conteúdo e linguagem

### 10.1 Princípios

- Linguagem simples (ISO 24495-1): frases curtas, palavras comuns, voz
  ativa.
- Tratamento direto e respeitoso, sem infantilizar.
- Botões com verbo de ação que diz o resultado ("Salvar atendimento").
- Mensagens de erro dizem o que aconteceu e o que fazer.
- Nenhuma informação só por cor, posição ou forma.

### 10.2 Termos

| Usar | Evitar |
| --- | --- |
| pessoa com deficiência | portador de deficiência, deficiente |
| estudante com deficiência | aluno especial, aluno de inclusão |
| pessoa cega, pessoa com baixa visão | ceguinho, "sofre de cegueira" |
| pessoa surda | surdo-mudo |
| Libras, intérprete de Libras | linguagem de sinais |
| pessoa usuária de cadeira de rodas | confinado à cadeira de rodas |
| barreira | problema do aluno |
| recurso de acessibilidade | adaptação para o aluno especial |

### 10.3 Textos da interface

| Contexto | Texto |
| --- | --- |
| Título da Tela 2 | Meus atendimentos |
| Título da Tela 3 (novo) | Novo atendimento |
| Título da Tela 3 (edição) | Editar atendimento |
| Botão flutuante | Novo atendimento |
| Botão do formulário | Salvar atendimento |
| Legenda | * campo obrigatório |
| Regra de senha | 8 ou mais caracteres, com letras e números |
| Sucesso ao salvar | Atendimento salvo. |
| Sucesso ao excluir | Atendimento excluído. |
| Lista vazia | Nenhum atendimento ainda |
| Busca vazia | Nenhum resultado para "termo". |

### 10.4 Mensagens de erro

- **E-mail ou senha incorretos:** "E-mail ou senha incorretos. Confira e
  tente novamente."
- **E-mail já cadastrado:** "Este e-mail já tem uma conta. Toque em
  Entrar para acessar."
- **Senha fraca:** "A senha precisa ter 8 ou mais caracteres, com letras
  e números."
- **E-mail inválido:** "Digite um e-mail válido, como `nome@escola.edu.br`."
- **E-mail não confirmado:** "Confirme seu e-mail pelo link que enviamos
  e tente de novo."
- **Muitas tentativas:** "Muitas tentativas seguidas. Aguarde alguns
  minutos e tente de novo."
- **Sem conexão:** "Sem conexão com a internet. Verifique e tente de
  novo."
- **Campo obrigatório:** "Preencha o nome do estudante." (o texto cita o
  campo)
- **Tamanho mínimo:** "Digite pelo menos 2 caracteres."
- **Barreira não escolhida:** "Escolha o tipo de barreira."
- **Falha ao salvar:** "Não foi possível salvar. Seus dados continuam no
  formulário. Tente de novo."
- **Falha ao excluir:** "Não foi possível excluir. Atualize a lista e
  tente de novo."
- **Erro inesperado:** "Algo deu errado. Tente de novo em instantes."

## 11. Critérios de aceite por tela

### 11.1 Tela 1 – Autenticação

- [ ] A pessoa cria uma conta com e-mail e senha.
- [ ] A pessoa entra com uma conta existente.
- [ ] A regra de senha aparece antes da digitação.
- [ ] É possível mostrar e ocultar a senha, e colar a senha.
- [ ] Cada erro aparece junto ao campo e é anunciado pelo leitor de tela.
- [ ] O botão mostra carregamento e não aceita toque duplo.
- [ ] A sessão continua ativa ao reabrir o app.

### 11.2 Tela 2 – Meus atendimentos

- [ ] A pessoa vê apenas os próprios atendimentos, do mais recente ao
  mais antigo.
- [ ] A pessoa busca por nome do estudante ou recurso.
- [ ] A pessoa filtra por status.
- [ ] Cada card mostra estudante, turma, barreira, recurso e status (com
  ícone e texto).
- [ ] Os botões de cada card dizem de qual estudante é o registro.
- [ ] Excluir pede confirmação e mostra "Atendimento excluído."
- [ ] Os estados de carregamento, vazio, busca sem resultado e erro de
  conexão aparecem com orientação do que fazer.
- [ ] Sair pede confirmação.

### 11.3 Tela 3 – Cadastro e edição

- [ ] O título diz se é um novo atendimento ou uma edição.
- [ ] Na edição, os campos chegam preenchidos.
- [ ] Os tipos de barreira vêm do banco de dados, com descrição.
- [ ] O status é escolhido em opções prontas.
- [ ] Ao salvar com erro, o foco vai para o primeiro campo inválido e o
  erro é anunciado.
- [ ] Sair com alterações não salvas pede confirmação.
- [ ] Depois de salvar, a pessoa volta para a lista e vê "Atendimento
  salvo."
- [ ] O formulário funciona com fonte em 200% e em paisagem.

## 12. Decisões de projeto

- **Segunda persona:** a coordenação pedagógica, pensada no início, foi
  trocada por um professor do AEE cego. Cada profissional vê só os
  próprios registros (regra de segurança do banco), então a coordenação
  não teria como acompanhar as demandas de outras pessoas. A troca mantém
  a persona usuária de tecnologia assistiva.
- **Sem campo "confirmar senha":** o botão "Mostrar senha" permite
  conferir o que foi digitado e evita digitar duas vezes (WCAG 3.3.7 e
  3.3.8).
- **Botão "Salvar" sempre habilitado:** um botão desabilitado não explica
  o que falta e não recebe foco do leitor de tela.
- **Status inicial "Pendente":** o caso mais comum vem preenchido, o que
  reduz toques.
- **Tipos de barreira em opções prontas:** evita erros de digitação e
  mantém os dados consistentes para busca e filtro.
