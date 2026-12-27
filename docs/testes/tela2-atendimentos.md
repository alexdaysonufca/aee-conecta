# Testes da Tela 2 – Meus atendimentos

Testes executados em celular real, controlado por depuração sem fio
(`adb`), com o app aberto no Expo Go. A cada passo, a árvore de
acessibilidade foi lida (os mesmos rótulos usados pelo TalkBack) e a tela
foi registrada em imagem.

- **Data:** 27/12/2026
- **Aparelho:** Samsung Galaxy S20 FE (SM-G781B), Android 13, tema escuro.
- **Dados:** cinco atendimentos fictícios na conta de teste, criados pela
  API com as mesmas regras de acesso (RLS) do app.

## 1. Roteiro

| # | Passo | Resultado esperado | Resultado |
| --- | --- | --- | --- |
| 1 | Abrir a lista | 5 cards, mais recentes primeiro | Aprovado |
| 2 | Buscar "interprete" (sem acento) | "1 de 5 atendimentos" | Aprovado |
| 3 | Buscar "zzz" | Mensagem e "Limpar busca e filtro" | Aprovado |
| 4 | Filtrar "Concluído" | Opção marcada e 1 card | Aprovado |
| 5 | Excluir e cancelar | Atendimento mantido | Aprovado |
| 6 | Excluir e confirmar | "Atendimento excluído." | Aprovado |
| 7 | Conferir o banco | Registro removido | Aprovado |
| 8 | Puxar para atualizar | Dados novos do servidor | Aprovado |
| 9 | Editar | Abre a Tela 3; Voltar retorna | Aprovado |
| 10 | Lista vazia | Mensagem e "Cadastrar o primeiro…" | Aprovado |
| 11 | Puxar para atualizar na lista vazia | Lista volta a aparecer | Aprovado |
| 12 | Fonte do sistema em 200% | Nada cortado ou sobreposto | Aprovado |
| 13 | Orientação paisagem | Nada sob a barra do sistema | Aprovado |

Leitura de um card pelo leitor de tela (passo 1): "Luíza Ferreira, 2º ano
– Edificações. Barreira atitudinal. Recurso: Formação da turma sobre
inclusão. Status: Em andamento.". Os botões do card são lidos como "Editar
atendimento de Luíza Ferreira" e "Excluir atendimento de Luíza Ferreira".

## 2. Problemas encontrados e corrigidos

| Problema | Critério | Correção |
| --- | --- | --- |
| "Excluir" ilegível (preenchido) | WCAG 1.4.3 | Botão contornado |
| Lista vazia sem "puxar para atualizar" | Nielsen 3 e 7 | Estado rolável |
| Título cortado com fonte em 200% | WCAG 1.4.4 | Cabeçalho próprio |
| Conteúdo sob a barra do sistema | WCAG 1.3.4 | Área segura lateral |
| Busca só com texto de dica | WCAG 3.3.2 | Rótulo visível |
| Plural errado: "1 de 3 atendimento" | Nielsen 2 | Plural pelo total |
| Rótulos padrão em inglês na busca | WCAG 3.1.2 | Rótulos em português |

- **Botão "Excluir":** sem modo definido, o `Card.Actions` do React Native
  Paper preenche o último botão com a cor primária, e o texto vermelho
  ficava sem contraste. Os dois botões do card passaram a ser contornados.
- **Lista vazia:** a mensagem não ficava dentro de um componente rolável,
  então o gesto de atualizar não existia. Os estados vazio e de erro agora
  aceitam o gesto.
- **Cabeçalho:** o `Appbar.Header` do Paper fixa a altura e corta o título
  em uma linha. O cabeçalho foi refeito: o título quebra linha, é marcado
  como cabeçalho e o botão Voltar tem 48 dp.
- **Paisagem:** no Android, o app ocupa a tela de ponta a ponta, e a barra
  de navegação ficava sobre o conteúdo. A tela passou a usar a área segura
  nativa (`SafeAreaView`).
- **Busca:** o único rótulo visível era o texto de dica, que era cortado
  com fonte ampliada. Foi acrescentado um rótulo visível acima do campo, e
  os rótulos padrão do componente ("search" e "clear") foram trocados por
  "Buscar" e "Limpar busca".

## 3. Pontos para a auditoria da Etapa 7

- Com fonte em 200%, a palavra "atendimentos" do título quebra no meio,
  porque sozinha é mais larga que o espaço disponível; o texto continua
  completo.
- O ícone de lupa da busca é lido como "Buscar, botão, desativado".
  Avaliar se deve ficar oculto para o leitor de tela.
- Teste de falta de conexão no celular: não foi feito, porque a depuração
  sem fio depende do Wi-Fi; o comportamento é coberto por teste
  automatizado.
