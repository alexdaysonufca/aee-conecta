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

Aplicativo mobile para registrar e acompanhar as demandas de
acessibilidade dos estudantes atendidos pelo Atendimento Educacional
Especializado (AEE).

> Projeto em desenvolvimento. As seções marcadas como "em construção" são
> concluídas à medida que as telas ficam prontas.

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
- confirmação antes de excluir e aviso antes de descartar alterações.

O projeto de interface completo está em
[docs/01-projeto-ux.md](docs/01-projeto-ux.md).

## Arquitetura

```text
App.js                  provedores (tema, sessão, mensagens, navegação)
src/
  components/           componentes reutilizáveis
  contexts/             sessão (useAuth) e mensagens (useFeedback)
  lib/supabase.js       cliente Supabase
  navigation/           navegação condicional (com ou sem sessão)
  screens/              Telas 1, 2 e 3
  theme/                tokens de cor e temas claro/escuro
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

Em construção: o link de instalação do APK para Android será publicado na
versão 1.0.0.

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

## Como usar

Em construção: o passo a passo com imagens das telas será publicado com as
telas finais.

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

Em construção: o roteiro de testes manuais (fluxo completo, leitor de
tela, fonte ampliada, modo escuro e falta de conexão) será publicado com as
telas finais.

## Privacidade (LGPD)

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
[badge-licenca]: https://img.shields.io/badge/licen%C3%A7a-PolyForm%20Noncommercial%201.0.0-blue
[react-native]: https://reactnative.dev/
[expo]: https://expo.dev/
[react-navigation]: https://reactnavigation.org/
[react-native-paper]: https://callstack.github.io/react-native-paper/
[supabase]: https://supabase.com/
[nodejs]: https://nodejs.org/
[expo-go]: https://expo.dev/go
