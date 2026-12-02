import { useState } from "react";
import axios from "axios";
import { api } from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Content,
  Card,
  CardHeader,
  Badge,
  Title,
  Subtitle,
  Form,
  InputGroup,
  Label,
  InputWrapper,
  IconBox,
  StyledInput,
  PasswordToggle,
  SubmitButton,
  Spinner,
  ErrorMessage,
  FooterText,
  StyledLink,
  TrustInfo,
  InputHint,
  VerificationSuccessBox,
  SecondaryButton,
  SuccessAlert,
} from "./styles";
import Header from "../../components/Header";
import {
  FaRocket,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaExclamationCircle,
  FaSpinner,
  FaShieldAlt,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [isRegistered, setIsRegistered] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState("");

  const navigate = useNavigate();

  const passwordsMatch =
    confirmarSenha.length === 0 || password === confirmarSenha;

  async function handleSignUp(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password || !confirmarSenha) {
      setErrorMessage("Por favor, preencha todos os campos para se cadastrar.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("A senha deve conter no mínimo 6 caracteres.");
      return;
    }

    if (password !== confirmarSenha) {
      setErrorMessage("As senhas informadas não coincidem. Verifique e tente novamente.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/auth/register", {
        name: trimmedName,
        email: trimmedEmail,
        password,
      });

      if (response.data) {
        setRegisteredEmail(trimmedEmail);
        setIsRegistered(true);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          const apiError =
            error.response.data?.error ||
            error.response.data?.message ||
            "Não foi possível concluir o cadastro. Verifique os dados fornecidos.";
          setErrorMessage(apiError);
        } else if (error.request) {
          setErrorMessage(
            "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
          );
        } else {
          setErrorMessage(
            "Ocorreu um erro ao processar o cadastro: " + error.message
          );
        }
      } else {
        console.error("Erro inesperado no cadastro:", error);
        setErrorMessage("Ocorreu um erro inesperado ao tentar realizar o cadastro.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResendVerification() {
    if (!registeredEmail) return;

    setIsResending(true);
    setResendSuccess("");
    setErrorMessage("");

    try {
      const res = await api.post("/auth/resend-verification", {
        email: registeredEmail,
      });
      setResendSuccess(
        res.data?.message || "E-mail de confirmação reenviado com sucesso!"
      );
    } catch (err: any) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Falha ao reenviar e-mail de confirmação.";
      setErrorMessage(msg);
    } finally {
      setIsResending(false);
    }
  }

  return (
    <Container>
      <Header />
      <Content>
        <Card>
          {isRegistered ? (
            <VerificationSuccessBox>
              <div className="icon-circle">
                <FaEnvelope size={32} />
              </div>
              <h2>Verifique seu e-mail!</h2>
              <p>
                Enviamos um link de validação para:
                <br />
                <strong>{registeredEmail}</strong>
              </p>

              <div className="instructions">
                <strong>Próximos passos:</strong>
                <ul>
                  <li>Abra a caixa de entrada do seu e-mail.</li>
                  <li>Clique no botão ou link de confirmação recebido.</li>
                  <li>Retorne e acesse a plataforma com sua conta validada!</li>
                </ul>
              </div>

              {resendSuccess && (
                <SuccessAlert>
                  <FaCheckCircle />
                  <span>{resendSuccess}</span>
                </SuccessAlert>
              )}

              {errorMessage && (
                <ErrorMessage>
                  <FaExclamationCircle />
                  <span>{errorMessage}</span>
                </ErrorMessage>
              )}

              <div className="button-group">
                <SubmitButton
                  type="button"
                  onClick={() => navigate("/login")}
                >
                  Ir para o Login <FaArrowRight size={14} />
                </SubmitButton>

                <SecondaryButton
                  type="button"
                  onClick={handleResendVerification}
                  disabled={isResending}
                >
                  {isResending ? (
                    <>
                      <Spinner>
                        <FaSpinner size={14} />
                      </Spinner>
                      Reenviando e-mail...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={13} /> Reenviar e-mail de confirmação
                    </>
                  )}
                </SecondaryButton>
              </div>

              <FooterText style={{ marginTop: "1rem" }}>
                Não encontrou o e-mail? Verifique sua caixa de spam ou lixo eletrônico.
              </FooterText>
            </VerificationSuccessBox>
          ) : (
            <>
              <CardHeader>
                <Badge>
                  <FaRocket size={12} /> Comece Agora
                </Badge>
                <Title>Crie sua Conta</Title>
                <Subtitle>
                  Junte-se ao Hacka Build e impulsione seus projetos e equipes.
                </Subtitle>
              </CardHeader>

              {errorMessage && (
                <ErrorMessage>
                  <FaExclamationCircle />
                  <span>{errorMessage}</span>
                </ErrorMessage>
              )}

              <Form onSubmit={handleSignUp}>
                <InputGroup>
                  <Label htmlFor="signup-name">Nome Completo</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaUser size={15} />
                    </IconBox>
                    <StyledInput
                      id="signup-name"
                      type="text"
                      placeholder="Ex: João Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      $hasIcon
                      disabled={isLoading}
                      autoComplete="name"
                      required
                    />
                  </InputWrapper>
                </InputGroup>

                <InputGroup>
                  <Label htmlFor="signup-email">E-mail</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaEnvelope size={15} />
                    </IconBox>
                    <StyledInput
                      id="signup-email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      $hasIcon
                      disabled={isLoading}
                      autoComplete="email"
                      required
                    />
                  </InputWrapper>
                </InputGroup>

                <InputGroup>
                  <Label htmlFor="signup-password">Senha</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaLock size={15} />
                    </IconBox>
                    <StyledInput
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo de 6 caracteres"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      $hasIcon
                      $hasAction
                      disabled={isLoading}
                      autoComplete="new-password"
                      required
                    />
                    <PasswordToggle
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Ocultar senha" : "Exibir senha"}
                      tabIndex={-1}
                    >
                      {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                    </PasswordToggle>
                  </InputWrapper>
                  {password.length > 0 && password.length < 6 && (
                    <InputHint $error>A senha deve ter no mínimo 6 caracteres</InputHint>
                  )}
                </InputGroup>

                <InputGroup>
                  <Label htmlFor="signup-confirm-password">Confirmar Senha</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaLock size={15} />
                    </IconBox>
                    <StyledInput
                      id="signup-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Repita sua senha"
                      value={confirmarSenha}
                      onChange={(e) => setConfirmarSenha(e.target.value)}
                      $hasIcon
                      $hasAction
                      disabled={isLoading}
                      autoComplete="new-password"
                      required
                    />
                    <PasswordToggle
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={
                        showConfirmPassword ? "Ocultar confirmação" : "Exibir confirmação"
                      }
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? (
                        <FaEyeSlash size={16} />
                      ) : (
                        <FaEye size={16} />
                      )}
                    </PasswordToggle>
                  </InputWrapper>
                  {!passwordsMatch && (
                    <InputHint $error>As senhas não coincidem</InputHint>
                  )}
                </InputGroup>

                <SubmitButton
                  type="submit"
                  disabled={isLoading || !passwordsMatch || (password.length > 0 && password.length < 6)}
                >
                  {isLoading ? (
                    <>
                      <Spinner>
                        <FaSpinner size={16} />
                      </Spinner>
                      Criando sua conta...
                    </>
                  ) : (
                    <>
                      Cadastrar e Validar E-mail <FaArrowRight size={14} />
                    </>
                  )}
                </SubmitButton>
              </Form>

              <FooterText>
                Já tem uma conta?
                <StyledLink to="/login">Entrar na plataforma</StyledLink>
              </FooterText>

              <TrustInfo>
                <FaShieldAlt size={11} />
                <span>Ambiente protegido por criptografia de ponta a ponta</span>
              </TrustInfo>
            </>
          )}
        </Card>
      </Content>
    </Container>
  );
}
