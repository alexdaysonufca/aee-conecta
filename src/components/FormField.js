import { View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';

// Campo de texto com label sempre visível, rótulo acessível (com o erro,
// quando houver) e mensagem de erro logo abaixo (WCAG 3.3.1 e 3.3.2).
export default function FormField({
  ref,
  rotulo,
  rotuloAcessivel,
  erro,
  ...propriedades
}) {
  return (
    <View>
      <TextInput
        ref={ref}
        mode="outlined"
        label={rotulo}
        accessibilityLabel={rotuloAcessivel}
        error={Boolean(erro)}
        {...propriedades}
      />
      {erro ? (
        <HelperText type="error" visible>
          {erro}
        </HelperText>
      ) : null}
    </View>
  );
}
