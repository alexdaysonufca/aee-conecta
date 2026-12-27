# Acessibilidade e usabilidade – AEE Conecta

Conferência dos critérios de acessibilidade (WCAG 2.2 nível AA e eMAG 3.1)
e das 10 heurísticas de Nielsen nas três telas do app.

- **Data:** 27/12/2026
- **Evidências:** testes automatizados (Jest e React Native Testing
  Library), verificação de contraste (`npm run check:contrast`) e testes
  em celular real com leitura da árvore de acessibilidade (os mesmos
  rótulos lidos pelo TalkBack), registrados em `docs/testes/`.
- **Legenda:** ✅ atende · ⚠️ atende com ressalva (explicada).

## 1. WCAG 2.2 e eMAG 3.1

### 1.1 Perceptível

- ✅ **1.1.1 Conteúdo não textual (eMAG 3.6):** ícones com função têm
  rótulo ("Mostrar senha", "Voltar", "Ir para o campo de busca");
  ícones decorativos ficam ocultos para o leitor de tela.
- ✅ **1.3.1 Informações e relações (eMAG 1.3):** títulos de tela como
  cabeçalho, filtros e tipos de barreira como grupo de opções, seletor de
  modo como abas; cada card é lido como um bloco.
- ✅ **1.3.4 Orientação:** retrato e paisagem, com área segura lateral
  (conteúdo fora da barra do sistema).
- ✅ **1.4.1 Uso de cor (eMAG 4.2):** status com ícone e texto; opção
  selecionada com ícone de confirmação; erros com mensagem escrita.
- ✅ **1.4.3 Contraste mínimo (eMAG 4.1):** 42 pares de cores verificados
  nos temas claro e escuro; menor razão para texto: 4,95:1.
- ✅ **1.4.4 Redimensionar texto (eMAG 4.3):** testado com a fonte do
  sistema em 200% nas três telas e nos diálogos; nenhum texto cortado.
  Seletores, cabeçalho e botões de diálogo foram feitos para quebrar
  linha.
  - ⚠️ Com 200%, a palavra "atendimentos" do título quebra no meio,
    porque sozinha é mais larga que o espaço; o texto continua completo.
- ✅ **1.4.11 Contraste não textual:** bordas e ícones com pelo menos
  3:1 (menor razão: 4,48:1).

### 1.2 Operável

- ✅ **2.3.3 Animação por interação:** com "remover animações" ativo no
  sistema, as animações do React Native Paper e dos diálogos são
  desligadas.
- ✅ **2.4.3 Ordem do foco:** ordem de leitura igual à visual; ao salvar
  com erro, o foco vai para o primeiro campo inválido; diálogos em janela
  própria, sem acesso ao conteúdo de trás.
- ✅ **2.4.6 Cabeçalhos e rótulos:** botões dizem o resultado e de quem é
  o registro ("Excluir atendimento de Ana Souza").
- ✅ **2.4.7 Foco visível (eMAG 4.4):** estados de foco do Paper mantidos.
- ✅ **2.5.3 Rótulo no nome acessível:** o nome lido sempre contém o
  texto visível ("Modo Entrar", "Fechar mensagem").
- ✅ **2.5.8 Tamanho do alvo:** botões, opções, ícones e itens com pelo
  menos 48 dp, medidos no celular.
  - ⚠️ A ação "Fechar" da mensagem temporária mede cerca de 27 dp de
    altura (o componente limita a altura à da faixa da mensagem). Atende
    ao mínimo de 24 dp da WCAG; a mensagem some sozinha em 5 segundos.

### 1.3 Compreensível

- ✅ **3.1.1 Idioma (eMAG 3.1):** interface toda em português, com
  linguagem simples; rótulos padrão em inglês dos componentes foram
  traduzidos.
- ✅ **3.2.3 e 3.2.4 Consistência:** mesmo cabeçalho, componentes,
  ícones e termos nas três telas.
- ✅ **3.3.1 Identificação do erro (eMAG 6.6):** mensagem abaixo do
  campo, incluída no rótulo lido ("E-mail, obrigatório. Erro: …") e
  anunciada ao enviar.
- ✅ **3.3.2 Rótulos ou instruções (eMAG 6.2 e 6.5):** rótulos sempre
  visíveis (inclusive na busca), "* campo obrigatório" explicado e regra
  de senha exibida antes.
- ✅ **3.3.3 Sugestão de erro:** as mensagens dizem como corrigir.
- ✅ **3.3.4 Prevenção de erros:** confirmação para excluir e sair; aviso
  "Descartar alterações?" ao sair sem salvar.
- ✅ **3.3.7 Entrada redundante:** edição já preenchida; e-mail e senha
  mantidos ao trocar entre Entrar e Criar conta.
- ✅ **3.3.8 Autenticação acessível (eMAG 6.8):** colar e gerenciador de
  senhas permitidos; sem CAPTCHA.

### 1.4 Robusto

- ✅ **4.1.2 Nome, função e valor:** papéis (botão, aba, opção,
  cabeçalho) e estados (selecionado, marcado, desabilitado) expostos;
  componentes do Paper que descartavam o estado foram substituídos.
- ✅ **4.1.3 Mensagens de status:** contagem de resultados e mensagens de
  sucesso anunciadas sem mover o foco.

## 2. Heurísticas de Nielsen

1. ✅ **Visibilidade do status do sistema:** carregamentos com rótulo,
   botões em carregamento, mensagens de sucesso e erro, contagem de
   resultados e status em cada card.
2. ✅ **Correspondência com o mundo real:** vocabulário do AEE e do
   modelo social da deficiência; status na ordem do trabalho.
3. ✅ **Controle e liberdade:** Cancelar e Voltar em todas as telas;
   confirmação para excluir e sair; "Continuar editando".
4. ✅ **Consistência e padrões:** Material Design 3, mesmos componentes e
   termos, botão voltar do Android tratado como o Voltar do app.
5. ✅ **Prevenção de erros:** opções prontas para barreira e status,
   limites iguais aos do banco, bloqueio de toque duplo e erro só depois
   de a pessoa digitar ou enviar.
6. ✅ **Reconhecer em vez de lembrar:** rótulos visíveis, descrição do
   tipo de barreira escolhido e campos preenchidos na edição.
7. ✅ **Flexibilidade e eficiência:** busca sem acentos, filtro por
   status, "puxar para atualizar" (inclusive na lista vazia), "Enter"
   avança entre campos e sessão mantida.
8. ✅ **Design minimalista:** card só com o essencial e hierarquia
   tipográfica clara.
9. ✅ **Recuperação de erros:** mensagens em português que dizem o que
   fazer; dados mantidos no formulário quando falha ao salvar; "Tentar
   novamente".
10. ✅ **Ajuda e documentação:** estado vazio com o primeiro passo,
    textos de apoio nos campos, aviso de privacidade nas observações e
    README.

## 3. Testes com leitor de tela e sem conexão

Testes feitos por uma pessoa com o TalkBack ligado e em modo avião, todos
aprovados: veja [testes/talkback-modo-aviao.md](testes/talkback-modo-aviao.md).

## 4. Pendências para a revisão final

- Teste com o VoiceOver (iPhone), se houver aparelho disponível.
- Testes de usabilidade com participantes.
