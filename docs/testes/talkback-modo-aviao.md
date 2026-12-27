# Testes com TalkBack e sem conexão

Testes feitos por uma pessoa no celular, sem automação: o TalkBack muda os
gestos de toque, e o modo avião desliga a rede usada pela automação.

- **Data:** 27/12/2026
- **Aparelho:** Samsung Galaxy S20 FE (SM-G781B), Android 13.
- **Conta:** conta de teste com dados fictícios.
- **Execução:** responsável pelo projeto.

## 1. TalkBack

| # | Verificação | Resultado |
| --- | --- | --- |
| 1 | Campos do login lidos com nome e "obrigatório" | Aprovado |
| 2 | Erro anunciado ao enviar o login vazio | Aprovado |
| 3 | Cada card da lista lido de uma vez | Aprovado |
| 4 | Diálogo de exclusão sem acesso à tela de trás | Aprovado |
| 5 | "4 campos precisam de correção…" ao salvar vazio | Aprovado |

## 2. Modo avião

| # | Verificação | Resultado |
| --- | --- | --- |
| 1 | Atualizar a lista sem conexão mostra o aviso | Aprovado |
| 2 | Salvar sem conexão avisa e mantém os dados | Aprovado |

## 3. Não testado

- VoiceOver (iPhone): não havia aparelho disponível.
- Accessibility Scanner: opcional, não executado.
