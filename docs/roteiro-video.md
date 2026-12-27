# Roteiro do vídeo de apresentação

Roteiro para um vídeo de 4 a 5 minutos sobre o AEE Conecta. Use somente a
conta e os dados fictícios de teste.

## Preparação

- Celular com o app aberto (Expo Go ou APK) e a conta de teste com alguns
  atendimentos fictícios.
- Supabase aberto no Table Editor, para mostrar os dados mudando.
- Editor de código aberto no projeto.
- Opcional: TalkBack configurado para ligar pelo atalho de volume.

## Roteiro

1. **Abertura (0:00 – 0:40):** objetivo do AEE Conecta (acompanhar
   demandas de acessibilidade do AEE), modelo social da deficiência e
   tecnologias: React Native com Expo, React Navigation, React Native
   Paper e Supabase.
2. **Tela 1 – Autenticação (0:40 – 1:20):** tentar entrar com os campos
   vazios (erros junto aos campos), mostrar a regra de senha no modo
   "Criar conta" e entrar com a conta de teste.
3. **Tela 3 – Cadastro (1:20 – 2:10):** "Novo atendimento", escolher o
   tipo de barreira (a descrição aparece) e o status, salvar e mostrar a
   mensagem "Atendimento salvo." e o registro no Table Editor.
4. **Tela 2 – Lista (2:10 – 2:50):** busca sem acentos, filtro por status,
   "puxar para atualizar" e leitura de um card.
5. **Edição e exclusão (2:50 – 3:30):** editar o status para "Concluído";
   sair sem salvar para mostrar "Descartar alterações?"; excluir com a
   confirmação e conferir no Table Editor.
6. **Acessibilidade (3:30 – 4:10):** fonte do sistema ampliada sem cortar
   textos, tema escuro e, se possível, um trecho com o TalkBack lendo um
   card e um erro de formulário.
7. **Código e qualidade (4:10 – 4:50):** cliente Supabase, regras de
   acesso (RLS) nas migrações, hooks (`useAtendimentos`, `useFocusEffect`,
   `usePreventRemove`), navegação condicional e os testes automatizados
   (`npm test`).
