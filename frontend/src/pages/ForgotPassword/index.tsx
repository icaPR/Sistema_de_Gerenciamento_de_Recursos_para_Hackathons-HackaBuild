import { useState } from "react";
import axios from "axios";
import { api } from "../../services/api";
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
  SubmitButton,
  Spinner,
  ErrorMessage,
  SuccessMessage,
  SecondaryButton,
  FooterText,
  StyledLink,
  TrustInfo,
  VerificationStatusBox,
} from "../Login/styles";
import Header from "../../components/Header";
import {
  FaEnvelope,
  FaKey,
  FaArrowRight,
  FaExclamationCircle,
  FaCheckCircle,
  FaSpinner,
  FaArrowLeft,
  FaLock,
  FaPaperPlane,
} from "react-icons/fa";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage("Por favor, digite o seu e-mail cadastrado.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post(
        "/auth/forgot-password",
        { email: trimmedEmail }
      );

      setIsSent(true);
      setSuccessMessage(
        response.data?.message ||
          "Se o e-mail estiver cadastrado, você receberá as instruções para redefinir sua senha."
      );
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        const msg =
          error.response?.data?.error ||
          error.response?.data?.message ||
          "Não foi possível processar a recuperação de senha.";
        setErrorMessage(msg);
      } else {
        setErrorMessage("Ocorreu um erro inesperado. Tente novamente.");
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
          {isSent ? (
            <VerificationStatusBox>
              <div className="icon-circle success">
                <FaCheckCircle />
              </div>
              <h2>Verifique sua caixa de entrada</h2>
              <p>
                Enviamos as instruções de recuperação para:
                <br />
                <strong>{email.trim()}</strong>
              </p>
              <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
                O link enviado é válido por <strong>1 hora</strong>. Se não encontrar o e-mail, dê uma olhada na pasta de spam ou lixo eletrônico.
              </p>

              <div className="button-group">
                <SecondaryButton
                  type="button"
                  onClick={() => setIsSent(false)}
                >
                  <FaPaperPlane size={13} /> Enviar novamente para outro e-mail
                </SecondaryButton>
              </div>

              <FooterText style={{ marginTop: "1.25rem" }}>
                Lembrou sua senha?
                <StyledLink to="/login">Voltar para o login</StyledLink>
              </FooterText>
            </VerificationStatusBox>
          ) : (
            <>
              <CardHeader>
                <Badge>
                  <FaKey size={12} /> Recuperação de Acesso
                </Badge>
                <Title>Esqueceu a Senha?</Title>
                <Subtitle>
                  Não se preocupe! Digite seu e-mail abaixo e enviaremos um link
                  seguro para você criar uma nova senha.
                </Subtitle>
              </CardHeader>

              {errorMessage && (
                <ErrorMessage>
                  <FaExclamationCircle />
                  <span>{errorMessage}</span>
                </ErrorMessage>
              )}

              {successMessage && (
                <SuccessMessage>
                  <FaCheckCircle />
                  <span>{successMessage}</span>
                </SuccessMessage>
              )}

              <Form onSubmit={handleSubmit}>
                <InputGroup>
                  <Label htmlFor="forgot-email">E-mail Cadastrado</Label>
                  <InputWrapper>
                    <IconBox>
                      <FaEnvelope size={15} />
                    </IconBox>
                    <StyledInput
                      id="forgot-email"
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

                <SubmitButton type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Spinner>
                        <FaSpinner size={16} />
                      </Spinner>
                      Enviando instruções...
                    </>
                  ) : (
                    <>
                      Enviar Link de Redefinição <FaArrowRight size={14} />
                    </>
                  )}
                </SubmitButton>
              </Form>

              <FooterText>
                Lembrou sua senha?
                <StyledLink to="/login">
                  <FaArrowLeft size={11} style={{ marginRight: 4 }} />
                  Voltar para o login
                </StyledLink>
              </FooterText>

              <TrustInfo>
                <FaLock size={11} />
                <span>Processo seguro e criptografado com Resend</span>
              </TrustInfo>
            </>
          )}
        </Card>
      </Content>
    </Container>
  );
}
