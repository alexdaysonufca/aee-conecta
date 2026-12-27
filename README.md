# AEE Conecta

![Versão do React Native usada no projeto][badge-react-native]
![Versão do Expo usada no projeto][badge-expo]
![Linguagem JavaScript][badge-javascript]
![Versão do React Native Paper usada no projeto][badge-paper]
![Versão do React Navigation usada no projeto][badge-navigation]
![Versão do cliente Supabase usada no projeto][badge-supabase]
![Banco de dados PostgreSQL][badge-postgresql]
![Versão do Jest usada no projeto][badge-jest]
![Versão do ESLint usada no projeto][badge-eslint]
![Versão do Prettier usada no projeto][badge-prettier]
![Versão do markdownlint usada no projeto][badge-markdownlint]
![Licença PolyForm Noncommercial 1.0.0][badge-licenca]
![Versão publicada do aplicativo][badge-versao]

Aplicativo mobile para registrar e acompanhar as demandas de
acessibilidade dos estudantes atendidos pelo Atendimento Educacional
Especializado (AEE).

> Versão 1.0.0 disponível para Android: veja
> [Instalar o aplicativo](#instalar-o-aplicativo).

![Tela de login do AEE Conecta, tema claro][img-login-claro]
![Lista de atendimentos com busca e filtros, tema claro][img-lista-claro]
![Formulário de edição de atendimento, tema claro][img-formulario-claro]

## Sobre o projeto

Profissionais do AEE identificam barreiras que dificultam a participação
de estudantes com deficiência e providenciam recursos de acessibilidade. O
AEE Conecta organiza esse acompanhamento no celular: para cada estudante,
registra a barreira identificada, o recurso necessário e a situação do
atendimento.

O app segue o modelo social da deficiência e a Lei Brasileira de Inclusão
(Lei 13.146/2015): o registro descreve a barreira do ambiente, não uma
característica da pessoa. Os tipos de barreira usados são comunicacional,
pedagógica, tecnológica, arquitetônica e atitudinal.

## Funcionalidades

- **Tela 1 – Autenticação:** criar conta e entrar com e-mail e senha.
- **Tela 2 – Meus atendimentos:** listar, buscar, filtrar por status e
  excluir atendimentos.
- **Tela 3 – Cadastro e edição:** registrar um novo atendimento ou
  atualizar um existente.

Cada profissional vê e altera apenas os próprios registros.

## Como funciona

### Fluxo do aplicativo

```mermaid
flowchart TD
  A(["Abrir o app"]) --> B{"Sessão ativa?"}
  B -- "Não" --> T1["Tela 1: Entrar ou criar conta"]
  T1 -- "E-mail e senha" --> AUTH[("Supabase Auth")]
  AUTH -- "Sessão criada" --> T2
  B -- "Sim" --> T2["Tela 2: Meus atendimentos"]
  T2 -- "Busca e filtro" --> T2
  T2 -- "Novo atendimento" --> T3["Tela 3: Cadastro"]
  T2 -- "Editar" --> T3E["Tela 3: Edição"]
  T2 -- "Excluir e confirmar" --> DB[("Banco Supabase com RLS")]
  T3 -- "Salvar (insert)" --> DB
  T3E -- "Salvar (update)" --> DB
  DB -- "Lista atualizada (select)" --> T2
  T2 -- "Sair e confirmar" --> T1
```

Descrição do fluxo: ao abrir o app, quem já tem sessão vai direto para a
lista de atendimentos (Tela 2); quem não tem entra ou cria a conta na
Tela 1, validada pelo Supabase Auth. Na Tela 2, a pessoa busca e filtra os
atendimentos, exclui um registro depois de confirmar ou abre a Tela 3 para
cadastrar um novo ou editar um existente. Cadastros, edições e exclusões
são gravados no banco do Supabase, onde as regras de acesso (RLS) garantem
que cada profissional só veja os próprios registros, e a lista volta
atualizada. "Sair" encerra a sessão e volta para a Tela 1.

### O AEE Conecta no dia a dia do AEE

```mermaid
flowchart TD
  A["Atendimento na sala de recursos<br/>ou observação na sala comum"]
  A --> B["Profissional identifica uma barreira"]
  B --> C["Registra no app: estudante, barreira<br/>e recurso necessário (Pendente)"]
  C --> D["Providencia o recurso: articula com<br/>professores, gestão e família"]
  D --> E["Atualiza o status para Em andamento"]
  E --> F{"Recurso em uso<br/>pelo estudante?"}
  F -- "Não" --> D
  F -- "Sim" --> G["Marca como Concluído"]
  G --> H["Revisa as pendências com busca<br/>e filtro por status"]
  H --> A
```

Descrição do ciclo: durante um atendimento na sala de recursos ou na
observação em sala comum, a profissional identifica uma barreira e a
registra no app com o recurso necessário, como "Pendente". Enquanto
providencia o recurso, junto a professores, gestão e família, muda o status
para "Em andamento". Quando o recurso passa a ser usado pelo estudante,
marca o atendimento como "Concluído". Periodicamente, revisa as
pendências com a busca e o filtro, e o ciclo recomeça.

Exemplos de uso no dia a dia:

- **Logo após o atendimento:** a professora registra que o estudante surdo
  precisa de intérprete de Libras nas aulas de Ciências, em menos de um
  minuto, sem depender de caderno ou planilha.
- **Planejamento da semana:** o filtro "Pendente" mostra o que ainda falta
  providenciar, e a busca encontra rapidamente um estudante ou recurso.
- **Reuniões com a gestão e os professores:** a lista com status mostra o
  andamento de cada demanda e ajuda a priorizar pedidos, como materiais em
  fonte ampliada ou adequações de espaço.
- **Plano de AEE:** o histórico de barreiras e recursos ajuda a elaborar e
  revisar o plano de atendimento de cada estudante.

## Tecnologias

- [React Native][react-native] com [Expo][expo] (SDK 58)
- [React Navigation][react-navigation] (native stack)
- [React Native Paper][react-native-paper] (Material Design 3)
- [Supabase][supabase] (Auth e banco PostgreSQL com Row Level Security)
- Jest e React Native Testing Library (testes)
- ESLint, Prettier e markdownlint (qualidade de código e documentação)

## Acessibilidade e experiência de uso

O projeto segue a WCAG 2.2 (nível AA), o eMAG 3.1 e as 10 heurísticas de
Nielsen. Entre as decisões aplicadas:

- cores com contraste verificado automaticamente
  (`npm run check:contrast`), nos temas claro e escuro;
- status sempre com ícone e texto, nunca só com cor;
- textos que acompanham o tamanho de fonte escolhido no celular;
- rótulos para leitor de tela (TalkBack e VoiceOver) em todos os controles;
- áreas de toque de pelo menos 48 dp e layout testado com fonte em 200% e
  em paisagem;
- animações desligadas quando o celular pede para reduzir movimento;
- confirmação antes de excluir e aviso antes de descartar alterações.

A conferência critério por critério está em
[docs/acessibilidade.md](docs/acessibilidade.md), e o projeto de interface
completo, em [docs/01-projeto-ux.md](docs/01-projeto-ux.md).

O app acompanha o tema do celular:

![Tela de login do AEE Conecta, tema escuro][img-login-escuro]
![Lista de atendimentos com busca e filtros, tema escuro][img-lista-escuro]
![Formulário de edição de atendimento, tema escuro][img-formulario-escuro]

## Arquitetura

```text
App.js                  provedores (tema, sessão, mensagens, navegação)
src/
  components/           componentes reutilizáveis e acessíveis
  constants/            status dos atendimentos
  contexts/             sessão (useAuth) e mensagens (useFeedback)
  hooks/                lista, tipos de barreira e reduzir movimento
  lib/supabase.js       cliente Supabase
  navigation/           navegação condicional (com ou sem sessão)
  screens/              Telas 1, 2 e 3
  services/             consultas ao Supabase (Auth e banco)
  theme/                tokens de cor e temas claro/escuro
  utils/                validações, mensagens de erro e acessibilidade
supabase/
  config.jsonc          configuração do projeto e regras de Auth
  migrations/           migrações SQL versionadas
scripts/                verificação de contraste e testes de RLS
docs/                   projeto de UX, modelo de dados e testes
```

## Banco de dados

Duas tabelas no esquema `public`:

- `tipos_barreira`: os cinco tipos de barreira, somente leitura no app;
- `atendimentos_aee`: os atendimentos, cada um ligado ao profissional que
  o registrou.

O Row Level Security garante que cada pessoa acesse só os próprios
atendimentos, e visitantes sem login não acessam nenhuma tabela. O
diagrama, o dicionário de dados e as regras estão em
[docs/02-modelo-dados.md](docs/02-modelo-dados.md).

## Como executar

### Instalar o aplicativo

Versão 1.0.0 para Android 7.0 ou mais recente:

1. No celular, baixe o [AEE Conecta 1.0.0 (APK)][apk] ou abra a
   [página da versão 1.0.0][release] e toque no arquivo `.apk`.
2. Abra o arquivo baixado. Como o app não vem da Play Store, o Android
   pode pedir permissão para instalar apps desta fonte: permita e volte.
3. Toque em "Instalar" e depois em "Abrir".
4. Na Tela 1, escolha "Criar conta" (veja [Como usar](#como-usar)). O app
   precisa de internet e pede apenas essa permissão.

Em iPhone, rode o código pelo Expo Go (próxima seção).

### Rodar o código

Pré-requisitos: [Node.js][nodejs] LTS, Git, uma conta no
[Supabase][supabase] e o app [Expo Go][expo-go] no celular.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/alexdaysonufca/aee-conecta.git
   cd aee-conecta
   npm install
   ```

2. Crie um projeto no Supabase e prepare o banco com o Supabase CLI:

   ```bash
   npx supabase login
   npx supabase link --project-ref <ref-do-projeto>
   npx supabase db push
   npx supabase config push
   ```

   Outra opção é executar, em ordem, os arquivos de
   `supabase/migrations/` no SQL Editor do Supabase.

3. Copie `.env.example` para `.env` e preencha com a URL do projeto e a
   chave pública (publishable key). Nunca use a chave secreta no app.

4. Inicie o app e leia o QR code com o Expo Go:

   ```bash
   npx expo start
   ```

### Solução de problemas

- **"Cannot connect to Expo CLI" no celular:** o celular não alcança o
  computador pela rede (comum quando o computador tem mais de uma placa de
  rede, como as virtuais). Use o modo túnel: `npx expo start --tunnel`.
  Outra opção é informar o endereço da rede real:
  `REACT_NATIVE_PACKAGER_HOSTNAME=<ip-do-computador> npx expo start`.
- **O Expo Go não abre o projeto:** atualize o Expo Go; cada versão abre
  apenas uma versão do Expo SDK.
- **"Configuração ausente" ao abrir o app:** o arquivo `.env` não existe
  ou está incompleto (passo 3).
- **Lista vazia depois de cadastrar em outro aparelho:** puxe a lista para
  baixo para atualizar.

## Como usar

1. **Criar conta ou entrar (Tela 1):** escolha "Entrar" ou "Criar conta",
   informe o e-mail e a senha (8 ou mais caracteres, com letras e
   números) e toque no botão. A sessão continua ativa ao reabrir o app.
2. **Ver os atendimentos (Tela 2):** a lista mostra os registros mais
   recentes primeiro. Use a busca (nome do estudante ou recurso, sem
   precisar de acentos) e o filtro por status. Puxe a lista para baixo
   para atualizar.
3. **Cadastrar (Tela 3):** toque em "Novo atendimento", preencha os
   campos marcados com `*`, escolha o tipo de barreira e o status e toque
   em "Salvar atendimento".
4. **Editar:** no card, toque em "Editar". Se sair sem salvar, o app
   pergunta se você quer descartar as alterações.
5. **Excluir:** no card, toque em "Excluir" e confirme. A exclusão não
   pode ser desfeita.
6. **Sair:** toque em "Sair", no topo da Tela 2, e confirme.

## Como testar

### Testes automatizados

```bash
npm test               # testes do app (Jest)
npm run lint           # ESLint, Prettier e markdownlint
npm run check:contrast # contraste das cores (WCAG 2.2 AA)
npm run test:rls       # segurança do banco (RLS)
```

O `test:rls` usa dois usuários de teste definidos em `.env.test.local`
(arquivo local, fora do Git):

```bash
RLS_USER_A_EMAIL=usuario.a@example.com
RLS_USER_A_PASSWORD=<senha com 8 ou mais caracteres, letras e números>
RLS_USER_B_EMAIL=usuario.b@example.com
RLS_USER_B_PASSWORD=<outra senha>
```

O resultado mais recente está em [docs/testes/rls.md](docs/testes/rls.md).

### Testes manuais

Roteiro para conferir o app no celular, com dados fictícios:

1. Fluxo completo: criar conta, entrar, cadastrar, buscar, filtrar,
   editar, excluir e sair, conferindo os dados no Supabase.
2. Erros: enviar formulários vazios, e-mail inválido, senha fraca, senha
   errada e salvar sem conexão (modo avião).
3. Leitor de tela: ligar o TalkBack (Android) ou o VoiceOver (iPhone) e
   percorrer as três telas e os diálogos.
4. Fonte ampliada: aumentar a fonte do sistema ao máximo e conferir se
   nenhum texto é cortado.
5. Tema e orientação: alternar entre tema claro e escuro e girar o
   celular.

Os resultados dos testes feitos em celular estão em
[docs/testes/](docs/testes/).

## Privacidade (LGPD)

> **Aviso sobre os dados:** todos os nomes de estudantes, turmas, contas
> de e-mail e demais dados exibidos neste repositório, nas imagens, nos
> testes e nas demonstrações do AEE Conecta são fictícios, criados
> exclusivamente para fins acadêmicos e de teste. Qualquer semelhança com
> pessoas, instituições ou situações reais é mera coincidência.

Os registros envolvem dados pessoais de crianças e adolescentes e podem
revelar informação de saúde. Use apenas dados fictícios em testes e
demonstrações, e não registre diagnósticos ou laudos no campo de
observações.

## Autoria e contexto acadêmico

- **Instituição:** Universidade Federal do Cariri (UFCA)
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Disciplina:** Programação para Mobile
- **Professor:** Rafael Perazzo
- **Tutora:** Sandra de Santana Silva
- **Estudante:** Antonio Alex Dayson Tomaz
  (<alex.dayson@aluno.ufca.edu.br>)

## Licença

Distribuído sob a PolyForm Noncommercial License 1.0.0. O uso pessoal,
educacional e de pesquisa é permitido com atribuição; o uso comercial
depende de autorização do autor. Veja o arquivo [LICENSE](LICENSE).

## Como citar

Os metadados de citação estão em [CITATION.cff](CITATION.cff). No GitHub,
use o botão "Cite this repository" na página do repositório.

[badge-react-native]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/react-native?logo=react&label=React%20Native
[badge-expo]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/expo?logo=expo&label=Expo
[badge-javascript]: https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?logo=javascript&logoColor=black
[badge-paper]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/react-native-paper?label=React%20Native%20Paper
[badge-navigation]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/@react-navigation/native?label=React%20Navigation
[badge-supabase]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/@supabase/supabase-js?logo=supabase&label=Supabase
[badge-postgresql]: https://img.shields.io/badge/PostgreSQL-banco%20de%20dados-4169E1?logo=postgresql&logoColor=white
[badge-jest]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/dev/jest?logo=jest&label=Jest
[badge-eslint]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/dev/eslint?logo=eslint&label=ESLint
[badge-prettier]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/dev/prettier?logo=prettier&label=Prettier
[badge-markdownlint]: https://img.shields.io/github/package-json/dependency-version/alexdaysonufca/aee-conecta/dev/markdownlint-cli2?logo=markdown&label=markdownlint
[img-login-claro]: docs/imagens/login-claro.png
[img-lista-claro]: docs/imagens/lista-claro.png
[img-formulario-claro]: docs/imagens/formulario-claro.png
[img-login-escuro]: docs/imagens/login-escuro.png
[img-lista-escuro]: docs/imagens/lista-escuro.png
[img-formulario-escuro]: docs/imagens/formulario-escuro.png
[badge-licenca]: https://img.shields.io/badge/licen%C3%A7a-PolyForm%20Noncommercial%201.0.0-blue
[badge-versao]: https://img.shields.io/github/v/release/alexdaysonufca/aee-conecta?label=vers%C3%A3o
[apk]: https://github.com/alexdaysonufca/aee-conecta/releases/download/v1.0.0/aee-conecta-1.0.0.apk
[release]: https://github.com/alexdaysonufca/aee-conecta/releases/tag/v1.0.0
[react-native]: https://reactnative.dev/
[expo]: https://expo.dev/
[react-navigation]: https://reactnavigation.org/
[react-native-paper]: https://callstack.github.io/react-native-paper/
[supabase]: https://supabase.com/
[nodejs]: https://nodejs.org/
[expo-go]: https://expo.dev/go
