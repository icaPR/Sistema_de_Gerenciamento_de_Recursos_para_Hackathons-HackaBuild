import { useState } from "react";
import axios from "axios";
import { api } from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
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
  WarningAlert,
  SuccessMessage,
  ResendButton,
  ForgotPasswordLink,
  FooterText,
  StyledLink,
  TrustInfo,
} from "./styles";
import Header from "../../components/Header";
import {
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaCheckCircle,
  FaSpinner,
  FaShieldAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [warningMessage, setWarningMessage] = useState("");
  const [successFeedback, setSuccessFeedback] = useState("");
  const [isUnverified, setIsUnverified] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setErrorMessage("");
    setWarningMessage("");
    setSuccessFeedback("");
    setIsUnverified(false);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Por favor, preencha todos os campos para continuar.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email: trimmedEmail,
        password,
      });

      if (response.data?.user || response.data?.accessToken) {
        login(
          response.data.accessToken,
          response.data.refreshToken || "",
          response.data.user
        );
        navigate("/home");
      } else {
        setErrorMessage("Resposta inesperada do servidor. Tente novamente.");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          const resData = error.response.data;
          if (
            error.response.status === 403 &&
            resData?.error === "EMAIL_NOT_VERIFIED"
          ) {
            setIsUnverified(true);
            setUnverifiedEmail(trimmedEmail);
            setWarningMessage(
              resData.message ||
                "Seu e-mail ainda não foi validado. Por favor, confirme seu e-mail para acessar a plataforma."
            );
            return;
          }

          const apiError =
            resData?.error ||
            resData?.message ||
            "Credenciais inválidas. Verifique seu e-mail e senha.";
          setErrorMessage(apiError);
        } else if (error.request) {
          setErrorMessage(
            "Não foi possível conectar ao servidor. Verifique se o backend está em execução."
          );
        } else {
          setErrorMessage(
            "Ocorreu um erro ao processar a autenticação: " + error.message
          );
        }
      } else {
        console.error("Erro inesperado no login:", error);
        setErrorMessage("Ocorreu um erro desconhecido ao tentar acessar.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResendVerification() {
    const targetEmail = unverifiedEmail || email.trim();
    if (!targetEmail) return;

    setIsResending(true);
    setErrorMessage("");
    setSuccessFeedback("");

    try {
      const response = await api.post(
        "/auth/resend-verification",
        {
          email: targetEmail,
        }
      );

      setSuccessFeedback(
        response.data?.message ||
          "E-mail de validação reenviado com sucesso! Verifique sua caixa de entrada e spam."
      );
    } catch (err: any) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Não foi possível reenviar o e-mail de validação.";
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
          <CardHeader>
            <Badge>
              <FaShieldAlt size={12} /> Acesso Seguro à Plataforma
            </Badge>
            <Title>Entrar no Hacka Build</Title>
            <Subtitle>
              Gerencie seus projetos, equipes e recursos de forma simples e
              integrada.
            </Subtitle>
          </CardHeader>

          {errorMessage && (
            <ErrorMessage>
              <FaExclamationCircle />
              <span>{errorMessage}</span>
            </ErrorMessage>
          )}

          {successFeedback && (
            <SuccessMessage>
              <FaCheckCircle />
              <span>{successFeedback}</span>
            </SuccessMessage>
          )}

          {isUnverified && (
            <WarningAlert>
              <div className="header-line">
                <FaExclamationTriangle />
                <span>E-mail não verificado</span>
              </div>
              <p>{warningMessage}</p>
              <ResendButton
                type="button"
                onClick={handleResendVerification}
                disabled={isResending}
              >
                {isResending ? (
                  <>
                    <Spinner>
                      <FaSpinner size={12} />
                    </Spinner>
                    Enviando...
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={11} /> Reenviar link de validação
                  </>
                )}
              </ResendButton>
            </WarningAlert>
          )}

          <Form onSubmit={handleLogin}>
            <InputGroup>
              <Label htmlFor="login-email">E-mail</Label>
              <InputWrapper>
                <IconBox>
                  <FaEnvelope size={15} />
                </IconBox>
                <StyledInput
                  id="login-email"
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
              <Label htmlFor="login-password">
                <span>Senha</span>
                <ForgotPasswordLink to="/forgot-password">
                  Esqueceu a senha?
                </ForgotPasswordLink>
              </Label>
              <InputWrapper>
                <IconBox>
                  <FaLock size={15} />
                </IconBox>
                <StyledInput
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  $hasIcon
                  $hasAction
                  disabled={isLoading}
                  autoComplete="current-password"
                  required
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Ocultar senha" : "Exibir senha"}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <FaEyeSlash size={16} />
                  ) : (
                    <FaEye size={16} />
                  )}
                </PasswordToggle>
              </InputWrapper>
            </InputGroup>

            <SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Spinner>
                    <FaSpinner size={16} />
                  </Spinner>
                  Autenticando...
                </>
              ) : (
                <>
                  Acessar Plataforma <FaArrowRight size={14} />
                </>
              )}
            </SubmitButton>
          </Form>

          <FooterText>
            Não tem uma conta?
            <StyledLink to="/signup">Crie sua conta agora</StyledLink>
          </FooterText>

          <TrustInfo>
            <FaLock size={11} />
            <span>Conexão criptografada de ponta a ponta</span>
          </TrustInfo>
        </Card>
      </Content>
    </Container>
  );
}
