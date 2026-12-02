import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";

const spinAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const slideDownAnimation = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Container = styled.main`
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background-color: ${({ theme }) => theme.background};
`;

export const Content = styled.div`
  margin-top: 58px;
  flex: 1;
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.background} 0%,
    ${({ theme }) => theme.backgroundAux} 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 1.5rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    width: 650px;
    height: 650px;
    background: radial-gradient(
      circle,
      rgba(138, 43, 226, 0.16) 0%,
      rgba(79, 70, 229, 0.08) 45%,
      transparent 70%
    );
    border-radius: 50%;
    filter: blur(85px);
    pointer-events: none;
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 5%;
    left: 10%;
    width: 380px;
    height: 380px;
    background: radial-gradient(
      circle,
      rgba(6, 182, 212, 0.09) 0%,
      transparent 70%
    );
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
    z-index: 0;
  }
`;

export const Card = styled.div`
  max-width: 480px;
  width: 100%;
  background: ${({ theme }) =>
    theme.mode === "light"
      ? "rgba(255, 255, 255, 0.95)"
      : "rgba(24, 16, 69, 0.9)"};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(138, 43, 226, 0.18)"
        : "rgba(138, 43, 226, 0.3)"};
  border-radius: 20px;
  padding: 2.75rem 2.25rem;
  box-shadow: ${({ theme }) =>
    theme.mode === "light"
      ? "0 25px 50px -12px rgba(72, 49, 212, 0.15), 0 0 20px rgba(0, 0, 0, 0.04)"
      : "0 25px 60px -15px rgba(0, 0, 0, 0.6), 0 0 35px -10px rgba(72, 49, 212, 0.3)"};
  position: relative;
  z-index: 1;
  transition: all 0.3s ease;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 15%;
    right: 15%;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent,
      #8a2be2,
      #4f46e5,
      #06b6d4,
      transparent
    );
    border-radius: 2px;
  }

  @media (max-width: 576px) {
    padding: 2rem 1.5rem;
  }
`;

export const CardHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

export const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1.1rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 600;
  background: rgba(79, 70, 229, 0.08);
  border: 1px solid rgba(138, 43, 226, 0.25);
  color: ${({ theme }) => theme.text};
  margin-bottom: 1.25rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  svg {
    color: #8a2be2;
  }
`;

export const Title = styled.h1`
  font-size: clamp(1.85rem, 4vw, 2.35rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
  margin-bottom: 0.65rem;
  background: -webkit-linear-gradient(
    135deg,
    #8a2be2 0%,
    #4f46e5 50%,
    #06b6d4 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const Subtitle = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text};
  opacity: 0.75;
  line-height: 1.55;
  margin: 0 auto;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

export const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

export const IconBox = styled.div`
  position: absolute;
  left: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8a2be2;
  opacity: 0.85;
  pointer-events: none;
  z-index: 2;
`;

export const StyledInput = styled.input<{
  $hasIcon?: boolean;
  $hasAction?: boolean;
  $error?: boolean;
}>`
  width: 100%;
  padding: 0.85rem 1rem;
  padding-left: ${({ $hasIcon }) => ($hasIcon ? "2.85rem" : "1rem")};
  padding-right: ${({ $hasAction }) => ($hasAction ? "2.85rem" : "1rem")};
  background: ${({ theme }) =>
    theme.mode === "light" ? "#ffffff" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${({ theme, $error }) =>
      $error
        ? "#ef4444"
        : theme.mode === "light"
        ? "rgba(148, 163, 184, 0.4)"
        : "rgba(255, 255, 255, 0.12)"};
  border-radius: 12px;
  color: ${({ theme }) => theme.text};
  font-size: 0.95rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  outline: none;

  &::placeholder {
    color: ${({ theme }) =>
      theme.mode === "light" ? "#94a3b8" : "rgba(255, 255, 255, 0.35)"};
  }

  &:hover:not(:disabled) {
    border-color: ${({ $error }) =>
      $error ? "#ef4444" : "rgba(138, 43, 226, 0.4)"};
  }

  &:focus {
    border-color: ${({ $error }) => ($error ? "#ef4444" : "#8a2be2")};
    box-shadow: 0 0 0 3px
      ${({ $error }) =>
        $error ? "rgba(239, 68, 68, 0.2)" : "rgba(138, 43, 226, 0.2)"};
    background: ${({ theme }) =>
      theme.mode === "light" ? "#ffffff" : "rgba(255, 255, 255, 0.08)"};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  right: 0.85rem;
  background: transparent;
  border: none;
  padding: 0.35rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => (theme.mode === "light" ? "#64748b" : "#94a3b8")};
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s ease;
  z-index: 2;

  &:hover {
    color: #8a2be2;
    background: rgba(138, 43, 226, 0.1);
  }
`;

export const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  background: #4831d4;
  color: #ffffff;
  padding: 0.95rem 1.5rem;
  border-radius: 12px;
  font-size: 1.025rem;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 25px -5px rgba(72, 49, 212, 0.4);
  width: 100%;
  margin-top: 0.5rem;

  &:hover:not(:disabled) {
    background: #3c25b8;
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -5px rgba(72, 49, 212, 0.55);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

export const Spinner = styled.span`
  display: inline-flex;
  animation: ${spinAnimation} 1s linear infinite;
`;

export const ErrorMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.35);
  color: #ef4444;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  animation: ${slideDownAnimation} 0.25s ease-out;

  svg {
    flex-shrink: 0;
    font-size: 1.15rem;
  }
`;

export const FooterText = styled.p`
  font-size: 0.925rem;
  color: ${({ theme }) => theme.text};
  opacity: 0.85;
  text-align: center;
  margin-top: 1.5rem;
`;

export const StyledLink = styled(Link)`
  color: ${({ theme }) =>
    theme.mode === "light" ? "#4831d4" : "#ccf381"};
  font-weight: 600;
  text-decoration: none;
  margin-left: 0.25rem;
  transition: all 0.2s;

  &:hover {
    text-decoration: underline;
    color: #8a2be2;
  }
`;

export const TrustInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid
    ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(0, 0, 0, 0.06)"
        : "rgba(255, 255, 255, 0.08)"};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.text};
  opacity: 0.6;

  svg {
    color: #8a2be2;
  }
`;

export const InputHint = styled.span<{ $error?: boolean }>`
  font-size: 0.775rem;
  color: ${({ $error }) => ($error ? "#ef4444" : "#94a3b8")};
  margin-top: 0.15rem;
`;

export const VerificationSuccessBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
  padding: 1rem 0;
  animation: ${slideDownAnimation} 0.3s ease-out;

  .icon-circle {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: rgba(138, 43, 226, 0.15);
    border: 2px solid rgba(138, 43, 226, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #8a2be2;
    box-shadow: 0 0 25px rgba(138, 43, 226, 0.3);
  }

  h2 {
    font-size: 1.65rem;
    font-weight: 800;
    margin: 0;
    color: ${({ theme }) => theme.text};
  }

  p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${({ theme }) => theme.text};
    opacity: 0.85;
    margin: 0;

    strong {
      color: ${({ theme }) => (theme.mode === "light" ? "#4831d4" : "#a78bfa")};
    }
  }

  .instructions {
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(0, 0, 0, 0.04)"
        : "rgba(255, 255, 255, 0.05)"};
    border: 1px solid
      ${({ theme }) =>
        theme.mode === "light"
          ? "rgba(0, 0, 0, 0.08)"
          : "rgba(255, 255, 255, 0.1)"};
    border-radius: 12px;
    padding: 1rem 1.25rem;
    font-size: 0.875rem;
    text-align: left;
    width: 100%;
    box-sizing: border-box;

    ul {
      margin: 0.5rem 0 0 1.25rem;
      padding: 0;
      li {
        margin-bottom: 0.25rem;
      }
    }
  }

  .button-group {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }
`;

export const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: transparent;
  color: ${({ theme }) => theme.text};
  padding: 0.85rem 1.25rem;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(0, 0, 0, 0.15)"
        : "rgba(255, 255, 255, 0.15)"};
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(0, 0, 0, 0.05)"
        : "rgba(255, 255, 255, 0.08)"};
    border-color: rgba(138, 43, 226, 0.5);
    color: #8a2be2;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SuccessAlert = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.35);
  color: #10b981;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  animation: ${slideDownAnimation} 0.25s ease-out;
  width: 100%;
  box-sizing: border-box;

  svg {
    flex-shrink: 0;
    font-size: 1.15rem;
  }
`;
