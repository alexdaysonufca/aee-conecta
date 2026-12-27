import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {
  Button,
  HelperText,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import SeletorModo from '../components/SeletorModo';
import { useFeedback } from '../contexts/FeedbackContext';
import { criarConta, entrar } from '../services/authService';
import { anunciar } from '../utils/acessibilidade';
import { traduzirErro } from '../utils/errorMessages';
import { REGRA_SENHA, validarEmail, validarSenha } from '../utils/validators';

// O nome acessível diferencia o seletor de modo do botão de envio, que tem
// o mesmo texto, e contém o texto visível (WCAG 2.5.3).
const MODOS = [
  { valor: 'entrar', rotulo: 'Entrar', rotuloAcessivel: 'Modo Entrar' },
  {
    valor: 'criar',
    rotulo: 'Criar conta',
    rotuloAcessivel: 'Modo Criar conta',
  },
];

// Rótulo lido pelo leitor de tela, com o erro do campo quando houver.
function rotuloAcessivel(nome, erro) {
  return erro ? `${nome}, obrigatório. Erro: ${erro}` : `${nome}, obrigatório`;
}

// Tela 1 – Autenticação: entrar ou criar conta com e-mail e senha.
export default function LoginScreen() {
  const tema = useTheme();
  const { mostrarMensagem } = useFeedback();

  const [modo, setModo] = useState('entrar');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erros, setErros] = useState({ email: null, senha: null });
  const [erroEnvio, setErroEnvio] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const campoEmail = useRef(null);
  const campoSenha = useRef(null);

  const criando = modo === 'criar';

  // O e-mail e a senha digitados são mantidos ao trocar de modo.
  function trocarModo(novoModo) {
    setModo(novoModo);
    setErros({ email: null, senha: null });
    setErroEnvio(null);
    setAviso(null);
  }

  // Ao sair do campo, só valida o que foi digitado: campos vazios são
  // apontados apenas ao enviar, para não mostrar erro antes da hora.
  function validarCampo(campo) {
    const valor = campo === 'email' ? email.trim() : senha;
    if (!valor) {
      return;
    }
    const erro =
      campo === 'email'
        ? validarEmail(email)
        : validarSenha(senha, { nova: criando });
    setErros((atuais) => ({ ...atuais, [campo]: erro }));
  }

  async function enviar() {
    if (carregando) {
      return;
    }

    const novosErros = {
      email: validarEmail(email),
      senha: validarSenha(senha, { nova: criando }),
    };
    setErros(novosErros);
    setErroEnvio(null);
    setAviso(null);

    const invalidos = Object.entries(novosErros).filter(([, erro]) => erro);
    if (invalidos.length > 0) {
      const [campo, mensagem] = invalidos[0];
      (campo === 'email' ? campoEmail : campoSenha).current?.focus();
      anunciar(
        invalidos.length === 1
          ? mensagem
          : `${invalidos.length} campos precisam de correção. ${mensagem}`,
      );
      return;
    }

    setCarregando(true);
    try {
      if (criando) {
        const { precisaConfirmar } = await criarConta(email, senha);
        if (precisaConfirmar) {
          const texto =
            'Enviamos um link de confirmação para o seu e-mail. ' +
            'Confirme e depois toque em Entrar.';
          setModo('entrar');
          setAviso(texto);
          anunciar(texto);
          setCarregando(false);
          return;
        }
        mostrarMensagem('Conta criada.');
      } else {
        await entrar(email, senha);
      }
      // Com a sessão ativa, a navegação troca para a Tela 2.
    } catch (erro) {
      const texto = traduzirErro(erro);
      setErroEnvio(texto);
      anunciar(texto);
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView
      style={[estilos.tela, { backgroundColor: tema.colors.background }]}
    >
      <KeyboardAvoidingView
        style={estilos.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilos.conteudo}
          keyboardShouldPersistTaps="handled"
        >
          <Text variant="headlineSmall" accessibilityRole="header">
            AEE Conecta
          </Text>
          <Text variant="bodyLarge">
            Acompanhe as demandas de acessibilidade dos estudantes.
          </Text>

          <SeletorModo opcoes={MODOS} valor={modo} onChange={trocarModo} />

          <Text variant="bodyMedium">* campo obrigatório</Text>

          <TextInput
            ref={campoEmail}
            mode="outlined"
            label="E-mail *"
            accessibilityLabel={rotuloAcessivel('E-mail', erros.email)}
            value={email}
            onChangeText={setEmail}
            onBlur={() => validarCampo('email')}
            onSubmitEditing={() => campoSenha.current?.focus()}
            error={Boolean(erros.email)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            returnKeyType="next"
            submitBehavior="submit"
            maxLength={254}
          />
          {erros.email ? (
            <HelperText type="error" visible>
              {erros.email}
            </HelperText>
          ) : null}

          <TextInput
            ref={campoSenha}
            mode="outlined"
            label="Senha *"
            accessibilityLabel={rotuloAcessivel('Senha', erros.senha)}
            value={senha}
            onChangeText={setSenha}
            onBlur={() => validarCampo('senha')}
            onSubmitEditing={enviar}
            error={Boolean(erros.senha)}
            secureTextEntry={!mostrarSenha}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete={criando ? 'new-password' : 'current-password'}
            textContentType={criando ? 'newPassword' : 'password'}
            returnKeyType="go"
            right={
              <TextInput.Icon
                icon={mostrarSenha ? 'eye-off' : 'eye'}
                accessibilityLabel={
                  mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'
                }
                forceTextInputFocus={false}
                style={estilos.botaoSenha}
                onPress={() => setMostrarSenha((atual) => !atual)}
              />
            }
          />
          {erros.senha ? (
            <HelperText type="error" visible>
              {erros.senha}
            </HelperText>
          ) : null}
          {criando && !erros.senha ? (
            <HelperText type="info" visible>
              {`A senha precisa ter ${REGRA_SENHA}`}
            </HelperText>
          ) : null}

          {aviso ? (
            <Text variant="bodyLarge" accessibilityRole="alert">
              {aviso}
            </Text>
          ) : null}

          {erroEnvio ? (
            <Text
              variant="bodyLarge"
              accessibilityRole="alert"
              style={{ color: tema.colors.error }}
            >
              {erroEnvio}
            </Text>
          ) : null}

          <Button
            mode="contained"
            onPress={enviar}
            loading={carregando}
            disabled={carregando}
            contentStyle={estilos.botao}
          >
            {criando ? 'Criar conta' : 'Entrar'}
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: 16, gap: 12 },
  botao: { minHeight: 48 },
  // Área de toque de 48 dp (o padrão do Paper é 40 dp).
  botaoSenha: { width: 48, height: 48 },
});
