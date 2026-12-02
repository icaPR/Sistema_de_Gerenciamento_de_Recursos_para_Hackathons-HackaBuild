import { useState } from "react";
import axios from "axios";
import { api } from "../../services/api";
import { useSearchParams, useNavigate } from "react-router-dom";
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
  VerificationStatusBox,
  SecondaryButton,
} from "../Login/styles";
import Header from "../../components/Header";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaExclamationCircle,
  FaCheckCircle,
  FaSpinner,
  FaKey,
} from "react-icons/fa";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();

  const passwordsMatch =
    confirmPassword.length === 0 || password === confirmPassword;

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setErrorMessage("");

    if (!token) {
      setErrorMessage(
        "Token de recuperação ausente ou inválido. Por favor, solicite um novo link de redefinição."
      );
      return;
    }

    if (!password || !confirmPassword) {
      setErrorMessage("Por favor, preencha todos os campos.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("A nova senha deve conter pelo menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("As senhas não coincidem. Verifique e tente novamente.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post(
        "/auth/reset-password",
        {
          token,
          password,
        }
      );

      setIsSuccess(true);
      setSuccessMessage(
        response.data?.message ||
          "Senha redefinida com sucesso! Você já pode entrar com sua nova senha."
      );
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const msg =
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Não foi possível redefinir a senha.";
        setErrorMessage(msg);
      } else {
        setErrorMessage("Ocorreu um erro inesperado ao alterar a senha.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <Header />
      <Content>
        <Card>
          {!token ? (
            <VerificationStatusBox>
              <div className="icon-circle error">
                <FaExclamationCircle />
              </div>
              <h2>Link Inválido</h2>
              <p>
                O link de redefinição de senha não contém um token válido ou está incompleto.
              </p>
              <div className="button-group">
                <SubmitButton
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                >
                  Solicitar Novo Link <FaArrowRight size={14} />
                </SubmitButton>
                <SecondaryButton
                  type="button"
                  onClick={() => navigate("/login")}
                >
                  Ir para o Login
                </SecondaryButton>
              </div>
            </VerificationStatusBox>
          ) : isSuccess ? (
            <VerificationStatusBox>
              <div className="icon-circle success">
                <FaCheckCircle />
              </div>
              <h2>Senha Alterada!</h2>
              <p>{successMessage}</p>
              <p style={{ fontSize: "0.85rem", opacity: 0.75 }}>
                Sua conta está atualizada e segura. Clique abaixo para fazer login com sua nova senha.
              </p>
              <div className="button-group">
                <SubmitButton
                  type="button"
                  onClick={() => navigate("/login")}
                >
                  Acessar Plataforma <FaArrowRight size={14} />
                </SubmitButton>
              </div>
            </VerificationStatusBox>
          ) : (
            <>
              <CardHeader>
                <Badge>
                  <FaKey size={12} /> Redefinição de Senha
                </Badge>
                <Title>Crie sua Nova Senha</Title>
                <Subtitle>
                  Escolha uma senha forte com no mínimo 6 caracteres para garantir
                  a proteção da sua conta.
                </Subtitle>
              </CardHeader>

              {errorMessage && (
                <ErrorMessage>
                  <FaExclamationCircle />
                  <span>{errorMessage}</span>
                </ErrorMessage>
              )}

              <Form onSubmit={handleSubmit}>
                <InputGroup>
                  <Label htmlFor="new-password">Nova Senha</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaLock size={15} />
                    </IconBox>
                    <StyledInput
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo 6 caracteres"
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
                </InputGroup>

                <InputGroup>
                  <Label htmlFor="confirm-new-password">Confirmar Nova Senha</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaLock size={15} />
                    </IconBox>
                    <StyledInput
                      id="confirm-new-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Repita a nova senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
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
                        showConfirmPassword ? "Ocultar senha" : "Exibir senha"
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
                </InputGroup>

                <SubmitButton
                  type="submit"
                  disabled={isLoading || !passwordsMatch || password.length < 6}
                >
                  {isLoading ? (
                    <>
                      <Spinner>
                        <FaSpinner size={16} />
                      </Spinner>
                      Atualizando senha...
                    </>
                  ) : (
                    <>
                      Salvar Nova Senha <FaArrowRight size={14} />
                    </>
                  )}
                </SubmitButton>
              </Form>

              <FooterText>
                Lembrou sua senha antiga?
                <StyledLink to="/login">Voltar ao login</StyledLink>
              </FooterText>

              <TrustInfo>
                <FaLock size={11} />
                <span>Atualização protegida por criptografia de ponta a ponta</span>
              </TrustInfo>
            </>
          )}
        </Card>
      </Content>
    </Container>
  );
}
