import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { api } from "../../services/api";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  Container,
  Content,
  Card,
  SubmitButton,
  Spinner,
  ErrorMessage,
  SuccessMessage,
  SecondaryButton,
  FooterText,
  StyledLink,
  TrustInfo,
  VerificationStatusBox,
  InputGroup,
  Label,
  InputWrapper,
  IconBox,
  StyledInput,
} from "../Login/styles";
import Header from "../../components/Header";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
  FaArrowRight,
  FaEnvelope,
  FaPaperPlane,
  FaShieldAlt,
} from "react-icons/fa";

type VerificationStatus = "verifying" | "success" | "error";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [status, setStatus] = useState<VerificationStatus>("verifying");
  const [message, setMessage] = useState("");
  const [resendEmail, setResendEmail] = useState("");
  const [resendSuccess, setResendSuccess] = useState("");
  const [resendError, setResendError] = useState("");
  const [isResending, setIsResending] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const hasAttempted = useRef(false);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Token de validação ausente ou link incompleto.");
      return;
    }

    if (hasAttempted.current) return;
    hasAttempted.current = true;

    async function executeVerification() {
      try {
        const response = await api.post(
          "/auth/verify-email",
          { token }
        );

        setStatus("success");
        setMessage(
          response.data?.message || "E-mail validado com sucesso! Sua conta está ativada."
        );

        if (response.data?.accessToken || response.data?.user) {
          login(
            response.data.accessToken,
            response.data.refreshToken || "",
            response.data.user
          );
        }
      } catch (error: any) {
        setStatus("error");
        if (axios.isAxiosError(error)) {
          const apiMsg =
            error.response?.data?.error ||
            error.response?.data?.message ||
            "Não foi possível validar o seu e-mail. O link pode ter expirado.";
          setMessage(apiMsg);
        } else {
          setMessage("Ocorreu um erro inesperado ao validar seu e-mail.");
        }
      }
    }

    executeVerification();
  }, [token, login]);

  async function handleResend(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const emailToResend = resendEmail.trim();
    if (!emailToResend) {
      setResendError("Por favor, informe seu e-mail para reenviar.");
      return;
    }

    setIsResending(true);
    setResendError("");
    setResendSuccess("");

    try {
      const response = await api.post(
        "/auth/resend-verification",
        { email: emailToResend }
      );

      setResendSuccess(
        response.data?.message ||
          "E-mail de validação reenviado com sucesso! Verifique sua caixa de entrada."
      );
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        setResendError(
          err.response?.data?.error ||
            err.response?.data?.message ||
            "Falha ao reenviar o e-mail de validação."
        );
      } else {
        setResendError("Ocorreu um erro inesperado. Tente novamente.");
      }
    } finally {
      setIsResending(false);
    }
  }

  return (
    <Container>
      <Header />
      <Content>
        <Card>
          {status === "verifying" && (
            <VerificationStatusBox>
              <div className="icon-circle loading">
                <Spinner>
                  <FaSpinner size={32} />
                </Spinner>
              </div>
              <h2>Validando seu e-mail...</h2>
              <p>
                Por favor, aguarde alguns instantes enquanto confirmamos sua
                conta no HackaBuild.
              </p>
            </VerificationStatusBox>
          )}

          {status === "success" && (
            <VerificationStatusBox>
              <div className="icon-circle success">
                <FaCheckCircle size={36} />
              </div>
              <h2>Conta Ativada! 🎉</h2>
              <p>{message}</p>
              <p style={{ fontSize: "0.875rem", opacity: 0.75 }}>
                Seu e-mail foi validado com sucesso. Agora você tem acesso completo a todos os recursos.
              </p>
              <div className="button-group">
                <SubmitButton
                  type="button"
                  onClick={() => navigate("/home")}
                >
                  Acessar a Plataforma <FaArrowRight size={14} />
                </SubmitButton>
              </div>
            </VerificationStatusBox>
          )}

          {status === "error" && (
            <VerificationStatusBox>
              <div className="icon-circle error">
                <FaExclamationCircle size={36} />
              </div>
              <h2>Falha na Validação</h2>
              <p>{message}</p>

              {resendSuccess && (
                <SuccessMessage style={{ width: "100%", boxSizing: "border-box" }}>
                  <FaCheckCircle />
                  <span>{resendSuccess}</span>
                </SuccessMessage>
              )}

              {resendError && (
                <ErrorMessage style={{ width: "100%", boxSizing: "border-box" }}>
                  <FaExclamationCircle />
                  <span>{resendError}</span>
                </ErrorMessage>
              )}

              <form
                onSubmit={handleResend}
                style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.85rem", marginTop: "0.5rem" }}
              >
                <InputGroup>
                  <Label htmlFor="resend-email" style={{ fontSize: "0.825rem" }}>
                    Deseja receber um novo link de validação?
                  </Label>
                  <InputWrapper>
                    <IconBox>
                      <FaEnvelope size={14} />
                    </IconBox>
                    <StyledInput
                      id="resend-email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={resendEmail}
                      onChange={(e) => setResendEmail(e.target.value)}
                      $hasIcon
                      disabled={isResending}
                    />
                  </InputWrapper>
                </InputGroup>

                <SecondaryButton type="submit" disabled={isResending}>
                  {isResending ? (
                    <>
                      <Spinner>
                        <FaSpinner size={14} />
                      </Spinner>
                      Reenviando...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={12} /> Reenviar Novo Link
                    </>
                  )}
                </SecondaryButton>
              </form>

              <FooterText style={{ marginTop: "1rem" }}>
                <StyledLink to="/login">Voltar para a página de Login</StyledLink>
              </FooterText>
            </VerificationStatusBox>
          )}

          <TrustInfo>
            <FaShieldAlt size={11} />
            <span>Validação oficial com serviço de e-mail Resend</span>
          </TrustInfo>
        </Card>
      </Content>
    </Container>
  );
}
