# Testes da Tela 3 – Cadastro e edição

Testes executados em celular real, controlado por depuração sem fio
(`adb`), com o app aberto no Expo Go. A cada passo, a árvore de
acessibilidade foi lida (os mesmos rótulos usados pelo TalkBack) e a tela
foi registrada em imagem.

- **Data:** 27/12/2026
- **Aparelho:** Samsung Galaxy S20 FE (SM-G781B), Android 13, tema escuro.
- **Conta de teste:** e-mail fictício, com dados fictícios.
- **Limitação:** o `adb` não digita letras acentuadas; os textos digitados
  nos testes não têm acento. Os acentos foram verificados nos dados
  existentes e nos testes automatizados.

## 1. Roteiro

| # | Passo | Resultado esperado | Resultado |
| --- | --- | --- | --- |
| 1 | Abrir pelo botão "Novo atendimento" | Tipos e "Pendente" | Aprovado |
| 2 | Salvar com campos vazios | 4 erros e foco no 1º campo | Aprovado |
| 3 | Escolher um tipo de barreira | Descrição do tipo visível | Aprovado |
| 4 | Digitar observações | Contador "16/500" | Aprovado |
| 5 | Salvar cadastro completo | Lista com o novo atendimento | Aprovado |
| 6 | Conferir o banco | Campos e dono corretos | Aprovado |
| 7 | Editar | Título e campos preenchidos | Aprovado |
| 8 | Mudar status e salvar | Lista com "Concluído" | Aprovado |
| 9 | Alterar e tocar em Voltar | "Descartar alterações?" | Aprovado |
| 10 | "Continuar editando" | Texto alterado mantido | Aprovado |
| 11 | Botão voltar do Android | Mesmo diálogo | Aprovado |
| 12 | "Descartar" | Lista, sem salvar | Aprovado |
| 13 | Fonte do sistema em 200% | Nada cortado ou sobreposto | Aprovado |
| 14 | Orientação paisagem | Nada sob a barra do sistema | Aprovado |

No passo 2, os rótulos lidos pelo leitor de tela incluem o erro, por
exemplo: "Nome do estudante, obrigatório. Erro: Preencha o nome do
estudante.". O grupo de tipos de barreira também recebe o erro no rótulo
("Tipo de barreira, obrigatório. Erro: Escolha o tipo de barreira.").

## 2. Problemas encontrados e corrigidos

| Problema | Critério | Correção |
| --- | --- | --- |
| "Cancel…" e "Salvar …" cortados em 200% | WCAG 1.4.4 | Largura pelo texto |
| "Continuar editando" cortado em 200% | WCAG 1.4.4 | Botão do diálogo próprio |

- **Botões do formulário:** o `Button` do React Native Paper usa uma linha
  só, e cada botão tinha metade da largura. Agora a largura acompanha o
  texto: com fonte grande, cada botão ocupa uma linha inteira.
- **Botões do diálogo:** mesmo ocupando a linha inteira, "Continuar
  editando" não cabia em uma linha. O diálogo passou a usar botões
  próprios (`TouchableRipple` do Paper), cujo texto quebra linha. A
  correção vale para todos os diálogos do app (sair, excluir e
  descartar).

Durante a implementação, as regras do React apontaram mais dois pontos,
corrigidos antes dos testes no celular: atualização de estado no início
de efeitos e uso de refs durante a renderização (resolvido com o
componente `FormField`).

## 3. Testes automatizados

Onze testes da Tela 3 (54 no total): modo cadastro, descrição do tipo,
erros ao salvar vazio, tamanho mínimo, cadastro com dados limpos, falha
ao salvar mantendo os dados, contador, edição, descarte de alterações,
saída sem alterações e atendimento não encontrado.
