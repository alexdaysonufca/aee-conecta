import { usePreventRemove } from '@react-navigation/native';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  ActivityIndicator,
  Button,
  HelperText,
  Text,
  useTheme,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import ConfirmDialog from '../components/ConfirmDialog';
import ErrorState from '../components/ErrorState';
import FormField from '../components/FormField';
import SeletorModo from '../components/SeletorModo';
import { STATUS } from '../constants/status';
import { useFeedback } from '../contexts/FeedbackContext';
import { useTiposBarreira } from '../hooks/useTiposBarreira';
import {
  atualizarAtendimento,
  buscarAtendimento,
  criarAtendimento,
} from '../services/atendimentosService';
import { anunciar, focarLeitorDeTela } from '../utils/acessibilidade';
import { traduzirErro } from '../utils/errorMessages';
import {
  LIMITES,
  ORDEM_CAMPOS,
  validarAtendimento,
  validarCampoAtendimento,
} from '../utils/validators';

const VAZIO = {
  nome_estudante: '',
  turma_ou_curso: '',
  tipo_barreira_id: null,
  recurso_acessibilidade: '',
  observacoes: '',
  status: 'Pendente',
};

const ROTULOS = {
  nome_estudante: 'Nome do estudante',
  turma_ou_curso: 'Turma ou curso',
  tipo_barreira_id: 'Tipo de barreira',
  recurso_acessibilidade: 'Recurso de acessibilidade',
  observacoes: 'Observações',
};

const OPCOES_STATUS = STATUS.map((status) => ({
  valor: status.valor,
  rotulo: status.valor,
}));

// Converte o registro do banco para os campos do formulário e vice-versa.
function doBanco(registro) {
  return {
    nome_estudante: registro.nome_estudante,
    turma_ou_curso: registro.turma_ou_curso,
    tipo_barreira_id: registro.tipo_barreira_id,
    recurso_acessibilidade: registro.recurso_acessibilidade,
    observacoes: registro.observacoes ?? '',
    status: registro.status,
  };
}

function paraBanco(campos) {
  return {
    nome_estudante: campos.nome_estudante.trim(),
    turma_ou_curso: campos.turma_ou_curso.trim(),
    tipo_barreira_id: campos.tipo_barreira_id,
    recurso_acessibilidade: campos.recurso_acessibilidade.trim(),
    observacoes: campos.observacoes.trim() || null,
    status: campos.status,
  };
}

// Rótulo lido pelo leitor de tela, com o erro do campo quando houver.
function rotuloAcessivel(campo, erro, obrigatorio = true) {
  const base = `${ROTULOS[campo]}${obrigatorio ? ', obrigatório' : ''}`;
  return erro ? `${base}. Erro: ${erro}` : base;
}

// Tela 3 – Cadastro (sem id) e edição (com id) de um atendimento.
export default function FormScreen({ navigation, route }) {
  const id = route.params?.id;
  const editando = Boolean(id);
  const tema = useTheme();
  const { mostrarMensagem } = useFeedback();
  const tiposBarreira = useTiposBarreira();

  const [campos, setCampos] = useState(VAZIO);
  const [iniciais, setIniciais] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const [carregando, setCarregando] = useState(editando);
  const [erroCarga, setErroCarga] = useState(null);
  const [erroEnvio, setErroEnvio] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [acaoPendente, setAcaoPendente] = useState(null);

  const refNome = useRef(null);
  const refTurma = useRef(null);
  const refTipo = useRef(null);
  const refRecurso = useRef(null);
  const refObservacoes = useRef(null);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: editando ? 'Editar atendimento' : 'Novo atendimento',
    });
  }, [navigation, editando]);

  // Só grava o estado quando a consulta termina.
  const buscar = useCallback(
    () =>
      buscarAtendimento(id)
        .then((registro) => {
          const dados = doBanco(registro);
          setCampos(dados);
          setIniciais(dados);
          setErroCarga(null);
        })
        .catch(setErroCarga)
        .finally(() => setCarregando(false)),
    [id],
  );

  useEffect(() => {
    if (editando) {
      buscar();
    }
  }, [editando, buscar]);

  // "Tentar novamente" (ação da pessoa usuária).
  function carregarDeNovo() {
    setCarregando(true);
    setErroCarga(null);
    buscar();
  }

  // Sair com alterações não salvas pede confirmação (Nielsen 3 e 5).
  const alterado = JSON.stringify(campos) !== JSON.stringify(iniciais);
  usePreventRemove(alterado && !salvo, ({ data }) => {
    setAcaoPendente(data.action);
  });

  // Depois de salvar, a proteção é desligada e a tela fecha.
  useEffect(() => {
    if (salvo) {
      navigation.goBack();
    }
  }, [salvo, navigation]);

  function alterar(campo, valor) {
    setCampos((atuais) => ({ ...atuais, [campo]: valor }));
    if (erros[campo]) {
      setErros((atuais) => ({
        ...atuais,
        [campo]: validarCampoAtendimento(campo, valor),
      }));
    }
  }

  // Ao sair do campo, só valida o que foi digitado.
  function aoSairDoCampo(campo) {
    const valor = campos[campo];
    if (!String(valor ?? '').trim()) {
      return;
    }
    setErros((atuais) => ({
      ...atuais,
      [campo]: validarCampoAtendimento(campo, valor),
    }));
  }

  async function salvar() {
    if (salvando) {
      return;
    }
    const novosErros = validarAtendimento(campos);
    setErros(novosErros);
    setErroEnvio(null);

    const invalidos = ORDEM_CAMPOS.filter((campo) => novosErros[campo]);
    if (invalidos.length > 0) {
      const primeiro = invalidos[0];
      const refsPorCampo = {
        nome_estudante: refNome,
        turma_ou_curso: refTurma,
        recurso_acessibilidade: refRecurso,
        observacoes: refObservacoes,
      };
      if (primeiro === 'tipo_barreira_id') {
        focarLeitorDeTela(refTipo);
      } else {
        refsPorCampo[primeiro].current?.focus();
      }
      const detalhe = `${ROTULOS[primeiro]}: ${novosErros[primeiro]}`;
      anunciar(
        invalidos.length === 1
          ? detalhe
          : `${invalidos.length} campos precisam de correção. ${detalhe}`,
      );
      return;
    }

    setSalvando(true);
    try {
      const dados = paraBanco(campos);
      if (editando) {
        await atualizarAtendimento(id, dados);
      } else {
        await criarAtendimento(dados);
      }
      mostrarMensagem('Atendimento salvo.');
      setSalvo(true);
    } catch (falha) {
      const texto = `Não foi possível salvar. ${traduzirErro(falha)}`;
      setErroEnvio(texto);
      anunciar(texto);
      setSalvando(false);
    }
  }

  function descartar() {
    const acao = acaoPendente;
    setAcaoPendente(null);
    navigation.dispatch(acao);
  }

  // Propriedades comuns dos campos de texto (sem refs).
  function propsDoCampo(campo) {
    const obrigatorio = campo !== 'observacoes';
    const erro = erros[campo];
    return {
      rotulo: obrigatorio ? `${ROTULOS[campo]} *` : ROTULOS[campo],
      rotuloAcessivel: rotuloAcessivel(campo, erro, obrigatorio),
      erro,
      value: campos[campo],
      onChangeText: (valor) => alterar(campo, valor),
      onBlur: () => aoSairDoCampo(campo),
      maxLength: LIMITES[campo].maximo,
    };
  }

  function renderizarTipos() {
    if (tiposBarreira.carregando) {
      return (
        <ActivityIndicator accessibilityLabel="Carregando tipos de barreira" />
      );
    }
    if (tiposBarreira.erro) {
      return (
        <View style={estilos.grupoErro}>
          <Text variant="bodyLarge" accessibilityRole="alert">
            {`Não foi possível carregar os tipos de barreira. ${traduzirErro(
              tiposBarreira.erro,
            )}`}
          </Text>
          <Button
            mode="outlined"
            icon="refresh"
            accessibilityLabel="Tentar carregar de novo"
            onPress={tiposBarreira.recarregar}
            contentStyle={estilos.botao}
          >
            Tentar carregar de novo
          </Button>
        </View>
      );
    }
    const selecionado = tiposBarreira.tipos.find(
      (tipo) => tipo.id === campos.tipo_barreira_id,
    );
    return (
      <>
        <SeletorModo
          papel="radio"
          compacto
          rotuloGrupo="Tipo de barreira"
          opcoes={tiposBarreira.tipos.map((tipo) => ({
            valor: tipo.id,
            rotulo: tipo.nome,
            dica: tipo.descricao,
          }))}
          valor={campos.tipo_barreira_id}
          onChange={(valor) => alterar('tipo_barreira_id', valor)}
        />
        {selecionado ? (
          <HelperText type="info" visible>
            {selecionado.descricao}
          </HelperText>
        ) : null}
      </>
    );
  }

  function renderizarConteudo() {
    if (carregando) {
      return (
        <View style={estilos.centro}>
          <ActivityIndicator
            size="large"
            accessibilityLabel="Carregando atendimento"
          />
        </View>
      );
    }

    if (erroCarga) {
      const naoEncontrado = erroCarga.code === 'PGRST116';
      return (
        <ErrorState
          titulo={
            naoEncontrado
              ? 'Atendimento não encontrado.'
              : 'Não foi possível carregar o atendimento.'
          }
          mensagem={traduzirErro(erroCarga)}
          rotuloAcao={naoEncontrado ? 'Voltar para a lista' : undefined}
          iconeAcao={naoEncontrado ? 'arrow-left' : undefined}
          onTentarNovamente={
            naoEncontrado ? () => navigation.goBack() : carregarDeNovo
          }
        />
      );
    }

    const tamanhoObservacoes = campos.observacoes.length;
    const maximoObservacoes = LIMITES.observacoes.maximo;

    return (
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="bodyMedium">* campo obrigatório</Text>

        <FormField
          ref={refNome}
          {...propsDoCampo('nome_estudante')}
          autoCapitalize="words"
          autoComplete="off"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => refTurma.current?.focus()}
        />

        <FormField
          ref={refTurma}
          {...propsDoCampo('turma_ou_curso')}
          placeholder="Ex.: 5º ano B"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => refRecurso.current?.focus()}
        />

        <View style={estilos.grupo}>
          <Text
            ref={refTipo}
            variant="labelLarge"
            accessibilityLabel={rotuloAcessivel(
              'tipo_barreira_id',
              erros.tipo_barreira_id,
            )}
          >
            Tipo de barreira *
          </Text>
          {renderizarTipos()}
          {erros.tipo_barreira_id ? (
            <HelperText type="error" visible>
              {erros.tipo_barreira_id}
            </HelperText>
          ) : null}
        </View>

        <FormField
          ref={refRecurso}
          {...propsDoCampo('recurso_acessibilidade')}
          placeholder="Ex.: Intérprete de Libras"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => refObservacoes.current?.focus()}
        />

        <View style={estilos.grupo}>
          <Text variant="labelLarge">Status</Text>
          <SeletorModo
            papel="radio"
            compacto
            rotuloGrupo="Status"
            opcoes={OPCOES_STATUS}
            valor={campos.status}
            onChange={(valor) => alterar('status', valor)}
          />
        </View>

        <View>
          <FormField
            ref={refObservacoes}
            {...propsDoCampo('observacoes')}
            multiline
            numberOfLines={4}
            style={estilos.observacoes}
          />
          <View style={estilos.linhaAjuda}>
            <HelperText type="info" visible style={estilos.ajuda}>
              Não registre diagnósticos ou laudos.
            </HelperText>
            <HelperText
              type="info"
              visible
              accessibilityLabel={`${tamanhoObservacoes} de ${maximoObservacoes} caracteres`}
            >
              {`${tamanhoObservacoes}/${maximoObservacoes}`}
            </HelperText>
          </View>
        </View>

        {erroEnvio ? (
          <Text
            variant="bodyLarge"
            accessibilityRole="alert"
            style={{ color: tema.colors.error }}
          >
            {erroEnvio}
          </Text>
        ) : null}

        <View style={estilos.acoes}>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            disabled={salvando}
            contentStyle={estilos.botao}
            style={estilos.acao}
          >
            Cancelar
          </Button>
          <Button
            mode="contained"
            onPress={salvar}
            loading={salvando}
            disabled={salvando}
            contentStyle={estilos.botao}
            style={estilos.acao}
          >
            Salvar atendimento
          </Button>
        </View>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={[estilos.tela, { backgroundColor: tema.colors.background }]}
    >
      <KeyboardAvoidingView
        style={estilos.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {renderizarConteudo()}
      </KeyboardAvoidingView>

      <ConfirmDialog
        visivel={Boolean(acaoPendente)}
        titulo="Descartar alterações?"
        mensagem="As alterações feitas neste atendimento não foram salvas."
        rotuloConfirmar="Descartar"
        rotuloCancelar="Continuar editando"
        destrutivo
        onConfirmar={descartar}
        onCancelar={() => setAcaoPendente(null)}
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  conteudo: { padding: 16, gap: 12, paddingBottom: 32 },
  grupo: { gap: 8 },
  grupoErro: { gap: 8 },
  observacoes: { minHeight: 112 },
  linhaAjuda: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  ajuda: { flexShrink: 1 },
  acoes: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  // A largura segue o texto: com fonte grande, cada botão vai para uma
  // linha em vez de ter o rótulo cortado (o Button do Paper usa uma linha).
  acao: { flexGrow: 1, flexBasis: 'auto' },
  botao: { minHeight: 48 },
});
