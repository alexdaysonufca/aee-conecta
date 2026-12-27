import { StyleSheet, View } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';

import StatusChip from './StatusChip';

// Texto lido pelo leitor de tela para o card inteiro, em uma só parada.
export function resumoAcessivel(atendimento) {
  const barreira = atendimento.tipos_barreira?.nome ?? 'não informada';
  return (
    `${atendimento.nome_estudante}, ${atendimento.turma_ou_curso}. ` +
    `Barreira ${barreira.toLowerCase()}. ` +
    `Recurso: ${atendimento.recurso_acessibilidade}. ` +
    `Status: ${atendimento.status}.`
  );
}

// Os dois botões são contornados de propósito: sem modo explícito, o
// Card.Actions do Paper preenche o último botão com a cor primária, e o
// texto vermelho de "Excluir" ficaria sem contraste.
//
// Um atendimento na lista: só os dados essenciais (heurística 8) e ações
// com nomes que dizem de qual estudante é o registro.
export default function AtendimentoCard({ atendimento, onEditar, onExcluir }) {
  const tema = useTheme();
  const nome = atendimento.nome_estudante;

  return (
    <Card mode="outlined" style={estilos.card}>
      <View
        accessible
        accessibilityLabel={resumoAcessivel(atendimento)}
        style={estilos.conteudo}
      >
        <Text variant="titleMedium">{nome}</Text>
        <Text variant="bodyMedium">{atendimento.turma_ou_curso}</Text>
        <Text variant="bodyMedium">
          {`Barreira: ${atendimento.tipos_barreira?.nome ?? '–'}`}
        </Text>
        <Text variant="bodyMedium">
          {`Recurso: ${atendimento.recurso_acessibilidade}`}
        </Text>
        <StatusChip status={atendimento.status} />
      </View>
      <Card.Actions style={estilos.acoes}>
        <Button
          mode="outlined"
          icon="pencil-outline"
          onPress={onEditar}
          accessibilityLabel={`Editar atendimento de ${nome}`}
          contentStyle={estilos.botao}
        >
          Editar
        </Button>
        <Button
          mode="outlined"
          icon="delete-outline"
          onPress={onExcluir}
          textColor={tema.colors.error}
          accessibilityLabel={`Excluir atendimento de ${nome}`}
          contentStyle={estilos.botao}
        >
          Excluir
        </Button>
      </Card.Actions>
    </Card>
  );
}

const estilos = StyleSheet.create({
  card: { marginHorizontal: 16, marginBottom: 12 },
  conteudo: { padding: 16, paddingBottom: 8, gap: 4 },
  acoes: { flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 },
  botao: { minHeight: 48 },
});
