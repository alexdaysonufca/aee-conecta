# Testes da Tela 1 – Autenticação

Testes executados em celular real, controlado por depuração sem fio
(`adb`), com o app aberto no Expo Go. A cada passo, a árvore de
acessibilidade foi lida (os mesmos rótulos usados pelo TalkBack) e a tela
foi registrada em imagem.

- **Data:** 27/12/2026
- **Aparelho:** Samsung Galaxy S20 FE (SM-G781B), Android 13, densidade de
  480 dpi (3 pixels por dp), tema escuro do sistema.
- **Conta de teste:** e-mail fictício (`@example.com`).

## 1. Roteiro

| # | Passo | Resultado esperado | Resultado |
| --- | --- | --- | --- |
| 1 | Enviar com campos vazios | Dois erros, foco no e-mail | Aprovado |
| 2 | E-mail incompleto e sair do campo | Erro de formato | Aprovado |
| 3 | Criar conta com senha `abc` | Regra visível e senha recusada | Aprovado |
| 4 | Criar conta com senha válida | Tela 2 e "Conta criada." | Aprovado |
| 5 | Sair e cancelar | Continua na Tela 2 | Aprovado |
| 6 | Sair e confirmar | Volta para a Tela 1 | Aprovado |
| 7 | Entrar com senha errada | "E-mail ou senha incorretos…" | Aprovado |
| 8 | Entrar com senha certa | Tela 2 | Aprovado |
| 9 | Fechar e reabrir o app | Sessão mantida (Tela 2) | Aprovado |
| 10 | Mostrar e ocultar senha | Texto visível e rótulo alternado | Aprovado |
| 11 | Fonte do sistema em 200% | Nada cortado ou sobreposto | Aprovado |

Nos passos 1 a 3, os rótulos lidos pelo leitor de tela incluem o erro do
campo, por exemplo: "E-mail, obrigatório. Erro: Preencha o e-mail.".

## 2. Problemas encontrados e corrigidos

| Problema | Critério | Correção |
| --- | --- | --- |
| Erro em campo vazio ao trocar de modo | Nielsen 5 e 9 | Vazio só ao enviar |
| Conteúdo atrás do diálogo acessível | WCAG 2.4.3 | Diálogo em `Modal` |
| Botões do diálogo com 38 dp | Alvo de 48 dp | Altura mínima de 48 dp |
| "Criar conta" cortado com fonte 200% | WCAG 1.4.4 | Seletor quebra linha |
| Estado "selecionada" não anunciado | WCAG 4.1.2 | Aba com estado próprio |

- **Erro prematuro:** ao sair de um campo vazio, o app já mostrava
  "Preencha a senha.". Agora, ao sair do campo, só o que foi digitado é
  validado; campos vazios são apontados ao tocar em Entrar ou Criar
  conta.
- **Diálogo:** no Android, o conteúdo atrás do diálogo "Sair do
  aplicativo?" continuava navegável pelo leitor de tela. O diálogo passou
  a abrir em um `Modal` nativo, que isola o conteúdo.
- **Seletor de modo:** o `SegmentedButtons` do React Native Paper corta o
  rótulo em uma linha, e o `Button` do Paper descarta o estado de
  acessibilidade recebido. O novo componente `SeletorModo` usa abas que
  quebram linha, anunciam "selecionada" e mostram um ícone de
  confirmação.

## 3. Pontos para a auditoria da Etapa 7

- Botão "Mostrar senha" com 40 dp (acima do mínimo de 24 dp da WCAG,
  abaixo dos 48 dp definidos no projeto).
- Ação "Fechar" da mensagem temporária (Snackbar) aparentemente menor que
  48 dp; medir com precisão.
- Teste com o TalkBack ligado, feito por uma pessoa (não automatizado).
