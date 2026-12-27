import { Appbar } from 'react-native-paper';

// Cabeçalho das telas com o Appbar do Paper (consistência visual).
export default function Cabecalho({ navigation, route, options, back }) {
  const titulo = options.title ?? route.name;

  return (
    <Appbar.Header>
      {back ? (
        <Appbar.BackAction
          onPress={navigation.goBack}
          accessibilityLabel="Voltar"
        />
      ) : null}
      <Appbar.Content title={titulo} />
      {options.headerRight ? options.headerRight({}) : null}
    </Appbar.Header>
  );
}
