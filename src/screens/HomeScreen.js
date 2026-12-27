import { useFocusEffect } from '@react-navigation/native';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  ActivityIndicator,
  Button,
  FAB,
  Searchbar,
  Text,
  useTheme,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import AtendimentoCard from '../components/AtendimentoCard';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import SeletorModo from '../components/SeletorModo';
import { STATUS } from '../constants/status';
import { useFeedback } from '../contexts/FeedbackContext';
import { useAtendimentos } from '../hooks/useAtendimentos';
import { sair } from '../services/authService';
import { traduzirErro } from '../utils/errorMessages';

const TODOS = 'Todos';
const FILTROS = [
  { valor: TODOS, rotulo: TODOS },
  ...STATUS.map((status) => ({ valor: status.valor, rotulo: status.valor })),
];

// Busca sem diferenciar maiúsculas, minúsculas e acentos.
function normalizar(texto) {
  return (texto ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// "1 atendimento", "3 atendimentos" ou, com busca/filtro, "1 de 3
// atendimentos" (o plural acompanha o total).
function textoContagem(quantidade, total) {
  const plural = (n) => (n === 1 ? 'atendimento' : 'atendimentos');
  return quantidade === total
    ? `${quantidade} ${plural(quantidade)}`
    : `${quantidade} de ${total} ${plural(total)}`;
}

// Tela 2 – Meus atendimentos: listar, buscar, filtrar e excluir.
export default function HomeScreen({ navigation }) {
  const tema = useTheme();
  const { mostrarMensagem } = useFeedback();
  const { atendimentos, carregando, atualizando, erro, carregar, excluir } =
    useAtendimentos();

  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState(TODOS);
  const [paraExcluir, setParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);
  const [confirmarSaida, setConfirmarSaida] = useState(false);
  const [saindo, setSaindo] = useState(false);

  // Se a lista já está na tela, uma falha ao atualizar vira mensagem, sem
  // esconder os dados.
  const campoBusca = useRef(null);
  const temDados = useRef(false);
  useEffect(() => {
    temDados.current = Array.isArray(atendimentos);
  }, [atendimentos]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          icon="logout"
          accessibilityLabel="Sair"
          onPress={() => setConfirmarSaida(true)}
          contentStyle={estilos.botaoCabecalho}
        >
          Sair
        </Button>
      ),
    });
  }, [navigation]);

  const atualizar = useCallback(
    async (opcoes) => {
      const falha = await carregar(opcoes);
      if (falha && temDados.current) {
        mostrarMensagem(traduzirErro(falha));
      }
    },
    [carregar, mostrarMensagem],
  );

  // Recarrega ao abrir a tela e ao voltar da Tela 3.
  useFocusEffect(
    useCallback(() => {
      atualizar();
    }, [atualizar]),
  );

  const filtrados = useMemo(() => {
    const termo = normalizar(busca.trim());
    return (atendimentos ?? []).filter(
      (item) =>
        (filtro === TODOS || item.status === filtro) &&
        (!termo ||
          normalizar(item.nome_estudante).includes(termo) ||
          normalizar(item.recurso_acessibilidade).includes(termo)),
    );
  }, [atendimentos, busca, filtro]);

  function limparBusca() {
    setBusca('');
    setFiltro(TODOS);
  }

  async function confirmarExclusao() {
    setExcluindo(true);
    try {
      await excluir(paraExcluir.id);
      mostrarMensagem('Atendimento excluído.');
    } catch (falha) {
      mostrarMensagem(traduzirErro(falha));
    } finally {
      setExcluindo(false);
      setParaExcluir(null);
    }
  }

  async function confirmarSair() {
    setSaindo(true);
    try {
      await sair();
      // Sem sessão, a navegação volta para a Tela 1.
    } catch (falha) {
      setSaindo(false);
      setConfirmarSaida(false);
      mostrarMensagem(traduzirErro(falha));
    }
  }

  const abrirNovo = () => navigation.navigate('Form');

  const controleAtualizacao = (
    <RefreshControl
      refreshing={atualizando}
      onRefresh={() => atualizar({ puxar: true })}
      colors={[tema.colors.primary]}
      progressBackgroundColor={tema.colors.surface}
    />
  );

  // Estados sem lista também aceitam "puxar para atualizar".
  function comAtualizacao(conteudo) {
    return (
      <ScrollView
        contentContainerStyle={estilos.rolagem}
        refreshControl={controleAtualizacao}
      >
        {conteudo}
      </ScrollView>
    );
  }

  function renderizarConteudo() {
    if (atendimentos === null && erro) {
      return comAtualizacao(
        <ErrorState
          mensagem={traduzirErro(erro)}
          onTentarNovamente={() => atualizar()}
        />,
      );
    }

    if (atendimentos === null) {
      return (
        <View style={estilos.centro}>
          <ActivityIndicator
            size="large"
            accessibilityLabel="Carregando atendimentos"
          />
        </View>
      );
    }

    if (atendimentos.length === 0) {
      return comAtualizacao(
        <EmptyState
          icone="clipboard-text-outline"
          titulo="Nenhum atendimento ainda"
          mensagem="Registre a primeira demanda de acessibilidade para acompanhar o andamento aqui."
          rotuloAcao="Cadastrar o primeiro atendimento"
          onAcao={abrirNovo}
        />,
      );
    }

    const termo = busca.trim();
    const semResultado = (
      <EmptyState
        icone="magnify"
        titulo={
          termo
            ? `Nenhum resultado para "${termo}".`
            : `Nenhum atendimento com status "${filtro}".`
        }
        mensagem={termo ? 'Confira o nome ou busque pelo recurso.' : undefined}
        rotuloAcao="Limpar busca e filtro"
        onAcao={limparBusca}
      />
    );

    // Elemento (e não componente) para a busca não perder o foco.
    const cabecalhoLista = (
      <View style={estilos.cabecalhoLista}>
        <Text variant="labelLarge">Buscar por estudante ou recurso</Text>
        <Searchbar
          value={busca}
          onChangeText={setBusca}
          placeholder="Nome ou recurso"
          accessibilityLabel="Buscar por estudante ou recurso"
          searchAccessibilityLabel="Ir para o campo de busca"
          onIconPress={() => campoBusca.current?.focus()}
          ref={campoBusca}
          clearAccessibilityLabel="Limpar busca"
          autoCorrect={false}
          returnKeyType="search"
        />
        <Text variant="labelLarge">Filtrar por status</Text>
        <SeletorModo
          papel="radio"
          compacto
          rotuloGrupo="Filtrar por status"
          opcoes={FILTROS}
          valor={filtro}
          onChange={setFiltro}
        />
        <Text variant="bodyMedium" accessibilityLiveRegion="polite">
          {textoContagem(filtrados.length, atendimentos.length)}
        </Text>
      </View>
    );

    return (
      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AtendimentoCard
            atendimento={item}
            onEditar={() => navigation.navigate('Form', { id: item.id })}
            onExcluir={() => setParaExcluir(item)}
          />
        )}
        ListHeaderComponent={cabecalhoLista}
        ListEmptyComponent={semResultado}
        contentContainerStyle={estilos.lista}
        keyboardShouldPersistTaps="handled"
        refreshControl={controleAtualizacao}
      />
    );
  }

  // A SafeAreaView nativa só aplica margem onde a barra do sistema
  // realmente sobrepõe o conteúdo (por exemplo, na lateral em paisagem).
  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={[estilos.container, { backgroundColor: tema.colors.background }]}
    >
      <View style={estilos.container}>
        {renderizarConteudo()}

        {carregando && atendimentos !== null ? (
          <View style={estilos.carregandoTopo}>
            <ActivityIndicator accessibilityLabel="Atualizando atendimentos" />
          </View>
        ) : null}

        <FAB
          icon="plus"
          label="Novo atendimento"
          style={estilos.fab}
          onPress={abrirNovo}
        />

        <ConfirmDialog
          visivel={Boolean(paraExcluir)}
          titulo="Excluir atendimento?"
          mensagem={
            paraExcluir
              ? `O atendimento de ${paraExcluir.nome_estudante} será excluído. Esta ação não pode ser desfeita.`
              : ''
          }
          rotuloConfirmar="Excluir"
          destrutivo
          carregando={excluindo}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setParaExcluir(null)}
        />

        <ConfirmDialog
          visivel={confirmarSaida}
          titulo="Sair do aplicativo?"
          mensagem="Para ver seus atendimentos de novo, você precisará entrar com seu e-mail e senha."
          rotuloConfirmar="Sair"
          onConfirmar={confirmarSair}
          onCancelar={() => setConfirmarSaida(false)}
          carregando={saindo}
        />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cabecalhoLista: { padding: 16, gap: 12 },
  lista: { paddingBottom: 112 },
  rolagem: { flexGrow: 1, paddingBottom: 112 },
  carregandoTopo: { position: 'absolute', top: 8, alignSelf: 'center' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
  botaoCabecalho: { minHeight: 48 },
});
